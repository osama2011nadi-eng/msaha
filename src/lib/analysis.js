import { tasksLibrary, getRandomTask, getSeverityFromScore } from '../data/tasks_library';
import { analyzeForTaskSelection } from './gemini';

// Mappings from English IDs to Arabic Labels for output
const STATE_LABELS = {
    S1: 'استقرار أساسي',
    S2: 'ضغط متراكم',
    S3: 'إرهاق نفسي',
    S4: 'إنهاك / انهيار جزئي',
    S5: 'إنهاك شديد (أزمة)',
    S6: 'خطر نفسي (طوارئ)',
    unknown: 'حالة عامة'
};

// Category Labels in Arabic
const CATEGORY_LABELS = {
    DEP: 'مزاج منخفض',
    ANX: 'قلق',
    STR: 'ضغط وإرهاق',
    ANG: 'غضب واندفاع'
};

const getAnswerValue = (answers, key) => {
    return answers[key];
};

const calculateSum = (answers, keys) => {
    let sum = 0;
    keys.forEach(key => {
        const val = getAnswerValue(answers, key);
        if (typeof val === 'number') sum += val;
    });
    return sum;
};

export const analyzeAssessment = async (answers) => {
    console.log("Analyzing answers:", answers);

    // --- 1. Safety Check (Immediate S6) ---
    const hasSelfHarmPlan = getAnswerValue(answers, 'safety.self_harm_plan') === true;
    const hasMeans = getAnswerValue(answers, 'safety.self_harm_means_available') === true;
    const selfHarmTime = getAnswerValue(answers, 'safety.self_harm_timeframe_hours');

    const hasHarmOthersPlan = getAnswerValue(answers, 'safety.harm_to_others_plan') === true;
    const harmOthersTime = getAnswerValue(answers, 'safety.harm_to_others_timeframe_hours');

    let state = '';
    let safety_concern = false;
    let emergency = false;

    // S6 Detection
    if (
        (hasSelfHarmPlan && (hasMeans || (selfHarmTime !== null && selfHarmTime <= 24))) ||
        (hasHarmOthersPlan && (harmOthersTime !== null && harmOthersTime <= 24))
    ) {
        state = 'S6';
        safety_concern = true;
        emergency = true;
    }
    // S5 Detection (Crisis)
    else {
        const phq9_9 = getAnswerValue(answers, 'phq9.q9') || 0;
        const selfHarmIdeation = getAnswerValue(answers, 'safety.self_harm_ideation') === true;
        const harmOthersIdeation = getAnswerValue(answers, 'safety.harm_to_others_ideation') === true;

        if (selfHarmIdeation || harmOthersIdeation || phq9_9 >= 1) {
            state = 'S5';
            safety_concern = true;
        }
    }

    // --- 2. Calculate Scores ---
    const phqKeys = [];
    for (let i = 1; i <= 9; i++) phqKeys.push(`phq9.q${i}`);
    const phq9_total = calculateSum(answers, phqKeys);

    const gadKeys = [];
    for (let i = 1; i <= 7; i++) gadKeys.push(`gad7.q${i}`);
    const gad7_total = calculateSum(answers, gadKeys);

    const diff1 = getAnswerValue(answers, 'phq9.difficulty') || 0;
    const diff2 = getAnswerValue(answers, 'gad7.difficulty') || 0;
    const difficulty = Math.max(diff1, diff2);

    // If not already S5/S6, determine S1-S4
    if (!state) {
        // Upgrade Rules Check First
        if (
            phq9_total >= 20 ||
            (phq9_total >= 15 && gad7_total >= 15) ||
            (difficulty === 3 && (phq9_total >= 10 || gad7_total >= 10))
        ) {
            state = 'S5';
        }
        // S4
        else if (
            (phq9_total >= 15 && phq9_total <= 19) ||
            (gad7_total >= 15 && gad7_total <= 21) ||
            difficulty === 3
        ) {
            state = 'S4';
        }
        // S3
        else if (
            (phq9_total >= 10 && phq9_total <= 14) ||
            (gad7_total >= 10 && gad7_total <= 14) ||
            difficulty === 2
        ) {
            state = 'S3';
        }
        // S2
        else if (
            (phq9_total >= 5 && phq9_total <= 9) ||
            (gad7_total >= 5 && gad7_total <= 9)
        ) {
            state = 'S2';
        }
        // S1 Fallback
        else {
            state = 'S1';
        }
    }

    // --- 3. Get Free Text for AI Analysis ---
    const freeText = getAnswerValue(answers, 'freetext.feeling') || '';

    // --- 4. AI-Enhanced Category Detection ---
    let aiAnalysis = { category: 'D', severity_adjustment: 0, insights: '', ai_used: false };

    if (state !== 'S6') {
        aiAnalysis = await analyzeForTaskSelection({
            freeText,
            phq9_total,
            gad7_total,
            state
        });
    }

    // --- 5. Determine Severity Level ---
    const maxScore = Math.max(phq9_total, gad7_total);
    let baseSeverity = getSeverityFromScore(maxScore);

    // Apply AI adjustment
    if (aiAnalysis.severity_adjustment === 1 && baseSeverity !== 'H') {
        baseSeverity = baseSeverity === 'L' ? 'M' : 'H';
    } else if (aiAnalysis.severity_adjustment === -1 && baseSeverity !== 'L') {
        baseSeverity = baseSeverity === 'H' ? 'M' : 'L';
    }

    // Override for S4/S5 states
    if (state === 'S4' || state === 'S5') baseSeverity = 'H';

    // --- 6. Build Plan with New Task Library ---
    const durationDays = getAnswerValue(answers, 'time.duration_days') || 14;
    const isRecurrent = getAnswerValue(answers, 'time.recurrent') === true;

    let durationType = 'ACUTE';
    if (isRecurrent) durationType = 'RECURRENT';
    else if (durationDays > 56) durationType = 'CHRONIC';
    else if (durationDays > 14) durationType = 'SUBACUTE';

    let planDuration = 7; // Default 7 days
    if (state === 'S4' || state === 'S5') planDuration = 14;
    if (state === 'S1') planDuration = 7;

    const planTasks = [];
    const usedTaskIds = new Set();

    if (state !== 'S6') {
        for (let day = 1; day <= planDuration; day++) {
            const task = getRandomTask(aiAnalysis.category, baseSeverity, usedTaskIds);
            if (task) {
                usedTaskIds.add(task.id);
                planTasks.push({
                    day,
                    taskId: task.id,
                    taskName: task.title,
                    description: task.description || task.steps || '',
                    duration: task.duration,
                    xp: task.xp,
                    technique: task.technique,
                    completed: false
                });
            }
        }
    }

    // Safety Message - Updated for Jordan
    let safetyMessage = null;
    let safetyResources = [];
    if (state === 'S6') {
        safetyMessage = "حالتك تستدعي تدخلاً عاجلاً. نرجو منك التواصل فوراً مع الطوارئ أو الذهاب لأقرب مستشفى. حياتك غالية جداً.";
        safetyResources = ["الطوارئ الأردنية: 911", "خط مساندة نفسية"];
    } else if (state === 'S5') {
        safetyMessage = "أنت تمر بضغط شديد جداً. الأولوية الآن هي لخفض التوتر والحفاظ على أمانك.";
        safetyResources = ["تمارين التنفس", "تحدث مع شخص مقرب"];
    }

    return {
        state,
        label: STATE_LABELS[state],
        category: aiAnalysis.category,
        category_label: CATEGORY_LABELS[aiAnalysis.category],
        severity: baseSeverity,
        phq9_total,
        gad7_total,
        difficulty,
        duration_type: durationType,
        safety_concern: safety_concern,
        emergency: emergency,
        message: safetyMessage,
        resources: safetyResources,
        ai_insights: aiAnalysis.insights,
        ai_used: aiAnalysis.ai_used,
        opening: `تم تحليل إجاباتك. حالتك الحالية تصنف كـ: ${STATE_LABELS[state]}`,
        plan: {
            days: planDuration,
            category: aiAnalysis.category,
            severity: baseSeverity,
            daily_tasks: planTasks
        }
    };
};
