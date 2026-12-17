/* Bilingual learning content. Each card keeps its two languages on the same page. */
window.germanBookGrammar = [
  [
    {
      arTitle: 'الفعل مكانه فين؟', deTitle: 'Das Verb im Aussagesatz',
      ar: 'في الجملة العادية، الفعل اللي اتصرّف مع الضمير بييجي في الخانة التانية. الخانة الأولى مش لازم تكون كلمة واحدة، ومش لازم تكون الفاعل.',
      de: 'Im Aussagesatz steht das konjugierte Verb an Position 2. An Position 1 kann das Subjekt oder zum Beispiel eine Zeitangabe stehen.',
      pairs: [['Ich **komme** aus Ägypten.', 'أنا من مصر.'], ['Am Montag **lerne** ich Deutsch.', 'يوم الاثنين بذاكر ألماني.']],
      prompt: 'رتّب، وابدأ بالمكان: in Kairo / ich / wohne.', answer: 'In Kairo wohne ich.', why: 'In Kairo كلها خانة واحدة. بعدها الفعل wohne في الخانة التانية.'
    },
    {
      arTitle: 'سؤال بيبدأ بكلمة استفهام', deTitle: 'Die W-Frage',
      ar: 'لو بتسأل عن معلومة، ابدأ بكلمة السؤال، وبعدها الفعل. Wo يعني فين، Woher يعني منين، وWie في سؤال الاسم معناها اسمك إيه.',
      de: 'In einer W-Frage steht zuerst das Fragewort, dann das konjugierte Verb. Mit „wo“ fragt man nach einem Ort, mit „woher“ nach der Herkunft.',
      pairs: [['Woher **kommst** du?', 'إنت منين؟'], ['Wie **heißen** Sie?', 'اسم حضرتك إيه؟']],
      prompt: 'هتسأل صاحبك ساكن فين. تبدأ بـ Wo ولا Woher؟', answer: 'Wo wohnst du?', why: 'Wo للمكان اللي هو ساكن فيه، وWoher للمكان اللي هو جاي منه.'
    },
    {
      arTitle: 'تصريف sein: أكون', deTitle: 'Das Verb sein',
      ar: 'sein فعل شاذ: احفظه مع الضمير. ich bin مع أنا، du bist مع إنت، وSie sind مع حضرتك. Sie بتبدأ بحرف كبير لما تكون للمخاطبة باحترام.',
      de: '„Sein“ ist unregelmäßig: ich bin, du bist, er/sie/es ist, wir sind, ihr seid, sie/Sie sind. Das höfliche „Sie“ schreibt man groß.',
      pairs: [['Ich **bin** 16 Jahre alt.', 'أنا عندي ١٦ سنة.'], ['**Sind** Sie aus Kairo?', 'حضرتك من القاهرة؟']],
      prompt: 'كمّل: Du ___ 16 Jahre alt. (bin / bist / ist)', answer: 'Du bist 16 Jahre alt.', why: 'مع du بنستخدم bist.'
    }
  ],
  [
    {
      arTitle: 'عيلتي ولا عيلتك؟', deTitle: 'mein, dein und Ihr',
      ar: 'اختار البداية حسب صاحب الحاجة: mein بتاعتي، dein بتاعتك، Ihr بتاعت حضرتك. بعد Das ist زوّد e مع الاسم المؤنث، وبعد Das sind زوّد e مع الجمع.',
      de: '„Mein“ gehört zu „ich“, „dein“ zu „du“, „Ihr“ zum höflichen „Sie“. Im Nominativ endet der Possessivartikel bei femininen Nomen und im Plural auf -e.',
      pairs: [['Das ist **mein** Bruder.', 'ده أخويا.'], ['Das ist **meine** Mutter.', 'دي أمي.'], ['Das sind **deine** Eltern.', 'دول والديك.']],
      prompt: 'كمّل: Das ist ___ Schwester. (mein / meine)', answer: 'Das ist meine Schwester.', why: 'Schwester مؤنث: die Schwester.'
    },
    {
      arTitle: 'نهاية الفعل مع الضمير', deTitle: 'Regelmäßige Verben im Präsens',
      ar: 'مع الفعل المنتظم شيل en من آخره، وركّب النهاية حسب الضمير. مثال wohnen: مع ich زوّد e، ومع du زوّد st، ومع er أو sie المفرد زوّد t، ومع wir أو sie الجمع رجّع en. haben شاذ: er hat.',
      de: 'Bei regelmäßigen Verben wie „wohnen“: ich wohne, du wohnst, er/sie wohnt, wir wohnen, ihr wohnt, sie/Sie wohnen. „Haben“ ist unregelmäßig: er hat.',
      pairs: [['Er **wohnt** in Kairo.', 'هو ساكن في القاهرة.'], ['Wir **wohnen** in Kairo.', 'إحنا ساكنين في القاهرة.']],
      prompt: 'كمّل: Meine Schwester ___ in Kairo. (wohne / wohnt / wohnen)', answer: 'Meine Schwester wohnt in Kairo.', why: 'أختي = هي. مع sie المفرد، wohnen تبقى wohnt.'
    },
    {
      arTitle: 'البلد الأصلية ولا مكان السكن؟', deTitle: 'aus oder in?',
      ar: 'لو بتقول إنت منين استخدم kommen aus. لو بتقول ساكن فين استخدم wohnen in. المقارنة دي للبلاد والمدن في الأمثلة.',
      de: 'Für die Herkunft sagt man „kommen aus“. Für den Wohnort sagt man „wohnen in“.',
      pairs: [['Sie kommt **aus** Ägypten.', 'هي من مصر.'], ['Sie wohnt **in** Berlin.', 'هي ساكنة في برلين.']],
      prompt: 'كمّل: Ich wohne ___ Kairo. (aus / in)', answer: 'Ich wohne in Kairo.', why: 'بتقول ساكن فين: wohnen in.'
    }
  ],
  [
    {
      arTitle: 'النكرة بعد Das ist', deTitle: 'ein, eine und der Plural',
      ar: 'بعد Das ist، المذكر والمحايد بياخدوا ein، والمؤنث بياخد eine. في الجمع النكرة مفيش ein أو eine. لكن لو بتنفي الجمع النكرة، استخدم keine.',
      de: 'Im Nominativ: ein für maskuline und neutrale Nomen, eine für feminine Nomen. Im Plural gibt es keinen unbestimmten Artikel. Der negative Pluralartikel ist keine.',
      pairs: [['Das ist **ein** Apfel.', 'دي تفاحة. اللفظ الألماني Apfel مذكر.'], ['Das ist **eine** Banane.', 'دي موزة.'], ['Das sind **Tomaten**.', 'دي طماطم.']],
      prompt: 'كمّل: Das ist ___ Ei. (ein / eine)', answer: 'Das ist ein Ei.', why: 'Ei اسم محايد: das Ei.'
    },
    {
      arTitle: 'عندي تفاحة أو معنديش', deTitle: 'haben und der Akkusativ',
      ar: 'الحاجة اللي عندك بعد haben مفعول به (Akkusativ). لو الاسم مذكر، ein تبقى einen وkein تبقى keinen. المؤنث والمحايد ما بيتغيروش هنا.',
      de: 'Das Objekt von „haben“ steht im Akkusativ. Nur beim Maskulinum ändern sich die Artikel: ein wird zu einen, kein wird zu keinen.',
      pairs: [['Ich habe **einen** Apfel.', 'عندي تفاحة.'], ['Ich habe **keinen** Apfel.', 'معنديش تفاحة.'], ['Ich habe **eine** Banane.', 'عندي موزة.']],
      prompt: 'كمّل: Ich habe ___ Apfel. (kein / keinen)، لو المعنى «معنديش تفاحة».', answer: 'Ich habe keinen Apfel.', why: 'Apfel مذكر، ومفعول به بعد haben.'
    },
    {
      arTitle: 'سؤال إجابته آه أو لأ', deTitle: 'Die Ja/Nein-Frage',
      ar: 'لو السؤال إجابته آه أو لأ، ابدأ بالفعل وبعده الفاعل. جرّب تبدّل ترتيب الفعل والفاعل في جملة عادية زي المثال.',
      de: 'In einer Ja/Nein-Frage steht das konjugierte Verb zuerst. Danach kommt normalerweise das Subjekt.',
      pairs: [['Du **hast** Salz.', 'عندك ملح.'], ['**Hast** du Salz?', 'عندك ملح؟'], ['**Trinken** Sie gern Tee?', 'حضرتك بتحب تشرب شاي؟']],
      prompt: 'حوّل لجملة سؤال: Du trinkst Wasser.', answer: 'Trinkst du Wasser?', why: 'قدّم الفعل trinkst عشان الإجابة آه أو لأ.'
    }
  ],
  [
    {
      arTitle: 'أدوات التعريف: der / die / das', deTitle: 'Der bestimmte Artikel',
      ar: 'في الصورة الأساسية (Nominativ)، الاسم المذكر بياخد der، والمؤنث die، والمحايد das. والجمع بياخد die مهما كان نوع المفرد. احفظ كل اسم بأداته.',
      de: 'Im Nominativ: der für maskuline Nomen, die für feminine Nomen, das für neutrale Nomen. Im Plural steht immer die.',
      pairs: [['**Der** Tisch ist groß.', 'الترابيزة كبيرة.'], ['**Die** Küche ist schön.', 'المطبخ حلو.'], ['**Das** Bad ist klein.', 'الحمّام صغير.'], ['**Die** Zimmer sind hell.', 'الأوض منوّرة.']],
      prompt: 'كمّل: ___ Bad ist klein. (der / die / das)', answer: 'Das Bad ist klein.', why: 'Bad اسم محايد. احفظها كلمة واحدة: das Bad.'
    },
    {
      arTitle: 'أنفي بـ nicht ولا kein؟', deTitle: 'nicht oder kein?',
      ar: 'لو بتنفي صفة زي صغير، حط nicht قبل الصفة. لو بتنفي وجود حاجة اسمها نكرة، بدّل ein أو eine بـ kein أو keine. أسماء زي Kaffee ممكن تيجي من غير أداة، ونفيها برضه بـ kein بصيغته المناسبة.',
      de: 'Ein Adjektiv verneint man mit „nicht“. Ein Nomen mit unbestimmtem Artikel oder ohne Artikel verneint man mit „kein“ in der passenden Form.',
      pairs: [['Das Bad ist **nicht** klein.', 'الحمّام مش صغير.'], ['Hier ist **kein** Bad.', 'مفيش حمّام هنا.'], ['Ich trinke **keinen** Kaffee.', 'أنا مابشربش قهوة.']],
      prompt: 'كمّل: Die Küche ist ___ groß. (nicht / keine)', answer: 'Die Küche ist nicht groß.', why: 'بتنفي الوصف groß، مش وجود المطبخ.'
    },
    {
      arTitle: 'أقول «عاجبني» إزاي؟', deTitle: 'Das Verb gefallen',
      ar: 'مع gefallen الحاجة اللي عاجباك هي الفاعل. لو حاجة واحدة استخدم gefällt، ولو أكتر استخدم gefallen. الشخص اللي الحاجة عجبته بياخد Dativ: mir يعني ليا، وdir يعني ليك.',
      de: 'Was gefällt, ist das Subjekt. Für ein Ding: gefällt. Für mehrere Dinge: gefallen. Die Person steht im Dativ, zum Beispiel mir oder dir.',
      pairs: [['Die Wohnung **gefällt mir**.', 'الشقة عاجباني.'], ['Die Zimmer **gefallen mir**.', 'الأوض عاجباني.']],
      prompt: 'كمّل: Die Küche ___ mir. (gefällt / gefallen)', answer: 'Die Küche gefällt mir.', why: 'المطبخ حاجة واحدة، فالفعل gefällt.'
    }
  ]
];

window.germanBookArabic = {
  terms: [
    ['الجملة الخبرية', 'der Aussagesatz', 'جملة بتقول معلومة. الفعل المتصرّف في الخانة التانية.'],
    ['الفاعل', 'das Subjekt', 'الشخص أو الحاجة اللي الفعل بيتصرّف على أساسها. ممكن يكون ضمير زي ich أو اسم زي die Küche.'],
    ['المفعول به', 'das Akkusativobjekt', 'في مثال «عندي تفاحة»، التفاحة هي الحاجة اللي عندي. بالألماني Apfel مذكر فبنقول einen Apfel.'],
    ['أداة الاسم', 'der Artikel', 'كلمة قبل الاسم زي der وdie وdas. احفظ الاسم بأداته، مش لوحده.']
  ],
  phrases: [
    ['أنا من مصر.', 'Ich komme aus Ägypten.'],
    ['ساكن فين؟', 'Wo wohnst du?'],
    ['ده أخويا.', 'Das ist mein Bruder.'],
    ['معنديش تفاحة.', 'Ich habe keinen Apfel.'],
    ['الشقة عاجباني.', 'Die Wohnung gefällt mir.']
  ]
};
