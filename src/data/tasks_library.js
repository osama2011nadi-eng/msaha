/**
 * Task Library - 120 Detailed Tasks
 * Updated version with steps, goals, and techniques
 * 
 * Categories:
 * - DEP: Depression / مزاج منخفض
 * - ANX: Anxiety / قلق
 * - STR: Stress/Burnout / ضغط وإرهاق
 * - ANG: Anger/Impulsivity / غضب واندفاع
 * 
 * Severity Levels:
 * - L: Light (0-3)
 * - M: Medium (4-6)
 * - H: High (7-10)
 */

export const tasksLibrary = {
    // ========================================
    // DEPRESSION (DEP) - مزاج منخفض
    // ========================================
    DEP: {
        L: [
            { id: 'DEP_L_01', title: 'نشاط ممتع 10 دقائق', steps: 'اختر نشاط بسيط ممتع → نفّذه الآن → قيّم المزاج قبل/بعد', goal: 'رفع المزاج بخطوة صغيرة', technique: 'CBT-BA', duration: 10, xp: 10 },
            { id: 'DEP_L_02', title: 'مشي خفيف + ضوء', steps: 'اطلع لضوء/شمس → مشي 10–12 دقيقة → تنفّس هادئ', goal: 'تنشيط جسدي سريع', technique: 'Behavioral', duration: 12, xp: 12 },
            { id: 'DEP_L_03', title: 'تواصل دافئ', steps: 'اختر شخص آمن → أرسل "كيفك؟" → لا تنتظر رد طويل', goal: 'تقليل العزلة', technique: 'Behavioral', duration: 3, xp: 10 },
            { id: 'DEP_L_04', title: 'إنجاز صغير جدًا', steps: 'اختر مهمة 1 (صحن/سرير/ترتيب زاوية) → نفّذ 5–8 دقائق → علّمها "تم"', goal: 'كسر الجمود', technique: 'CBT-BA', duration: 8, xp: 10 },
            { id: 'DEP_L_05', title: 'امتنان 3 نقاط', steps: 'اكتب 3 أشياء جيدة/مقبولة → سطر لكل شيء', goal: 'تعديل الانتباه', technique: 'Journaling', duration: 3, xp: 10 },
            { id: 'DEP_L_06', title: 'تعاطف مع الذات (جملة)', steps: 'اكتب جملة كأنك لصديق → اقرأها لنفسك', goal: 'تقليل جلد الذات', technique: 'CBT/Compassion', duration: 2, xp: 10 },
            { id: 'DEP_L_07', title: 'Soundscape تهدئة', steps: 'اختر صوت هادئ → استمع 5 دقائق → قيّم التوتر بعده', goal: 'تهدئة الجهاز العصبي', technique: 'Sleep/Relax', duration: 5, xp: 10 },
            { id: 'DEP_L_08', title: 'ترتيب 5 دقائق', steps: 'اختر سطح واحد → رتّبه → توقف', goal: 'استعادة إحساس السيطرة', technique: 'Behavioral', duration: 5, xp: 10 },
            { id: 'DEP_L_09', title: '"قائمة نجاحات"', steps: 'اكتب 5 أشياء سويتها اليوم (حتى لو بسيطة)', goal: 'تصحيح "تصفير الإنجاز"', technique: 'CBT', duration: 4, xp: 10 },
            { id: 'DEP_L_10', title: 'جملة اليوم الواقعية', steps: '"اليوم صعب… وسأعمل خطوة واحدة" → اختر الخطوة', goal: 'توجيه لطاقة تنفيذ', technique: 'ACT-style', duration: 2, xp: 10 }
        ],
        M: [
            { id: 'DEP_M_01', title: 'جدولة نشاطين (ممتع + إنجاز)', steps: 'اختر نشاط ممتع + إنجاز صغير → حدّد وقت اليوم/بكرة', goal: 'رفع المزاج عبر سلوك', technique: 'CBT-BA', duration: 6, xp: 15 },
            { id: 'DEP_M_02', title: 'سجل أفكار مختصر', steps: 'موقف → فكرة تلقائية → شعور → بديل متوازن', goal: 'تقليل التفكير السلبي', technique: 'CBT', duration: 5, xp: 15 },
            { id: 'DEP_M_03', title: '"دليل مع/ضد"', steps: 'اكتب دليل يؤيد الفكرة (سطر) → دليل ضدها (سطر) → بديل', goal: 'تخفيف اليأس/التهويل', technique: 'CBT', duration: 4, xp: 15 },
            { id: 'DEP_M_04', title: 'قيمة اليوم + فعل صغير', steps: 'اختر قيمة (عائلة/صحة/تعلم…) → فعل 10 دقائق يخدمها', goal: 'معنى + حركة', technique: 'ACT', duration: 6, xp: 15 },
            { id: 'DEP_M_05', title: 'خطوة اجتماعية صغيرة', steps: 'لقاء قصير/مشي مع شخص/مكالمة 5–10 دقائق', goal: 'دعم اجتماعي', technique: 'Behavioral', duration: 10, xp: 15 },
            { id: 'DEP_M_06', title: 'أساسيات الجسد', steps: 'ماء → وجبة بسيطة → دش/تنظيف خفيف', goal: 'إعادة ضبط بيولوجي', technique: 'Behavioral', duration: 8, xp: 15 },
            { id: 'DEP_M_07', title: 'تقسيم مهمة كبيرة', steps: 'مهمة كبيرة → قسّمها 3 أجزاء 10 دقائق → نفّذ جزء واحد', goal: 'منع الشلل', technique: 'PST-lite', duration: 6, xp: 15 },
            { id: 'DEP_M_08', title: 'مؤقت 25 دقيقة', steps: '25 دقيقة عمل → 5 راحة → مرة واحدة فقط', goal: 'استعادة التركيز', technique: 'Habit/Focus', duration: 30, xp: 15 },
            { id: 'DEP_M_09', title: 'روتين نوم (إغلاق)', steps: 'إطفاء شاشات → تهدئة/صوت → نفس بطيء', goal: 'تحسين نوم/طاقة', technique: 'Sleep', duration: 10, xp: 15 },
            { id: 'DEP_M_10', title: 'خطة أمان خفيفة', steps: '3 أشياء تهدئك + 2 أشخاص + مكان هادئ', goal: 'دعم ذاتي عند التدهور', technique: 'Safety', duration: 5, xp: 15 }
        ],
        H: [
            { id: 'DEP_H_01', title: '"خطوة 2 دقيقة"', steps: 'ماء/فتح شباك/جلوس على كرسي', goal: 'كسر التجمد', technique: 'Behavioral', duration: 2, xp: 20 },
            { id: 'DEP_H_02', title: 'تهدئة فورية 90 ثانية', steps: 'زفير أطول من شهيق × 6 → تأريض سريع', goal: 'خفض الشدة', technique: 'DBT-Calm', duration: 2, xp: 20 },
            { id: 'DEP_H_03', title: 'تقليل التوقعات (3 ضروريات)', steps: 'اكتب 3 ضروريات فقط اليوم', goal: 'منع الانهيار', technique: 'PST-lite', duration: 4, xp: 20 },
            { id: 'DEP_H_04', title: 'تواصل دعم مباشر', steps: 'شخص آمن/مختص → رسالة "أحتاج دعم"', goal: 'عدم العزلة وقت الشدة', technique: 'Support', duration: 3, xp: 20 },
            { id: 'DEP_H_05', title: 'BA مستوى صغير جدًا', steps: '"تحرك من السرير → ضوء → غسل وجه" كهدف واحد', goal: 'إعادة حركة', technique: 'CBT-BA', duration: 5, xp: 20 },
            { id: 'DEP_H_06', title: 'وجبة إنقاذ بسيطة', steps: 'شيء سهل (لبن/موز/شوربة)', goal: 'طاقة أساسية', technique: 'Behavioral', duration: 5, xp: 20 },
            { id: 'DEP_H_07', title: 'نوم/تهدئة قبل النوم', steps: 'صوت هادئ + تنفّس + إطفاء إضاءة قوية', goal: 'حماية النوم', technique: 'Sleep', duration: 10, xp: 20 },
            { id: 'DEP_H_08', title: 'منع قرار كبير اليوم', steps: '"لا قرارات مصيرية اليوم"', goal: 'تقليل الندم/الاندفاع', technique: 'DBT-Safety', duration: 1, xp: 20 },
            { id: 'DEP_H_09', title: 'تعاطف طوارئ', steps: '"أنا أمر بوقت صعب" + "سأفعل خطوة واحدة"', goal: 'تقليل جلد الذات', technique: 'Compassion', duration: 2, xp: 20 },
            { id: 'DEP_H_10', title: 'تصعيد أمان (إذا خطر)', steps: 'إذا في إيذاء/خطر → دعم فوري/طوارئ', goal: 'سلامة', technique: 'Safety', duration: 1, xp: 20, escalate: true }
        ]
    },

    // ========================================
    // ANXIETY (ANX) - قلق
    // ========================================
    ANX: {
        L: [
            { id: 'ANX_L_01', title: 'تنفّس 1 دقيقة', steps: '4 شهيق / 6 زفير × 6', goal: 'تهدئة سريعة', technique: 'Breathing', duration: 1, xp: 10 },
            { id: 'ANX_L_02', title: 'يقظة 3 دقائق', steps: 'لاحظ النفس → لاحظ جسدك → ارجع للنفس', goal: 'تقليل اجترار', technique: 'Mindfulness', duration: 3, xp: 10 },
            { id: 'ANX_L_03', title: '"وقت قلق"', steps: 'حدّد 10 دقائق قلق لاحقًا → الآن ارجع للمهمة', goal: 'السيطرة على الانشغال', technique: 'CBT', duration: 2, xp: 10 },
            { id: 'ANX_L_04', title: 'سجل فكرة واحدة', steps: 'فكرة → شعور → بديل متوازن', goal: 'تخفيف تهويل', technique: 'CBT', duration: 4, xp: 10 },
            { id: 'ANX_L_05', title: 'خطوة سيطرة واحدة', steps: '"شيء واحد أتحكم فيه الآن" → افعله', goal: 'تقليل العجز', technique: 'Behavioral', duration: 3, xp: 10 },
            { id: 'ANX_L_06', title: 'وقف الطمأنة 24 ساعة', steps: 'لا بحث/لا سؤال تطمين → بديل: تنفّس/كتابة', goal: 'قطع دورة القلق', technique: 'CBT', duration: 2, xp: 10 },
            { id: 'ANX_L_07', title: 'حركة 8 دقائق', steps: 'مشي/تمدد', goal: 'تفريغ توتر', technique: 'Behavioral', duration: 8, xp: 10 },
            { id: 'ANX_L_08', title: 'تنظيم مساحة صغيرة', steps: 'رتب زاوية واحدة', goal: 'هدوء بصري', technique: 'Behavioral', duration: 5, xp: 10 },
            { id: 'ANX_L_09', title: 'تقليل كافيين اليوم', steps: 'لا كافيين بعد العصر', goal: 'تقليل استثارة', technique: 'Lifestyle', duration: 1, xp: 10 },
            { id: 'ANX_L_10', title: 'قياس قبل/بعد', steps: 'قيّم القلق 0–10 قبل وبعد مهمة', goal: 'ملاحظة التحسن', technique: 'Tracking', duration: 1, xp: 10 }
        ],
        M: [
            { id: 'ANX_M_01', title: 'زر تهدئة 2 دقيقة', steps: 'تنفّس + تأريض 5-4-3-2-1', goal: 'خفض الشدة', technique: 'DBT-Calm', duration: 2, xp: 15 },
            { id: 'ANX_M_02', title: 'إعادة بناء معرفي سريعة', steps: 'أسوأ توقع → احتمال واقعي → خطة لو حصل', goal: 'تقليل الكارثية', technique: 'CBT', duration: 5, xp: 15 },
            { id: 'ANX_M_03', title: '"عقلي يقول…"', steps: 'اكتب "عقلي يقول…" بدل "هذا واقع"', goal: 'فك اندماج', technique: 'ACT', duration: 4, xp: 15 },
            { id: 'ANX_M_04', title: 'تعرّض صغير 5 دقائق', steps: 'خطوة واحدة نحو ما تتجنبه', goal: 'كسر التجنب', technique: 'CBT-Exposure', duration: 5, xp: 15 },
            { id: 'ANX_M_05', title: 'حل مشكلة مصغّر', steps: 'مشكلة → 3 حلول → اختر 1', goal: 'تحويل القلق لفعل', technique: 'PST', duration: 6, xp: 15 },
            { id: 'ANX_M_06', title: 'حدود أخبار', steps: 'مرتين فقط يوميًا', goal: 'تقليل التحفيز', technique: 'Lifestyle', duration: 2, xp: 15 },
            { id: 'ANX_M_07', title: 'تفريغ 4 دقائق ثم "خطوة"', steps: 'اكتب بلا توقف → اختر خطوة صغيرة', goal: 'تصفية ذهن', technique: 'Journaling', duration: 5, xp: 15 },
            { id: 'ANX_M_08', title: 'شد/إرخاء عضلي', steps: 'شد 5 ثواني / إرخاء 10 × 5 مجموعات', goal: 'تهدئة جسد', technique: 'Relax', duration: 5, xp: 15 },
            { id: 'ANX_M_09', title: 'خطة إذا/فإن', steps: 'إذا ارتفع القلق → (تنفّس + مشي + رسالة دعم)', goal: 'جاهزية', technique: 'Planning', duration: 3, xp: 15 },
            { id: 'ANX_M_10', title: 'روتين نوم قلق الليل', steps: 'إغلاق + صوتيات + تنفّس', goal: 'تقليل أرق', technique: 'Sleep', duration: 8, xp: 15 }
        ],
        H: [
            { id: 'ANX_H_01', title: 'تهدئة فورية (Panic-style)', steps: 'زفير طويل + تأريض', goal: 'منع التصاعد', technique: 'DBT-Calm', duration: 2, xp: 20 },
            { id: 'ANX_H_02', title: 'تسمية الموجة', steps: '"هذه موجة قلق وستهبط"', goal: 'تقليل الرعب', technique: 'ACT/DBT', duration: 1, xp: 20 },
            { id: 'ANX_H_03', title: 'منع ردود 20 دقيقة', steps: 'لا رسائل/لا قرارات', goal: 'تقليل اندفاع', technique: 'DBT', duration: 1, xp: 20 },
            { id: 'ANX_H_04', title: 'تهدئة حسّية', steps: 'ماء بارد/كمادة باردة/رائحة', goal: 'تهدئة فسيولوجية', technique: 'DBT', duration: 3, xp: 20 },
            { id: 'ANX_H_05', title: 'قبول قصير + فعل صغير', steps: 'اسمح للشعور + فعل 2–5 دقائق', goal: 'كسر الشلل', technique: 'ACT', duration: 5, xp: 20 },
            { id: 'ANX_H_06', title: 'غرفة هادئة + إطفاء إشعارات', steps: 'تقليل محفزات', goal: 'خفض الحمل', technique: 'Environment', duration: 2, xp: 20 },
            { id: 'ANX_H_07', title: 'تواصل "شخص واحد"', steps: 'رسالة قصيرة/اتصال', goal: 'دعم', technique: 'Support', duration: 2, xp: 20 },
            { id: 'ANX_H_08', title: '"ما أعرفه يقينًا"', steps: 'سطرين حقائق فقط', goal: 'تثبيت واقع', technique: 'CBT', duration: 2, xp: 20 },
            { id: 'ANX_H_09', title: 'مشي بطيء 5 دقائق', steps: 'حركة بدون إجهاد', goal: 'تفريغ', technique: 'Behavioral', duration: 5, xp: 20 },
            { id: 'ANX_H_10', title: 'إذا تكرر يوميًا', steps: 'توجيه لمختص/خطة علاج', goal: 'استدامة', technique: 'Escalation', duration: 1, xp: 20, escalate: true }
        ]
    },

    // ========================================
    // STRESS/BURNOUT (STR) - ضغط وإرهاق
    // ========================================
    STR: {
        L: [
            { id: 'STR_L_01', title: 'استراحة 5 دقائق مجدولة', steps: 'كل ساعتين "وقف" 5 دقائق', goal: 'منع التراكم', technique: 'Habit', duration: 5, xp: 10 },
            { id: 'STR_L_02', title: 'تنفّس 1 دقيقة', steps: 'تنفس بطيء منظم', goal: 'تهدئة سريعة', technique: 'Breathing', duration: 1, xp: 10 },
            { id: 'STR_L_03', title: '3 أولويات', steps: 'اكتب 3 فقط', goal: 'تقليل التشتيت', technique: 'Planning', duration: 3, xp: 10 },
            { id: 'STR_L_04', title: 'حد واحد اليوم', steps: 'قل "لا" لشيء واحد', goal: 'حماية طاقة', technique: 'Boundaries', duration: 2, xp: 10 },
            { id: 'STR_L_05', title: 'مشي 10 دقائق', steps: 'مشي خفيف', goal: 'تفريغ ضغط', technique: 'Behavioral', duration: 10, xp: 10 },
            { id: 'STR_L_06', title: 'ماء + وجبة منتظمة', steps: 'ماء + وجبة', goal: 'دعم جسدي', technique: 'Lifestyle', duration: 2, xp: 10 },
            { id: 'STR_L_07', title: 'Soundscape 5 دقائق', steps: 'صوت هادئ 5 دقائق', goal: 'تهدئة', technique: 'Relax', duration: 5, xp: 10 },
            { id: 'STR_L_08', title: 'تفريغ قائمة ثم اختيار 1', steps: 'اكتب كل شيء → اختر 1', goal: 'تقليل ازدحام', technique: 'CBT', duration: 4, xp: 10 },
            { id: 'STR_L_09', title: 'إغلاق اليوم 3 دقائق', steps: 'تنظيم سريع لليوم التالي', goal: 'نوم أفضل', technique: 'Routine', duration: 3, xp: 10 },
            { id: 'STR_L_10', title: 'إنجاز + شيء جيد', steps: 'اكتب إنجاز + شيء جيد', goal: 'إعادة توازن', technique: 'Journaling', duration: 3, xp: 10 }
        ],
        M: [
            { id: 'STR_M_01', title: 'تهدئة قبل أي قرار', steps: 'تنفس 2 دقيقة قبل قرار', goal: 'منع قرارات تحت ضغط', technique: 'DBT-Calm', duration: 2, xp: 15 },
            { id: 'STR_M_02', title: 'PST: مشكلة واحدة', steps: 'مشكلة → 3 حلول → اختر حل → خطوة', goal: 'حل عملي', technique: 'PST', duration: 8, xp: 15 },
            { id: 'STR_M_03', title: 'كتلتين تركيز 25 دقيقة', steps: '25 عمل + 5 راحة × 2', goal: 'إعادة إنتاجية بدون إنهاك', technique: 'Focus', duration: 60, xp: 15 },
            { id: 'STR_M_04', title: 'قائمة طاقة (يشحن/يستنزف)', steps: 'اكتب ما يشحن/يستنزف → قلل واحد', goal: 'تعديل سلوكيات استنزاف', technique: 'ACT-style', duration: 6, xp: 15 },
            { id: 'STR_M_05', title: 'روتين نوم 30 دقيقة', steps: 'روتين مسائي ثابت', goal: 'حماية تعافي', technique: 'Sleep', duration: 10, xp: 15 },
            { id: 'STR_M_06', title: 'قيمة + فعل صغير', steps: 'قيمة + فعل 10 دقائق', goal: 'تقليل "اللا معنى"', technique: 'ACT', duration: 6, xp: 15 },
            { id: 'STR_M_07', title: 'طلب مساعدة محدد', steps: 'اطلب مساعدة في مهمة واحدة', goal: 'تخفيف الحمل', technique: 'Support', duration: 3, xp: 15 },
            { id: 'STR_M_08', title: 'قطع كافيين متأخر', steps: 'لا كافيين بعد 4 مساءً', goal: 'نوم أحسن', technique: 'Lifestyle', duration: 1, xp: 15 },
            { id: 'STR_M_09', title: 'نافذة إشعارات مرتين', steps: 'فحص إشعارات مرتين فقط', goal: 'تقليل التشتيت', technique: 'Boundaries', duration: 2, xp: 15 },
            { id: 'STR_M_10', title: 'نشاط إنجاز صغير', steps: 'مهمة صغيرة قابلة للإنجاز', goal: 'إحساس سيطرة', technique: 'CBT-BA', duration: 10, xp: 15 }
        ],
        H: [
            { id: 'STR_H_01', title: 'إيقاف نزيف 24–48 ساعة', steps: 'أوقف غير الضروري مؤقتًا', goal: 'حماية طاقة', technique: 'Boundaries', duration: 3, xp: 20 },
            { id: 'STR_H_02', title: 'تهدئة جسدية 2 دقيقة', steps: 'تنفس + تأريض', goal: 'خفض الشدة', technique: 'DBT-Calm', duration: 2, xp: 20 },
            { id: 'STR_H_03', title: '3 أساسيات فقط', steps: 'نوم/غذاء/مهمة واحدة', goal: 'بقاء', technique: 'Triage', duration: 3, xp: 20 },
            { id: 'STR_H_04', title: 'PST: أكبر مشكلة واحدة فقط', steps: 'اختر أكبر مشكلة → حلها فقط', goal: 'منع تشتيت', technique: 'PST', duration: 10, xp: 20 },
            { id: 'STR_H_05', title: 'ساعة بدون شاشة + صوتيات', steps: 'ساعة راحة كاملة', goal: 'تعافي عصبي', technique: 'Recovery', duration: 60, xp: 20 },
            { id: 'STR_H_06', title: 'حدود صارمة مساءً', steps: 'لا عمل/رسائل بعد X', goal: 'حماية نوم', technique: 'Boundaries', duration: 2, xp: 20 },
            { id: 'STR_H_07', title: 'دعم عملي (تفويض مهمة)', steps: 'فوّض مهمة واحدة', goal: 'تقليل الحمل', technique: 'Support', duration: 5, xp: 20 },
            { id: 'STR_H_08', title: 'تفريغ 5 دقائق ثم خطوة', steps: 'اكتب بلا توقف → خطوة واحدة', goal: 'تنظيم', technique: 'Journaling', duration: 6, xp: 20 },
            { id: 'STR_H_09', title: 'تثبيت وقت استيقاظ 7 أيام', steps: 'نفس وقت الاستيقاظ يوميًا', goal: 'إعادة ضبط', technique: 'Sleep', duration: 2, xp: 20 },
            { id: 'STR_H_10', title: 'إذا مستمر أسابيع', steps: 'توجيه لمختص/تقييم احتراق', goal: 'مختص/تقييم احتراق', technique: 'Escalation', duration: 1, xp: 20, escalate: true }
        ]
    },

    // ========================================
    // ANGER/IMPULSIVITY (ANG) - غضب واندفاع
    // ========================================
    ANG: {
        L: [
            { id: 'ANG_L_01', title: 'STOP 10 ثواني', steps: 'توقف → نفس → لاحظ → اختر رد', goal: 'منع اندفاع', technique: 'DBT', duration: 1, xp: 10 },
            { id: 'ANG_L_02', title: 'تنفّس 60 ثانية', steps: 'تنفس بطيء 60 ثانية', goal: 'خفض حرارة', technique: 'Breathing', duration: 1, xp: 10 },
            { id: 'ANG_L_03', title: 'تسمية الانفعال', steps: '"أنا غاضب لأن…" سطر واحد', goal: 'وضوح', technique: 'DBT', duration: 2, xp: 10 },
            { id: 'ANG_L_04', title: 'قيمة العلاقة', steps: 'أي قيمة تريد تمثلها؟', goal: 'توجيه السلوك', technique: 'ACT', duration: 3, xp: 10 },
            { id: 'ANG_L_05', title: 'اكتب الرسالة ولا ترسل', steps: 'اكتب → انتظر 20 دقيقة', goal: 'منع ضرر', technique: 'CBT/DBT', duration: 3, xp: 10 },
            { id: 'ANG_L_06', title: 'حركة تفريغ 5 دقائق', steps: 'مشي/تمدد سريع', goal: 'تفريغ جسدي', technique: 'Behavioral', duration: 5, xp: 10 },
            { id: 'ANG_L_07', title: 'تفسير بديل (سطرين)', steps: 'هل في تفسير آخر؟', goal: 'تقليل سوء فهم', technique: 'CBT', duration: 3, xp: 10 },
            { id: 'ANG_L_08', title: 'صوتيات تهدئة', steps: 'صوت هادئ 5 دقائق', goal: 'تهدئة', technique: 'Relax', duration: 5, xp: 10 },
            { id: 'ANG_L_09', title: 'حد واحد واضح', steps: 'ما الحد الذي أحتاجه؟', goal: 'تقليل احتكاك', technique: 'Boundaries', duration: 4, xp: 10 },
            { id: 'ANG_L_10', title: 'إصلاح بسيط', steps: 'اعتذار/توضيح قصير', goal: 'حماية العلاقة', technique: 'Repair', duration: 3, xp: 10 }
        ],
        M: [
            { id: 'ANG_M_01', title: 'تهدئة 2 دقيقة قبل تواصل', steps: 'تنفس قبل أي رد', goal: 'منع تصعيد', technique: 'DBT-Calm', duration: 2, xp: 15 },
            { id: 'ANG_M_02', title: 'سلسلة سريعة', steps: 'حدث→فكرة→شعور→اندفاع→نتيجة', goal: 'فهم النمط', technique: 'DBT', duration: 5, xp: 15 },
            { id: 'ANG_M_03', title: 'عكس الدافع', steps: 'إذا بدك تصرخ → اخفض صوتك/انسحب', goal: 'قطع الدائرة', technique: 'DBT', duration: 3, xp: 15 },
            { id: 'ANG_M_04', title: 'دليل/بديل', steps: 'دليل مع/ضد → بديل', goal: 'تقليل غضب مبني على تفسير', technique: 'CBT', duration: 5, xp: 15 },
            { id: 'ANG_M_05', title: 'تواصل حازم "أنا أشعر/أحتاج"', steps: '"أنا أشعر… وأحتاج…"', goal: 'طلب بدون هجوم', technique: 'PST/Comm', duration: 5, xp: 15 },
            { id: 'ANG_M_06', title: 'Timeout 15–30 دقيقة', steps: 'انسحاب مؤقت باتفاق', goal: 'تبريد', technique: 'DBT', duration: 1, xp: 15 },
            { id: 'ANG_M_07', title: 'PST للخلاف العملي', steps: '3 حلول → اختر حل', goal: 'حل بدل صراع', technique: 'PST', duration: 10, xp: 15 },
            { id: 'ANG_M_08', title: 'HALT فحص', steps: 'جوع/تعب/وحدة/توتر؟', goal: 'منع انفجار', technique: 'Lifestyle', duration: 2, xp: 15 },
            { id: 'ANG_M_09', title: 'تعاطف بعد الغضب', steps: 'تعاطف مع الذات', goal: 'منع جلد الذات', technique: 'Compassion', duration: 3, xp: 15 },
            { id: 'ANG_M_10', title: 'خطة إذا/فإن للغضب', steps: 'إذا غضبت → (ابتعد + تنفس + ارجع)', goal: 'جاهزية', technique: 'Planning', duration: 3, xp: 15 }
        ],
        H: [
            { id: 'ANG_H_01', title: 'أمان أولًا (ابتعد فورًا)', steps: 'ابتعد عن الموقف فورًا', goal: 'منع أذى', technique: 'Safety', duration: 1, xp: 20 },
            { id: 'ANG_H_02', title: 'تبريد حسّي (ماء بارد/كمادة)', steps: 'ماء بارد/كمادة باردة', goal: 'خفض حرارة جسد', technique: 'DBT', duration: 3, xp: 20 },
            { id: 'ANG_H_03', title: 'منع رسائل/قرارات 60 دقيقة', steps: 'لا تواصل 60 دقيقة', goal: 'منع ندم', technique: 'Safety', duration: 1, xp: 20 },
            { id: 'ANG_H_04', title: 'تواصل دعم فوري', steps: 'اتصل بشخص داعم', goal: 'احتواء', technique: 'Support', duration: 2, xp: 20 },
            { id: 'ANG_H_05', title: 'تفريغ آمن (مشي/تمدد)', steps: 'مشي سريع/تمارين 10 دقائق', goal: 'تفريغ جسدي', technique: 'Behavioral', duration: 10, xp: 20 },
            { id: 'ANG_H_06', title: 'إعادة تفسير بعد الهدوء', steps: 'CBT بعد انخفاض الشدة', goal: 'معالجة السبب', technique: 'CBT', duration: 5, xp: 20 },
            { id: 'ANG_H_07', title: 'لا مناقشة قبل نزول الشدة <4/10', steps: 'لا حل قبل الهدوء', goal: 'منع التصعيد', technique: 'Rule', duration: 1, xp: 20 },
            { id: 'ANG_H_08', title: 'PST لاحقًا فقط', steps: 'حل المشكلة بعد الهدوء', goal: 'حل بعد الهدوء', technique: 'PST', duration: 1, xp: 20 },
            { id: 'ANG_H_09', title: 'نوم/أكل أولًا', steps: 'معالجة HALT', goal: 'تقليل هشاشة', technique: 'Lifestyle', duration: 10, xp: 20 },
            { id: 'ANG_H_10', title: 'إذا فيه خطر عنف', steps: 'مساعدة فورية/مختص', goal: 'مساعدة فورية/مختص', technique: 'Escalation', duration: 1, xp: 20, escalate: true }
        ]
    }
};

/**
 * Get tasks for a specific category and severity
 * @param {string} category - DEP, ANX, STR, or ANG
 * @param {string} severity - L, M, or H
 * @returns {Array} Array of tasks
 */
export const getTasksByCategory = (category, severity) => {
    return tasksLibrary[category]?.[severity] || [];
};

/**
 * Get a random task from a specific category and severity
 * @param {string} category - DEP, ANX, STR, or ANG
 * @param {string} severity - L, M, or H
 * @param {Set} usedIds - IDs already used (to avoid duplicates)
 * @returns {Object|null} A task object or null
 */
export const getRandomTask = (category, severity, usedIds = new Set()) => {
    const tasks = getTasksByCategory(category, severity);
    const available = tasks.filter(t => !usedIds.has(t.id));
    if (available.length === 0) return null;
    return available[Math.floor(Math.random() * available.length)];
};

/**
 * Determine severity level from score
 * @param {number} score - PHQ-9 or GAD-7 score
 * @returns {string} L, M, or H
 */
export const getSeverityFromScore = (score) => {
    if (score <= 3) return 'L';
    if (score <= 6) return 'M';
    return 'H';
};

export default tasksLibrary;
