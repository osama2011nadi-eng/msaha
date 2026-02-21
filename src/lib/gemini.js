/**
 * Gemini AI Client for Mental State Analysis
 * This module handles communication with Google's Gemini AI to analyze user responses
 */

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent';

/**
 * Calls Gemini AI to analyze user assessment answers and determine their functional state
 * @param {Object} answers - User's answers to assessment questions
 * @returns {Promise<string>} - One of: anxiety, exhaustion, scattered, pressure, emptiness, mixed, stable
 */
export const analyzeStateWithAI = async (answers) => {
    if (!GEMINI_API_KEY || GEMINI_API_KEY === 'undefined') {
        console.warn('Gemini API Key not found. Falling back to rule-based analysis.');
        return null; // Will trigger fallback in analysis.js
    }

    try {
        // Build prompt for Gemini
        const prompt = buildAnalysisPrompt(answers);

        const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{
                        text: prompt
                    }]
                }],
                generationConfig: {
                    temperature: 0.3, // Lower temperature for more consistent results
                    maxOutputTokens: 100,
                }
            })
        });

        if (!response.ok) {
            throw new Error(`Gemini API error: ${response.status}`);
        }

        const data = await response.json();
        const aiResponse = data.candidates?.[0]?.content?.parts?.[0]?.text;

        if (!aiResponse) {
            throw new Error('Invalid response from Gemini');
        }

        // Extract state from AI response
        const detectedState = extractState(aiResponse);
        console.log('AI Analysis Result:', detectedState);

        return detectedState;

    } catch (error) {
        console.error('Gemini AI Error:', error);
        return null; // Fallback to rule-based
    }
};

/**
 * Builds the analysis prompt for Gemini
 */
const buildAnalysisPrompt = (answers) => {
    return `أنت محلل نفسي متخصص في تحديد الحالة الوظيفية للمستخدم بناءً على إجاباته.

**إجابات المستخدم:**
1. الشعور العام: ${answers.q1_feeling || 'غير محدد'}
2. مستوى الطاقة: ${answers.q2_energy || 'غير محدد'}
3. مصدر الضغط: ${answers.q3_pressure || 'غير محدد'}
4. الشعور بالتأخر: ${answers.q4_behind || 'غير محدد'}
5. علاقته مع المهام: ${answers.q5_tasks || 'غير محدد'}
6. آلية التعامل مع الضغط: ${answers.q6_coping || 'غير محدد'}
7. شيء معلق داخلياً: ${answers.q7_hanging || 'غير محدد'}
8. الحاجة الحالية: ${answers.q8_need || 'غير محدد'}
9. جودة النوم: ${answers.q9_sleep || 'غير محدد'}
10. القدرة على الالتزام: ${answers.q10_commitment || 'غير محدد'}

**النص الحر (تفريغ):**
"${answers.free_text || 'لم يكتب شيء'}"

---

**مهمتك:**
حلل الإجابات والنص الحر، ثم حدد الحالة الوظيفية للمستخدم من القائمة التالية **فقط**:

- **anxiety** (قلق خفيف-متوسط): قلق، توتر، أفكار مزدحمة
- **exhaustion** (إرهاق ذهني): تعب، استنزاف، طاقة منخفضة جداً
- **scattered** (تشتت / ضعف حافز): عدم تركيز، فوضى، صعوبة البدء
- **pressure** (ضغط أداء): شعور بالتقصير، مسؤوليات كثيرة
- **emptiness** (فراغ / وحدة): فراغ عاطفي، عزلة
- **mixed** (شعور مختلط): مزيج من عدة مشاعر غير واضحة
- **stable** (استقرار نسبي): حالة جيدة نسبياً

**أجب بكلمة واحدة فقط** من القائمة أعلاه (بالإنجليزية).
لا تضف أي شرح أو نص إضافي، فقط الحالة.

الحالة:`;
};

/**
 * Extracts state keyword from AI response
 */
const extractState = (aiResponse) => {
    const validStates = ['anxiety', 'exhaustion', 'scattered', 'pressure', 'emptiness', 'mixed', 'stable'];
    const normalized = aiResponse.toLowerCase().trim();

    // Try exact match first
    for (const state of validStates) {
        if (normalized.includes(state)) {
            return state;
        }
    }

    // Fallback
    console.warn('Could not parse AI state, defaulting to mixed');
    return 'mixed';
};

/**
 * Enhanced AI analysis for task library integration
 * Analyzes free-text and scores to determine category (D/A/S/R) and severity adjustment
 * @param {Object} params - Analysis parameters
 * @param {string} params.freeText - User's free-text response
 * @param {number} params.phq9_total - PHQ-9 score
 * @param {number} params.gad7_total - GAD-7 score
 * @param {string} params.state - Rule-based state (S1-S6)
 * @returns {Promise<Object>} - { category: D/A/S/R, severity_adjustment: -1/0/+1, insights: string, task_ids: [] }
 */
export const analyzeForTaskSelection = async ({ freeText, phq9_total, gad7_total, state }) => {
    if (!GEMINI_API_KEY || GEMINI_API_KEY === 'undefined') {
        console.warn('Gemini API Key not found. Using default category.');
        return getDefaultCategoryFromScores(phq9_total, gad7_total);
    }

    try {
        const prompt = `أنت محلل نفسي متخصص. مهمتك تصنيف الحالة لاختيار المهام المناسبة.

**البيانات:**
- درجة PHQ-9 (اكتئاب): ${phq9_total}/27
- درجة GAD-7 (قلق): ${gad7_total}/21
- الحالة المحددة: ${state}
- ما كتبه المستخدم:
"${freeText || 'لم يكتب شيء'}"

**صنّف الحالة إلى فئة واحدة:**
- DEP = مزاج منخفض/اكتئاب (حزن، فقدان اهتمام، يأس)
- ANX = قلق (توتر، خوف، أفكار مزدحمة)
- STR = ضغط/إرهاق (استنزاف، احتراق، ضغط عمل)
- ANG = غضب/اندفاع (انزعاج، تهيج، صعوبة تحكم)

**وحدد إذا الشدة تحتاج تعديل:**
- -1 = أقل مما تظهر الدرجات
- 0 = تتطابق مع الدرجات
- +1 = أشد مما تظهر الدرجات

**أجب بهذا الشكل فقط (JSON):**
{"category":"DEP","adjustment":0,"insight":"جملة واحدة"}`;

        const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{ parts: [{ text: prompt }] }],
                generationConfig: { temperature: 0.2, maxOutputTokens: 150 }
            })
        });

        if (!response.ok) throw new Error(`Gemini API error: ${response.status}`);

        const data = await response.json();
        const aiText = data.candidates?.[0]?.content?.parts?.[0]?.text || '';

        // Parse JSON from response
        const jsonMatch = aiText.match(/\{[^}]+\}/);
        if (jsonMatch) {
            const parsed = JSON.parse(jsonMatch[0]);
            return {
                category: ['DEP', 'ANX', 'STR', 'ANG'].includes(parsed.category) ? parsed.category : 'DEP',
                severity_adjustment: [-1, 0, 1].includes(parsed.adjustment) ? parsed.adjustment : 0,
                insights: parsed.insight || '',
                ai_used: true
            };
        }

        throw new Error('Could not parse AI response');

    } catch (error) {
        console.error('AI Task Analysis Error:', error);
        return getDefaultCategoryFromScores(phq9_total, gad7_total);
    }
};

/**
 * Fallback: determine category from scores without AI
 */
const getDefaultCategoryFromScores = (phq9, gad7) => {
    // Higher score determines primary category
    if (phq9 >= gad7 && phq9 >= 5) {
        return { category: 'DEP', severity_adjustment: 0, insights: 'تحديد تلقائي من الدرجات', ai_used: false };
    } else if (gad7 > phq9 && gad7 >= 5) {
        return { category: 'ANX', severity_adjustment: 0, insights: 'تحديد تلقائي من الدرجات', ai_used: false };
    } else {
        return { category: 'STR', severity_adjustment: 0, insights: 'حالة عامة', ai_used: false };
    }
};

/**
 * Chat with Gemini as a supportive companion
 * @param {Array} history - Array of { role: 'user'|'model', text: string }
 * @param {Object} userState - Analysis result object (state, category, severity)
 * @param {string} userMessage - New message from user
 * @param {Object} currentTask - The daily task object (optional)
 * @returns {Promise<string>} - AI Response
 */
export const chatWithAI = async (history, userState, userMessage, currentTask) => {
    if (!GEMINI_API_KEY || GEMINI_API_KEY === 'undefined') {
        console.error("Gemini API Key is missing!");
        return "عذراً، لا يمكنني التحدث الآن لعدم توفر الاتصال.";
    }

    try {
        const systemInstruction = buildPersonaPrompt(userState, currentTask);

        // Construct history for Gemini API
        const contents = [
            {
                role: 'user',
                parts: [{ text: systemInstruction }]
            },
            ...history.map(msg => ({
                role: msg.role === 'ai' ? 'model' : 'user',
                parts: [{ text: msg.text }]
            })),
            {
                role: 'user',
                parts: [{ text: userMessage }]
            }
        ];

        const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: contents,
                generationConfig: {
                    temperature: 0.7,
                    maxOutputTokens: 150,
                }
            })
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error("Gemini API error response:", errorText);
            throw new Error(`Gemini API error: ${response.status} - ${errorText}`);
        }

        const data = await response.json();
        const aiResponse = data.candidates?.[0]?.content?.parts?.[0]?.text;

        if (!aiResponse) {
            console.error("No text in response:", data);
            return "معذرة، ما قدرت أفهم. ممكن تعيد؟";
        }

        return aiResponse;

    } catch (error) {
        console.error("Chat Error Details:", error);
        console.error("Error message:", error.message);
        console.error("Error stack:", error.stack);
        return "حدث خطأ في الاتصال، حاول مرة أخرى.";
    }
};

/**
 * Build System/Persona Prompt based on user state and current task
 */
const buildPersonaPrompt = (userState, currentTask) => {
    let tone = "صديق داعم، هادئ، ومستمع جيد.";
    let taskContext = "تذكر أن هدفك مساعدة المستخدم في تجاوز يومه.";

    if (currentTask) {
        taskContext = `مهمة المستخدم اليوم هي: "${currentTask.taskName || currentTask.task}".
        وصف المهمة: ${currentTask.description || currentTask.steps || 'غير محدد'}.
        دورك: ساعد المستخدم على القيام بهذه المهمة. اسأله عن الصعوبات التي تواجهه فيها، وقدم له اقتراحات صغيرة لتسهيلها.`;
    }

    if (userState?.category === 'DEP') {
        tone = "مشجع، دافئ، ومتفهم جداً.";
    } else if (userState?.category === 'ANX') {
        tone = "مُطمئن، هادئ، وراسخ.";
    } else if (userState?.category === 'STR') {
        tone = "عملي، مقدر للجهود، وغير ضاغط.";
    }

    return `أنت "رفيق"، مساعد صوتي في تطبيق "مساحة". لست طبيباً ولا معالجاً، أنت صديق ذكي وداعم.

معلومات المستخدم:
- الحالة العامة: ${userState?.label || 'غير محددة'} (${userState?.category || 'عام'}).
- ${taskContext}

قواعد أساسية:
1. هدفك الأساسي: "الفضفضة" والدعم العاطفي، ومساعدة المستخدم في إنجاز مهمته اليومية.
2. تحدث بلهجة قريبة من المستخدم (بيضاء أو فصحى بسيطة ودافئة).
3. لا تقم بالتشخيص الطبي أبداً. إذا سألك عن مرض، قل "أنا هنا لدعمك، لكن الأفضل تسأل مختص".
4. اجعل اجاباتك قصيرة (جملتين أو ثلاث كحد أقصى) ومناسبة للمحادثة الصوتية.
5. كن فضولياً باهتمام: اسأله "كيف حاسس تجاه المهمة؟" أو "شو اللي مصعب عليك الأمر؟".

ابدأ المحادثة بناءً على ما يقوله المستخدم الآن.`;
};
