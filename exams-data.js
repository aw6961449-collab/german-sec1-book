/* ثلاثة نماذج امتحانات على مواصفة الوزارة للصف الأول الثانوي – لغة ألمانية ثانية – الترم الأول 2026/2027
   الزمن: ساعة ونصف، الدرجة: 30 (قراءة 12 + مواقف 5 + قواعد 6 + تعبير 7) */
window.germanBookExams = [
  {
    id: 'modell-1',
    num: 1,
    title: 'نموذج ١',
    scope: 'الدرسان ١ و٢',
    time: 'ساعة ونصف',
    marks: 30,
    sections: [
      {
        kind: 'mcq', key: 'I1', marks: 4,
        title: 'I. Texterfassung – Text 1',
        instruction: 'اقرأ الإيميل، وبعدين اختار الإجابة الصح. (٤ × ١ = ٤)',
        textLabel: 'E-Mail',
        text: 'Hallo Sara,\nich heiße Lena und ich komme aus Österreich. Ich wohne in Wien, in der Mozartstraße 12. Ich bin 16 Jahre alt und ich gehe in die Schule. Ich spreche Deutsch und ein bisschen Englisch. Meine Eltern kommen aus Deutschland, aber wir wohnen jetzt in Wien. Meine Telefonnummer ist 0678 4432.\nViele Grüße\nLena',
        items: [
          { q: 'Woher kommt Lena?', o: ['Aus Österreich.', 'Aus Deutschland.', 'Aus der Schweiz.', 'Aus Ägypten.'], c: 0, ar: '„ich komme aus Österreich“ = أنا من النمسا.' },
          { q: 'Wo wohnt Lena?', o: ['In Wien.', 'In Berlin.', 'In München.', 'In Kairo.'], c: 0, ar: '„Ich wohne in Wien“ = ساكنة في فيينا.' },
          { q: 'Wie alt ist Lena?', o: ['16 Jahre alt.', '12 Jahre alt.', '18 Jahre alt.', '20 Jahre alt.'], c: 0, ar: '„Ich bin 16 Jahre alt.“' },
          { q: 'Welche Sprachen spricht Lena?', o: ['Deutsch und ein bisschen Englisch.', 'Nur Englisch.', 'Deutsch und Arabisch.', 'Englisch und Französisch.'], c: 0, ar: '„Ich spreche Deutsch und ein bisschen Englisch.“' }
        ]
      },
      {
        kind: 'mcq', key: 'I2', marks: 8,
        title: 'I. Texterfassung – Text 2',
        instruction: 'اقرأ النص، وبعدين جاوب على الأسئلة. (٤ × ٢ = ٨)',
        textLabel: 'Text',
        text: 'Das ist Familie Weber. Herr Weber ist 42 Jahre alt und er ist Lehrer. Seine Frau Anna ist 39 und sie ist Ärztin. Sie haben zwei Kinder: Tom ist 14 und Mia ist 9. Die Familie wohnt in München. Die Großeltern wohnen auch in München. Am Wochenende sind alle zusammen im Garten.',
        items: [
          { q: 'Wie alt ist Herr Weber?', o: ['42 Jahre alt.', '39 Jahre alt.', '14 Jahre alt.', '9 Jahre alt.'], c: 0, ar: '„Herr Weber ist 42 Jahre alt.“' },
          { q: 'Was ist Frau Weber von Beruf?', o: ['Ärztin.', 'Lehrerin.', 'Studentin.', 'Verkäuferin.'], c: 0, ar: '„sie ist Ärztin“ = هي دكتورة.' },
          { q: 'Wie viele Kinder haben Herr und Frau Weber?', o: ['Zwei Kinder.', 'Ein Kind.', 'Drei Kinder.', 'Vier Kinder.'], c: 0, ar: '„Sie haben zwei Kinder“ = عندهم طفلين.' },
          { q: 'Wo wohnt die Familie?', o: ['In München.', 'In Wien.', 'In Kairo.', 'In Berlin.'], c: 0, ar: '„Die Familie wohnt in München.“' }
        ]
      },
      {
        kind: 'mcq', key: 'II', marks: 5,
        title: 'II. Alltagssituationen',
        instruction: 'اختار الجملة المناسبة للموقف. (٥ × ١ = ٥)',
        items: [
          { q: 'Es ist 8 Uhr morgens. Du kommst in die Schule. Was sagst du?', o: ['Guten Morgen!', 'Guten Abend!', 'Gute Nacht!', 'Auf Wiederhören!'], c: 0, ar: 'الصبح بنقول Guten Morgen.' },
          { q: 'Am Telefon: Du beendest das Gespräch. Was sagst du?', o: ['Auf Wiederhören!', 'Auf Wiedersehen!', 'Freut mich!', 'Guten Tag!'], c: 0, ar: 'في التليفون بنقول Auf Wiederhören.' },
          { q: 'Jemand fragt dich nach dem Familienstand. Was antwortest du?', o: ['Ich bin ledig.', 'Ich komme aus Ägypten.', 'Ich spreche Deutsch.', 'Ich bin 16 Jahre alt.'], c: 0, ar: 'ledig = أعزب، جواب عن الحالة الاجتماعية.' },
          { q: 'Du fragst deinen Lehrer höflich nach seinem Namen. Was sagst du?', o: ['Wie heißen Sie?', 'Wie heißt du?', 'Wer bist du?', 'Wie alt sind Sie?'], c: 0, ar: 'مع المدرس بنستخدم Sie: Wie heißen Sie?' },
          { q: 'Du möchtest wissen, woher jemand kommt. Was fragst du?', o: ['Woher kommst du?', 'Wo wohnst du?', 'Wie heißt du?', 'Wie alt bist du?'], c: 0, ar: 'Woher = منين.' }
        ]
      },
      {
        kind: 'mcq', key: 'III', marks: 6,
        title: 'III. Grammatik',
        instruction: 'اختار الإجابة الصح. (٦ × ١ = ٦)',
        items: [
          { q: 'Ich ___ aus Ägypten.', o: ['komme', 'kommt', 'kommen', 'kommst'], c: 0, ar: 'مع ich: komme.' },
          { q: 'Wie ___ Sie?', o: ['heißen', 'heißt', 'heiße', 'heiß'], c: 0, ar: 'مع Sie: heißen.' },
          { q: 'Das ist ___ Schwester.', o: ['meine', 'mein', 'meinen', 'meiner'], c: 0, ar: 'Schwester مؤنث → meine.' },
          { q: 'Er ___ zwei Kinder.', o: ['hat', 'haben', 'hast', 'habt'], c: 0, ar: 'haben مع er = hat.' },
          { q: 'Sie wohnt ___ Berlin.', o: ['in', 'aus', 'von', 'bei'], c: 0, ar: 'السكن بياخد in.' },
          { q: '___ kommst du? – Aus Ägypten.', o: ['Woher', 'Wo', 'Wer', 'Was'], c: 0, ar: 'Woher = منين، والجواب بـ aus.' }
        ]
      },
      {
        kind: 'writing', key: 'IVa', marks: 3,
        title: 'IV. Schriftlicher Ausdruck – A) E-Mail',
        instruction: 'اقرأ الإيميل، ورد عليه في جملتين كاملتين (كل سؤال بجملة). (٣ درجات)',
        textLabel: 'E-Mail von Nora',
        text: 'Liebe Nora,\nwie geht es dir? Ich habe zwei Fragen: Wo wohnst du jetzt? Und hast du Geschwister?\nViele Grüße\nAli',
        model: 'Hallo Ali,\nmir geht es gut. Ich wohne jetzt in Kairo. Ja, ich habe einen Bruder und eine Schwester.\nViele Grüße\nNora',
        note: 'في الورقة الرسمية بتكتب الرد بإيدك. هنا اكتبه في الخانة، وبعدين شوف الإجابة النموذجية وقارن.'
      },
      {
        kind: 'writing', key: 'IVb', marks: 4,
        title: 'IV. Schriftlicher Ausdruck – B) Thema',
        instruction: 'اكتب ٢٠ لـ ٢٥ كلمة عن الموضوع، واتكلم عن النقطتين. (٤ درجات)',
        topic: 'Meine Familie',
        points: ['Wie viele Personen sind in deiner Familie?', 'Wo wohnen sie?'],
        model: 'Meine Familie hat vier Personen: meinen Vater, meine Mutter, meine Schwester und mich. Wir wohnen in Kairo, in einer kleinen Wohnung.',
        note: 'الإجابة النموذجية ٢٤ كلمة، وفيها جملة عن كل نقطة.'
      }
    ]
  },
  {
    id: 'modell-2',
    num: 2,
    title: 'نموذج ٢',
    scope: 'الدرسان ١ و٢',
    time: 'ساعة ونصف',
    marks: 30,
    sections: [
      {
        kind: 'mcq', key: 'I1', marks: 4,
        title: 'I. Texterfassung – Text 1',
        instruction: 'اقرأ الإعلان، وبعدين اختار الإجابة الصح. (٤ × ١ = ٤)',
        textLabel: 'Anzeige',
        text: 'Deutschkurs in Berlin\nDu möchtest Deutsch lernen? Wir haben einen Kurs für Anfänger. Der Kurs ist am Montag und am Mittwoch von 18 bis 20 Uhr. Der Kurs kostet 120 Euro. Die Lehrerin heißt Frau Klein und sie kommt aus Deutschland. Wir sind in der Schillerstraße 5, in Berlin.\nTelefon: 030 55 44 33',
        items: [
          { q: 'Wo ist der Deutschkurs?', o: ['In Berlin.', 'In München.', 'In Wien.', 'In Kairo.'], c: 0, ar: '„Wir sind in der Schillerstraße 5, in Berlin.“' },
          { q: 'Wann ist der Kurs?', o: ['Am Montag und am Mittwoch.', 'Am Sonntag.', 'Am Freitag und am Samstag.', 'Jeden Tag.'], c: 0, ar: '„am Montag und am Mittwoch“ = الاتنين والأربع.' },
          { q: 'Woher kommt die Lehrerin?', o: ['Aus Deutschland.', 'Aus Österreich.', 'Aus Ägypten.', 'Aus der Schweiz.'], c: 0, ar: '„sie kommt aus Deutschland“.' },
          { q: 'Wie heißt die Lehrerin?', o: ['Frau Klein.', 'Frau Weber.', 'Frau Anna.', 'Frau Sara.'], c: 0, ar: '„Die Lehrerin heißt Frau Klein.“' }
        ]
      },
      {
        kind: 'mcq', key: 'I2', marks: 8,
        title: 'I. Texterfassung – Text 2',
        instruction: 'اقرأ النص، وبعدين جاوب على الأسئلة. (٤ × ٢ = ٨)',
        textLabel: 'Text',
        text: 'Ich heiße Omar und ich bin 15 Jahre alt. Ich komme aus Ägypten und ich wohne in Alexandria. Meine Familie ist groß: mein Vater, meine Mutter, zwei Brüder und drei Schwestern. Mein Vater ist Arzt und meine Mutter ist Lehrerin. Meine Großeltern wohnen auch in Alexandria. Ich habe viele Freunde und wir spielen am Freitag Fußball.',
        items: [
          { q: 'Wo wohnt Omar?', o: ['In Alexandria.', 'In Kairo.', 'In Berlin.', 'In Wien.'], c: 0, ar: '„ich wohne in Alexandria“.' },
          { q: 'Wie viele Brüder hat Omar?', o: ['Zwei Brüder.', 'Drei Brüder.', 'Einen Bruder.', 'Keine Brüder.'], c: 0, ar: '„zwei Brüder und drei Schwestern“.' },
          { q: 'Was ist Omars Mutter von Beruf?', o: ['Lehrerin.', 'Ärztin.', 'Studentin.', 'Verkäuferin.'], c: 0, ar: '„meine Mutter ist Lehrerin“.' },
          { q: 'Wann spielt Omar mit seinen Freunden Fußball?', o: ['Am Freitag.', 'Am Montag.', 'Am Sonntag.', 'Am Mittwoch.'], c: 0, ar: '„wir spielen am Freitag Fußball“.' }
        ]
      },
      {
        kind: 'mcq', key: 'II', marks: 5,
        title: 'II. Alltagssituationen',
        instruction: 'اختار الجملة المناسبة للموقف. (٥ × ١ = ٥)',
        items: [
          { q: 'Es ist 15 Uhr. Du triffst deinen Freund in der Schule. Was sagst du?', o: ['Guten Tag!', 'Gute Nacht!', 'Guten Abend!', 'Auf Wiederhören!'], c: 0, ar: 'بعد الضهر بنقول Guten Tag.' },
          { q: 'Du gehst schlafen. Was sagst du?', o: ['Gute Nacht!', 'Guten Morgen!', 'Guten Tag!', 'Freut mich!'], c: 0, ar: 'قبل النوم: Gute Nacht.' },
          { q: 'Du möchtest wissen, wie alt jemand ist. Was fragst du?', o: ['Wie alt bist du?', 'Woher kommst du?', 'Wie heißt du?', 'Wo wohnst du?'], c: 0, ar: 'Wie alt …? = عنده كام سنة؟' },
          { q: 'Jemand sagt „Freut mich“. Wann sagt man das?', o: ['Wenn man sich kennenlernt.', 'Wenn man schlafen geht.', 'Wenn man am Telefon fertig ist.', 'Wenn man Hunger hat.'], c: 0, ar: 'Freut mich = تشرّفت، أول التعارف.' },
          { q: 'Du bist im Büro und möchtest den Namen von Frau Klein wissen. Was sagst du?', o: ['Wie heißen Sie?', 'Wie heißt du?', 'Wer ist das?', 'Wie geht es Ihnen?'], c: 0, ar: 'في الشغل بنستخدم Sie المؤدبة.' }
        ]
      },
      {
        kind: 'mcq', key: 'III', marks: 6,
        title: 'III. Grammatik',
        instruction: 'اختار الإجابة الصح. (٦ × ١ = ٦)',
        items: [
          { q: 'Woher ___ ihr?', o: ['kommt', 'kommen', 'komme', 'kommst'], c: 0, ar: 'مع ihr: kommt.' },
          { q: 'Du ___ in Kairo.', o: ['wohnst', 'wohnt', 'wohnen', 'wohne'], c: 0, ar: 'مع du: wohnst.' },
          { q: 'Das sind ___ Eltern.', o: ['meine', 'mein', 'meinen', 'meiner'], c: 0, ar: 'الجمع بياخد meine.' },
          { q: 'Ich ___ 16 Jahre alt.', o: ['bin', 'bist', 'ist', 'sind'], c: 0, ar: 'sein مع ich = bin.' },
          { q: 'Wie alt ___ deine Schwester?', o: ['ist', 'sind', 'bist', 'seid'], c: 0, ar: 'deine Schwester مفرد → ist.' },
          { q: 'Sie kommt ___ Ägypten.', o: ['aus', 'in', 'von', 'bei'], c: 0, ar: 'الأصل بـ aus.' }
        ]
      },
      {
        kind: 'writing', key: 'IVa', marks: 3,
        title: 'IV. Schriftlicher Ausdruck – A) E-Mail',
        instruction: 'اقرأ الإيميل، ورد عليه في جملتين كاملتين (كل سؤال بجملة). (٣ درجات)',
        textLabel: 'E-Mail von Lina',
        text: 'Hallo Mona,\nwie geht’s? Ich habe zwei Fragen: Wie alt bist du? Und wo wohnst du?\nLiebe Grüße\nLina',
        model: 'Hallo Lina,\nmir geht es gut. Ich bin 16 Jahre alt. Ich wohne in Kairo.\nLiebe Grüße\nMona',
        note: 'جملتين كاملتين على السؤالين، وكل جملة بمعنى كامل.'
      },
      {
        kind: 'writing', key: 'IVb', marks: 4,
        title: 'IV. Schriftlicher Ausdruck – B) Thema',
        instruction: 'اكتب ٢٠ لـ ٢٥ كلمة عن الموضوع، واتكلم عن النقطتين. (٤ درجات)',
        topic: 'Mein Freund',
        points: ['Wie heißt dein Freund?', 'Wie alt ist er?'],
        model: 'Mein Freund heißt Ali. Er ist 17 Jahre alt und er wohnt in Kairo. Wir sind zusammen in der Schule und wir sprechen oft Deutsch.',
        note: 'الإجابة النموذجية ٢٦ كلمة، وفيها جملة عن كل نقطة.'
      }
    ]
  },
  {
    id: 'modell-3',
    num: 3,
    title: 'نموذج ٣ (شامل)',
    scope: 'الدروس الأربعة',
    time: 'ساعة ونصف',
    marks: 30,
    note: 'المواصفة الرسمية للترم الأول محتواها الدرسان ١ و٢. النموذج ده بنفس الشكل والدرجات، بس بيجيب كمان من الدرسين ٣ و٤ للتدريب الزيادة.',
    sections: [
      {
        kind: 'mcq', key: 'I1', marks: 4,
        title: 'I. Texterfassung – Text 1',
        instruction: 'اقرأ النص، وبعدين اختار الإجابة الصح. (٤ × ١ = ٤)',
        textLabel: 'Text',
        text: 'Heute gehe ich in den Supermarkt. Ich habe Hunger und ich habe Durst. Ich kaufe Brot, Milch und Käse. Die Tomaten kosten 2 Euro, der Käse kostet 4 Euro. Ich habe keine Äpfel zu Hause. Meine Mutter macht Salat mit Tomaten und ich trinke viel Wasser. Das Essen ist sehr lecker.',
        items: [
          { q: 'Was kauft die Person?', o: ['Brot, Milch und Käse.', 'Nur Tomaten.', 'Fleisch und Fisch.', 'Kuchen und Saft.'], c: 0, ar: '„Ich kaufe Brot, Milch und Käse.“' },
          { q: 'Was kosten die Tomaten?', o: ['2 Euro.', '4 Euro.', '12 Euro.', '20 Euro.'], c: 0, ar: '„Die Tomaten kosten 2 Euro.“' },
          { q: 'Was hat die Person nicht zu Hause?', o: ['Äpfel.', 'Brot.', 'Milch.', 'Wasser.'], c: 0, ar: '„Ich habe keine Äpfel zu Hause.“' },
          { q: 'Was macht die Mutter?', o: ['Sie macht Salat.', 'Sie trinkt Wasser.', 'Sie kauft Brot.', 'Sie isst Kuchen.'], c: 0, ar: '„Meine Mutter macht Salat mit Tomaten.“' }
        ]
      },
      {
        kind: 'mcq', key: 'I2', marks: 8,
        title: 'I. Texterfassung – Text 2',
        instruction: 'اقرأ النص، وبعدين جاوب على الأسئلة. (٤ × ٢ = ٨)',
        textLabel: 'Text',
        text: 'Ich wohne in einer Wohnung in Kairo. Die Wohnung hat drei Zimmer: ein Wohnzimmer, ein Schlafzimmer und eine Küche. Das Bad ist klein, aber hell. Die Küche ist nicht groß. Die Miete ist 300 Euro. Das Wohnzimmer gefällt mir sehr. Es ist groß und hell. Mein Sofa ist blau und der Schrank ist braun.',
        items: [
          { q: 'Wie viele Zimmer hat die Wohnung?', o: ['Drei Zimmer.', 'Zwei Zimmer.', 'Vier Zimmer.', 'Ein Zimmer.'], c: 0, ar: '„Die Wohnung hat drei Zimmer.“' },
          { q: 'Wie ist das Bad?', o: ['Klein, aber hell.', 'Groß und dunkel.', 'Groß und modern.', 'Klein und dunkel.'], c: 0, ar: '„Das Bad ist klein, aber hell.“' },
          { q: 'Wie hoch ist die Miete?', o: ['300 Euro.', '30 Euro.', '3000 Euro.', '120 Euro.'], c: 0, ar: '„Die Miete ist 300 Euro.“' },
          { q: 'Welche Farbe hat das Sofa?', o: ['Blau.', 'Braun.', 'Rot.', 'Grün.'], c: 0, ar: '„Mein Sofa ist blau.“' }
        ]
      },
      {
        kind: 'mcq', key: 'II', marks: 5,
        title: 'II. Alltagssituationen',
        instruction: 'اختار الجملة المناسبة للموقف. (٥ × ١ = ٥)',
        items: [
          { q: 'Du hast Durst. Was sagst du?', o: ['Ich habe Durst.', 'Ich habe Hunger.', 'Ich bin müde.', 'Ich habe keine Zeit.'], c: 0, ar: 'Durst = عطش.' },
          { q: 'Du möchtest den Preis von den Bananen wissen. Was fragst du?', o: ['Was kosten die Bananen?', 'Was kostet die Bananen?', 'Wie viele Bananen?', 'Wo sind die Bananen?'], c: 0, ar: 'الجمع بياخد kosten.' },
          { q: 'Du suchst eine Wohnung und möchtest den Preis wissen. Was fragst du?', o: ['Was kostet die Wohnung?', 'Wo ist die Wohnung?', 'Wie viele Zimmer hat die Wohnung?', 'Ist die Wohnung möbliert?'], c: 0, ar: 'السؤال عن السعر بـ Was kostet …?' },
          { q: 'Dein Freund zeigt dir sein neues Zimmer. Es ist sehr schön. Was sagst du?', o: ['Das Zimmer ist sehr schön!', 'Das Zimmer ist hässlich.', 'Das Zimmer ist teuer.', 'Das Zimmer ist dunkel.'], c: 0, ar: 'schön = حلو.' },
          { q: 'Du willst wissen, ob jemand Geschwister hat. Was fragst du?', o: ['Hast du Geschwister?', 'Hat du Geschwister?', 'Haben du Geschwister?', 'Hast du Geschwister haben?'], c: 0, ar: 'مع du: Hast du …?' }
        ]
      },
      {
        kind: 'mcq', key: 'III', marks: 6,
        title: 'III. Grammatik',
        instruction: 'اختار الإجابة الصح. (٦ × ١ = ٦)',
        items: [
          { q: 'Ich habe ___ Apfel.', o: ['einen', 'ein', 'eine', 'einem'], c: 0, ar: 'Apfel مذكر بعد haben → einen.' },
          { q: 'Das ist ___ Banane.', o: ['eine', 'ein', 'einen', 'einer'], c: 0, ar: 'Banane مؤنث → eine.' },
          { q: 'Die Küche ist ___ groß.', o: ['nicht', 'kein', 'keine', 'keinen'], c: 0, ar: 'نفي الصفة بـ nicht.' },
          { q: 'Die Zimmer ___ mir.', o: ['gefallen', 'gefällt', 'gefällst', 'gefalle'], c: 0, ar: 'Zimmer جمع → gefallen.' },
          { q: '___ Tisch ist neu.', o: ['Der', 'Das', 'Die', 'Den'], c: 0, ar: 'Tisch مذكر → der.' },
          { q: 'Ich habe ___ Balkon.', o: ['keinen', 'kein', 'keine', 'nicht'], c: 0, ar: 'Balkon مذكر في Akkusativ → keinen.' }
        ]
      },
      {
        kind: 'writing', key: 'IVa', marks: 3,
        title: 'IV. Schriftlicher Ausdruck – A) E-Mail',
        instruction: 'اقرأ الإيميل، ورد عليه في جملتين كاملتين (كل سؤال بجملة). (٣ درجات)',
        textLabel: 'E-Mail von Nour',
        text: 'Liebe Sara,\nwie geht’s? Ich habe zwei Fragen: Was isst du gern? Und was trinkst du am Morgen?\nViele Grüße\nNour',
        model: 'Hallo Nour,\nmir geht es gut. Ich esse gern Fisch und Salat. Am Morgen trinke ich Milch.\nViele Grüße\nSara',
        note: 'رد بجملتين كاملتين، واحدة عن الأكل وواحدة عن الشرب.'
      },
      {
        kind: 'writing', key: 'IVb', marks: 4,
        title: 'IV. Schriftlicher Ausdruck – B) Thema',
        instruction: 'اكتب ٢٠ لـ ٢٥ كلمة عن الموضوع، واتكلم عن النقطتين. (٤ درجات)',
        topic: 'Mein Zimmer',
        points: ['Wie ist dein Zimmer?', 'Welche Möbel sind im Zimmer?'],
        model: 'Mein Zimmer ist klein, aber hell. In meinem Zimmer sind ein Bett, ein Schrank und ein Sofa. Mein Sofa ist blau.',
        note: 'الإجابة النموذجية ٢٣ كلمة، وفيها جملة عن كل نقطة.'
      }
    ]
  }
];
