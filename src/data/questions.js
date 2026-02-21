export const questions = [
    {
        id: 'q1_feeling',
        type: 'select',
        question: 'كيف تصف شعورك العام هذه الأيام؟',
        options: [
            { value: 'heavy', label: 'مثقل جدًا' },
            { value: 'tired', label: 'متعب' },
            { value: 'foggy', label: 'ضبابي / مش واضح' },
            { value: 'stable', label: 'مستقر نسبيًا' },
            { value: 'good', label: 'جيد' },
            { value: 'idk', label: 'لا أعرف' }
        ]
    },
    {
        id: 'q2_energy',
        type: 'select',
        question: 'مستوى طاقتك اليوم؟',
        options: [
            { value: 'very_low', label: 'منخفض جدًا' },
            { value: 'low', label: 'منخفض' },
            { value: 'medium', label: 'متوسط' },
            { value: 'good', label: 'جيد' },
            { value: 'fluctuating', label: 'متقلب' }
        ]
    },
    {
        id: 'q3_pressure',
        type: 'select',
        question: 'ما أكثر شيء يضغط عليك حاليًا؟',
        options: [
            { value: 'internal', label: 'نفسي / داخلي' },
            { value: 'work', label: 'عمل / دراسة' },
            { value: 'relationships', label: 'علاقات' },
            { value: 'responsibilities', label: 'مسؤوليات' },
            { value: 'idk', label: 'لا أعرف بالضبط' }
        ]
    },
    {
        id: 'q4_behind',
        type: 'select',
        question: 'هل تشعر أنك متأخر أو مقصّر؟',
        options: [
            { value: 'strong_yes', label: 'نعم بشكل قوي' },
            { value: 'sometimes', label: 'أحيانًا' },
            { value: 'no', label: 'لا' },
            { value: 'idk', label: 'لا أعرف' }
        ]
    },
    {
        id: 'q5_tasks',
        type: 'select',
        question: 'كيف علاقتك مع المهام اليومية؟',
        options: [
            { value: 'avoid', label: 'أتجنبها' },
            { value: 'start_stop', label: 'أبدأ ولا أكمّل' },
            { value: 'minimum', label: 'أؤدي الحد الأدنى' },
            { value: 'normal', label: 'أتعامل معها طبيعيًا' }
        ]
    },
    {
        id: 'q6_coping',
        type: 'select',
        question: 'عندما تشعر بالضغط، ماذا تفعل غالبًا؟',
        options: [
            { value: 'withdraw', label: 'أنسحب' },
            { value: 'force', label: 'أُجبر نفسي' },
            { value: 'distract', label: 'أشتت نفسي' },
            { value: 'stop', label: 'أتوقف تمامًا' },
            { value: 'idk', label: 'لا أعرف' }
        ]
    },
    {
        id: 'q7_hanging',
        type: 'select',
        question: 'هل تشعر أن هناك شيء “معلّق” داخلك؟',
        options: [
            { value: 'clear_yes', label: 'نعم وبشكل واضح' },
            { value: 'vague_yes', label: 'نعم لكن غير محدد' },
            { value: 'maybe', label: 'ربما' },
            { value: 'no', label: 'لا' }
        ]
    },
    {
        id: 'q8_need',
        type: 'select',
        question: 'هل تحتاج الآن أكثر إلى:',
        options: [
            { value: 'rest', label: 'راحة' },
            { value: 'organize', label: 'تنظيم' },
            { value: 'push', label: 'دفع بسيط' },
            { value: 'clarity', label: 'وضوح' },
            { value: 'idk', label: 'لا أعرف' }
        ]
    },
    {
        id: 'q9_sleep',
        type: 'select',
        question: 'كيف نومك مؤخرًا؟',
        options: [
            { value: 'very_bad', label: 'سيئ جدًا' },
            { value: 'irregular', label: 'غير منتظم' },
            { value: 'ok', label: 'مقبول' },
            { value: 'good', label: 'جيد' }
        ]
    },
    {
        id: 'q10_commitment',
        type: 'select',
        question: 'هل تشعر أنك قادر على الالتزام بخطوات يومية؟',
        options: [
            { value: 'no', label: 'لا' },
            { value: 'small_only', label: 'خطوات صغيرة فقط' },
            { value: 'maybe', label: 'ربما' },
            { value: 'yes', label: 'نعم' }
        ]
    },
    {
        id: 'free_text',
        type: 'text',
        question: 'سؤال التفريغ: اكتب أي شيء يدور في بالك الآن.',
        placeholder: 'لا تحاول ترتيبه. لا تحاول تحسينه. (إجباري)',
        isTextArea: true
    }
];
