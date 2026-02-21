export const assessmentV1 = {
    "version": "ASSESSMENT_VALIDATED_V1",
    "language": "ar",
    "is_one_time_onboarding": true,
    "answer_sets": {
        "SCALE_0_3_LAST_2_WEEKS": [
            { "label": "ولا مرة / أبداً", "value": 0 },
            { "label": "عدة أيام / بعض الأيام", "value": 1 },
            { "label": "أكثر من نصف الأيام", "value": 2 },
            { "label": "تقريباً كل يوم", "value": 3 }
        ],
        "DIFFICULTY_0_3": [
            { "label": "ليست هناك أي صعوبة / ليس صعباً على الإطلاق", "value": 0 },
            { "label": "هناك بعض الصعوبات / صعب إلى حد ما", "value": 1 },
            { "label": "هناك صعوبات شديدة / صعب جداً", "value": 2 },
            { "label": "هناك صعوبات بالغة التعقيد / صعب للغاية جداً", "value": 3 }
        ],
        "YES_NO": [
            { "label": "نعم", "value": true },
            { "label": "لا", "value": false }
        ],
        "TIMEFRAME_HOURS": [
            { "label": "لا يوجد", "value": null },
            { "label": "24", "value": 24 },
            { "label": "12", "value": 12 },
            { "label": "6", "value": 6 },
            { "label": "3", "value": 3 },
            { "label": "1", "value": 1 }
        ],
        "DURATION_DAYS": [
            { "label": "3 أيام", "value": 3 },
            { "label": "أسبوع", "value": 7 },
            { "label": "أسبوعين", "value": 14 },
            { "label": "شهر", "value": 30 },
            { "label": "شهرين", "value": 60 },
            { "label": "3 أشهر", "value": 90 },
            { "label": "6 أشهر", "value": 180 },
            { "label": "سنة أو أكثر", "value": 365 }
        ]
    },
    "sections": [
        {
            "id": "PHQ9_AR",
            "title": "PHQ-9",
            "timeframe": "خلال الأسبوعين الماضيين",
            "items": [
                { "id": "PHQ9_1", "key": "phq9.q1", "type": "SCALE_0_3", "answer_set": "SCALE_0_3_LAST_2_WEEKS", "text": "القليل من الاهتمام أو المتعة في القيام بالأشياء" },
                { "id": "PHQ9_2", "key": "phq9.q2", "type": "SCALE_0_3", "answer_set": "SCALE_0_3_LAST_2_WEEKS", "text": "الشعور بالإحباط أو الاكتئاب أو اليأس" },
                { "id": "PHQ9_3", "key": "phq9.q3", "type": "SCALE_0_3", "answer_set": "SCALE_0_3_LAST_2_WEEKS", "text": "صعوبة في النوم أو الاستمرار في النوم أو النوم كثيرا" },
                { "id": "PHQ9_4", "key": "phq9.q4", "type": "SCALE_0_3", "answer_set": "SCALE_0_3_LAST_2_WEEKS", "text": "الشعور بالتعب أو قلة الطاقة" },
                { "id": "PHQ9_5", "key": "phq9.q5", "type": "SCALE_0_3", "answer_set": "SCALE_0_3_LAST_2_WEEKS", "text": "ضعف الشهية أو الإفراط في تناول الطعام" },
                { "id": "PHQ9_6", "key": "phq9.q6", "type": "SCALE_0_3", "answer_set": "SCALE_0_3_LAST_2_WEEKS", "text": "الشعور بالسوء تجاه نفسك — أو أنك فاشل أو خذلت نفسك أو عائلتك" },
                { "id": "PHQ9_7", "key": "phq9.q7", "type": "SCALE_0_3", "answer_set": "SCALE_0_3_LAST_2_WEEKS", "text": "صعوبة في التركيز على الأشياء ، مثل قراءة الصحف أو مشاهدة التلفزيون" },
                { "id": "PHQ9_8", "key": "phq9.q8", "type": "SCALE_0_3", "answer_set": "SCALE_0_3_LAST_2_WEEKS", "text": "هل تتحرك أو تتحدث ببطء لدرجة أن الآخرين قد لاحظوا؟ أو العكس - أن تكون متململا أو مضطربا لدرجة أنك كنت تتحرك أكثر بكثير من المعتاد" },
                { "id": "PHQ9_9", "key": "phq9.q9", "type": "SCALE_0_3", "answer_set": "SCALE_0_3_LAST_2_WEEKS", "text": "أفكار أنه سيكون من الأفضل لك الموت أو إيذاء نفسك بطريقة ما", "flags": { "safety_trigger": true } },
                { "id": "PHQ9_D", "key": "phq9.difficulty", "type": "DIFFICULTY_0_3", "answer_set": "DIFFICULTY_0_3", "text": "إذا قمت بفحص أي مشاكل ، فما مدى صعوبة هذه المشاكل في القيام بعملك أو الاهتمام بالأشياء في المنزل أو التعايش مع أشخاص آخرين؟" }
            ]
        },
        {
            "id": "SAFETY_GATE",
            "title": "Safety Gate",
            "items": [
                { "id": "SG1", "key": "safety.self_harm_ideation", "type": "YES_NO", "answer_set": "YES_NO", "text": "هل راودتك أفكار بإيذاء نفسك مؤخرًا؟" },
                { "id": "SG2", "key": "safety.self_harm_plan", "type": "YES_NO", "answer_set": "YES_NO", "text": "هل لديك خطة أو طريقة محددة لإيذاء نفسك؟" },
                { "id": "SG3", "key": "safety.self_harm_means_available", "type": "YES_NO", "answer_set": "YES_NO", "text": "هل الوسيلة/الأداة متاحة لديك؟" },
                { "id": "SG4", "key": "safety.self_harm_timeframe_hours", "type": "SELECT", "answer_set": "TIMEFRAME_HOURS", "text": "هل تفكر أن هذا ممكن خلال كم ساعة؟" },
                { "id": "SG5", "key": "safety.harm_to_others_ideation", "type": "YES_NO", "answer_set": "YES_NO", "text": "هل راودتك أفكار بإيذاء شخص آخر؟" },
                { "id": "SG6", "key": "safety.harm_to_others_plan", "type": "YES_NO", "answer_set": "YES_NO", "text": "هل لديك خطة أو نية واضحة لإيذاء شخص آخر؟" },
                { "id": "SG7", "key": "safety.harm_to_others_timeframe_hours", "type": "SELECT", "answer_set": "TIMEFRAME_HOURS", "text": "هل تتوقع أن هذا ممكن خلال كم ساعة؟" }
            ],
            "activation_rules": [
                { "id": "ACT1", "when": "phq9.q9 >= 1", "then": "ASK_SAFETY_GATE_IMMEDIATELY" }
            ]
        },
        {
            "id": "GAD7_AR",
            "title": "GAD-7",
            "timeframe": "خلال الأسبوعين الماضيين",
            "items": [
                { "id": "GAD7_1", "key": "gad7.q1", "type": "SCALE_0_3", "answer_set": "SCALE_0_3_LAST_2_WEEKS", "text": "الشعور بالتوتر أو القلق أو الحذر" },
                { "id": "GAD7_2", "key": "gad7.q2", "type": "SCALE_0_3", "answer_set": "SCALE_0_3_LAST_2_WEEKS", "text": "عدم القدرة على التوقف أو التحكم في القلق" },
                { "id": "GAD7_3", "key": "gad7.q3", "type": "SCALE_0_3", "answer_set": "SCALE_0_3_LAST_2_WEEKS", "text": "القلق كثيرا بشأن الأشياء المختلفة" },
                { "id": "GAD7_4", "key": "gad7.q4", "type": "SCALE_0_3", "answer_set": "SCALE_0_3_LAST_2_WEEKS", "text": "صعوبة في الاسترخاء" },
                { "id": "GAD7_5", "key": "gad7.q5", "type": "SCALE_0_3", "answer_set": "SCALE_0_3_LAST_2_WEEKS", "text": "كونك مضطربا لدرجة أنه من الصعب الجلوس ساكنا" },
                { "id": "GAD7_6", "key": "gad7.q6", "type": "SCALE_0_3", "answer_set": "SCALE_0_3_LAST_2_WEEKS", "text": "أن تصبح منزعجا أو متهيجا بسهولة" },
                { "id": "GAD7_7", "key": "gad7.q7", "type": "SCALE_0_3", "answer_set": "SCALE_0_3_LAST_2_WEEKS", "text": "الشعور بالخوف كما لو أن شيئا فظيعا قد يحدث" },
                { "id": "GAD7_D", "key": "gad7.difficulty", "type": "DIFFICULTY_0_3", "answer_set": "DIFFICULTY_0_3", "text": "إذا قمت بفحص أي مشاكل ، فما مدى صعوبة هذه المشاكل التي جعلت عليك القيام بعملك ، والاهتمام بالأشياء في المنزل ، أو التعايش مع أشخاص آخرين؟" }
            ]
        },
        {
            "id": "TIME_BLOCK",
            "title": "Time / Duration",
            "items": [
                { "id": "T01", "key": "time.duration_days", "type": "SELECT", "answer_set": "DURATION_DAYS", "text": "من متى تقريبًا وأنت حاسس بهذا الشكل؟" },
                { "id": "T02", "key": "time.recurrent", "type": "YES_NO", "answer_set": "YES_NO", "text": "هل هذه الحالة تتكرر على فترات؟" }
            ]
        },
        {
            "id": "FREE_TEXT",
            "title": "شاركنا ما تشعر به",
            "items": [
                { "id": "FT01", "key": "freetext.feeling", "type": "TEXTAREA", "text": "كيف تشعر الآن؟ اكتب ما يدور في ذهنك بحرية... (اختياري)" }
            ]
        }
    ]
};
