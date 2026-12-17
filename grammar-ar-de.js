/* Bilingual learning content. Each card keeps its two languages on the same page. */
window.germanBookGrammar = [
  [
    {
      "arTitle": "الفعل مكانه فين؟",
      "deTitle": "Das Verb steht an Position 2",
      "ar": "الجملة الألمانية زي صف فيه خانات. الفعل بيقف في الخانة التانية، مش الأولى. يعني: كلمة واحدة في الأول، وبعدها الفعل، وبعدها الباقي. مثال: Ich komme aus Ägypten. أول خانة فيها Ich، وتاني خانة فيها komme.",
      "de": "Das Verb steht an Position 2: Ich **komme** aus Ägypten.",
      "pairs": [
        [
          "Ich **komme** aus Ägypten.",
          "أنا من مصر."
        ],
        [
          "Am Montag **lerne** ich Deutsch.",
          "يوم الاثنين بذاكر ألماني."
        ]
      ],
      "prompt": "رتّب، وابدأ بالمكان: in Kairo / ich / wohne.",
      "answer": "In Kairo wohne ich.",
      "why": "In Kairo كلها في الخانة الأولى، فالفعل wohne بييجي بعدها على طول في الخانة التانية، وich بيقف في الآخر."
    },
    {
      "arTitle": "سؤال بيبدأ بكلمة استفهام",
      "deTitle": "Fragewort zuerst, dann das Verb",
      "ar": "لو بتسأل عن معلومة، ابدأ بكلمة السؤال، وبعدها الفعل على طول. Wo معناها «فين»، Woher معناها «منين»، Wie معناها «إزاي»، وفي سؤال الاسم معناها «إيه». مثال: Woher kommst du؟ Woher الأول، وkommst بعدها.",
      "de": "Fragewort zuerst, dann das Verb: Woher **kommst** du?",
      "pairs": [
        [
          "Woher **kommst** du?",
          "إنت منين؟"
        ],
        [
          "Wie **heißen** Sie?",
          "اسم حضرتك إيه؟"
        ]
      ],
      "prompt": "هتسأل صاحبك ساكن فين. تبدأ بـ Wo ولا Woher؟",
      "answer": "Wo wohnst du?",
      "why": "Wo للمكان اللي هو ساكن فيه. Woher للمكان اللي هو جاي منه."
    },
    {
      "arTitle": "sein: فعل «يكون»",
      "deTitle": "Das Verb sein",
      "ar": "sein معناها «يكون»، وبتيجي في جمل كتير: أنا اسمي، أنا من، أنا عندي كام سنة. تصريفها مش على القاعدة، فاحفظها زي ما هي: ich bin، du bist، er/sie ist، wir sind، ihr seid، sie/Sie sind. واكتب Sie بحرف كبير لما تكون بتكلم حد باحترام.",
      "de": "sein: ich **bin**, du **bist**, er/sie **ist**, wir **sind**.",
      "pairs": [
        [
          "Ich **bin** 16 Jahre alt.",
          "أنا عندي ١٦ سنة."
        ],
        [
          "**Sind** Sie aus Kairo?",
          "حضرتك من القاهرة؟"
        ]
      ],
      "prompt": "كمّل: Du ___ 16 Jahre alt. (bin / bist / ist)",
      "answer": "Du bist 16 Jahre alt.",
      "why": "مع du بنقول bist. دي حاجة تتحفظ، مش ليها قاعدة."
    }
  ],
  [
    {
      "arTitle": "عيلتي ولا عيلتك؟",
      "deTitle": "mein, dein und Ihr",
      "ar": "كل اسم ألماني ليه نوع: مذكر (بياخد der)، مؤنث (بتاخد die)، محايد (بياخد das). الكتاب بيديك النوع مع كل كلمة، فاحفظه معاها. mein معناها «بتاعي»، dein «بتاعك»، Ihr «بتاع حضرتك». لو الاسم مذكر أو محايد: mein Bruder. لو مؤنث أو جمع: بزوّد e: meine Mutter، meine Eltern.",
      "de": "mein Bruder, meine Mutter, meine Eltern.",
      "pairs": [
        [
          "Das ist **mein** Bruder.",
          "ده أخويا."
        ],
        [
          "Das ist **meine** Mutter.",
          "دي أمي."
        ],
        [
          "Das sind **deine** Eltern.",
          "دول والديك."
        ]
      ],
      "prompt": "كمّل: Das ist ___ Schwester. (mein / meine)",
      "answer": "Das ist meine Schwester.",
      "why": "Schwester مؤنث: die Schwester. والمؤنث بياخد meine."
    },
    {
      "arTitle": "نهاية الفعل مع الضمير",
      "deTitle": "Verb + Pronomen",
      "ar": "الفعل المنتظم بيغيّر آخره حسب الضمير اللي قبله. شيل en من آخر الفعل، وبعدها: مع ich زوّد e، مع du زوّد st، مع er أو sie زوّد t، مع wir ارجّع en. مثال wohnen: ich wohne، du wohnst، er wohnt، wir wohnen. وhaben مش على القاعدة: ich habe، du hast، er hat.",
      "de": "wohnen: ich **wohne**, du **wohnst**, er **wohnt**, wir **wohnen**.",
      "pairs": [
        [
          "Er **wohnt** in Kairo.",
          "هو ساكن في القاهرة."
        ],
        [
          "Wir **wohnen** in Kairo.",
          "إحنا ساكنين في القاهرة."
        ]
      ],
      "prompt": "كمّل: Meine Schwester ___ in Kairo. (wohne / wohnt / wohnen)",
      "answer": "Meine Schwester wohnt in Kairo.",
      "why": "أختي = هي، والضمير sie بياخد t في آخر الفعل: wohnt."
    },
    {
      "arTitle": "منين ولا ساكن فين؟",
      "deTitle": "aus oder in?",
      "ar": "aus معناها «من»، وبتقول بيها البلد اللي إنت جاي منها. in معناها «في»، وبتقول بيها المكان اللي إنت ساكن فيه. مثال: Ich komme aus Ägypten (أنا من مصر). Ich wohne in Kairo (أنا ساكن في القاهرة).",
      "de": "**aus** Ägypten, **in** Kairo.",
      "pairs": [
        [
          "Sie kommt **aus** Ägypten.",
          "هي من مصر."
        ],
        [
          "Sie wohnt **in** Berlin.",
          "هي ساكنة في برلين."
        ]
      ],
      "prompt": "كمّل: Ich wohne ___ Kairo. (aus / in)",
      "answer": "Ich wohne in Kairo.",
      "why": "بتقول ساكن فين، فبتستخدم wohnen in."
    }
  ],
  [
    {
      "arTitle": "النكرة بعد Das ist",
      "deTitle": "ein, eine und der Plural",
      "ar": "بعد Das ist، المذكر والمحايد بياخدوا ein، والمؤنث بياخد eine. في الجمع النكرة مفيش ein أو eine. لكن لو بتنفي الجمع النكرة، استخدم keine.",
      "de": "Im Nominativ: ein für maskuline und neutrale Nomen, eine für feminine Nomen. Im Plural gibt es keinen unbestimmten Artikel. Der negative Pluralartikel ist keine.",
      "pairs": [
        [
          "Das ist **ein** Apfel.",
          "دي تفاحة. اللفظ الألماني Apfel مذكر."
        ],
        [
          "Das ist **eine** Banane.",
          "دي موزة."
        ],
        [
          "Das sind **Tomaten**.",
          "دي طماطم."
        ]
      ],
      "prompt": "كمّل: Das ist ___ Ei. (ein / eine)",
      "answer": "Das ist ein Ei.",
      "why": "Ei اسم محايد: das Ei."
    },
    {
      "arTitle": "عندي تفاحة أو معنديش",
      "deTitle": "haben und der Akkusativ",
      "ar": "الحاجة اللي عندك بعد haben مفعول به (Akkusativ). لو الاسم مذكر، ein تبقى einen وkein تبقى keinen. المؤنث والمحايد ما بيتغيروش هنا.",
      "de": "Das Objekt von „haben“ steht im Akkusativ. Nur beim Maskulinum ändern sich die Artikel: ein wird zu einen, kein wird zu keinen.",
      "pairs": [
        [
          "Ich habe **einen** Apfel.",
          "عندي تفاحة."
        ],
        [
          "Ich habe **keinen** Apfel.",
          "معنديش تفاحة."
        ],
        [
          "Ich habe **eine** Banane.",
          "عندي موزة."
        ]
      ],
      "prompt": "كمّل: Ich habe ___ Apfel. (kein / keinen)، لو المعنى «معنديش تفاحة».",
      "answer": "Ich habe keinen Apfel.",
      "why": "Apfel مذكر، ومفعول به بعد haben."
    },
    {
      "arTitle": "سؤال إجابته آه أو لأ",
      "deTitle": "Die Ja/Nein-Frage",
      "ar": "لو السؤال إجابته آه أو لأ، ابدأ بالفعل وبعده الفاعل. جرّب تبدّل ترتيب الفعل والفاعل في جملة عادية زي المثال.",
      "de": "In einer Ja/Nein-Frage steht das konjugierte Verb zuerst. Danach kommt normalerweise das Subjekt.",
      "pairs": [
        [
          "Du **hast** Salz.",
          "عندك ملح."
        ],
        [
          "**Hast** du Salz?",
          "عندك ملح؟"
        ],
        [
          "**Trinken** Sie gern Tee?",
          "حضرتك بتحب تشرب شاي؟"
        ]
      ],
      "prompt": "حوّل لجملة سؤال: Du trinkst Wasser.",
      "answer": "Trinkst du Wasser?",
      "why": "قدّم الفعل trinkst عشان الإجابة آه أو لأ."
    }
  ],
  [
    {
      "arTitle": "أدوات التعريف: der / die / das",
      "deTitle": "Der bestimmte Artikel",
      "ar": "في الصورة الأساسية (Nominativ)، الاسم المذكر بياخد der، والمؤنث die، والمحايد das. والجمع بياخد die مهما كان نوع المفرد. احفظ كل اسم بأداته.",
      "de": "Im Nominativ: der für maskuline Nomen, die für feminine Nomen, das für neutrale Nomen. Im Plural steht immer die.",
      "pairs": [
        [
          "**Der** Tisch ist groß.",
          "الترابيزة كبيرة."
        ],
        [
          "**Die** Küche ist schön.",
          "المطبخ حلو."
        ],
        [
          "**Das** Bad ist klein.",
          "الحمّام صغير."
        ],
        [
          "**Die** Zimmer sind hell.",
          "الأوض منوّرة."
        ]
      ],
      "prompt": "كمّل: ___ Bad ist klein. (der / die / das)",
      "answer": "Das Bad ist klein.",
      "why": "Bad اسم محايد. احفظها كلمة واحدة: das Bad."
    },
    {
      "arTitle": "أنفي بـ nicht ولا kein؟",
      "deTitle": "nicht oder kein?",
      "ar": "لو بتنفي صفة زي صغير، حط nicht قبل الصفة. لو بتنفي وجود حاجة اسمها نكرة، بدّل ein أو eine بـ kein أو keine. أسماء زي Kaffee ممكن تيجي من غير أداة، ونفيها برضه بـ kein بصيغته المناسبة.",
      "de": "Ein Adjektiv verneint man mit „nicht“. Ein Nomen mit unbestimmtem Artikel oder ohne Artikel verneint man mit „kein“ in der passenden Form.",
      "pairs": [
        [
          "Das Bad ist **nicht** klein.",
          "الحمّام مش صغير."
        ],
        [
          "Hier ist **kein** Bad.",
          "مفيش حمّام هنا."
        ],
        [
          "Ich trinke **keinen** Kaffee.",
          "أنا مابشربش قهوة."
        ]
      ],
      "prompt": "كمّل: Die Küche ist ___ groß. (nicht / keine)",
      "answer": "Die Küche ist nicht groß.",
      "why": "بتنفي الوصف groß، مش وجود المطبخ."
    },
    {
      "arTitle": "أقول «عاجبني» إزاي؟",
      "deTitle": "Das Verb gefallen",
      "ar": "مع gefallen الحاجة اللي عاجباك هي الفاعل. لو حاجة واحدة استخدم gefällt، ولو أكتر استخدم gefallen. الشخص اللي الحاجة عجبته بياخد Dativ: mir يعني ليا، وdir يعني ليك.",
      "de": "Was gefällt, ist das Subjekt. Für ein Ding: gefällt. Für mehrere Dinge: gefallen. Die Person steht im Dativ, zum Beispiel mir oder dir.",
      "pairs": [
        [
          "Die Wohnung **gefällt mir**.",
          "الشقة عاجباني."
        ],
        [
          "Die Zimmer **gefallen mir**.",
          "الأوض عاجباني."
        ]
      ],
      "prompt": "كمّل: Die Küche ___ mir. (gefällt / gefallen)",
      "answer": "Die Küche gefällt mir.",
      "why": "المطبخ حاجة واحدة، فالفعل gefällt."
    }
  ]
];

window.germanBookArabic = {
  "terms": [
    [
      "الجملة الخبرية",
      "der Aussagesatz",
      "جملة بتقول معلومة. الفعل المتصرّف في الخانة التانية."
    ],
    [
      "الفاعل",
      "das Subjekt",
      "الشخص أو الحاجة اللي الفعل بيتصرّف على أساسها. ممكن يكون ضمير زي ich أو اسم زي die Küche."
    ],
    [
      "المفعول به",
      "das Akkusativobjekt",
      "في مثال «عندي تفاحة»، التفاحة هي الحاجة اللي عندي. بالألماني Apfel مذكر فبنقول einen Apfel."
    ],
    [
      "أداة الاسم",
      "der Artikel",
      "كلمة قبل الاسم زي der وdie وdas. احفظ الاسم بأداته، مش لوحده."
    ]
  ],
  "phrases": [
    [
      "أنا من مصر.",
      "Ich komme aus Ägypten."
    ],
    [
      "ساكن فين؟",
      "Wo wohnst du?"
    ],
    [
      "ده أخويا.",
      "Das ist mein Bruder."
    ],
    [
      "معنديش تفاحة.",
      "Ich habe keinen Apfel."
    ],
    [
      "الشقة عاجباني.",
      "Die Wohnung gefällt mir."
    ]
  ]
};
