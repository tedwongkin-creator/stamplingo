(function () {
  window.CourseRoleplays = window.CourseRoleplays || {};
  window.CourseRoleplays["nl"] = [
    {
      id: "rp_nl_a1_cafe",
      level: "A1",
      icon: "☕",
      nativeTitle: "Op het terras in Amsterdam",
      title: {
        "zh-TW": "阿姆斯特丹露天咖啡座",
        en: "On a Terrace in Amsterdam",
        es: "En una terraza de Ámsterdam",
        nl: "Op het terras in Amsterdam"
      },
      setting: {
        "zh-TW": "陽光灑在阿姆斯特丹運河旁的露天咖啡座。你想點一杯荷蘭經典牛奶咖啡（koffie verkeerd）和蘋果派，感受道地的 gezellig 氛圍，並用金融卡（pinpas）結帳。",
        en: "A sunny canal-side café terrace in Amsterdam. Order a classic Dutch koffie verkeerd and apple pie, enjoy the gezellig atmosphere, and pay by debit card (pinpas).",
        es: "Una terraza soleada junto a un canal en Ámsterdam. Pide un clásico koffie verkeerd con tarta de manzana, disfruta del ambiente gezellig y paga con tarjeta (pinpas).",
        nl: "Een zonnig terras aan een gracht in Amsterdam. Je bestelt een koffie verkeerd en appeltaart, geniet van de gezellige sfeer en rekent af met je pinpas."
      },
      npcName: "Sanne",
      npcAvatar: "🧑‍🍳",
      npcRole: {
        "zh-TW": "咖啡館店員",
        en: "Café Server",
        es: "Camarera",
        nl: "Bediening"
      },
      turns: [
        {
          npc: "Goedemiddag! Welkom op het terras. Wat mag ik voor je inschenken?",
          npcTrans: {
            "zh-TW": "午安！歡迎來到露天座位。請問你想喝點什麼？",
            en: "Good afternoon! Welcome to the terrace. What can I get you to drink?",
            es: "¡Buenas tardes! Bienvenido a la terraza. ¿Qué te puedo servir de beber?",
            nl: "Goedemiddag! Welkom buiten op het terras. Wat wil je graag drinken?"
          },
          goal: {
            "zh-TW": "禮貌地向店員點一杯荷蘭經典牛奶咖啡（koffie verkeerd）。",
            en: "Politely order a koffie verkeerd (Dutch latte).",
            es: "Pide educadamente un koffie verkeerd (café con mucha leche).",
            nl: "Bestel beleefd een koffie verkeerd."
          },
          options: [
            {
              text: "Goedemiddag! Mag ik een koffie verkeerd, alstublieft?",
              trans: {
                "zh-TW": "午安！請問可以給我一杯牛奶咖啡嗎？",
                en: "Good afternoon! May I have a koffie verkeerd, please?",
                es: "¡Buenas tardes! ¿Me pones un koffie verkeerd, por favor?",
                nl: "Goedemiddag! Ik wil graag een koffie verkeerd bestellen."
              },
              tier: "best",
              feedback: {
                "zh-TW": "非常道地！在荷蘭點餐用「Mag ik ... alstublieft?」比「Ik wil ...」自然又禮貌，koffie verkeerd 是荷蘭人最愛的多奶拿鐵。",
                en: "Spot on! Using 'Mag ik ... alstublieft?' is much more polite and natural than 'Ik wil ...', and koffie verkeerd is the classic Dutch milk coffee.",
                es: "¡Perfecto! Usar «Mag ik ... alstublieft?» suena mucho más educado que «Ik wil ...», y koffie verkeerd es el clásico café con mucha leche holandés.",
                nl: "Heel natuurlijk! 'Mag ik ... alstublieft?' klinkt veel beleefder dan 'Ik wil ...', en koffie verkeerd is een echte Nederlandse klassieker."
              },
              npcReact: "Natuurlijk, een koffie verkeerd komt eraan!"
            },
            {
              text: "Hallo, ik wil een koffie met veel melk.",
              trans: {
                "zh-TW": "你好，我要一杯加很多牛奶的咖啡。",
                en: "Hello, I want a coffee with lots of milk.",
                es: "Hola, quiero un café con mucha leche.",
                nl: "Hallo, ik wil een koffie met veel melk hebben."
              },
              tier: "ok",
              feedback: {
                "zh-TW": "店員完全聽得懂，不過「ik wil」語氣稍微直接一點，改用「Mag ik een koffie verkeerd?」會更親切道地。",
                en: "Completely understood, though 'ik wil' sounds a bit blunt in Dutch. Saying 'Mag ik een koffie verkeerd?' sounds warmer and more local.",
                es: "Se entiende perfectamente, pero «ik wil» resulta algo brusco. Decir «Mag ik een koffie verkeerd?» suena más amable y local.",
                nl: "Prima te begrijpen, maar 'ik wil' klinkt wat direct. Met 'Mag ik een koffie verkeerd?' klink je meteen vriendelijker en lokaler."
              },
              npcReact: "Ah, een koffie verkeerd dus! Geen probleem."
            },
            {
              text: "Goedemiddag! Ik wil het koffie verkeerd in deze winkel.",
              trans: {
                "zh-TW": "午安！我要這家商店裡的「那個」牛奶咖啡。",
                en: "Good afternoon! I want the (wrong article) koffie verkeerd in this shop.",
                es: "¡Buenas tardes! Quiero el (artículo incorrecto) koffie verkeerd en esta tienda.",
                nl: "Goedemiddag! (Fout lidwoord 'het' en 'winkel' betekent geen café.)"
              },
              tier: "trap",
              feedback: {
                "zh-TW": "小心兩個常見陷阱：koffie 是 de 名詞（de koffie，不是 het koffie）；而且 winkel 是「商店」，不是咖啡館（café）！",
                en: "Watch out for two traps: 'koffie' is a de-word (de koffie, never het koffie), and 'winkel' means a retail shop, not a café!",
                es: "Cuidado con dos trampas: «koffie» lleva «de» (no «het»), y «winkel» significa tienda, no cafetería («café»).",
                nl: "Let op twee valkuilen: het is 'de koffie' (niet 'het koffie'), en een 'winkel' is waar je boodschappen of kleding koopt, geen café!"
              },
              npcReact: "Haha, we zijn een café, geen winkel! Maar een koffie verkeerd maak ik graag voor je."
            }
          ]
        },
        {
          npc: "Wil je er ook iets lekkers bij? Onze appeltaart is vandaag vers gebakken!",
          npcTrans: {
            "zh-TW": "你也想配點好吃的嗎？我們的蘋果派今天剛烤好喔！",
            en: "Would you like something tasty with that? Our apple pie is freshly baked today!",
            es: "¿Quieres también algo rico para acompañar? ¡Nuestra tarta de manzana está recién horneada hoy!",
            nl: "Wil je ook iets te eten bij je koffie? De appeltaart is vandaag vers uit de oven!"
          },
          goal: {
            "zh-TW": "開心地加點一塊配鮮奶油（slagroom）的蘋果派。",
            en: "Enthusiastically add a slice of apple pie with whipped cream (slagroom).",
            es: "Añade con entusiasmo un trozo de tarta de manzana con nata montada (slagroom).",
            nl: "Bestel enthousiast een stuk appeltaart met slagroom erbij."
          },
          options: [
            {
              text: "Ja graag! Ook ik wil een stuk appeltaart met slagroom.",
              trans: {
                "zh-TW": "好啊謝謝！我也想要一塊加鮮奶油的蘋果派。（詞序錯誤）",
                en: "Yes please! Also I want a piece of apple pie with whipped cream. (V2 error)",
                es: "¡Sí, por favor! También yo quiero un trozo de tarta de manzana con nata. (Error de orden V2)",
                nl: "Ja graag! (Foute woordvolgorde na 'ook': het werkwoord moet op plek twee.)"
              },
              tier: "trap",
              feedback: {
                "zh-TW": "注意荷蘭語的 V2 規則！副詞「Ook」放在句首時，動詞必須排第二位（Ook wil ik...），日常點餐更常說「Mag ik ook een stuk...」。",
                en: "Watch Dutch V2 word order! Starting with 'Ook' forces the verb into 2nd place ('Ook wil ik...'), or better yet say 'Mag ik ook een stuk...'.",
                es: "¡Ojo con el orden V2 en neerlandés! Si empiezas con «Ook», el verbo debe ir en segundo lugar («Ook wil ik...»); mejor aún: «Mag ik ook een stuk...».",
                nl: "Let op de V2-regel! Als een zin begint met 'Ook', komt het werkwoord op de tweede plaats ('Ook wil ik...'), of nog beter: 'Mag ik ook...'."
              },
              npcReact: "Lekker hoor! Ik breng zo een mooi stuk appeltaart met slagroom."
            },
            {
              text: "Ja, lekker! Mag ik ook een stuk appeltaart met slagroom?",
              trans: {
                "zh-TW": "好啊，聽起來真好吃！也可以給我一塊配鮮奶油的蘋果派嗎？",
                en: "Yes, delicious! May I also have a slice of apple pie with whipped cream?",
                es: "¡Sí, qué rico! ¿Me traes también un trozo de tarta de manzana con nata montada?",
                nl: "Ja, dat lijkt me heerlijk! Mag ik er ook een stuk appeltaart met slagroom bij?"
              },
              tier: "best",
              feedback: {
                "zh-TW": "太道地了！荷蘭人超愛說「Ja, lekker!」來回應食物推薦，搭配「Mag ik ook ...」和「met slagroom」簡直滿分。",
                en: "Super authentic! Dutch speakers love saying 'Ja, lekker!' to food suggestions, and pairing 'Mag ik ook...' with 'met slagroom' is spot on.",
                es: "¡Superauténtico! A los neerlandeses les encanta responder «Ja, lekker!» ante una recomendación de comida, y «Mag ik ook... met slagroom» es impecable.",
                nl: "Helemaal goed! 'Ja, lekker!' is precies hoe Nederlanders enthousiast reageren op eten, en 'met slagroom' hoort er echt bij."
              },
              npcReact: "Goede keuze! Met een flinke toef slagroom, ik kom er zo aan."
            },
            {
              text: "Ja, ik neem de appeltaart.",
              trans: {
                "zh-TW": "好，我要那個蘋果派。",
                en: "Yes, I'll take the apple pie.",
                es: "Sí, tomo la tarta de manzana.",
                nl: "Ja, ik kies de appeltaart."
              },
              tier: "ok",
              feedback: {
                "zh-TW": "文法正確也很清楚，不過加一句「Ja, lekker!」或指定「een stuk appeltaart met slagroom」會更符合荷蘭咖啡館的氣氛。",
                en: "Grammatically correct and clear, though adding 'lekker' or asking for 'een stuk appeltaart met slagroom' sounds much more natural.",
                es: "Gramaticalmente correcto y claro, aunque añadir «lekker» o pedir «een stuk appeltaart met slagroom» suena mucho más natural.",
                nl: "Correct en duidelijk, maar 'een stuk appeltaart met slagroom' en een enthousiast 'lekker!' klinken nog natuurlijker."
              },
              npcReact: "Prima! Wil je er slagroom bij? Ik doe het er lekker bij!"
            }
          ]
        },
        {
          npc: "Alsjeblieft, je koffie verkeerd en de appeltaart! Heerlijk zo in het zonnetje langs de gracht, hè?",
          npcTrans: {
            "zh-TW": "請慢用，你的牛奶咖啡和蘋果派！在運河邊曬著太陽真舒服，對吧？",
            en: "Here you go, your koffie verkeerd and apple pie! Lovely out in the sun by the canal, right?",
            es: "¡Aquí tienes tu koffie verkeerd y la tarta de manzana! Qué maravilla estar al sol junto al canal, ¿verdad?",
            nl: "Alstublieft, je koffie en appeltaart! Het is fijn weer hier in de zon bij de gracht, toch?"
          },
          goal: {
            "zh-TW": "向店員道謝，並稱讚這個露天座位既舒適又溫馨（gezellig）。",
            en: "Thank the server and compliment the warm, cozy (gezellig) terrace vibe.",
            es: "Agradece a la camarera y elogia el ambiente acogedor (gezellig) de la terraza.",
            nl: "Bedank de bediening en zeg hoe gezellig je het op het terras vindt."
          },
          options: [
            {
              text: "Dank je wel. Het weer is goed vandaag.",
              trans: {
                "zh-TW": "謝謝你。今天天氣很好。",
                en: "Thank you. The weather is good today.",
                es: "Muchas gracias. Hace buen tiempo hoy.",
                nl: "Bedankt. We hebben goed weer vandaag."
              },
              tier: "ok",
              feedback: {
                "zh-TW": "很有禮貌也很正確！如果想聽起來更像荷蘭在地人，可以試著用經典詞彙「gezellig」來形容氣氛。",
                en: "Polite and correct! To sound even more local, try using the quintessential Dutch word 'gezellig' for the cozy atmosphere.",
                es: "¡Educado y correcto! Para sonar aún más local, prueba a usar la palabra neerlandesa por excelencia para el buen ambiente: «gezellig».",
                nl: "Beleefd en goed gezegd! Wil je nog meer als een Nederlander klinken, gebruik dan zeker het woord 'gezellig'."
              },
              npcReact: "Ja, echt boffen met dit weer! Geniet ervan."
            },
            {
              text: "Bedankt! Het is heel slim hier op het terras.",
              trans: {
                "zh-TW": "謝謝！露天座位這裡非常「聰明」。（假朋友陷阱）",
                en: "Thanks! It is very 'smart' here on the terrace. (False friend)",
                es: "¡Gracias! Es muy «inteligente» aquí en la terraza. (Falso amigo)",
                nl: "Bedankt! ('Slim' betekent intelligent, niet knus of fijn!)"
              },
              tier: "trap",
              feedback: {
                "zh-TW": "假朋友陷阱！荷蘭語的「slim」意思是「聰明的」，不是纖細或愜意；形容溫馨舒適的氛圍要用荷蘭文化核心字「gezellig」！",
                en: "False friend alert! Dutch 'slim' means 'smart/clever', not cozy or nice. For a warm, pleasant atmosphere, use the iconic Dutch word 'gezellig'!",
                es: "¡Alerta de falso amigo! En neerlandés, «slim» significa «listo/inteligente», no agradable ni acogedor. Para ese ambiente usa «gezellig».",
                nl: "Pas op voor een valse vriend! 'Slim' betekent verstandig of intelligent. Voor een fijne, warme sfeer gebruik je 'gezellig'!"
              },
              npcReact: "Slim? Haha, je bedoelt vast gezellig! Dat is het hier zeker."
            },
            {
              text: "Dank je wel! Wat is het hier lekker gezellig in de zon.",
              trans: {
                "zh-TW": "謝謝你！在陽光下這裡真是舒服又溫馨。",
                en: "Thank you! How wonderfully cozy (gezellig) it is here in the sun.",
                es: "¡Muchas gracias! ¡Qué acogedor (gezellig) se está aquí al sol!",
                nl: "Bedankt! Het is hier echt heel fijn en gezellig in de zon."
              },
              tier: "best",
              feedback: {
                "zh-TW": "漂亮！感嘆句「Wat is het hier ...」加上「lekker gezellig」是荷蘭人最愛用的日常讚美，完全融入當地文化。",
                en: "Brilliant! The exclamation 'Wat is het hier...' plus 'lekker gezellig' is peak everyday Dutch.",
                es: "¡Genial! La exclamación «Wat is het hier...» junto con «lekker gezellig» es neerlandés cotidiano en estado puro.",
                nl: "Prachtig gezegd! 'Wat is het hier...' in combinatie met 'lekker gezellig' klinkt helemaal authentiek."
              },
              npcReact: "Echt hè? Lekker genieten hoor!"
            }
          ]
        },
        {
          npc: "Smaakt het allemaal? Kan ik nog iets anders voor je meenemen?",
          npcTrans: {
            "zh-TW": "一切都還合胃口嗎？還需要我幫你拿點別的嗎？",
            en: "Does everything taste good? Can I bring you anything else?",
            es: "¿Está todo rico? ¿Te puedo traer algo más?",
            nl: "Vind je het lekker? Wil je nog iets extra bestellen?"
          },
          goal: {
            "zh-TW": "稱讚餐點很好吃，並禮貌地多要一小杯自來水（kraanwater）。",
            en: "Say it's delicious and politely ask for a small glass of tap water (kraanwater).",
            es: "Di que está delicioso y pide educadamente un vasito de agua del grifo (kraanwater).",
            nl: "Zeg dat het heerlijk is en vraag beleefd om een glaasje kraanwater."
          },
          options: [
            {
              text: "Het is heerlijk! Zou ik nog een glaasje kraanwater mogen?",
              trans: {
                "zh-TW": "超級好吃！請問還可以給我一小杯自來水嗎？",
                en: "It's delicious! Might I also have a small glass of tap water?",
                es: "¡Está delicioso! ¿Podría pedir también un vasito de agua del grifo?",
                nl: "Het smaakt geweldig! Mag ik er ook nog een klein glas kraanwater bij?"
              },
              tier: "best",
              feedback: {
                "zh-TW": "無可挑剔！「Zou ik ... mogen?」是最有禮貌的請求句型，而指小詞「een glaasje」（一小杯）也非常符合荷蘭語習慣。",
                en: "Flawless! 'Zou ik ... mogen?' is the gold standard for polite requests, and the diminutive 'een glaasje' sounds super natural.",
                es: "¡Impecable! «Zou ik ... mogen?» es la forma más cortés de pedir algo, y el diminutivo «een glaasje» suena muy natural.",
                nl: "Uitstekend! 'Zou ik ... mogen?' is super beleefd, en het verkleinwoord 'glaasje' klinkt heel natuurlijk."
              },
              npcReact: "Fijn om te horen! Ik haal meteen een glaasje koud water voor je."
            },
            {
              text: "Het is lekker! Kan ik bellen een glas water?",
              trans: {
                "zh-TW": "很好吃！我可以「打電話給」一杯水嗎？（假朋友陷阱）",
                en: "It's tasty! Can I 'phone' a glass of water? (False friend)",
                es: "¡Está rico! ¿Puedo «llamar por teléfono» un vaso de agua? (Falso amigo)",
                nl: "Het is lekker! ('Bellen' betekent telefoneren, niet bestellen!)"
              },
              tier: "trap",
              feedback: {
                "zh-TW": "假朋友與詞序陷阱！「bellen」是打電話或按門鈴，點餐要用「bestellen」或「mag ik」；而且受詞應放在動詞原形前面（een glas water bestellen）。",
                en: "False friend + word order trap! 'Bellen' means to call on the phone, not order ('bestellen'). Also, the object goes before the infinitive: 'een glas water bestellen'.",
                es: "¡Trampa de falso amigo y orden! «Bellen» significa llamar por teléfono, no pedir («bestellen»). Además, el objeto va antes del infinitivo.",
                nl: "Valse vriend én woordvolgorde! 'Bellen' betekent telefoneren; in een café zeg je 'bestellen' of 'mag ik', met het lijdend voorwerp vóór het laatste werkwoord."
              },
              npcReact: "Haha, bellen hoeft niet, ik sta naast je! Ik pak een glas water voor je."
            },
            {
              text: "Ja, lekker. Mag ik nog een water?",
              trans: {
                "zh-TW": "嗯，很好吃。可以再給我一杯水嗎？",
                en: "Yes, tasty. May I have another water?",
                es: "Sí, está rico. ¿Me traes un agua?",
                nl: "Ja, het is lekker. Mag ik nog wat water?"
              },
              tier: "ok",
              feedback: {
                "zh-TW": "自然又聽得懂！不過指定「een glaasje kraanwater」（一杯自來水）能避免店員直接幫你開一瓶付費礦泉水。",
                en: "Clear and polite! Specifying 'een glaasje kraanwater' (tap water) also avoids getting charged for bottled water.",
                es: "¡Claro y educado! Especificar «een glaasje kraanwater» (agua del grifo) también evita que te traigan agua embotellada de pago.",
                nl: "Prima en beleefd! Als je 'een glaasje kraanwater' zegt, weet de bediening meteen dat je geen flesje hoeft."
              },
              npcReact: "Zeker, gewoon kraanwater of liever met prik? Ik haal even kraanwater!"
            }
          ]
        },
        {
          npc: "Zo, heeft alles gesmaakt? Wil je nog een rondje, of ben je er klaar mee?",
          npcTrans: {
            "zh-TW": "都還滿意嗎？還想再來一杯，還是差不多吃好了？",
            en: "So, did everything taste good? Would you like another round, or are you all set?",
            es: "Bueno, ¿te ha gustado todo? ¿Quieres otra ronda o ya has terminado?",
            nl: "Vond je alles lekker? Wil je nog iets bestellen, of wil je betalen?"
          },
          goal: {
            "zh-TW": "表示要結帳（afrekenen），並詢問是否可以刷金融卡（pinnen）。",
            en: "Ask to settle the bill (afrekenen) and check if you can pay by debit card (pinnen).",
            es: "Pide pagar la cuenta (afrekenen) y pregunta si puedes pagar con tarjeta (pinnen).",
            nl: "Vraag of je mag afrekenen en of je kunt pinnen."
          },
          options: [
            {
              text: "Pardon, de rekening, alstublieft.",
              trans: {
                "zh-TW": "不好意思，請給我帳單。",
                en: "Excuse me, the bill, please.",
                es: "Disculpe, la cuenta, por favor.",
                nl: "Pardon, mag ik de rekening?"
              },
              tier: "ok",
              feedback: {
                "zh-TW": "完全正確且禮貌，但在荷蘭日常最常用動詞「afrekenen」（結帳）並順便問「Kan ik pinnen?」（可以刷卡嗎）。",
                en: "Correct and polite, though in everyday Dutch people usually use 'afrekenen' (to settle up) and ask 'Kan ik pinnen?'.",
                es: "Correcto y educado, aunque en el neerlandés diario se usa mucho más «afrekenen» (pagar la cuenta) junto con «Kan ik pinnen?».",
                nl: "Helemaal correct en beleefd, maar in Nederland hoor je nog vaker 'mag ik afrekenen?' en 'kan ik pinnen?'."
              },
              npcReact: "Tuurlijk, ik haal de rekening en het pinapparaat even!"
            },
            {
              text: "Pardon, mag ik afrekenen? Kan ik pinnen?",
              trans: {
                "zh-TW": "不好意思，我可以結帳嗎？可以刷卡（pinnen）嗎？",
                en: "Excuse me, may I settle the bill? Can I pay by card (pinnen)?",
                es: "Disculpa, ¿puedo pagar la cuenta? ¿Se puede pagar con tarjeta (pinnen)?",
                nl: "Pardon, mag ik betalen? Kan ik met mijn pinpas betalen?"
              },
              tier: "best",
              feedback: {
                "zh-TW": "道地滿分！「afrekenen」是餐廳結帳的標準用語，而「pinnen」更是荷蘭人每天必說的「刷金融卡」動詞。",
                en: "100% authentic! 'Afrekenen' is the go-to verb for paying the bill, and 'pinnen' is the indispensable Dutch verb for paying by card.",
                es: "¡100 % auténtico! «Afrekenen» es el verbo ideal para pagar la cuenta, y «pinnen» es el verbo imprescindible en los Países Bajos para pagar con tarjeta.",
                nl: "Helemaal zoals Nederlanders het zeggen! 'Afrekenen' en 'pinnen' gebruik je in elk café."
              },
              npcReact: "Jazeker, je kunt hier gewoon pinnen! Ik pak het apparaat er even bij."
            },
            {
              text: "Pardon, ik wil betalen het rekening met pin.",
              trans: {
                "zh-TW": "不好意思，我要用刷卡付「那個」帳單。（冠詞與詞序錯誤）",
                en: "Excuse me, I want to pay the (wrong article) bill with pin. (Word order & article error)",
                es: "Disculpa, quiero pagar la (artículo incorrecto) cuenta con tarjeta. (Error de artículo y orden)",
                nl: "Pardon, (fout lidwoord 'het rekening' en foute woordvolgorde bij 'wil betalen')."
              },
              tier: "trap",
              feedback: {
                "zh-TW": "雙重文法陷阱：rekening 是 de 名詞（de rekening）；而且情態動詞「wil」後面，受詞必須放在原形動詞前（ik wil de rekening betalen）！",
                en: "Double grammar trap: 'rekening' is a de-word (de rekening), and with modal verb 'wil', the object must come BEFORE the infinitive: 'ik wil de rekening betalen'!",
                es: "Doble trampa gramatical: «rekening» es «de rekening» (no «het»), y con el verbo modal «wil» el objeto va ANTES del infinitivo: «ik wil de rekening betalen».",
                nl: "Dubbele valkuil: het is 'de rekening', en bij een hulpwerkwoord zoals 'wil' staat het lijdend voorwerp vóór de infinitief: 'ik wil de rekening betalen'."
              },
              npcReact: "Komt helemaal goed, ik breng de rekening en je kunt lekker pinnen."
            }
          ]
        },
        {
          npc: "Dat is dan €8,50 bij elkaar. Je mag je pas ervoor houden. Wil je het bonnetje nog mee?",
          npcTrans: {
            "zh-TW": "總共是 8.50 歐元。你可以把卡片貼上去感應。還需要收據（bonnetje）嗎？",
            en: "That comes to €8.50 altogether. You can tap your card right here. Would you like the receipt?",
            es: "Son 8,50 € en total. Puedes acercar tu tarjeta aquí. ¿Quieres el recibo?",
            nl: "Samen is dat €8,50. Je kunt contactloos betalen. Wil je de bon hebben?"
          },
          goal: {
            "zh-TW": "禮貌地表示不需要收據，並向店員道別祝她有美好的一天。",
            en: "Politely decline the receipt and wish the server a great day.",
            es: "Rechaza educadamente el recibo y deséale un buen día a la camarera.",
            nl: "Zeg vriendelijk dat je het bonnetje niet nodig hebt en wens haar een fijne dag."
          },
          options: [
            {
              text: "Nee, de bonnetje hoeft niet. Doei!",
              trans: {
                "zh-TW": "不用，那個收據不需要。（冠詞錯誤）掰掰！",
                en: "No, the (wrong article) receipt isn't needed. Bye!",
                es: "No, el (artículo incorrecto) recibo no hace falta. ¡Chao!",
                nl: "Nee, (fout lidwoord: verkleinwoorden krijgen altijd 'het', dus 'het bonnetje')."
              },
              tier: "trap",
              feedback: {
                "zh-TW": "de/het 必考規則！所有以「-je」結尾的荷蘭語指小詞（diminutives）一律是 het 名詞，所以一定是「het bonnetje」，絕不是「de bonnetje」！",
                en: "Golden de/het rule! ALL Dutch diminutives ending in '-je' are ALWAYS het-words — so it's 'het bonnetje', never 'de bonnetje'!",
                es: "¡Regla de oro de de/het! TODOS los diminutivos terminados en «-je» llevan siempre «het»: «het bonnetje», nunca «de bonnetje».",
                nl: "Gouden regel: alle verkleinwoorden op '-je' zijn altijd het-woorden! Dus altijd 'het bonnetje', nooit 'de bonnetje'."
              },
              npcReact: "Helemaal prima! Fijne dag verder en doei!"
            },
            {
              text: "Nee, geen bon. Dank je wel en tot ziens!",
              trans: {
                "zh-TW": "不用，不要收據。謝謝你，再見！",
                en: "No, no receipt. Thank you and goodbye!",
                es: "No, sin recibo. ¡Gracias y hasta luego!",
                nl: "Nee, ik hoef geen bon. Bedankt en tot ziens!"
              },
              tier: "ok",
              feedback: {
                "zh-TW": "簡潔又有禮貌！如果想聽起來更溫暖道地，荷蘭人常說「Het bonnetje hoeft niet, hoor. Een fijne dag nog!」。",
                en: "Clean and polite! For extra Dutch warmth, locals love saying 'Het bonnetje hoeft niet, hoor. Een fijne dag nog!'.",
                es: "¡Claro y educado! Para sonar aún más cálido y natural, los neerlandeses suelen decir «Het bonnetje hoeft niet, hoor. Een fijne dag nog!».",
                nl: "Netjes en duidelijk! Met 'Het bonnetje hoeft niet, hoor' en 'een fijne dag nog' klink je nog warmer."
              },
              npcReact: "Graag gedaan! Tot ziens en geniet van Amsterdam!"
            },
            {
              text: "Het bonnetje hoeft niet, hoor. Bedankt en een fijne dag nog!",
              trans: {
                "zh-TW": "收據不用了喔。謝謝你，祝你有美好的一天！",
                en: "No need for the receipt, thanks. Thank you and have a lovely rest of your day!",
                es: "No hace falta el recibo, gracias. ¡Muchas gracias y que tengas un buen día!",
                nl: "Ik heb het bonnetje niet nodig. Bedankt en nog een hele fijne dag!"
              },
              tier: "best",
              feedback: {
                "zh-TW": "完美收尾！荷蘭語語氣詞「hoor」能柔化拒絕的語氣，再加上「het bonnetje」和「een fijne dag nog」，聽起來就像當地人！",
                en: "Perfect finish! The Dutch particle 'hoor' softens the decline, and combining 'het bonnetje' with 'een fijne dag nog' sounds completely native.",
                es: "¡Cierre perfecto! La partícula «hoor» suaviza la respuesta, y combinar «het bonnetje» con «een fijne dag nog» suena totalmente nativo.",
                nl: "Perfect afgesloten! Het woordje 'hoor' maakt je antwoord lekker vriendelijk en 'een fijne dag nog' is heerlijk Nederlands."
              },
              npcReact: "Jij ook een hele fijne dag nog! Tot de volgende keer!"
            }
          ]
        }
      ],
      keyPhrases: [
        {
          target: "Mag ik een koffie verkeerd?",
          pron: "mahkh ik uhn KOF-ee ver-KEERT",
          meaning: {
            "zh-TW": "我可以點一杯荷蘭牛奶咖啡（多奶拿鐵）嗎？",
            en: "May I have a koffie verkeerd (Dutch latte)?",
            es: "¿Me pones un koffie verkeerd (café con mucha leche)?",
            nl: "Beleefde manier om een koffie met veel warme melk te bestellen."
          },
          exampleTarget: "Goedemiddag, mag ik een koffie verkeerd en een stuk appeltaart?",
          exampleTrans: {
            "zh-TW": "午安，請問可以給我一杯牛奶咖啡和一塊蘋果派嗎？",
            en: "Good afternoon, may I have a koffie verkeerd and a slice of apple pie?",
            es: "Buenas tardes, ¿me pones un koffie verkeerd y un trozo de tarta de manzana?",
            nl: "Goedemiddag, ik wil graag een koffie verkeerd en een stuk appeltaart bestellen."
          }
        },
        {
          target: "Wat gezellig!",
          pron: "vaht khuh-ZEL-ikh",
          meaning: {
            "zh-TW": "這裡真溫馨／氣氛真好！",
            en: "How cozy / pleasant!",
            es: "¡Qué acogedor / qué buen ambiente!",
            nl: "Uitdrukking om te zeggen dat de sfeer heel warm en fijn is."
          },
          exampleTarget: "Wat is het hier lekker gezellig op het terras!",
          exampleTrans: {
            "zh-TW": "在露天座位這裡真是舒服又溫馨！",
            en: "How wonderfully cozy it is out here on the terrace!",
            es: "¡Qué maravillosamente acogedor se está aquí en la terraza!",
            nl: "Het is hier buiten op het terras echt heel fijn en knus!"
          }
        },
        {
          target: "Smaakt het?",
          pron: "smahkt het",
          meaning: {
            "zh-TW": "好吃嗎？／合胃口嗎？",
            en: "Does it taste good? / Enjoying your meal?",
            es: "¿Está rico? / ¿Te gusta la comida?",
            nl: "Vraag van de bediening of je het eten en drinken lekker vindt."
          },
          exampleTarget: "Smaakt het, of kan ik nog iets voor je halen?",
          exampleTrans: {
            "zh-TW": "還合胃口嗎？還是我可以再幫你拿點什麼？",
            en: "Is everything tasting good, or can I get you anything else?",
            es: "¿Está todo rico o te puedo traer algo más?",
            nl: "Vind je het lekker, of wil je nog iets bijbestellen?"
          }
        },
        {
          target: "Mag ik afrekenen?",
          pron: "mahkh ik AHV-ray-kuh-nuh",
          meaning: {
            "zh-TW": "請問我可以結帳嗎？",
            en: "May I pay / settle the bill?",
            es: "¿Puedo pagar la cuenta?",
            nl: "De meest gebruikelijke manier om te vragen of je kunt betalen."
          },
          exampleTarget: "Pardon, mag ik met mijn pinpas afrekenen?",
          exampleTrans: {
            "zh-TW": "不好意思，請問我可以用金融卡結帳嗎？",
            en: "Excuse me, may I pay with my debit card?",
            es: "Disculpe, ¿puedo pagar la cuenta con mi tarjeta de débito?",
            nl: "Pardon, kan ik de rekening met mijn bankpas betalen?"
          }
        },
        {
          target: "Kan ik pinnen?",
          pron: "kahn ik PIN-uh",
          meaning: {
            "zh-TW": "我可以刷卡嗎？（荷蘭日常必備動詞）",
            en: "Can I pay by debit card?",
            es: "¿Puedo pagar con tarjeta?",
            nl: "Vragen of je met je bankpas of telefoon kunt betalen."
          },
          exampleTarget: "Sorry, ik heb geen contant geld. Kan ik hier pinnen?",
          exampleTrans: {
            "zh-TW": "抱歉，我身上沒現金。這裡可以刷卡嗎？",
            en: "Sorry, I don't have cash. Can I pay by card here?",
            es: "Perdón, no llevo efectivo. ¿Se puede pagar con tarjeta aquí?",
            nl: "Sorry, ik heb geen briefgeld of munten bij me. Kan ik met mijn pas betalen?"
          }
        },
        {
          target: "Het bonnetje hoeft niet.",
          pron: "het BON-uh-tyuh hooft neet",
          meaning: {
            "zh-TW": "收據不用了。（指小詞一律用 het）",
            en: "No need for the receipt. (All -je diminutives take 'het')",
            es: "No hace falta el recibo. (Todos los diminutivos en -je llevan «het»)",
            nl: "Vriendelijke manier om te zeggen dat je de kassabon niet mee hoeft."
          },
          exampleTarget: "Het bonnetje hoeft niet, hoor. Fijne dag nog!",
          exampleTrans: {
            "zh-TW": "收據不用了喔。祝你有美好的一天！",
            en: "No need for the receipt, thanks. Have a great day!",
            es: "No hace falta el recibo, gracias. ¡Que tengas un buen día!",
            nl: "Ik hoef de bon niet mee, bedankt. Nog een fijne dag!"
          }
        }
      ]
    },
    {
      id: "rp_nl_a2_trein",
      level: "A2",
      icon: "🚆",
      nativeTitle: "Op Utrecht Centraal",
      title: {
        "zh-TW": "烏特勒支中央車站轉車",
        en: "At Utrecht Centraal Station",
        es: "En la estación de Utrecht Centraal",
        nl: "Op Utrecht Centraal"
      },
      setting: {
        "zh-TW": "你在荷蘭最繁忙的鐵路樞紐烏特勒支中央車站，準備搭 NS 火車前往鹿特丹，但螢幕上突然顯示誤點（vertraging）。你需要向站務員詢問替代路線、轉車（overstappen）與 OV-chipkaart 刷卡規則。",
        en: "You're at Utrecht Centraal, the hub of the Dutch NS rail network. Your train to Rotterdam is delayed (vertraging). Ask NS staff about an alternative route, transferring (overstappen), and OV-chipkaart check-in/out rules.",
        es: "Estás en Utrecht Centraal, el gran nudo ferroviario de NS en los Países Bajos. Tu tren a Róterdam lleva retraso (vertraging). Pregunta al personal por una ruta alternativa, trasbordos (overstappen) y las reglas de la tarjeta OV-chipkaart.",
        nl: "Je bent op Utrecht Centraal, het drukste treinstation van Nederland. Je trein naar Rotterdam heeft vertraging. Je vraagt een NS-medewerker naar een alternatief, overstappen en in- en uitchecken met je OV-chipkaart."
      },
      npcName: "Bram",
      npcAvatar: "🧑‍✈️",
      npcRole: {
        "zh-TW": "NS 荷蘭國鐵站務員",
        en: "NS Station Staff",
        es: "Personal de la estación NS",
        nl: "NS-medewerker"
      },
      turns: [
        {
          npc: "Goedemiddag! Kan ik u ergens mee helpen? U kijkt een beetje bezorgd naar het vertrekbord.",
          npcTrans: {
            "zh-TW": "午安！請問有什麼我可以幫忙的嗎？你看起來有點擔心地盯著發車時刻表。",
            en: "Good afternoon! Can I help you with anything? You look a bit worried staring at the departure board.",
            es: "¡Buenas tardes! ¿Puedo ayudarle en algo? Parece un poco preocupado mirando el panel de salidas.",
            nl: "Goedemiddag! Waarmee kan ik u helpen? U kijkt wat ongerust naar de vertrektijden."
          },
          goal: {
            "zh-TW": "告訴站務員往鹿特丹的城際列車誤點了，並詢問大約會延誤多久。",
            en: "Explain that the intercity to Rotterdam is delayed and ask how long it will take.",
            es: "Explica que el Intercity a Róterdam lleva retraso y pregunta cuánto durará.",
            nl: "Vertel dat de intercity naar Rotterdam vertraging heeft en vraag hoe lang het duurt."
          },
          options: [
            {
              text: "Pardon, de intercity naar Rotterdam heeft vertraging. Weet u hoe lang het duurt?",
              trans: {
                "zh-TW": "不好意思，往鹿特丹的城際列車誤點了。請問您知道會延誤多久嗎？",
                en: "Excuse me, the intercity to Rotterdam is delayed. Do you know how long it will take?",
                es: "Disculpe, el Intercity hacia Róterdam lleva retraso. ¿Sabe cuánto va a tardar?",
                nl: "Pardon, de trein naar Rotterdam rijdt later dan gepland. Hoe lang moeten we wachten?"
              },
              tier: "best",
              feedback: {
                "zh-TW": "非常準確！「heeft vertraging」（誤點）是荷蘭鐵路標準說法，而且間接問句「hoe lang het duurt」把動詞正確放在句尾。",
                en: "Spot on! 'Heeft vertraging' is the exact Dutch phrase for 'is delayed', and the indirect question 'hoe lang het duurt' puts the verb cleanly at the end.",
                es: "¡Exacto! «Heeft vertraging» es la expresión precisa para «lleva retraso», y la pregunta indirecta «hoe lang het duurt» coloca bien el verbo al final.",
                nl: "Heel goed! 'Heeft vertraging' is de juiste uitdrukking, en in de bijzin 'hoe lang het duurt' staat het werkwoord netjes achteraan."
              },
              npcReact: "Ja, er is helaas een wisselstoring, dus deze trein heeft zo'n twintig minuten vertraging."
            },
            {
              text: "Hallo, de trein naar Rotterdam is laat. Hoeveel minuten wachten?",
              trans: {
                "zh-TW": "你好，去鹿特丹的火車晚了。要等幾分鐘？",
                en: "Hello, the train to Rotterdam is late. How many minutes to wait?",
                es: "Hola, el tren a Róterdam llega tarde. ¿Cuántos minutos hay que esperar?",
                nl: "Hallo, de trein naar Rotterdam komt te laat. Hoe lang moet ik wachten?"
              },
              tier: "ok",
              feedback: {
                "zh-TW": "意思傳達得很清楚，但荷蘭語講火車誤點習慣用「heeft vertraging」而不是「is laat」，而且補上完整問句會更自然。",
                en: "Your meaning is clear, but in Dutch trains 'hebben vertraging' rather than 'zijn laat', and a full question sounds smoother.",
                es: "Se entiende bien, pero en neerlandés los trenes «hebben vertraging» en lugar de «zijn laat», y una pregunta completa suena más natural.",
                nl: "Duidelijk genoeg, maar bij treinen zeg je liever 'heeft vertraging' dan 'is laat', en een volledige zin klinkt nog beter."
              },
              npcReact: "Hij heeft ongeveer twintig minuten vertraging door een wisselstoring."
            },
            {
              text: "Pardon, de trein naar Rotterdam heeft vertraging. Weet u hoe lang duurt het?",
              trans: {
                "zh-TW": "不好意思，往鹿特丹的火車誤點了。您知道「要多久它」嗎？（子句詞序錯誤）",
                en: "Excuse me, the train to Rotterdam is delayed. Do you know how long does it take? (Word order error)",
                es: "Disculpe, el tren a Róterdam lleva retraso. ¿Sabe cuánto dura? (Error de orden en subordinada)",
                nl: "Pardon, (fout in de bijzin: na 'weet u hoe lang' gaat het werkwoord naar het einde: 'hoe lang het duurt')."
              },
              tier: "trap",
              feedback: {
                "zh-TW": "子句詞序陷阱！直接問句是「Hoe lang duurt het?」，但接在「Weet u ...」後變成間接問句時，動詞必須移到句尾：「hoe lang het duurt」。",
                en: "Subordinate word-order trap! Direct question = 'Hoe lang duurt het?', but after 'Weet u...' it becomes an indirect question so the verb moves to the end: 'hoe lang het duurt'.",
                es: "¡Trampa de orden en subordinadas! Pregunta directa: «Hoe lang duurt het?», pero tras «Weet u...» el verbo pasa al final: «hoe lang het duurt».",
                nl: "Valkuil bij bijzinnen! Een losse vraag is 'Hoe lang duurt het?', maar na 'Weet u...' schuift het werkwoord naar achteren: 'hoe lang het duurt'."
              },
              npcReact: "Ongeveer twintig minuten helaas, door een storing bij een wissel."
            }
          ]
        },
        {
          npc: "Als u niet wilt wachten, kunt u over zes minuten de trein richting Den Haag nemen en in Gouda overstappen.",
          npcTrans: {
            "zh-TW": "如果您不想等，六分鐘後可以搭往海牙方向的火車，然後在豪達（Gouda）轉車。",
            en: "If you don't want to wait, you can take the train toward The Hague in six minutes and transfer at Gouda.",
            es: "Si no quiere esperar, puede coger el tren dirección La Haya en seis minutos y hacer trasbordo en Gouda.",
            nl: "Als u sneller wilt gaan, vertrekt er over zes minuten een trein naar Den Haag. In Gouda kunt u dan overstappen."
          },
          goal: {
            "zh-TW": "詢問這班替代火車在第幾月台（spoor）發車，以及要在哪裡轉車。",
            en: "Ask which platform (spoor) that train leaves from and confirm the transfer.",
            es: "Pregunta desde qué andén (spoor) sale ese tren y confirma el trasbordo.",
            nl: "Vraag vanaf welk spoor die trein vertrekt en waar je moet overstappen."
          },
          options: [
            {
              text: "Moet ik dan bij Gouda overstappen en op welke spoor vertrekt de trein?",
              trans: {
                "zh-TW": "那我要在豪達轉車嗎？火車在「哪一個（錯誤冠詞）」月台發車？",
                en: "Do I transfer at Gouda then, and on which (wrong gender) platform does the train leave?",
                es: "¿Tengo que hacer trasbordo en Gouda y desde qué (género incorrecto) andén sale el tren?",
                nl: "Moet ik in Gouda overstappen? (Fout: 'spoor' is een het-woord, dus 'welk spoor', niet 'welke spoor'!)"
              },
              tier: "trap",
              feedback: {
                "zh-TW": "de/het 詞性陷阱！「spoor」（月台／軌道）是 het 名詞（het spoor），所以疑問詞不加 -e，一定要說「Op welk spoor」，不能說「welke spoor」！",
                en: "de/het gender trap! 'Spoor' (platform/track) is a het-word (het spoor), so 'welk' takes NO '-e': always say 'Op welk spoor', never 'welke spoor'!",
                es: "¡Trampa de género de/het! «Spoor» (andén/vía) lleva «het» (het spoor), así que se dice «Op welk spoor» sin «-e», nunca «welke spoor».",
                nl: "Let op het lidwoord! Het is 'het spoor', dus zonder -e: altijd 'op welk spoor', nooit 'welke spoor'!"
              },
              npcReact: "Hij vertrekt van spoor 14, en in Gouda stapt u over op de Sprinter naar Rotterdam."
            },
            {
              text: "O, goed om te weten! Op welk spoor vertrekt die trein, en waar moet ik overstappen?",
              trans: {
                "zh-TW": "喔，幸好有問！請問那班火車在第幾月台發車，我又要在哪裡轉車呢？",
                en: "Oh, good to know! Which platform does that train leave from, and where do I need to transfer?",
                es: "¡Ah, bueno saberlo! ¿Desde qué andén sale ese tren y dónde tengo que hacer trasbordo?",
                nl: "Fijn om te weten! Vanaf welk spoor gaat die trein en waar stap ik over?"
              },
              tier: "best",
              feedback: {
                "zh-TW": "非常流暢！「Op welk spoor」精準搭配 het 名詞，加上自然反應「goed om te weten」與「overstappen」，車站溝通零障礙。",
                en: "Super smooth! 'Op welk spoor' nails the het-word agreement, and 'goed om te weten' + 'overstappen' sound completely natural.",
                es: "¡Muy fluido! «Op welk spoor» acierta con la concordancia de «het», y «goed om te weten» + «overstappen» suenan muy naturales.",
                nl: "Heel vloeiend! 'Op welk spoor' is grammaticaal helemaal juist en 'goed om te weten' klinkt lekker natuurlijk."
              },
              npcReact: "Die vertrekt vanaf spoor 14. In Gouda stapt u over op de Sprinter naar Rotterdam Centraal."
            },
            {
              text: "Oké, van welk spoor gaat de trein naar Gouda?",
              trans: {
                "zh-TW": "好的，去豪達的火車從哪個月台開？",
                en: "Okay, from which platform does the train to Gouda leave?",
                es: "Vale, ¿desde qué andén sale el tren a Gouda?",
                nl: "Oké, vanaf welk spoor vertrekt de trein richting Gouda?"
              },
              tier: "ok",
              feedback: {
                "zh-TW": "簡潔且「welk spoor」完全正確！順便確認轉車細節會更保險，避免上錯月台。",
                en: "Concise and 'welk spoor' is spot on! Confirming the transfer details as well is even safer when rushing.",
                es: "¡Conciso y «welk spoor» está perfecto! Confirmar también los detalles del trasbordo te dará más seguridad.",
                nl: "Kort en correct met 'welk spoor'! Even navragen hoe het overstappen werkt is ook handig."
              },
              npcReact: "Vanaf spoor 14! En in Gouda moet u dan even overstappen op de Sprinter naar Rotterdam."
            }
          ]
        },
        {
          npc: "De trein vertrekt van spoor 14. In Gouda komt u aan op spoor 8 en uw aansluiting staat aan de overkant van het perron.",
          npcTrans: {
            "zh-TW": "這班車從第 14 月台發車。您在豪達會停靠第 8 月台，轉乘的列車就在同一月台的對面。",
            en: "The train leaves from platform 14. In Gouda you arrive at platform 8 and your connection is right across the platform.",
            es: "El tren sale del andén 14. En Gouda llega al andén 8 y su enlace está justo al otro lado del mismo andén.",
            nl: "De trein gaat vanaf spoor 14. In Gouda stapt u uit op spoor 8 en staat de volgende trein recht tegenover u."
          },
          goal: {
            "zh-TW": "說明自己今天有點趕時間，並確認在豪達是否有足夠時間轉車。",
            en: "Mention that you're in a bit of a hurry today and ask if you have enough time to transfer in Gouda.",
            es: "Di que hoy tienes algo de prisa y pregunta si te dará tiempo a hacer el trasbordo en Gouda.",
            nl: "Zeg dat je vandaag wat haast hebt en vraag of je genoeg tijd hebt om over te stappen."
          },
          options: [
            {
              text: "Heb ik genoeg tijd op Gouda voor de volgende trein?",
              trans: {
                "zh-TW": "我在豪達有足夠時間搭下一班火車嗎？",
                en: "Do I have enough time at Gouda for the next train?",
                es: "¿Tengo suficiente tiempo en Gouda para el siguiente tren?",
                nl: "Lukt het qua tijd om de volgende trein in Gouda te halen?"
              },
              tier: "ok",
              feedback: {
                "zh-TW": "很清楚也很實用！不過城市前介系詞常用「in Gouda」，並搭配「om over te stappen」會更道地。",
                en: "Clear and practical! Using 'in Gouda' (for cities) and 'om over te stappen' will make your Dutch sound even sharper.",
                es: "¡Claro y práctico! Usar «in Gouda» (para ciudades) y «om over te stappen» hará que suene todavía mejor.",
                nl: "Duidelijk en praktisch! Met 'in Gouda' en 'om over te stappen' klinkt de zin nog net iets vloeiender."
              },
              npcReact: "Zeker, u heeft vijf minuten en u hoeft de trap niet eens op!"
            },
            {
              text: "Vandaag ik heb haast, dus heb ik genoeg tijd om overstappen?",
              trans: {
                "zh-TW": "今天我趕時間，所以我有足夠時間「轉車」嗎？（雙重詞序與不定式錯誤）",
                en: "Today I have hurry, so do I have enough time to transfer? (V2 & separable verb error)",
                es: "Hoy yo tengo prisa, ¿tengo tiempo para hacer trasbordo? (Error de V2 y verbo separable)",
                nl: "Fout: na 'Vandaag' krijg je inversie ('heb ik'), en bij een scheidbaar werkwoord komt 'te' ertussen: 'om over te stappen'."
              },
              tier: "trap",
              feedback: {
                "zh-TW": "雙重文法陷阱：1) 時間副詞「Vandaag」放句首必須倒裝成「Vandaag heb ik haast」；2) 可分動詞「overstappen」加 te 時，te 要夾在中間：「om over te stappen」！",
                en: "Double grammar trap: 1) Fronted 'Vandaag' triggers V2 inversion ('Vandaag heb ik haast'); 2) With separable verbs, 'te' splits the verb: 'om over te stappen'!",
                es: "Doble trampa gramatical: 1) «Vandaag» al inicio exige inversión V2 («Vandaag heb ik haast»); 2) En verbos separables, «te» va en medio: «om over te stappen».",
                nl: "Dubbele valkuil: na 'Vandaag' komt inversie ('Vandaag heb ik'), en bij het scheidbare werkwoord 'overstappen' staat 'te' ertussen: 'om over te stappen'!"
              },
              npcReact: "Geen zorgen, u heeft vijf minuten om over te stappen, dat redt u makkelijk!"
            },
            {
              text: "Vandaag heb ik een beetje haast. Heb ik genoeg tijd om in Gouda over te stappen?",
              trans: {
                "zh-TW": "我今天有點趕時間。請問我有足夠時間在豪達轉車嗎？",
                en: "I'm in a bit of a hurry today. Do I have enough time to transfer in Gouda?",
                es: "Hoy tengo un poco de prisa. ¿Tengo suficiente tiempo para hacer trasbordo en Gouda?",
                nl: "Ik ben vandaag een beetje gehaast. Heb ik in Gouda genoeg overstaptijd?"
              },
              tier: "best",
              feedback: {
                "zh-TW": "A2 模範句！句首時間副詞後的倒裝「Vandaag heb ik」與可分動詞不定式「om ... over te stappen」全都一次命中。",
                en: "Model A2 Dutch! Both the V2 inversion ('Vandaag heb ik') and the split separable infinitive ('om ... over te stappen') are nailed.",
                es: "¡Neerlandés A2 ejemplar! Tanto la inversión V2 («Vandaag heb ik») como el infinitivo separable («om ... over te stappen») están impecables.",
                nl: "Uitstekend Nederlands! Zowel de inversie ('Vandaag heb ik') als het scheidbare werkwoord ('om ... over te stappen') zijn helemaal raak."
              },
              npcReact: "Ja hoor, u heeft vijf minuten en de trein staat direct aan de overkant. Dat haalt u ruim!"
            }
          ]
        },
        {
          npc: "U heeft vijf minuten overstaptijd en hoeft alleen maar even het perron over te steken. Heeft u al ingecheckt?",
          npcTrans: {
            "zh-TW": "您有五分鐘轉車時間，只要走到月台對面就好。您已經刷卡進站（ingecheckt）了嗎？",
            en: "You have five minutes to transfer and only need to walk across the platform. Have you already checked in?",
            es: "Tiene cinco minutos de trasbordo y solo tiene que cruzar al otro lado del andén. ¿Ya ha hecho el check-in?",
            nl: "U heeft vijf minuten en hoeft alleen naar de andere kant van het perron te lopen. Bent u al ingecheckt?"
          },
          goal: {
            "zh-TW": "詢問在豪達轉車時是否需要用 OV-chipkaart 先刷出再刷進，或因為同屬 NS 而不用。",
            en: "Ask if you need to check out with your OV-chipkaart during the transfer, or if you stay with NS.",
            es: "Pregunta si debes hacer check-out con tu OV-chipkaart al trasbordar o si sigues con NS.",
            nl: "Vraag of je tijdens het overstappen moet uitchecken met je OV-chipkaart of dat je bij NS blijft."
          },
          options: [
            {
              text: "Moet ik tijdens het overstappen uitchecken met mijn OV-chipkaart, of blijf ik bij NS?",
              trans: {
                "zh-TW": "請問我轉車時需要用 OV-chipkaart 刷出嗎，還是都搭 NS 就不用？",
                en: "Do I need to check out with my OV-chipkaart during the transfer, or do I stay with NS?",
                es: "¿Tengo que hacer check-out con mi OV-chipkaart durante el trasbordo o sigo viajando con NS?",
                nl: "Moet ik in Gouda uitchecken met mijn OV-chipkaart, of reis ik gewoon verder met NS?"
              },
              tier: "best",
              feedback: {
                "zh-TW": "超實用荷蘭生活常識！搭同家鐵路公司（如 NS 轉 NS）不用刷出，換不同業者（如 NS 轉 Arriva）才要重新刷卡，語法也毫無破綻。",
                en: "Crucial Dutch transit know-how! You only check out/in when switching rail operators (e.g. NS to Arriva), not NS-to-NS — and your phrasing is spot on.",
                es: "¡Dato clave del transporte neerlandés! Solo haces check-out/in al cambiar de operador (p. ej. de NS a Arriva), no entre trenes de NS. ¡Y la frase es perfecta!",
                nl: "Slimme vraag en geweldig Nederlands! Bij overstappen binnen NS hoef je inderdaad niet uit te checken, alleen als je van vervoerder wisselt."
              },
              npcReact: "Goeie vraag! Beide treinen zijn van NS, dus u hoeft in Gouda niet uit te checken — pas in Rotterdam!"
            },
            {
              text: "Moet ik mijn OV-chipkaart uitchecken omdat ik neem een andere trein?",
              trans: {
                "zh-TW": "我需要刷出我的 OV-chipkaart「因為我搭另一班火車」嗎？（omdat 詞序錯誤）",
                en: "Do I have to check out my OV-chipkaart because I take another train? (omdat word order error)",
                es: "¿Debo hacer check-out porque cojo otro tren? (Error de orden con omdat)",
                nl: "Fout: na 'omdat' gaat het werkwoord naar het einde van de zin ('omdat ik een andere trein neem')."
              },
              tier: "trap",
              feedback: {
                "zh-TW": "omdat 詞序陷阱！連接詞「omdat」（因為）引導副詞子句，動詞必須移到最後：「omdat ik een andere trein neem」；且人是「met mijn OV-chipkaart uitchecken」。",
                en: "Classic 'omdat' word-order trap! After 'omdat', the conjugated verb MUST go to the very end: 'omdat ik een andere trein neem'.",
                es: "¡Clásica trampa de orden con «omdat»! Tras «omdat», el verbo conjugado DEBE ir al final: «omdat ik een andere trein neem».",
                nl: "Bekende valkuil bij 'omdat'! Na 'omdat' staat de persoonsvorm altijd helemaal aan het einde: 'omdat ik een andere trein neem'."
              },
              npcReact: "Nee hoor, omdat beide treinen van NS zijn, hoeft u pas op Rotterdam Centraal uit te checken."
            },
            {
              text: "Moet ik mijn kaart weer scannen in Gouda?",
              trans: {
                "zh-TW": "我在豪達需要再掃描一次卡片嗎？",
                en: "Do I have to scan my card again in Gouda?",
                es: "¿Tengo que volver a escanear mi tarjeta en Gouda?",
                nl: "Moet ik mijn OV-chipkaart in Gouda opnieuw tegen het paaltje houden?"
              },
              tier: "ok",
              feedback: {
                "zh-TW": "站務員完全懂你的意思，不過在荷蘭大眾運輸中，大家固定說「in- en uitchecken」而不是「scannen」。",
                en: "Completely understood, though in Dutch public transport everyone specifically says 'in- en uitchecken' rather than 'scannen'.",
                es: "Se entiende perfectamente, aunque en el transporte público neerlandés siempre se dice «in- en uitchecken» en lugar de «scannen».",
                nl: "Helemaal begrijpelijk, al gebruiken we in het Nederlandse ov altijd de termen 'inchecken' en 'uitchecken'."
              },
              npcReact: "Nee, u blijft bij NS, dus u hoeft pas in Rotterdam uit te checken!"
            }
          ]
        },
        {
          npc: "U blijft gewoon bij NS, dus pas op Rotterdam Centraal uitchecken. In de NS-app ziet u trouwens ook steeds de actuele tijden.",
          npcTrans: {
            "zh-TW": "您全程都搭 NS，所以到了鹿特丹中央車站再刷出就好。順帶一提，在 NS App 上也能隨時看到即時時刻。",
            en: "You're staying with NS, so only check out at Rotterdam Centraal. By the way, you can also see live times in the NS app.",
            es: "Sigue viajando con NS, así que haga el check-out recién en Rotterdam Centraal. Por cierto, en la app de NS puede ver los horarios en tiempo real.",
            nl: "Omdat u bij NS blijft, checkt u pas uit in Rotterdam. In de NS-app staan ook altijd de nieuwste vertrektijden."
          },
          goal: {
            "zh-TW": "向站務員道謝，並詢問若誤點超過三十分鐘是否可以申請退費（geld terugvragen）。",
            en: "Thank them and ask if you can claim a refund (geld terugvragen) if the delay exceeds 30 minutes.",
            es: "Da las gracias y pregunta si puedes pedir un reembolso (geld terugvragen) si el retraso supera los 30 minutos.",
            nl: "Bedank hem en vraag of je geld kunt terugvragen bij meer dan dertig minuten vertraging."
          },
          options: [
            {
              text: "Bedankt! Kan ik geld terugkrijgen als de vertraging groot is?",
              trans: {
                "zh-TW": "謝謝！如果誤點很嚴重，我可以拿回退費嗎？",
                en: "Thanks! Can I get money back if the delay is big?",
                es: "¡Gracias! ¿Puedo recuperar dinero si el retraso es grande?",
                nl: "Bedankt! Krijg ik geld terug bij een grote vertraging?"
              },
              tier: "ok",
              feedback: {
                "zh-TW": "文法完全正確也很清楚！若提到 NS 的標準門檻「meer dan dertig minuten」（超過 30 分鐘）並用「geld terugvragen」，會更專業道地。",
                en: "Grammatically correct and clear! Mentioning NS's 30-minute threshold ('meer dan dertig minuten') and 'geld terugvragen' makes it even sharper.",
                es: "¡Gramaticalmente correcto y claro! Mencionar el umbral de 30 minutos de NS («meer dan dertig minuten») y «geld terugvragen» lo hace aún más preciso.",
                nl: "Goed en correct Nederlands! Met 'meer dan dertig minuten' en 'geld terugvragen' zit je helemaal op het spoor van de NS-regels."
              },
              npcReact: "Ja, vanaf dertig minuten vertraging kunt u via NS geld terugvragen."
            },
            {
              text: "Fijn, dank u wel! En als ik meer dan dertig minuten vertraging heb, kan ik dan geld terugvragen?",
              trans: {
                "zh-TW": "太好了，謝謝您！那如果我誤點超過三十分鐘，可以申請退費嗎？",
                en: "Great, thank you! And if I'm delayed by more than thirty minutes, can I claim a refund?",
                es: "¡Genial, muchas gracias! Y si tengo más de treinta minutos de retraso, ¿puedo solicitar un reembolso?",
                nl: "Fijn, bedankt! Mag ik geld terugvragen als ik langer dan een half uur vertraging heb?"
              },
              tier: "best",
              feedback: {
                "zh-TW": "完美！你同時駕馭了兩個進階結構：條件子句「als ... heb」動詞放句尾，以及緊接在後的主句倒裝「kan ik dan ...」，還掌握了荷蘭國鐵 30 分鐘退費規定！",
                en: "Brilliant! You nailed both the verb-final 'als'-clause ('als ik ... heb') AND the main-clause inversion right after it ('kan ik dan...'), plus real NS 30-minute refund knowledge!",
                es: "¡Brillante! Dominaste tanto el verbo al final tras «als» («als ik ... heb») como la inversión posterior («kan ik dan...»), ¡y además conoces la regla real de reembolso de NS!",
                nl: "Uitstekend! De bijzin met 'als' (werkwoord aan het eind) én de inversie daarna ('kan ik dan') kloppen allebei precies."
              },
              npcReact: "Precies! Vanaf dertig minuten vertraging kunt u online heel makkelijk geld terugvragen via Mijn NS."
            },
            {
              text: "Bedankt! Als ik heb meer dan dertig minuten vertraging, ik kan geld vragen voor?",
              trans: {
                "zh-TW": "謝謝！如果我有超過三十分鐘誤點，我可以「要錢為了」？（多重語法與英文直譯陷阱）",
                en: "Thanks! If I have >30 min delay, I can ask for money? (Clause order & English calque)",
                es: "¡Gracias! Si tengo más de 30 minutos de retraso, ¿puedo pedir dinero? (Error de orden y calco del inglés)",
                nl: "Fout: werkwoord achteraan bij 'als' ('heb'), daarna inversie ('kan ik'), en zeg 'geld terugvragen' (niet 'vragen voor')."
              },
              tier: "trap",
              feedback: {
                "zh-TW": "三重陷阱：1)「als」子句動詞放最後（... vertraging heb）；2) 主句接在子句後要倒裝（kan ik）；3) 荷蘭語不說英文直譯的「vragen voor」，退費要用「geld terugvragen」！",
                en: "Triple trap: 1) Verb-final after 'als' ('... vertraging heb'); 2) Inversion in the main clause ('kan ik'); 3) Never calque English 'ask for' as 'vragen voor' — use 'geld terugvragen' (or 'vragen om')!",
                es: "Triple trampa: 1) Verbo al final tras «als» («... vertraging heb»); 2) Inversión en la principal («kan ik»); 3) Nunca traduzcas «ask for» como «vragen voor»; usa «geld terugvragen».",
                nl: "Drie valkuilen: werkwoord achteraan na 'als', inversie in de hoofdzin ('kan ik'), en zeg 'geld terugvragen' (niet het anglicisme 'vragen voor')."
              },
              npcReact: "Ja, als u meer dan dertig minuten vertraging heeft, kunt u inderdaad geld terugvragen via onze website."
            }
          ]
        },
        {
          npc: "Klopt, vanaf dertig minuten kunt u dat aanvragen. Spoor 14 is daar rechts met de roltrap naar beneden — u heeft nog vier minuten!",
          npcTrans: {
            "zh-TW": "沒錯，滿三十分鐘就可以申請。第 14 月台就在右邊搭手扶梯下去——您還有四分鐘喔！",
            en: "That's right, from thirty minutes you can claim it. Platform 14 is right over there down the escalator — you still have four minutes!",
            es: "Exacto, a partir de treinta minutos puede solicitarlo. El andén 14 está ahí a la derecha bajando por la escalera mecánica; ¡todavía le quedan cuatro minutos!",
            nl: "Precies, vanaf dertig minuten lukt dat. Voor spoor 14 gaat u rechts de roltrap af — u heeft nog vier minuten!"
          },
          goal: {
            "zh-TW": "誠摯感謝站務員的協助，表示自己馬上前往第 14 月台，並禮貌道別。",
            en: "Warmly thank the staff member, say you'll head straight to platform 14, and say goodbye.",
            es: "Agradece cálidamente al empleado, di que vas enseguida al andén 14 y despídete.",
            nl: "Bedank de medewerker hartelijk, zeg dat je meteen naar spoor 14 loopt en wens hem een fijne dag."
          },
          options: [
            {
              text: "Super, dank u! Ik zie het op mijn map staan — moet ik naar de spoor 14?",
              trans: {
                "zh-TW": "太棒了謝謝！我在我的「資料夾」上看到了——我要去「那個（錯誤冠詞）」14 月台嗎？",
                en: "Super, thank you! I see it on my 'folder' — should I go to the (wrong article) platform 14?",
                es: "¡Súper, gracias! Lo veo en mi «carpeta»... ¿tengo que ir al (artículo incorrecto) andén 14?",
                nl: "Fout: 'map' betekent geen plattegrond/kaart, maar een dossiermap, en bij 'spoor 14' gebruik je geen 'de'!"
              },
              tier: "trap",
              feedback: {
                "zh-TW": "假朋友與冠詞陷阱！荷蘭語的「map」是指「資料夾」，地圖要說「kaart」或「plattegrond」；而且「spoor 14」前面不加「de」（就算加冠詞也是 het spoor）！",
                en: "False friend + article trap! Dutch 'map' means 'folder', NOT map ('kaart'/'plattegrond')! And numbered platforms don't take 'de' — just say 'naar spoor 14'.",
                es: "¡Falso amigo y artículo! En neerlandés, «map» significa «carpeta», no mapa («kaart»/«plattegrond»). Y delante de «spoor 14» no va «de».",
                nl: "Valse vriend én fout lidwoord! Een 'map' is voor papieren (niet een 'kaart' of 'plattegrond'), en je zegt gewoon 'naar spoor 14' (zonder 'de')."
              },
              npcReact: "Ja, gewoon recht naar spoor 14! Goede reis!"
            },
            {
              text: "Dank u wel voor uw hulp! Ik ga nu naar spoor 14.",
              trans: {
                "zh-TW": "謝謝您的幫忙！我現在就去第 14 月台。",
                en: "Thank you for your help! I'm heading to platform 14 now.",
                es: "¡Muchas gracias por su ayuda! Voy ahora mismo al andén 14.",
                nl: "Bedankt voor uw hulp! Ik loop nu naar spoor 14."
              },
              tier: "ok",
              feedback: {
                "zh-TW": "禮貌又自然，毫無錯誤！如果加上「Dan loop ik meteen naar ...」與「Fijne dag nog!」，會更有在地感。",
                en: "Polite, natural, and error-free! Adding 'Dan loop ik meteen...' and 'Fijne dag nog!' adds an extra native sparkle.",
                es: "¡Educado, natural y sin errores! Añadir «Dan loop ik meteen...» y «Fijne dag nog!» le da un toque aún más nativo.",
                nl: "Beleefd en helemaal foutloos! Met 'Dan loop ik meteen...' en 'Fijne dag nog!' klink je nog iets vlotter."
              },
              npcReact: "Graag gedaan hoor! Goede reis naar Rotterdam!"
            },
            {
              text: "Ontzettend bedankt voor uw hulp! Dan loop ik meteen naar spoor 14. Fijne dag nog!",
              trans: {
                "zh-TW": "非常感謝您的幫忙！那我馬上走去第 14 月台。祝您有美好的一天！",
                en: "Thank you so much for your help! I'll head straight to platform 14 then. Have a great day!",
                es: "¡Muchísimas gracias por su ayuda! Entonces voy enseguida al andén 14. ¡Que tenga un buen día!",
                nl: "Heel erg bedankt voor uw hulp! Ik loop direct door naar spoor 14. Nog een fijne dag!"
              },
              tier: "best",
              feedback: {
                "zh-TW": "太棒了！「Ontzettend bedankt」道地又有誠意，句首「Dan」後的倒裝「Dan loop ik meteen」完美流暢，結尾道別也非常親切。",
                en: "Fantastic! 'Ontzettend bedankt' sounds warm and genuine, 'Dan loop ik meteen' nails V2 inversion, and 'Fijne dag nog!' wraps it up like a local.",
                es: "¡Fantástico! «Ontzettend bedankt» suena sincero y cercano, «Dan loop ik meteen» clava la inversión V2 y «Fijne dag nog!» cierra de maravilla.",
                nl: "Geweldig! 'Ontzettend bedankt' klinkt heel oprecht, 'Dan loop ik meteen' heeft perfecte inversie en 'Fijne dag nog!' maakt het helemaal af."
              },
              npcReact: "Heel graag gedaan! Succes met de overstap en een goede reis!"
            }
          ]
        }
      ],
      keyPhrases: [
        {
          target: "heeft vertraging",
          pron: "hayft ver-TRAH-khing",
          meaning: {
            "zh-TW": "（火車／班機）誤點了",
            en: "is delayed (literally: has delay)",
            es: "lleva retraso",
            nl: "De trein of bus komt later dan op het schema staat."
          },
          exampleTarget: "De intercity naar Rotterdam heeft tien minuten vertraging.",
          exampleTrans: {
            "zh-TW": "往鹿特丹的城際列車誤點十分鐘。",
            en: "The intercity to Rotterdam is delayed by ten minutes.",
            es: "El Intercity hacia Róterdam lleva diez minutos de retraso.",
            nl: "De snelle trein naar Rotterdam vertrekt tien minuten later."
          }
        },
        {
          target: "Op welk spoor vertrekt de trein?",
          pron: "op velk spohr ver-TREKT duh tryn",
          meaning: {
            "zh-TW": "火車在第幾月台發車？（spoor 是 het 名詞）",
            en: "From which platform does the train depart? (het spoor)",
            es: "¿Desde qué andén sale el tren? (het spoor)",
            nl: "Vragen naar het nummer van het perron waar de trein staat."
          },
          exampleTarget: "Pardon, weet u op welk spoor de trein naar Gouda vertrekt?",
          exampleTrans: {
            "zh-TW": "不好意思，請問您知道往豪達的火車在第幾月台發車嗎？",
            en: "Excuse me, do you know which platform the train to Gouda leaves from?",
            es: "Disculpe, ¿sabe desde qué andén sale el tren a Gouda?",
            nl: "Pardon, kunt u zeggen vanaf welk spoor de trein richting Gouda gaat?"
          }
        },
        {
          target: "overstappen",
          pron: "OH-ver-stahp-uh",
          meaning: {
            "zh-TW": "轉車／轉乘（可分動詞：stap ... over / om over te stappen）",
            en: "to transfer (separable verb: om over te stappen)",
            es: "hacer trasbordo (verbo separable: om over te stappen)",
            nl: "Van de ene trein of bus op een andere overgaan."
          },
          exampleTarget: "In Gouda moet ik overstappen op de Sprinter.",
          exampleTrans: {
            "zh-TW": "我在豪達必須轉搭區間車（Sprinter）。",
            en: "In Gouda I have to transfer to the Sprinter train.",
            es: "En Gouda tengo que hacer trasbordo al tren regional Sprinter.",
            nl: "Op station Gouda stap ik over op de stoptrein (Sprinter)."
          }
        },
        {
          target: "in- en uitchecken",
          pron: "in en OYT-chek-uh",
          meaning: {
            "zh-TW": "刷卡進站與出站（使用 OV-chipkaart 或銀行卡）",
            en: "to check in and check out (with OV-chipkaart or bank card)",
            es: "hacer check-in y check-out (con la OV-chipkaart o tarjeta)",
            nl: "Je OV-chipkaart of betaalpas bij het poortje of paaltje houden bij begin en eind van je reis."
          },
          exampleTarget: "Vergeet niet uit te checken als je het station verlaat!",
          exampleTrans: {
            "zh-TW": "離開車站時別忘了刷卡出站！",
            en: "Don't forget to check out when you leave the station!",
            es: "¡No olvides hacer el check-out al salir de la estación!",
            nl: "Denk eraan om uit te checken voordat je naar buiten loopt!"
          }
        },
        {
          target: "aan de overkant van het perron",
          pron: "ahn duh OH-ver-kahnt vahn het peh-RON",
          meaning: {
            "zh-TW": "在月台的另一側／對面",
            en: "on the opposite side of the platform",
            es: "al otro lado del andén",
            nl: "Recht tegenover je op hetzelfde perron."
          },
          exampleTarget: "De aansluiting staat direct aan de overkant van het perron.",
          exampleTrans: {
            "zh-TW": "轉乘列車就在月台的對面。",
            en: "The connecting train is right across the platform.",
            es: "El tren de enlace está justo al otro lado del andén.",
            nl: "De volgende trein vertrekt meteen aan de andere kant van dit perron."
          }
        },
        {
          target: "geld terugvragen bij vertraging",
          pron: "khelt tuh-RUKH-vrah-khuh by ver-TRAH-khing",
          meaning: {
            "zh-TW": "因火車誤點申請退費（NS 滿 30 分鐘起可申請）",
            en: "to claim a refund for a delay (NS: from 30+ minutes)",
            es: "solicitar reembolso por retraso (NS: a partir de 30 minutos)",
            nl: "Een deel van je treinkaartje terugkrijgen als de trein veel te laat was."
          },
          exampleTarget: "Bij dertig minuten vertraging kun je online geld terugvragen.",
          exampleTrans: {
            "zh-TW": "誤點滿三十分鐘時，你可以在線上申請退費。",
            en: "With a thirty-minute delay, you can claim a refund online.",
            es: "Con treinta minutos de retraso puedes pedir el reembolso por internet.",
            nl: "Als je een half uur vertraging hebt, kun je via internet geld terugvragen."
          }
        }
      ]
    },
    {
      id: "rp_nl_b1_huisarts",
      level: "B1",
      icon: "🩺",
      nativeTitle: "Bij de huisarts",
      title: {
        "zh-TW": "看荷蘭家庭醫師",
        en: "At the Dutch GP (Huisarts)",
        es: "En el médico de cabecera (Huisarts)",
        nl: "Bij de huisarts"
      },
      setting: {
        "zh-TW": "你在哈倫（Haarlem）社區診所看家庭醫師（huisarts）。你已經連續幾天喉嚨痛、咳嗽又微燒。你需要清楚描述症狀與持續時間、應對荷蘭醫師經典的「吃普拿疼（paracetamol）加多觀察」處置，並確認回診條件。",
        en: "You're visiting your local Dutch GP (huisarts) in Haarlem with a persistent sore throat, cough, and mild fever. Describe your symptoms and duration, navigate the famously pragmatic Dutch 'paracetamol & wait-and-see' approach, and clarify follow-up signs.",
        es: "Visitas a tu médico de cabecera neerlandés (huisarts) en Haarlem por un dolor de garganta persistente, tos y fiebre leve. Describe tus síntomas y duración, navega el famoso enfoque neerlandés de «paracetamol y esperar» y acuerda cuándo volver.",
        nl: "Je bent op het spreekuur bij de huisarts in Haarlem met keelpijn, hoest en lichte koorts. Je legt je klachten en de duur ervan uit, bespreekt het Nederlandse paracetamoladvies en spreekt af wanneer je terugkomt."
      },
      npcName: "Dokter De Vries",
      npcAvatar: "👩‍⚕️",
      npcRole: {
        "zh-TW": "家庭醫師",
        en: "Family Doctor (GP)",
        es: "Médica de cabecera",
        nl: "Huisarts"
      },
      turns: [
        {
          npc: "Goedemorgen, komt u binnen en gaat u zitten. Waarmee kan ik u vandaag helpen?",
          npcTrans: {
            "zh-TW": "早安，請進來坐。請問今天哪裡不舒服，有什麼我可以幫您的？",
            en: "Good morning, come on in and have a seat. What can I help you with today?",
            es: "Buenos días, pase y siéntese. ¿En qué puedo ayudarle hoy?",
            nl: "Goedemorgen, ga zitten. Wat zijn uw klachten vandaag?"
          },
          goal: {
            "zh-TW": "清楚說明自己這四天來有喉嚨痛、乾咳和輕微發燒的症狀。",
            en: "Clearly explain that you've had a sore throat, a dry cough, and a mild fever for four days.",
            es: "Explica claramente que llevas cuatro días con dolor de garganta, tos seca y fiebre leve.",
            nl: "Leg duidelijk uit dat je sinds vier dagen keelpijn, een droge hoest en lichte koorts hebt."
          },
          options: [
            {
              text: "Goedemorgen dokter. Ik heb sinds vier dagen last van keelpijn, een droge hoest en lichte koorts.",
              trans: {
                "zh-TW": "醫師早安。我從四天前開始一直喉嚨痛、乾咳，還有輕微發燒。",
                en: "Good morning, doctor. For four days I've been suffering from a sore throat, a dry cough, and a mild fever.",
                es: "Buenos días, doctora. Desde hace cuatro días tengo dolor de garganta, tos seca y fiebre leve.",
                nl: "Goedemorgen dokter. Ik heb al vier dagen keelpijn, ik hoest droog en ik heb wat verhoging."
              },
              tier: "best",
              feedback: {
                "zh-TW": "道地 B1 就醫表達！「last hebben van ...」（受某症狀困擾）加上「sinds vier dagen」（持續四天）正是荷蘭病患最自然的說法。",
                en: "Authentic B1 medical Dutch! 'Last hebben van ...' combined with 'sinds vier dagen' is exactly how Dutch patients describe symptoms.",
                es: "¡Neerlandés médico B1 auténtico! «Last hebben van ...» junto con «sinds vier dagen» es exactamente como los pacientes describen sus síntomas.",
                nl: "Heel helder en natuurlijk! 'Last hebben van ...' en 'sinds vier dagen' zijn precies de juiste uitdrukkingen bij de dokter."
              },
              npcReact: "Vervelend voor u. Sinds vier dagen al, zegt u? Worden de klachten erger?"
            },
            {
              text: "Goedemorgen. Mijn keel doet pijn en ik heb koorts en ik hoest veel.",
              trans: {
                "zh-TW": "早安。我的喉嚨痛，而且我發燒也一直咳嗽。",
                en: "Good morning. My throat hurts and I have a fever and I cough a lot.",
                es: "Buenos días. Me duele la garganta, tengo fiebre y toso mucho.",
                nl: "Goedemorgen. Ik heb pijn in mijn keel, koorts en ik moet veel hoesten."
              },
              tier: "ok",
              feedback: {
                "zh-TW": "意思完全清楚正確，不過如果主動補充持續天數並用「Ik heb last van keelpijn」，聽起來會更流暢專業。",
                en: "Completely clear and accurate, though mentioning how long it has lasted and using 'Ik heb last van...' makes it flow even better.",
                es: "Totalmente claro y correcto, aunque añadir cuánto tiempo llevas así y usar «Ik heb last van...» le daría más fluidez.",
                nl: "Duidelijk en correct gezegd, al helpt het de dokter meteen als je ook vertelt hoe lang je al klachten hebt."
              },
              npcReact: "Oké, dat is vervelend. Hoe lang heeft u daar al last van?"
            },
            {
              text: "Goedemorgen dokter. Ik ben al vier dagen koud en ik heb pijn in mijn nek.",
              trans: {
                "zh-TW": "醫師早安。我已經「冷酷／冰冷」四天了，而且我「後頸」痛。（假朋友與直譯陷阱）",
                en: "Good morning doctor. I've been 'cold (unfeeling)' for four days and my 'back of neck' hurts. (False friend)",
                es: "Buenos días, doctora. Llevo cuatro días «frío» (insensible) y me duele la «nuca». (Falso amigo)",
                nl: "Fout: 'koud zijn' is niet 'verkouden zijn' (of 'het koud hebben'), en 'nek' is de achterkant — voor je keel zeg je 'keelpijn'!"
              },
              tier: "trap",
              feedback: {
                "zh-TW": "看診必避陷阱！感冒是「verkouden zijn」，覺得冷是「het koud hebben」（說「ik ben koud」會變成「我這個人很冷淡」）；而且「nek」指後頸，喉嚨痛是「keelpijn」！",
                en: "Classic medical traps! Having a cold is 'verkouden zijn' and feeling chilly is 'het koud hebben' ('ik ben koud' means emotionally cold!), and 'nek' is the back of your neck — throat is 'keel'!",
                es: "¡Trampas clásicas en la consulta! Estar resfriado es «verkouden zijn» y tener frío es «het koud hebben» («ik ben koud» suena a persona fría). Además, «nek» es la nuca; garganta es «keel».",
                nl: "Twee klassieke valkuilen! Een kou vatten is 'verkouden zijn' (en 'ik heb het koud' als je rilt). En je 'nek' zit achteraan; binnenin heb je 'keelpijn'!"
              },
              npcReact: "U bedoelt denk ik dat u verkouden bent en keelpijn heeft, toch? Laten we even goed kijken."
            }
          ]
        },
        {
          npc: "Zijn de klachten de afgelopen dagen erger geworden, en heeft u zelf thuis al iets ingenomen?",
          npcTrans: {
            "zh-TW": "這幾天症狀有變嚴重嗎？您在家有先吃什麼藥嗎？",
            en: "Have the symptoms gotten worse over the past few days, and have you taken anything at home yet?",
            es: "¿Han empeorado los síntomas en los últimos días y ya ha tomado algo en casa?",
            nl: "Voelt u zich steeds zieker, en heeft u thuis al medicijnen gebruikt?"
          },
          goal: {
            "zh-TW": "說明從昨天起吞嚥時稍微變嚴重，而且自己目前只喝過蜂蜜茶。",
            en: "Say it got a bit worse since yesterday, especially when swallowing, and you've only had tea with honey so far.",
            es: "Explica que desde ayer empeoró un poco, sobre todo al tragar, y que solo has tomado té con miel.",
            nl: "Vertel dat het sinds gisteren iets erger is geworden, vooral bij het slikken, en dat je alleen thee met honing hebt gedronken."
          },
          options: [
            {
              text: "Sinds gisteren het wordt erger, maar ik heb eventueel nog geen medicijnen genomen.",
              trans: {
                "zh-TW": "從昨天起它變嚴重，但我「如果需要的話」還沒吃藥。（倒裝與假朋友陷阱）",
                en: "Since yesterday it gets worse, but I haven't 'possibly' taken medicine yet. (V2 & false friend)",
                es: "Desde ayer empeora, pero «eventualmente/posiblemente» no he tomado medicinas. (Error de V2 y falso amigo)",
                nl: "Fout: na 'Sinds gisteren' moet inversie ('wordt het'), en 'eventueel' betekent 'zo nodig/misschien', niet 'uiteindelijk'!"
              },
              tier: "trap",
              feedback: {
                "zh-TW": "雙重陷阱：1)「Sinds gisteren」放句首時必須倒裝（Sinds gisteren wordt het / is het ...）；2) 假朋友「eventueel」是「萬一／必要時」，絕不是英文的「eventually」！",
                en: "Double trap: 1) Starting with 'Sinds gisteren' requires V2 inversion ('Sinds gisteren is het...'); 2) False friend 'eventueel' means 'possibly/if needed', NOT English 'eventually'!",
                es: "Doble trampa: 1) Empezar con «Sinds gisteren» exige inversión V2 («Sinds gisteren is het...»); 2) El falso amigo «eventueel» significa «en caso necesario», no «eventualmente».",
                nl: "Dubbele valkuil: na 'Sinds gisteren' krijg je inversie ('Sinds gisteren is het...'), en 'eventueel' betekent 'mogelijk / als het nodig is', niet 'uiteindelijk'."
              },
              npcReact: "Duidelijk, sinds gisteren dus iets erger en nog geen medicijnen genomen. Even in uw keel kijken."
            },
            {
              text: "Sinds gisteren is het eigenlijk iets erger geworden, vooral bij het slikken. Ik heb alleen nog maar thee met honing gedronken.",
              trans: {
                "zh-TW": "從昨天開始其實稍微變嚴重了一點，尤其是吞口水的時候。我目前只喝過蜂蜜茶。",
                en: "Since yesterday it has actually gotten a bit worse, especially when swallowing. I've only had tea with honey so far.",
                es: "Desde ayer en realidad ha empeorado un poco, sobre todo al tragar. Hasta ahora solo he bebido té con miel.",
                nl: "Vanaf gisteren heb ik iets meer last, vooral als ik slik. Tot nu toe heb ik alleen thee met honing gedronken."
              },
              tier: "best",
              feedback: {
                "zh-TW": "超自然的 B1 口語！句首時間狀語倒裝「Sinds gisteren is het ... geworden」、名詞化「bij het slikken」（吞嚥時）以及「alleen nog maar」都非常道地。",
                en: "Super natural B1 Dutch! V2 inversion ('Sinds gisteren is het...'), nominalized 'bij het slikken' (when swallowing), and 'alleen nog maar' are all spot on.",
                es: "¡Neerlandés B1 muy natural! La inversión V2 («Sinds gisteren is het...»), «bij het slikken» (al tragar) y «alleen nog maar» son impecables.",
                nl: "Heel natuurlijk B1-Nederlands! De inversie, 'bij het slikken' en 'alleen nog maar' klinken precies goed."
              },
              npcReact: "Goed dat u dat zegt. Laat ik even naar uw keel en klieren kijken."
            },
            {
              text: "Het is gisteren erger geworden. Ik heb nog geen pillen genomen.",
              trans: {
                "zh-TW": "昨天變嚴重了。我還沒吃任何藥丸。",
                en: "It got worse yesterday. I haven't taken any pills yet.",
                es: "Empeoró ayer. Todavía no he tomado pastillas.",
                nl: "Gisteren werd het erger. Ik heb nog geen medicatie gebruikt."
              },
              tier: "ok",
              feedback: {
                "zh-TW": "文法正確也很容易理解！在診間說「medicijnen ingenomen」或具體提到「bij het slikken」能幫助醫師更快判斷。",
                en: "Grammatically correct and clear! Saying 'medicijnen ingenomen' and adding a detail like 'bij het slikken' helps the GP even more.",
                es: "¡Gramaticalmente correcto y claro! Decir «medicijnen ingenomen» y añadir un detalle como «bij het slikken» ayuda aún más a la médica.",
                nl: "Grammaticaal goed en duidelijk! 'Medicijnen ingenomen' klinkt bij de huisarts iets netter dan 'pillen genomen'."
              },
              npcReact: "Helder. Ik kijk eerst even met een lampje in uw keel."
            }
          ]
        },
        {
          npc: "Ik zie dat uw keel wat rood is, maar uw longen klinken schoon. Dit lijkt sterk op een virusinfectie, dus antibiotica helpen daar niet tegen. Mijn advies is rust en paracetamol.",
          npcTrans: {
            "zh-TW": "我看您的喉嚨有點紅，不過肺部聽起來很乾淨。這很像病毒感染，所以抗生素沒有用。我的建議是多休息並吃普拿疼（paracetamol）。",
            en: "I can see your throat is a bit red, but your lungs sound clear. This looks very much like a viral infection, so antibiotics won't help. My advice is rest and paracetamol.",
            es: "Veo que tiene la garganta algo roja, pero los pulmones suenan limpios. Parece claramente una infección vírica, así que los antibióticos no sirven. Mi consejo es descanso y paracetamol.",
            nl: "Uw keel is wat rood, maar uw longen zijn schoon. Waarschijnlijk is het een virus, en daar werkt antibiotica niet tegen. Neem rust en paracetamol."
          },
          goal: {
            "zh-TW": "理解荷蘭醫師不隨便開抗生素的原則，並詢問一天最多建議服用多少劑量的 paracetamol。",
            en: "Show you understand why antibiotics aren't prescribed and ask for the best daily paracetamol dosage.",
            es: "Muestra que entiendes por qué no receta antibióticos y pregunta cuál es la mejor dosis diaria de paracetamol.",
            nl: "Laat merken dat je begrijpt waarom antibiotica niet helpt en vraag hoeveel paracetamol je per dag mag innemen."
          },
          options: [
            {
              text: "Oké, geen antibiotica dus. Hoeveel paracetamol mag ik nemen?",
              trans: {
                "zh-TW": "好的，所以不用抗生素。我可以吃多少普拿疼？",
                en: "Okay, no antibiotics then. How much paracetamol may I take?",
                es: "Vale, entonces sin antibióticos. ¿Cuánto paracetamol puedo tomar?",
                nl: "Oké, dus geen antibiotica. Hoeveel paracetamol mag ik per dag gebruiken?"
              },
              tier: "ok",
              feedback: {
                "zh-TW": "務實又清楚！搭配「heeft geen zin」（沒有意義）回應醫師解釋，並用服藥專用動詞「innemen」，聽起來會更有 B1 深度。",
                en: "Practical and clear! Acknowledging her reasoning ('heeft geen zin') and using 'innemen' (for taking medication) elevates it to smooth B1.",
                es: "¡Práctico y claro! Reconocer su explicación («heeft geen zin») y usar «innemen» (para tomar medicamentos) eleva la respuesta a un B1 muy fluido.",
                nl: "Helder en praktisch! Met 'innemen' (voor medicijnen) en even bevestigen dat je de uitleg snapt klink je nog vloeiender."
              },
              npcReact: "U mag maximaal vier keer per dag duizend milligram innemen, goed verdeeld over de dag."
            },
            {
              text: "Dat klinkt een beetje brutaal — kan u mij geen recept voor antibiotica schrijven?",
              trans: {
                "zh-TW": "那聽起來有點「沒禮貌／厚臉皮」——您不能開抗生素處方給我嗎？（假朋友與文化陷阱）",
                en: "That sounds a bit 'cheeky/rude' — can't you write me a prescription for antibiotics? (False friend & cultural trap)",
                es: "Eso suena un poco «descarado/maleducado»... ¿no puede recetarme antibióticos? (Falso amigo y choque cultural)",
                nl: "Fout: 'brutaal' betekent onbeleefd/onbeschoft (niet hard/wreed), en Nederlandse huisartsen schrijven bij een virus bewust geen antibiotica voor."
              },
              tier: "trap",
              feedback: {
                "zh-TW": "假朋友與荷蘭醫療文化陷阱！「brutaal」在荷蘭語是「沒禮貌／厚臉皮」，不是英文的「brutal（殘酷／嚴厲）」；而且荷蘭醫師對抗藥性把關極嚴，病毒感染確實不會開抗生素。",
                en: "False friend + Dutch healthcare culture trap! 'Brutaal' means 'cheeky/rude', NOT English 'brutal/harsh'! Also, Dutch GPs strictly follow anti-resistance guidelines and won't prescribe antibiotics for viruses.",
                es: "¡Falso amigo y trampa cultural! «Brutaal» significa «atrevido/maleducado», no «brutal». Además, los médicos neerlandeses son muy estrictos y no recetan antibióticos para virus.",
                nl: "Valse vriend én cultuurvalkuil! 'Brutaal' betekent onbeschoft (niet 'hard'), en in Nederland worden bij virussen bewust geen antibiotica voorgeschreven."
              },
              npcReact: "Zo bedoel ik het niet hoor! Antibiotica werken echt alleen bij bacteriën, dus we kijken het eerst rustig aan."
            },
            {
              text: "Dat begrijp ik, als het een virus is heeft antibiotica inderdaad geen zin. Hoeveel paracetamol kan ik het beste per dag innemen?",
              trans: {
                "zh-TW": "我明白，如果是病毒的話吃抗生素的確沒用。請問我一天服用多少劑量的普拿疼最合適？",
                en: "I understand, if it's a virus then antibiotics really make no sense. How much paracetamol is best for me to take per day?",
                es: "Lo entiendo, si es un virus los antibióticos realmente no tienen sentido. ¿Cuánto paracetamol conviene tomar al día?",
                nl: "Dat snap ik, tegen een virus helpt antibiotica inderdaad niet. Wat is de beste dosering paracetamol per dag?"
              },
              tier: "best",
              feedback: {
                "zh-TW": "滿分回應！既懂荷蘭醫療文化，又漂亮運用「heeft inderdaad geen zin」和「kan ik het beste ... innemen」，醫師會超欣賞你的溝通能力。",
                en: "Top-notch! Culturally savvy and grammatically crisp with 'heeft inderdaad geen zin' and 'kan ik het beste ... innemen'.",
                es: "¡De diez! Demuestras conocer la cultura médica neerlandesa y usas con maestría «heeft inderdaad geen zin» y «kan ik het beste ... innemen».",
                nl: "Topreactie! Je snapt de Nederlandse aanpak helemaal en gebruikt sterke B1-zinnen zoals 'heeft geen zin' en 'het beste innemen'."
              },
              npcReact: "Fijn dat u dat begrijpt! U kunt het beste maximaal vier keer per dag twee tabletten van 500 milligram innemen."
            }
          ]
        },
        {
          npc: "Maximaal vier keer per dag duizend milligram, goed verspreid over de dag. Drink veel water en laten we het even een paar dagen aankijken.",
          npcTrans: {
            "zh-TW": "一天最多四次、每次 1000 毫克，平均分散在一整天服用。多喝水，我們先觀察幾天看看（het even aankijken）。",
            en: "A maximum of four times a day at 1000 mg, spread evenly across the day. Drink plenty of water and let's wait and see for a few days.",
            es: "Como máximo cuatro veces al día mil miligramos, bien repartidos durante el día. Beba mucha agua y veamos cómo evoluciona unos días.",
            nl: "Hooguit vier keer per dag 1000 mg, verdeeld over de dag. Drink genoeg water en kijk het even een paar dagen aan."
          },
          goal: {
            "zh-TW": "確認自己是否應該在家休息幾天，或是否可以輕鬆地居家上班。",
            en: "Check whether it's wise to stay home and rest for a few days, or if light remote work is okay.",
            es: "Pregunta si conviene quedarse en casa descansando unos días o si puedes trabajar tranquilamente desde casa.",
            nl: "Vraag of het verstandig is om thuis te blijven of dat je rustig vanuit huis mag werken."
          },
          options: [
            {
              text: "Helder, dank u wel. Is het verstandig om een paar dagen thuis te blijven, of mag ik rustig vanuit huis werken?",
              trans: {
                "zh-TW": "很清楚，謝謝您。請問在家休息幾天比較明智，還是我可以輕鬆地居家辦公呢？",
                en: "Clear, thank you. Is it wise to stay home for a few days, or is it okay to work lightly from home?",
                es: "Todo claro, muchas gracias. ¿Es recomendable quedarse en casa un par de días o puedo trabajar tranquilo desde casa?",
                nl: "Duidelijk, bedankt. Kan ik beter een paar dagen helemaal rust nemen, of is thuiswerken geen probleem?"
              },
              tier: "best",
              feedback: {
                "zh-TW": "非常道地！「Helder」（清楚明白）是荷蘭人最愛用的確認詞，而「Is het verstandig om ... te blijven?」更是 B1 必學的實用句型。",
                en: "Super authentic! 'Helder' is a favorite Dutch acknowledgment word, and 'Is het verstandig om ... te blijven?' is a staple B1 structure.",
                es: "¡Muy auténtico! «Helder» es una palabra favorita en neerlandés para confirmar que todo está claro, y «Is het verstandig om ... te blijven?» es una estructura B1 clave.",
                nl: "Heel natuurlijk! 'Helder' gebruiken Nederlanders vaak, en de constructie 'Is het verstandig om ... te blijven?' zit perfect in elkaar."
              },
              npcReact: "Met koorts is echt uitzieken het beste — pak vandaag en morgen even rust, en kijk dan hoe u zich voelt."
            },
            {
              text: "Oké, ik kijk het aan. Moet ik blijven thuis omdat ik heb nog koorts?",
              trans: {
                "zh-TW": "好，我再觀察看看。我必須「留在家」因為我還有發燒嗎？（雙重詞序錯誤）",
                en: "Okay, I'll wait and see. Must I stay home because I still have fever? (Double word order error)",
                es: "Vale, esperaré a ver. ¿Debo quedarme en casa porque todavía tengo fiebre? (Doble error de orden)",
                nl: "Fout: zeg 'thuis blijven' (niet 'blijven thuis'), en na 'omdat' gaat het werkwoord naar het eind ('omdat ik nog koorts heb')."
              },
              tier: "trap",
              feedback: {
                "zh-TW": "雙重詞序陷阱：1) 與情態動詞連用時，地點副詞「thuis」要放在原形動詞前（thuis blijven）；2)「omdat」後動詞必須移到最後（omdat ik nog koorts heb）！",
                en: "Double word-order trap: 1) With a modal verb, 'thuis' goes BEFORE the infinitive ('thuis blijven'); 2) After 'omdat', the verb moves to the end ('omdat ik nog koorts heb')!",
                es: "Doble trampa de orden: 1) Con verbo modal, «thuis» va ANTES del infinitivo («thuis blijven»); 2) Tras «omdat», el verbo va al final («omdat ik nog koorts heb»).",
                nl: "Dubbele woordvolgordefout: 'thuis' staat vóór de infinitief ('thuis blijven'), en na 'omdat' gaat de persoonsvorm naar achteren ('omdat ik nog koorts heb')."
              },
              npcReact: "Ja, zolang u nog koorts heeft, raad ik aan om thuis te blijven en even goed te rusten."
            },
            {
              text: "Goed, ik zal rust nemen. Mag ik werken of moet ik in bed blijven?",
              trans: {
                "zh-TW": "好的，我會多休息。我可以工作還是必須待在床上？",
                en: "Good, I'll get some rest. May I work or do I need to stay in bed?",
                es: "Bien, descansaré. ¿Puedo trabajar o tengo que quedarme en cama?",
                nl: "Goed, ik neem rust. Kan ik wel werken of moet ik echt in bed liggen?"
              },
              tier: "ok",
              feedback: {
                "zh-TW": "清楚直白、文法也完全正確！如果改用「Is het verstandig om ...」來詢問醫師專業建議，語氣會更細膩。",
                en: "Clear, direct, and grammatically solid! Asking 'Is het verstandig om...' sounds slightly more nuanced when seeking medical advice.",
                es: "¡Claro, directo y correcto! Preguntar «Is het verstandig om...» suena un poco más matizado al pedir consejo médico.",
                nl: "Duidelijk en grammaticaal goed! Met 'Is het verstandig om...' klinkt je vraag aan de dokter net wat genuanceerder."
              },
              npcReact: "U hoeft niet de hele dag in bed te liggen, maar neem vandaag even vrij van werk om uit te zieken."
            }
          ]
        },
        {
          npc: "Luister goed naar uw lichaam. Meestal knapt u binnen een paar dagen vanzelf op, maar bel gerust de praktijk als het niet verbetert.",
          npcTrans: {
            "zh-TW": "多傾聽身體的聲音。通常幾天內就會自然好轉，但如果沒有改善，隨時歡迎打電話給診所。",
            en: "Listen closely to your body. Usually you'll bounce back on your own within a few days, but feel free to call the practice if it doesn't improve.",
            es: "Escuche bien a su cuerpo. Normalmente mejorará por sí solo en unos días, pero llame sin problema a la consulta si no mejora.",
            nl: "Luister naar uw lichaam. Meestal wordt het binnen een paar dagen vanzelf beter, en anders mag u de praktijk bellen."
          },
          goal: {
            "zh-TW": "詢問需要特別留意的警訊症狀，以及若沒好轉應該幾天後再聯繫診所。",
            en: "Ask which warning symptoms to watch out for and after how many days to get back in touch if it doesn't improve.",
            es: "Pregunta a qué síntomas de alarma debes prestar atención y tras cuántos días volver a contactar si no mejora.",
            nl: "Vraag op welke klachten je extra moet letten en na hoeveel dagen je opnieuw contact moet opnemen."
          },
          options: [
            {
              text: "Wanneer moet ik u weer bellen als ik niet beter word?",
              trans: {
                "zh-TW": "如果我沒好起來，什麼時候該再打給您？",
                en: "When should I call you again if I don't get better?",
                es: "¿Cuándo debo volver a llamarle si no me mejoro?",
                nl: "Wanneer moet ik weer bellen als het niet beter gaat?"
              },
              tier: "ok",
              feedback: {
                "zh-TW": "文法完全正確（「als ik niet beter word」動詞有放句尾）！若順便問清楚有哪些警訊症狀，看診溝通就更完整了。",
                en: "Grammatically spot on (great verb-final 'als ik niet beter word')! Asking about specific warning signs too makes your follow-up plan even clearer.",
                es: "¡Gramaticalmente impecable (muy bien ese verbo al final en «als ik niet beter word»)! Preguntar también por los síntomas de alerta completaría aún mejor la consulta.",
                nl: "Helemaal correct (goed gebruik van 'als ik niet beter word')! Even vragen op welke alarmsignalen je moet letten is nog completer."
              },
              npcReact: "Als het na vijf dagen niet beter is, of als u boven de 39 graden koorts krijgt of benauwd wordt."
            },
            {
              text: "Op welke klachten moet ik extra letten, en na hoeveel dagen moet ik opnieuw contact opnemen als het niet verbetert?",
              trans: {
                "zh-TW": "請問我需要特別留意哪些症狀？如果沒有好轉，幾天後應該再次聯繫診所？",
                en: "Which symptoms should I pay extra attention to, and after how many days should I get back in touch if it doesn't improve?",
                es: "¿A qué síntomas debo prestar especial atención y después de cuántos días debo volver a contactar si no mejora?",
                nl: "Welke signalen zijn belangrijk om in de gaten te houden, en na hoeveel dagen moet ik weer bellen als het niet beter gaat?"
              },
              tier: "best",
              feedback: {
                "zh-TW": "教科書級的 B1 表達！「letten op klachten」（留意症狀）和「contact opnemen」（聯繫）都是荷蘭日常與職場極高頻的搭配詞。",
                en: "Textbook B1 Dutch! 'Letten op klachten' and 'contact opnemen' are high-frequency collocations used across both healthcare and daily life.",
                es: "¡Neerlandés B1 de manual! «Letten op klachten» y «contact opnemen» son colocaciones muy frecuentes tanto en sanidad como en la vida diaria.",
                nl: "Schitterend B1-Nederlands! 'Extra letten op klachten' en 'opnieuw contact opnemen' zijn prachtige, natuurlijke combinaties."
              },
              npcReact: "Goede vraag! Bel meteen bij koorts boven de 39 graden of benauwdheid, en anders na vijf dagen voor een vervolgafspraak."
            },
            {
              text: "Als mijn koorts wordt hoger, moet ik dan direct naar het ziekenhuis of kan ik naar de apotheek voor een recept?",
              trans: {
                "zh-TW": "如果我的發燒變更高，我該直接去醫院，還是可以去藥局拿處方？（詞序與荷蘭制度陷阱）",
                en: "If my fever gets higher, should I go straight to the hospital or get a prescription at the pharmacy? (Word order & Dutch system trap)",
                es: "Si me sube la fiebre, ¿voy directo al hospital o a la farmacia a pedir receta? (Error de orden y sistema neerlandés)",
                nl: "Fout: na 'als' gaat het werkwoord naar het eind ('hoger wordt'), en in Nederland schrijft de huisarts het recept — je belt eerst de huisarts of huisartsenpost!"
              },
              tier: "trap",
              feedback: {
                "zh-TW": "詞序＋制度雙重陷阱：1)「als」子句動詞放句尾（als mijn koorts hoger wordt）；2) 在荷蘭是由家庭醫師（huisarts）開處方（recept），且非緊急狀況會先打給 huisarts 或夜間急診 huisartsenpost，而非直接跑醫院或去藥局要處方！",
                en: "Word order + Dutch healthcare trap: 1) Verb-final after 'als' ('als mijn koorts hoger wordt'); 2) In the Netherlands, the GP writes prescriptions (not the apotheek), and you call the huisarts or huisartsenpost before going to a hospital!",
                es: "Trampa de orden y del sistema neerlandés: 1) Verbo al final tras «als» («als mijn koorts hoger wordt»); 2) En los Países Bajos el médico emite la receta (no la farmacia) y antes del hospital se llama al huisarts o huisartsenpost.",
                nl: "Woordvolgorde én zorgsysteem: na 'als' zeg je 'hoger wordt'. En in Nederland geeft de huisarts een recept (niet de apotheek) en bel je eerst de praktijk of de huisartsenpost."
              },
              npcReact: "Bel dan eerst gewoon ons of 's avonds de huisartsenpost, hoor — u hoeft niet meteen naar het ziekenhuis, en de apotheek schrijft geen recepten uit."
            }
          ]
        },
        {
          npc: "Bel dus meteen bij hoge koorts boven de 39 graden of als u benauwd wordt. Als de klachten na vijf dagen nog aanhouden, kunt u via de doktersassistente of het patiëntenportaal een vervolgafspraak maken. Beterschap alvast!",
          npcTrans: {
            "zh-TW": "所以只要發燒超過 39 度或覺得呼吸困難，請立刻打電話。如果五天後症狀還沒消退，可以透過醫師助理或病患線上入口預約回診（vervolgafspraak）。祝您早日康復！",
            en: "So call right away for fever over 39°C or shortness of breath. If symptoms persist after five days, you can book a follow-up via the medical assistant or patient portal. Get well soon!",
            es: "Así que llame enseguida si supera los 39 °C o le falta el aire. Si los síntomas siguen tras cinco días, puede pedir cita de seguimiento con la asistente o por el portal del paciente. ¡Que se mejore pronto!",
            nl: "Bel direct bij meer dan 39 graden koorts of benauwdheid. Blijven de klachten na vijf dagen, maak dan een vervolgafspraak via de assistente of online. Beterschap!"
          },
          goal: {
            "zh-TW": "誠摯感謝醫師清楚的說明，並表示會先觀察看看，若症狀持續再聯絡診所助理預約回診。",
            en: "Warmly thank the doctor for the clear explanation and confirm you'll wait and see, contacting the assistant if symptoms persist.",
            es: "Agradece a la médica su clara explicación y confirma que esperarás unos días y contactarás con la asistente si los síntomas continúan.",
            nl: "Bedank de huisarts voor de duidelijke uitleg en zeg dat je het aankijkt en contact opneemt met de assistente als de klachten aanhouden."
          },
          options: [
            {
              text: "Duidelijk! Ik zal de vervolgafspraak maken bij het assistente als het nodig is.",
              trans: {
                "zh-TW": "明白了！需要的話我會找「那個（錯誤冠詞）」助理預約回診。",
                en: "Clear! I'll make the follow-up appointment with the (wrong article) assistant if needed.",
                es: "¡Claro! Pediré la cita de seguimiento con el/la (artículo incorrecto) asistente si hace falta.",
                nl: "Fout lidwoord! Personen en beroepen zijn bijna altijd de-woorden: 'de assistente', niet 'het assistente'!"
              },
              tier: "trap",
              feedback: {
                "zh-TW": "de/het 詞性陷阱！荷蘭語中表示人物與職業的名詞幾乎一律是 de 名詞，所以是「de assistente」（診所助理），絕不能說「het assistente」！",
                en: "de/het rule! Nouns for people and professions are almost always de-words in Dutch: it's 'de assistente', never 'het assistente'!",
                es: "¡Regla de de/het! Los sustantivos de personas y profesiones llevan casi siempre «de»: «de assistente», nunca «het assistente».",
                nl: "Let op het lidwoord! Beroepen en personen krijgen altijd 'de': dus 'bij de assistente', niet 'het assistente'!"
              },
              npcReact: "Prima, de assistente helpt u dan graag verder. Beterschap!"
            },
            {
              text: "Bedankt dokter. Ik ga thuis rusten en als het niet over gaat, bel ik.",
              trans: {
                "zh-TW": "謝謝醫師。我會回家休息，如果沒好我再打電話。",
                en: "Thank you, doctor. I'll go rest at home and if it doesn't pass, I'll call.",
                es: "Gracias, doctora. Descansaré en casa y, si no se pasa, llamaré.",
                nl: "Bedankt dokter. Ik neem thuis rust en ik bel als het niet overgaat."
              },
              tier: "ok",
              feedback: {
                "zh-TW": "自然又禮貌，而且「als het niet overgaat, bel ik」的倒裝完全正確！若多用一點「aankijken」與「klachten aanhouden」會更有 B1 成熟度。",
                en: "Natural and polite, with great inversion in 'als het niet overgaat, bel ik'! Adding 'aankijken' and 'klachten aanhouden' elevates it even more.",
                es: "¡Natural y educado, con excelente inversión en «als het niet overgaat, bel ik»! Usar «aankijken» y «klachten aanhouden» le da un nivel B1 aún mayor.",
                nl: "Netjes en vriendelijk, met goede inversie! Met 'uitleg', 'aankijken' en 'aanhouden' klinkt het nog wat verzorgder."
              },
              npcReact: "Heel goed, doe rustig aan en beterschap!"
            },
            {
              text: "Hartelijk dank voor de duidelijke uitleg, dokter. Ik kijk het even aan en neem contact op met de assistente als de klachten aanhouden.",
              trans: {
                "zh-TW": "非常感謝您清楚的說明，醫師。我先觀察幾天，如果症狀持續我再聯繫助理預約回診。",
                en: "Thank you very much for the clear explanation, doctor. I'll wait and see for a bit and contact the assistant if the symptoms persist.",
                es: "Muchas gracias por la explicación tan clara, doctora. Esperaré a ver cómo evoluciona y contactaré con la asistente si los síntomas persisten.",
                nl: "Heel erg bedankt voor uw heldere uitleg, dokter. Ik wacht het even af en bel de assistente als ik klachten blijf houden."
              },
              tier: "best",
              feedback: {
                "zh-TW": "完美收官！流暢整合了荷蘭就醫核心語彙「duidelijke uitleg」、「het even aankijken」、「contact opnemen met de assistente」與「als de klachten aanhouden」。",
                en: "Flawless wrap-up! Seamlessly brings together 'duidelijke uitleg', 'het even aankijken', 'contact opnemen met de assistente', and 'als de klachten aanhouden'.",
                es: "¡Cierre impecable! Reúne con total naturalidad «duidelijke uitleg», «het even aankijken», «contact opnemen met de assistente» y «als de klachten aanhouden».",
                nl: "Prachtig afgerond! Alle belangrijke Nederlandse huisarts-uitdrukkingen zitten er vloeiend en foutloos in."
              },
              npcReact: "Graag gedaan! Doe rustig aan de komende dagen en een heel spoedig herstel gewenst!"
            }
          ]
        }
      ],
      keyPhrases: [
        {
          target: "last hebben van ...",
          pron: "lahst HEB-uh vahn",
          meaning: {
            "zh-TW": "受到某症狀／不適困擾",
            en: "to suffer from / be bothered by (a symptom)",
            es: "sufrir de / tener molestias de",
            nl: "Ergens pijn of ongemak van voelen."
          },
          exampleTarget: "Ik heb al drie dagen last van keelpijn en hoofdpijn.",
          exampleTrans: {
            "zh-TW": "我已經連續三天喉嚨痛又頭痛了。",
            en: "I've been suffering from a sore throat and headache for three days.",
            es: "Llevo tres días con molestias de dolor de garganta y de cabeza.",
            nl: "Ik voel al drie dagen pijn in mijn keel en mijn hoofd."
          }
        },
        {
          target: "het even aankijken",
          pron: "het AY-vuh AHN-ky-kuh",
          meaning: {
            "zh-TW": "先觀察一陣子看看（荷蘭家庭醫師最經典用語！）",
            en: "to wait and see how it develops (classic Dutch GP phrase!)",
            es: "esperar y ver cómo evoluciona (frase clásica del médico neerlandés)",
            nl: "Nog even afwachten om te zien of het vanzelf beter wordt."
          },
          exampleTarget: "De dokter adviseert om het eerst een paar dagen aan te kijken.",
          exampleTrans: {
            "zh-TW": "醫師建議先觀察幾天看看。",
            en: "The doctor advises waiting and seeing for a few days first.",
            es: "La médica recomienda esperar unos días a ver cómo evoluciona.",
            nl: "De huisarts zegt dat we eerst een paar dagen rustig moeten afwachten."
          }
        },
        {
          target: "heeft geen zin",
          pron: "hayft khayn zin",
          meaning: {
            "zh-TW": "沒有用／沒有意義",
            en: "makes no sense / is pointless",
            es: "no tiene sentido / no sirve de nada",
            nl: "Het helpt niet of levert niets op."
          },
          exampleTarget: "Bij een virusinfectie heeft antibiotica geen zin.",
          exampleTrans: {
            "zh-TW": "對於病毒感染，吃抗生素沒有用。",
            en: "For a viral infection, antibiotics make no sense.",
            es: "Para una infección vírica los antibióticos no tienen sentido.",
            nl: "Tegen een virus helpen antibiotica helaas niet."
          }
        },
        {
          target: "contact opnemen met de assistente",
          pron: "kon-TAHKT OP-nay-muh met duh ah-sis-TEN-tuh",
          meaning: {
            "zh-TW": "聯繫診所助理（荷蘭看診預約與諮詢的主要窗口）",
            en: "to contact the medical assistant (your main point of contact at a Dutch GP)",
            es: "ponerse en contacto con la asistente médica",
            nl: "Bellen of berichten met de doktersassistente voor een afspraak of advies."
          },
          exampleTarget: "U kunt morgenochtend contact opnemen met de assistente voor de uitslag.",
          exampleTrans: {
            "zh-TW": "您明天早上可以聯繫診所助理查詢檢驗結果。",
            en: "You can contact the assistant tomorrow morning for the test results.",
            es: "Puede contactar con la asistente mañana por la mañana para los resultados.",
            nl: "Bel morgenochtend even met de assistente om te horen wat de uitslag is."
          }
        },
        {
          target: "een vervolgafspraak maken",
          pron: "uhn ver-VOLKH-ahf-sprahk MAH-kuh",
          meaning: {
            "zh-TW": "預約回診／後續會面",
            en: "to book a follow-up appointment",
            es: "pedir una cita de seguimiento",
            nl: "Een nieuwe afspraak inplannen om later nog eens te kijken hoe het gaat."
          },
          exampleTarget: "Laten we voor volgende week een vervolgafspraak maken.",
          exampleTrans: {
            "zh-TW": "我們先預約下週回診吧。",
            en: "Let's make a follow-up appointment for next week.",
            es: "Vamos a pedir una cita de seguimiento para la semana que viene.",
            nl: "Zullen we volgende week nog een keer afspreken ter controle?"
          }
        },
        {
          target: "als de klachten aanhouden",
          pron: "ahls duh KLAHKH-tuh AHN-how-duh",
          meaning: {
            "zh-TW": "如果症狀持續未消退",
            en: "if the symptoms persist",
            es: "si los síntomas persisten",
            nl: "Als de pijn of ziekte niet weggaat maar blijft duren."
          },
          exampleTarget: "Kom vooral terug als de klachten na vijf dagen nog aanhouden.",
          exampleTrans: {
            "zh-TW": "如果五天後症狀仍持續，務必再回來就診。",
            en: "Be sure to come back if the symptoms still persist after five days.",
            es: "Vuelva sin dudarlo si los síntomas siguen después de cinco días.",
            nl: "Maak zeker weer een afspraak als het na vijf dagen niet over is."
          }
        }
      ]
    },
    {
      id: "rp_nl_b2_werk",
      level: "B2",
      icon: "💼",
      nativeTitle: "Directe feedback op het werk",
      title: {
        "zh-TW": "荷蘭職場直白回饋與共識文化",
        en: "Direct Feedback at Work",
        es: "Feedback directo en el trabajo",
        nl: "Directe feedback op het werk"
      },
      setting: {
        "zh-TW": "你在鹿特丹一間科技設計公司參加週一專案進度會議。團隊主管 Jeroen 用荷蘭職場著名的「直白坦率」點出你第三季提案的不足。你需要沉穩接球、避免玻璃心、運用荷蘭協商共識文化（poldermodel）凝聚共識（draagvlak），並提出具體改善方案。",
        en: "A Monday project review at a Rotterdam tech-design office. Your team lead Jeroen gives famously blunt Dutch feedback on your Q3 proposal. Handle directness constructively, build consensus (draagvlak) in true poldermodel spirit, and propose concrete next steps.",
        es: "Reunión de proyecto un lunes en una oficina tecnológica en Róterdam. Tu jefe de equipo, Jeroen, te da feedback directo al estilo neerlandés sobre tu propuesta del Q3. Gestiona la franqueza de forma constructiva, busca consenso (poldermodel / draagvlak) y propón mejoras concretas.",
        nl: "Een projectoverleg op maandag bij een bedrijf in Rotterdam. Je teamleider Jeroen geeft op typisch Nederlandse, directe wijze feedback op jouw Q3-voorstel. Je blijft professioneel, werkt volgens het poldermodel aan draagvlak en doet concrete verbetervoorstellen."
      },
      npcName: "Jeroen",
      npcAvatar: "👨‍💼",
      npcRole: {
        "zh-TW": "團隊主管",
        en: "Team Lead",
        es: "Jefe de equipo",
        nl: "Teamleider"
      },
      turns: [
        {
          npc: "Hoi! Ik heb net je Q3-voorstel doorgenomen. Eerlijk gezegd vind ik het nog te vaag: de planning is niet realistisch en de doelen zijn te breed.",
          npcTrans: {
            "zh-TW": "嗨！我剛看過你的第三季提案。老實說我覺得還太模糊：時程不夠實際，目標也設得太寬泛了。",
            en: "Hi! I just went through your Q3 proposal. Honestly, I still find it too vague: the timeline isn't realistic and the goals are too broad.",
            es: "¡Hola! Acabo de revisar tu propuesta del Q3. Sinceramente, todavía me parece demasiado vaga: el calendario no es realista y los objetivos son demasiado amplios.",
            nl: "Hoi! Ik heb je Q3-plan gelezen. Om eerlijk te zijn is het nog te onduidelijk: de planning klopt niet en de doelen zijn te ruim."
          },
          goal: {
            "zh-TW": "大方肯定主管的坦率回饋，不帶防衛心地請他指出時程上最緊繃的環節。",
            en: "Welcome the candid feedback without getting defensive, and ask where the timeline feels tightest.",
            es: "Agradece su franqueza sin ponerte a la defensiva y pregunta en qué puntos aprieta más el calendario.",
            nl: "Waardeer zijn eerlijkheid zonder defensief te worden en vraag waar de planning het meest knelt."
          },
          options: [
            {
              text: "Fijn dat je zo eerlijk bent, Jeroen. Kun je aangeven op welke punten de planning volgens jou het meest knelt?",
              trans: {
                "zh-TW": "很高興你這麼坦率，Jeroen。你可以指出你覺得時程上哪幾個環節最卡嗎？",
                en: "I appreciate your honesty, Jeroen. Could you point out where the timeline feels tightest to you?",
                es: "Agradezco tu sinceridad, Jeroen. ¿Puedes indicarme en qué puntos ves más ajustado el calendario?",
                nl: "Goed dat je het direct zegt, Jeroen. Waar zitten volgens jou de grootste knelpunten in de planning?"
              },
              tier: "best",
              feedback: {
                "zh-TW": "荷蘭職場 B2 滿分示範！在荷蘭，直白回饋代表對事不對人；先肯定坦率，再用「aangeven」與「knelt」（卡關／吃緊）聚焦解決問題，專業度瞬間拉滿。",
                en: "Textbook Dutch workplace mastery! Directness is about the work, not personal. Appreciating honesty and using 'aangeven' + 'knelt' immediately shifts the talk to problem-solving.",
                es: "¡Maestría total en la cultura laboral neerlandesa! La franqueza se dirige al proyecto, no a la persona. Agradecerla y usar «aangeven» + «knelt» enfoca la charla en soluciones.",
                nl: "Uitstekende professionele reactie! In Nederland wordt directe feedback gewaardeerd; met 'aangeven' en 'knelt' schakel je meteen door naar oplossingen."
              },
              npcReact: "Zeker! Vooral de testfase lijkt me veel te kort, en ik mis nog input van Marketing."
            },
            {
              text: "Oké, dat snap ik. Wat wil je precies dat ik verander aan de planning?",
              trans: {
                "zh-TW": "好，我了解。你具體希望我怎麼修改時程？",
                en: "Okay, I understand. What exactly do you want me to change in the timeline?",
                es: "Vale, lo entiendo. ¿Qué quieres exactamente que cambie en el calendario?",
                nl: "Oké, begrepen. Wat moet ik volgens jou precies aanpassen aan de planning?"
              },
              tier: "ok",
              feedback: {
                "zh-TW": "冷靜且不防衛，這點很好！不過荷蘭平權職場更鼓勵主動共同討論，而不只是被動等主管下指令。",
                en: "Calm and non-defensive — great! In flat Dutch workplaces, though, inviting a joint discussion rather than asking for orders shows stronger ownership.",
                es: "Tranquilo y sin ponerte a la defensiva, ¡muy bien! Aun así, en las empresas neerlandesas horizontales se valora más co-crear que pedir instrucciones directas.",
                nl: "Rustig en constructief! Wel waarderen Nederlandse teams het als je meedenkt in plaats van alleen te vragen wat je moet veranderen."
              },
              npcReact: "Nou, laten we er samen naar kijken: de testfase is nu echt te krap en Marketing is nog niet aangehaakt."
            },
            {
              text: "Nou, dat vind ik nogal brutaal van jou. Ik heb hard gewerkt, dus ik denk het voorstel is prima.",
              trans: {
                "zh-TW": "喂，我覺得你這樣蠻沒禮貌的。我很努力耶，所以我覺得提案很好。（文化、假朋友與詞序陷阱）",
                en: "Well, I find that pretty cheeky of you. I worked hard, so I think the proposal is fine. (Cultural & grammar trap)",
                es: "Bueno, me parece bastante atrevido por tu parte. He trabajado duro, así que creo que la propuesta está bien. (Trampa cultural y gramatical)",
                nl: "Valkuil: directe feedback is niet 'brutaal' bedoeld, en na 'ik denk' ontbreekt 'dat' met werkwoord achteraan ('dat het voorstel prima is')."
              },
              tier: "trap",
              feedback: {
                "zh-TW": "文化與語法雙重陷阱：荷蘭主管直白評論是為了把事做好，並非「brutaal」（無禮挑釁）；此外「ik denk」後不能省去「dat」，且動詞須移至句尾：「ik denk dat het voorstel prima is」！",
                en: "Cultural + grammar trap: Dutch bluntness isn't personal rudeness ('brutaal'). Also, Dutch NEVER drops 'dat' after 'ik denk', and the verb goes to the end: 'ik denk dat het voorstel prima is'!",
                es: "Trampa cultural y gramatical: la franqueza neerlandesa no es falta de respeto («brutaal»). Además, en neerlandés NO se omite «dat» tras «ik denk» y el verbo va al final: «ik denk dat het voorstel prima is».",
                nl: "Cultuur- én grammaticavalkuil! Directe feedback is zakelijk bedoeld, niet 'brutaal'. En in het Nederlands zeg je altijd 'ik denk dat het voorstel prima is'."
              },
              npcReact: "Ho, ik bedoel het absoluut niet persoonlijk! Ik zie je inzet, maar de testfase is echt te krap en Marketing mist nog."
            }
          ]
        },
        {
          npc: "Kijk, de testfase heb je op één week gezet, terwijl we daar meestal drie weken voor nodig hebben. Bovendien is Marketing nog helemaal niet betrokken.",
          npcTrans: {
            "zh-TW": "你看，你把測試階段只排了一週，但我們通常需要三週。而且行銷部門根本還沒參與進來。",
            en: "Look, you put the testing phase at one week, whereas we usually need three weeks for that. Plus, Marketing hasn't been involved at all yet.",
            es: "Mira, has puesto la fase de pruebas en una semana, cuando normalmente necesitamos tres. Además, Marketing ni siquiera ha participado todavía.",
            nl: "De testfase duurt in jouw plan één week, terwijl we normaal drie weken nodig hebben. En Marketing heeft nog niet meegekeken."
          },
          goal: {
            "zh-TW": "坦承測試階段確實估得太緊，並主動提出明天與行銷部門對齊需求（afstemmen）。",
            en: "Acknowledge that testing was underestimated and proactively offer to align (afstemmen) with Marketing tomorrow.",
            es: "Reconoce que la fase de pruebas quedó justa y propón coordinarte (afstemmen) con Marketing mañana.",
            nl: "Erken dat de testfase te krap is ingeschat en stel voor om morgen met Marketing af te stemmen."
          },
          options: [
            {
              text: "Je hebt gelijk over de testfase, maar ik heb het document in de map van Marketing gezet, dus ze wisten het eventueel al.",
              trans: {
                "zh-TW": "測試階段你說得對，但我把文件放進行銷資料夾了，所以他們「如果需要的話」已經知道了。（假朋友與職場文化陷阱）",
                en: "You're right about testing, but I put the doc in Marketing's folder so they 'possibly' already knew. (False friend & culture trap)",
                es: "Tienes razón sobre las pruebas, pero puse el documento en la carpeta de Marketing, así que «posiblemente» ya lo sabían. (Falso amigo y choque cultural)",
                nl: "Valkuil: 'eventueel' betekent 'zo nodig' (niet 'waarschijnlijk'), en in Nederland volstaat een bestand delen zonder overleg niet!"
              },
              tier: "trap",
              feedback: {
                "zh-TW": "假朋友＋職場陷阱！「eventueel」意為「必要時／可能」，不是「大概／最終（waarschijnlijk）」；而且在重視主動溝通的荷蘭職場，光丟檔案不討論是不算數的。",
                en: "False friend + workplace trap! 'Eventueel' means 'if needed/optionally', NOT 'probably/eventually'. Plus, in Dutch collaborative culture, silently dropping a file in a folder never counts as alignment!",
                es: "¡Falso amigo y trampa laboral! «Eventueel» significa «si hace falta», no «probablemente». Además, en la cultura laboral neerlandesa subir un archivo sin hablar no cuenta como coordinación.",
                nl: "Valse vriend én werkcultuur! 'Eventueel' betekent 'mogelijk/als het nodig is', niet 'waarschijnlijk'. En een document neerzetten zonder echt overleg werkt in Nederland niet."
              },
              npcReact: "Een document delen is iets anders dan echt afstemmen, hè? Laten we Marketing er actief bij halen."
            },
            {
              text: "Goed punt over de testfase — die hebben we inderdaad te krap ingeschat. Wat Marketing betreft: ik kan morgen met hen afstemmen zodat we hun wensen meteen meenemen.",
              trans: {
                "zh-TW": "測試階段點得很準——我們確實估得太緊了。至於行銷部門：我明天可以跟他們對齊，把他們的需求一併納入。",
                en: "Good point on the testing phase — we indeed estimated it too tightly. As for Marketing: I can align with them tomorrow so we incorporate their needs right away.",
                es: "Buen punto sobre la fase de pruebas; efectivamente la calculamos muy justa. En cuanto a Marketing, mañana puedo coordinarme con ellos para incluir sus necesidades de inmediato.",
                nl: "Terecht punt over de testfase — die is inderdaad te krap gepland. Voor Marketing kan ik morgen even schakelen zodat we hun ideeën direct meenemen."
              },
              tier: "best",
              feedback: {
                "zh-TW": "高階職場荷蘭語！「te krap inschatten」（估得太緊）、「Wat ... betreft」（至於⋯⋯）、「afstemmen」（對齊協調）與「meenemen」（納入考量）句句都是會議神句。",
                en: "Executive-level Dutch! 'Te krap inschatten', 'Wat ... betreft', 'afstemmen', and 'meenemen' are the exact idioms heard in real Dutch boardrooms.",
                es: "¡Neerlandés profesional de alto nivel! «Te krap inschatten», «Wat ... betreft», «afstemmen» y «meenemen» son expresiones clave en reuniones reales.",
                nl: "IJzersterk zakelijk Nederlands! 'Te krap inschatten', 'Wat ... betreft', 'afstemmen' en 'meenemen' zijn precies de juiste vergadertermen."
              },
              npcReact: "Kijk, dat klinkt meteen een stuk sterker! Dan blijft nog de vraag wat we met de deadline doen."
            },
            {
              text: "Klopt, de testfase duurt langer. Ik zal morgen een mail naar Marketing sturen.",
              trans: {
                "zh-TW": "沒錯，測試階段需要更久。我明天會寄封信給行銷部。",
                en: "True, the testing phase takes longer. I'll send an email to Marketing tomorrow.",
                es: "Cierto, la fase de pruebas dura más. Mañana enviaré un correo a Marketing.",
                nl: "Dat klopt, testen kost meer tijd. Ik mail Marketing morgen wel even."
              },
              tier: "ok",
              feedback: {
                "zh-TW": "簡明且有行動力！不過相較單向寄信，提出面對面或線上「afstemmen」（雙向對齊）更符合荷蘭重視共識的團隊文化。",
                en: "Clear and proactive! Offering to 'afstemmen' (align together) rather than just sending a one-way email fits Dutch consensus culture even better.",
                es: "¡Claro y proactivo! Proponer «afstemmen» (coordinarse activamente) en vez de solo mandar un correo encaja aún mejor con la cultura de consenso neerlandesa.",
                nl: "Duidelijk en daadkrachtig! Toch past samen 'afstemmen' nog iets beter bij de Nederlandse overlegcultuur dan alleen een mailtje sturen."
              },
              npcReact: "Prima, plan liever even een kort gesprek in, dat werkt sneller dan heen en weer mailen."
            }
          ]
        },
        {
          npc: "Mooi. Als we twee extra weken testen toevoegen, halen we 1 oktober niet met de huidige scope. Zullen we de deadline uitstellen of de scope verkleinen?",
          npcTrans: {
            "zh-TW": "很好。如果測試多加兩週，照目前範疇我們會趕不上 10 月 1 日。你覺得我們應該延後截止日，還是縮減範疇？",
            en: "Great. If we add two extra weeks of testing, we won't make October 1 with the current scope. Should we push the deadline back or reduce the scope?",
            es: "Genial. Si añadimos dos semanas extra de pruebas, no llegamos al 1 de octubre con el alcance actual. ¿Aplazamos la fecha límite o reducimos el alcance?",
            nl: "Mooi. Met twee extra testweken lukt 1 oktober niet als we alles bouwen. Schuiven we de deadline op of doen we minder in één keer?"
          },
          goal: {
            "zh-TW": "權衡利弊並提出折衷方案：雖然想一次交付全部功能，但更明智的做法是聚焦核心範疇以準時上線，其餘排入第二階段。",
            en: "Weigh the trade-off and propose tightening the scope to hit the deadline while moving extra items to Phase 2.",
            es: "Sopesa las opciones y propón ajustar el alcance para cumplir la fecha límite y pasar el resto a la fase dos.",
            nl: "Weeg de opties af en stel voor om de scope aan te scherpen voor de deadline en de rest naar fase twee te verplaatsen."
          },
          options: [
            {
              text: "Ik denk dat we beter de scope kunnen verkleinen, dan halen we de deadline.",
              trans: {
                "zh-TW": "我覺得我們縮減範疇比較好，這樣就能趕上截止日。",
                en: "I think we're better off reducing the scope, then we'll hit the deadline.",
                es: "Creo que es mejor reducir el alcance; así cumpliremos la fecha límite.",
                nl: "Volgens mij kunnen we het beste de scope kleiner maken om de deadline te halen."
              },
              tier: "ok",
              feedback: {
                "zh-TW": "立場明確、語法流暢！如果順便說明剩下功能的安排（例如排入 fase twee），提案會更有說服力。",
                en: "Clear stance and smooth grammar! Explaining what happens to the cut items (e.g., Phase 2) makes your recommendation even more persuasive.",
                es: "¡Postura clara y gramática fluida! Explicar qué pasa con lo que queda fuera (por ejemplo, fase dos) hará tu propuesta aún más convincente.",
                nl: "Heldere keuze en goed Nederlands! Als je er ook bij zegt wat we met de rest doen (fase twee), overtuig je nog sneller."
              },
              npcReact: "Klinkt logisch, en dan kunnen we de rest mooi doorschuiven naar een tweede fase."
            },
            {
              text: "Hoewel ik wil graag alles bouwen, ik denk dat we moeten de deadline uitstellen.",
              trans: {
                "zh-TW": "雖然我想要全部都做，我覺得我們必須延後截止日。（多重 B2 子句詞序陷阱）",
                en: "Although I want to build everything, I think we must delay the deadline. (Multiple B2 word order traps)",
                es: "Aunque quiero construir todo, creo que debemos aplazar la fecha límite. (Múltiples errores de orden B2)",
                nl: "Fout in drie bijzinnen/inversie: 'Hoewel ik graag alles wil bouwen, denk ik dat we de deadline moeten uitstellen.'"
              },
              tier: "trap",
              feedback: {
                "zh-TW": "B2 複合句三大詞序地雷一次中招：1)「Hoewel」子句動詞移到最後（... wil bouwen）；2) 主句接在子句後要倒裝（denk ik）；3)「dat」子句動詞也要移到最後（dat we de deadline moeten uitstellen）！",
                en: "Triple B2 syntax trap! 1) Verb-final after 'Hoewel' ('... wil bouwen'); 2) Main-clause V2 inversion ('denk ik'); 3) Verb-final after 'dat' ('dat we de deadline moeten uitstellen')!",
                es: "¡Triple trampa de sintaxis B2! 1) Verbo al final tras «Hoewel» («... wil bouwen»); 2) Inversión V2 en la principal («denk ik»); 3) Verbo al final tras «dat» («dat we de deadline moeten uitstellen»).",
                nl: "Drie B2-woordvolgordefouten tegelijk: werkwoord achteraan bij 'hoewel' ('wil bouwen'), inversie in de hoofdzin ('denk ik'), en weer achteraan bij 'dat' ('moeten uitstellen')!"
              },
              npcReact: "Uitstellen is lastig richting de klant — ik denk dat we beter eerst kunnen kijken wat we kunnen faseren."
            },
            {
              text: "Hoewel ik het liefst alles in één keer zou opleveren, lijkt het me verstandiger om de scope aan te scherpen, zodat we de deadline wél halen en later fase twee uitrollen.",
              trans: {
                "zh-TW": "雖然我最希望能一次交付全部內容，但我覺得更明智的做法是精煉範疇，這樣我們就能如期達標，之後再推出第二階段。",
                en: "Although I'd prefer to deliver everything at once, it seems wiser to tighten the scope so we do hit the deadline and roll out Phase 2 later.",
                es: "Aunque preferiría entregarlo todo de una vez, me parece más sensato afinar el alcance para cumplir la fecha límite y lanzar la fase dos más adelante.",
                nl: "Ik zou het liefst alles tegelijk leveren, maar het is slimmer om de scope te verkleinen zodat we de deadline halen en de rest in fase twee doen."
              },
              tier: "best",
              feedback: {
                "zh-TW": "大師級 B2 表現！完美掌控「Hoewel ... zou opleveren」＋主句倒裝「lijkt het me」＋「zodat ... wél halen」，加上精準詞彙「aanscherpen」（精煉）與對比重音「wél」，無懈可擊！",
                en: "Masterclass B2 Dutch! Flawless 'Hoewel' verb-final + 'lijkt het me' inversion + 'zodat ... wél halen', with sharp verbs like 'aanscherpen' and emphatic 'wél'!",
                es: "¡Clase magistral de neerlandés B2! Impecable «Hoewel» + inversión «lijkt het me» + «zodat ... wél halen», con verbos precisos como «aanscherpen» y el enfático «wél».",
                nl: "B2 op topniveau! De hele complexe zin klopt grammaticaal perfect, en woorden als 'aanscherpen' en het benadrukte 'wél' klinken superprofessioneel."
              },
              npcReact: "Helemaal top! Gefaseerd opleveren geeft ons veel meer rust én kwaliteit."
            }
          ]
        },
        {
          npc: "Een gefaseerde aanpak vind ik sterk. Alleen hebben Design en Engineering vast andere ideeën over wat er per se in fase één moet.",
          npcTrans: {
            "zh-TW": "分階段的做法我覺得很穩健。只是設計部和工程部對第一階段非做不可的項目，肯定會有不同想法。",
            en: "I think a phased approach is strong. Design and Engineering will surely have different ideas about what absolutely has to be in Phase 1, though.",
            es: "Me parece muy sólido un enfoque por fases. Eso sí, Diseño e Ingeniería seguro que tienen ideas distintas sobre qué debe entrar sí o sí en la fase uno.",
            nl: "In fasen werken is een goed idee. Wel denken Design en Engineering waarschijnlijk anders over de prioriteiten voor fase één."
          },
          goal: {
            "zh-TW": "展現荷蘭協商共識精神（poldermodel），提議安排簡短跨部門會議讓大家提早參與，藉此建立共識（draagvlak）。",
            en: "Embrace Dutch poldermodel consensus by proposing a short cross-team alignment session to involve everyone early and build buy-in (draagvlak).",
            es: "Aplica el espíritu del poldermodel proponiendo una breve reunión interdepartamental para involucrar a todos pronto y generar consenso (draagvlak).",
            nl: "Stel in de geest van het poldermodel een kort overleg met Design en Engineering voor om draagvlak te creëren."
          },
          options: [
            {
              text: "Precies, daarom lijkt het me goed om een kort overleg met Design en Engineering in te plannen. Als we iedereen vroeg betrekken, creëren we meteen draagvlak.",
              trans: {
                "zh-TW": "沒錯，所以我覺得最好安排一場與設計部和工程部的簡短討論會。只要提早讓大家參與，就能馬上建立共識（draagvlak）。",
                en: "Exactly, which is why I think we should schedule a short sync with Design and Engineering. Involving everyone early builds buy-in (draagvlak) right away.",
                es: "Exacto, por eso me parece buena idea programar una breve reunión con Diseño e Ingeniería. Si involucramos a todos pronto, creamos consenso (draagvlak) desde el principio.",
                nl: "Juist, laten we een kort overleg met Design en Engineering plannen. Door iedereen vroeg mee te nemen, staat iedereen achter het plan."
              },
              tier: "best",
              feedback: {
                "zh-TW": "深諳荷蘭職場精髓！「draagvlak creëren」（建立跨部門共識與支持）是荷蘭 poldermodel 文化的核心關鍵詞，句式與用字都無可挑剔。",
                en: "You've mastered Dutch workplace culture! 'Draagvlak creëren' (building broad buy-in) is the heart of the Dutch poldermodel, and your syntax is spotless.",
                es: "¡Dominas la cultura laboral neerlandesa! «Draagvlak creëren» (generar respaldo/consenso) es el corazón del poldermodel, y tu sintaxis es impecable.",
                nl: "Typisch Nederlands leiderschap! 'Iedereen vroeg betrekken' en 'draagvlak creëren' zijn dé sleutelbegrippen van het poldermodel."
              },
              npcReact: "Precies hoe we het hier graag aanpakken! Zolang het maar geen eindeloos polderoverleg wordt, haha."
            },
            {
              text: "Ik beslis wel alleen wat in fase één komt, omdat polderen duurt altijd veel te lang.",
              trans: {
                "zh-TW": "第一階段要做什麼我一個人決定就好，因為荷蘭式協商（polderen）總是拖太久。（文化與詞序陷阱）",
                en: "I'll just decide alone what goes into Phase 1, because 'polderen' always takes way too long. (Cultural & word order trap)",
                es: "Ya decido yo solo qué entra en la fase uno, porque el consenso (polderen) siempre tarda demasiado. (Trampa cultural y de orden)",
                nl: "Valkuil: solistisch beslissen botst met Nederlandse teamcultuur, én na 'omdat' gaat het werkwoord naar het eind ('omdat polderen altijd veel te lang duurt')."
              },
              tier: "trap",
              feedback: {
                "zh-TW": "文化與語法雙重陷阱：1) 在荷蘭團隊單方面拍板極容易失去同事配合度；2)「omdat」後動詞必須移到句尾：「omdat polderen altijd veel te lang duurt」！",
                en: "Cultural + grammar trap: 1) Unilateral decisions quickly lose team buy-in in the Netherlands; 2) After 'omdat', the verb MUST move to the end: 'omdat polderen altijd veel te lang duurt'!",
                es: "Trampa cultural y gramatical: 1) Decidir unilateralmente hace perder el apoyo del equipo en los Países Bajos; 2) Tras «omdat», el verbo va al final: «omdat polderen altijd veel te lang duurt».",
                nl: "Cultuur- én grammaticafout! Alleen beslissen zorgt voor weerstand in een Nederlands team, en na 'omdat' staat het werkwoord achteraan ('duurt')."
              },
              npcReact: "Haha, ik snap de verleiding, maar als we Design en Engineering overslaan, krijgen we later echt gedoe!"
            },
            {
              text: "Dan kunnen we met het hele team een vergadering doen om te kiezen wat belangrijk is.",
              trans: {
                "zh-TW": "那我們可以找整個團隊開個會，一起選出重要的項目。",
                en: "Then we can hold a meeting with the whole team to pick what's important.",
                es: "Entonces podemos hacer una reunión con todo el equipo para elegir qué es lo importante.",
                nl: "Laten we dan met iedereen samenkomen om de belangrijkste punten te kiezen."
              },
              tier: "ok",
              feedback: {
                "zh-TW": "方向非常正確！在荷蘭辦公室講「een kort overleg inplannen」比「een vergadering doen」更自然道地，也能避免讓同事覺得會議會冗長。",
                en: "Great collaborative instinct! Saying 'een kort overleg inplannen' sounds much more idiomatic than 'een vergadering doen' and keeps it crisp.",
                es: "¡Buen instinto colaborativo! Decir «een kort overleg inplannen» suena mucho más idiomático que «een vergadering doen».",
                nl: "Goed meegedacht! 'Een kort overleg inplannen' klinkt in zakelijk Nederlands wel een stuk natuurlijker dan 'een vergadering doen'."
              },
              npcReact: "Goed idee — laten we het wel compact houden met alleen de leads van Design en Engineering."
            }
          ]
        },
        {
          npc: "Draagvlak is superbelangrijk, maar laten we wel zorgen dat we niet eindeloos blijven polderen zonder echt een knoop door te hakken.",
          npcTrans: {
            "zh-TW": "建立共識非常重要，但我們也要確保不會無止盡地討論（polderen），卻遲遲無法果斷拍板（een knoop doorhakken）。",
            en: "Buy-in is super important, but let's make sure we don't end up debating endlessly (polderen) without actually making a decision.",
            es: "El consenso es fundamental, pero asegurémonos de no quedarnos debatiendo eternamente (polderen) sin tomar una decisión firme.",
            nl: "Draagvlak is heel waardevol, maar we moeten er wel op letten dat we niet te lang blijven praten zonder echt te beslissen."
          },
          goal: {
            "zh-TW": "表示贊同，並提出會前先寄出兩個明確方案，讓大家能在三十分鐘內果斷拍板（knopen doorhakken）。",
            en: "Agree and propose sending two concrete options beforehand so the group can make decisive calls (knopen doorhakken) within 30 minutes.",
            es: "Muestra acuerdo y propón enviar dos opciones concretas antes de la reunión para tomar decisiones firmes (knopen doorhakken) en 30 minutos.",
            nl: "Geef hem gelijk en stel voor om vooraf twee opties te sturen zodat jullie in dertig minuten knopen kunnen doorhakken."
          },
          options: [
            {
              text: "Geen zorgen, ik zorg dat we in een half uur een beslissing nemen.",
              trans: {
                "zh-TW": "別擔心，我會確保我們在半小時內做出決定。",
                en: "No worries, I'll make sure we make a decision within half an hour.",
                es: "No te preocupes, me encargaré de que tomemos una decisión en media hora.",
                nl: "Komt goed, ik zorg ervoor dat we binnen dertig minuten een besluit nemen."
              },
              tier: "ok",
              feedback: {
                "zh-TW": "自信又正確（「een beslissing nemen」搭配精準）！如果加上具體做法（會前先給選項）並善用「knopen doorhakken」，說服力會更上一層樓。",
                en: "Confident and accurate (great collocation 'een beslissing nemen')! Adding a concrete tactic (sending options ahead) and using 'knopen doorhakken' makes it even stronger.",
                es: "¡Seguro y preciso (muy bien «een beslissing nemen»)! Añadir una medida concreta (enviar opciones antes) y usar «knopen doorhakken» lo haría aún más potente.",
                nl: "Zelfverzekerd en foutloos ('een beslissing nemen')! Met een concreet plan vooraf en 'knopen doorhakken' maak je het helemaal af."
              },
              npcReact: "Klinkt goed! Als je vooraf even opties op papier zet, gaat dat zeker lukken."
            },
            {
              text: "Helemaal mee eens! Ik stuur vooraf een kort voorstel met twee opties, zodat we in dertig minuten concrete knopen kunnen doorhakken.",
              trans: {
                "zh-TW": "完全同意！我會先寄一份包含兩個方案的簡短提案，讓我們能在三十分鐘內果斷拍板定案。",
                en: "Totally agree! I'll send a brief proposal with two options beforehand so we can make concrete decisions within thirty minutes.",
                es: "¡Totalmente de acuerdo! Enviaré antes una breve propuesta con dos opciones para que podamos tomar decisiones concretas en treinta minutos.",
                nl: "Eens! Ik stuur van tevoren twee duidelijke opties, zodat we in een half uur spijkers met koppen slaan en knopen doorhakken."
              },
              tier: "best",
              feedback: {
                "zh-TW": "堪稱完美！既尊重共識又重視效率，還俐落運用荷蘭職場必學成語「knopen doorhakken」（果斷做決定）與「zodat ... kunnen doorhakken」。",
                en: "Absolute perfection! Balances consensus with efficiency and uses the quintessential Dutch business idiom 'knopen doorhakken' with flawless syntax.",
                es: "¡Perfección absoluta! Equilibra consenso y eficiencia, y utiliza el modismo clave del mundo laboral neerlandés «knopen doorhakken» con una sintaxis impecable.",
                nl: "Helemaal raak! Goed voorbereid, efficiënt én sterk gebruik van de uitdrukking 'knopen doorhakken'."
              },
              npcReact: "Wat een strak plan! Zo combineren we draagvlak met snelheid."
            },
            {
              text: "Geen probleem, ik beloof dat we gaan snel het beslissing maken zonder te veel discussie.",
              trans: {
                "zh-TW": "沒問題，我保證我們會很快「製造」「那個（錯誤冠詞）」決定，不討論太多。（三重語法陷阱）",
                en: "No problem, I promise that we will quickly 'make' the (wrong article) decision without too much talk. (Triple grammar trap)",
                es: "Sin problema, prometo que vamos a «fabricar» rápido la (artículo incorrecto) decisión sin mucha discusión. (Triple trampa gramatical)",
                nl: "Drie fouten: werkwoord achteraan na 'dat' ('snel ... gaan nemen'), 'de beslissing' (niet 'het'), en je zegt 'een beslissing nemen' (niet 'maken')!"
              },
              tier: "trap",
              feedback: {
                "zh-TW": "三重 B2 陷阱：1)「dat」子句動詞放最後；2) 所有 -ing 結尾名詞一律是 de 名詞（de beslissing，不是 het）；3) 做決定固定搭配「een beslissing nemen」，不是英文直譯的「maken」！",
                en: "Triple B2 trap: 1) Verb-final after 'dat'; 2) ALL '-ing' nouns are de-words ('de beslissing', never 'het'); 3) The Dutch collocation is 'een beslissing nemen', NOT 'maken'!",
                es: "Triple trampa B2: 1) Verbo al final tras «dat»; 2) TODOS los sustantivos en «-ing» llevan «de» («de beslissing»); 3) En neerlandés es «een beslissing nemen», no «maken».",
                nl: "Drie valkuilen: werkwoord achteraan na 'dat', woorden op '-ing' zijn altijd de-woorden ('de beslissing'), en je neemt een beslissing (je maakt hem niet)!"
              },
              npcReact: "Mooi, zolang we inderdaad maar echt een beslissing nemen. Ik ben benieuwd!"
            }
          ]
        },
        {
          npc: "Top, dit geeft me veel vertrouwen! Wanneer denk je de herziene versie te kunnen delen, zodat ik er nog even kort naar kan kijken?",
          npcTrans: {
            "zh-TW": "太棒了，這讓我很有信心！你覺得什麼時候可以分享修訂版，讓我再快速看過一次？",
            en: "Awesome, this gives me a lot of confidence! When do you think you can share the revised version so I can take a quick look?",
            es: "¡Genial, esto me da mucha confianza! ¿Cuándo crees que podrás compartir la versión revisada para que le eche un vistazo rápido?",
            nl: "Super, ik heb er alle vertrouwen in! Wanneer stuur je de nieuwe versie, zodat ik er nog even snel naar kan kijken?"
          },
          goal: {
            "zh-TW": "承諾在週四中午前分享修訂版，並大方邀請主管若有其他建議隨時提出。",
            en: "Commit to sharing the revised version before noon Thursday and warmly invite any further remarks.",
            es: "Comprométete a compartir la versión revisada el jueves antes de mediodía e invita abiertamente a más comentarios.",
            nl: "Spreek af dat je de herziene versie donderdag voor twaalf uur deelt en sta open voor eventuele laatste opmerkingen."
          },
          options: [
            {
              text: "Ik stuur de nieuwe versie donderdag voor twaalf uur. Als je hebt nog meer opmerkingen, hoor ik het graag.",
              trans: {
                "zh-TW": "我週四十二點前會寄新版。如果你有更多意見，我很樂意聽。（als 子句詞序錯誤）",
                en: "I'll send the new version Thursday before twelve. If you have more remarks, I'd like to hear it. (als word order error)",
                es: "Envío la nueva versión el jueves antes de las doce. Si tienes más comentarios, dime. (Error de orden con als)",
                nl: "Fout in de bijzin: na 'Als' gaat het werkwoord naar het einde — 'Als je nog meer opmerkingen hebt'!"
              },
              tier: "trap",
              feedback: {
                "zh-TW": "子句詞序陷阱！條件連接詞「Als」後面的動詞必須移到子句結尾：「Als je nog meer opmerkingen hebt」，絕不能照英文詞序寫成「Als je hebt ...」！",
                en: "Classic 'als' word-order trap! After 'Als', the verb MUST move to the end of the clause: 'Als je nog meer opmerkingen hebt', never 'Als je hebt...'!",
                es: "¡Clásica trampa de orden con «als»! Tras «Als», el verbo DEBE ir al final de la oración subordinada: «Als je nog meer opmerkingen hebt».",
                nl: "Bekende valkuil bij 'als'! De persoonsvorm schuift altijd naar het einde van de bijzin: 'Als je nog meer opmerkingen hebt'."
              },
              npcReact: "Staat genoteerd! Ik kijk er donderdagmiddag meteen naar."
            },
            {
              text: "Ik stuur het donderdagochtend door. Laat maar weten als er nog iets niet klopt.",
              trans: {
                "zh-TW": "我週四早上傳過去。如果還有什麼不對的地方再跟我說。",
                en: "I'll send it over Thursday morning. Just let me know if anything still isn't right.",
                es: "Lo envío el jueves por la mañana. Avísame si todavía hay algo que no cuadre.",
                nl: "Ik mail het donderdagochtend. Geef maar een seintje als er nog iets aangepast moet worden."
              },
              tier: "ok",
              feedback: {
                "zh-TW": "自然又道地、完全正確！如果想展現更成熟的 B2 商務語氣，可以試試「Mocht je nog aandachtspunten zien, dan hoor ik ze graag」。",
                en: "Natural, idiomatic, and error-free! For an extra polished B2 business tone, try conditional 'Mocht je nog aandachtspunten zien...'.",
                es: "¡Natural, idiomático y sin errores! Para un tono profesional B2 aún más pulido, prueba el condicional «Mocht je nog aandachtspunten zien...».",
                nl: "Vlot, natuurlijk en helemaal correct! Met 'Mocht je nog aandachtspunten zien...' klinkt het nog een tikje professioneler."
              },
              npcReact: "Doe ik! Bedankt voor het fijne gesprek en succes morgen met Marketing."
            },
            {
              text: "Ik deel de herziene versie donderdag voor twaalf uur. Mocht je daarna nog aandachtspunten zien, dan hoor ik ze natuurlijk graag!",
              trans: {
                "zh-TW": "我會在週四中午十二點前分享修訂版。如果之後您還看到任何需要留意的地方，我當然非常歡迎您提出！",
                en: "I'll share the revised version before noon on Thursday. Should you spot any further points of attention after that, I'd of course love to hear them!",
                es: "Compartiré la versión revisada el jueves antes de las doce. Si después ves algún otro punto a mejorar, por supuesto estaré encantado de escucharlo.",
                nl: "Donderdag voor twaalf uur stuur ik de nieuwe versie. Als je daarna nog opmerkingen of verbeterpunten hebt, hoor ik het heel graag!"
              },
              tier: "best",
              feedback: {
                "zh-TW": "頂級 B2 商務荷蘭語！以「Mocht je ... zien, dan hoor ik ...」開頭的條件倒裝句優雅又專業，加上「herziene versie」與「aandachtspunten」，完美詮釋成熟職場風範。",
                en: "Top-tier B2 business Dutch! The polite conditional inversion 'Mocht je ... zien, dan hoor ik...' paired with 'herziene versie' and 'aandachtspunten' is pure polish.",
                es: "¡Neerlandés de negocios B2 de primer nivel! La inversión condicional «Mocht je ... zien, dan hoor ik...» junto con «herziene versie» y «aandachtspunten» brilla por su elegancia.",
                nl: "Zakelijk Nederlands uit het boekje! De beleefde voorwaardelijke zin 'Mocht je ... zien, dan...' en woorden als 'herziene versie' en 'aandachtspunten' klinken geweldig."
              },
              npcReact: "Geweldig, ik zet het in mijn agenda! Dank voor je open houding — dit gaat een sterk Q3 worden."
            }
          ]
        }
      ],
      keyPhrases: [
        {
          target: "Eerlijk gezegd",
          pron: "AYR-likh khuh-ZEKHT",
          meaning: {
            "zh-TW": "老實說／坦白講（荷蘭直白回饋常見開場白）",
            en: "Honestly / to be honest (classic opener for Dutch directness)",
            es: "Sinceramente / a decir verdad",
            nl: "Inleiding om direct en open je echte mening te geven."
          },
          exampleTarget: "Eerlijk gezegd denk ik dat we iets meer tijd nodig hebben.",
          exampleTrans: {
            "zh-TW": "老實說，我覺得我們需要多一點時間。",
            en: "Honestly, I think we need a bit more time.",
            es: "Sinceramente, creo que necesitamos un poco más de tiempo.",
            nl: "Om eerlijk te zijn lijkt het me beter als we wat meer tijd nemen."
          }
        },
        {
          target: "afstemmen met ...",
          pron: "AHF-stem-uh met",
          meaning: {
            "zh-TW": "與⋯⋯對齊／協調溝通",
            en: "to align / coordinate with ...",
            es: "coordinar / alinear con ...",
            nl: "Met collega's overleggen zodat iedereen op één lijn zit."
          },
          exampleTarget: "Ik zal dit morgenochtend eerst met Marketing afstemmen.",
          exampleTrans: {
            "zh-TW": "我明天早上會先跟行銷部門對齊這件事。",
            en: "I'll align this with Marketing first thing tomorrow morning.",
            es: "Lo coordinaré primero con Marketing mañana por la mañana.",
            nl: "Morgenochtend bespreek ik dit eerst even met Marketing om het eens te worden."
          }
        },
        {
          target: "draagvlak creëren",
          pron: "DRAHKH-vlahk kray-AY-ruh",
          meaning: {
            "zh-TW": "建立共識與支持（荷蘭 poldermodel 核心概念）",
            en: "to build buy-in / consensus (core to the Dutch poldermodel)",
            es: "generar consenso / respaldo interno",
            nl: "Ervoor zorgen dat collega's een plan steunen en erachter staan."
          },
          exampleTarget: "Door het team vroeg te betrekken creëren we snel draagvlak.",
          exampleTrans: {
            "zh-TW": "讓團隊提早參與，我們就能很快建立共識。",
            en: "By involving the team early, we quickly build buy-in.",
            es: "Involucrando pronto al equipo generamos consenso rápidamente.",
            nl: "Als iedereen vanaf het begin mag meedenken, staat het hele team achter het plan."
          }
        },
        {
          target: "knopen doorhakken",
          pron: "KNOH-puh DOHR-hahk-uh",
          meaning: {
            "zh-TW": "果斷拍板／斬釘截鐵做決定（字面：砍斷繩結）",
            en: "to make decisive calls (literally: to cut through knots)",
            es: "tomar decisiones firmes (literalmente: cortar nudos)",
            nl: "Na overleg eindelijk een duidelijke beslissing nemen."
          },
          exampleTarget: "Vandaag moeten we echt knopen doorhakken over de lancering.",
          exampleTrans: {
            "zh-TW": "我們今天真的必須對上線時程果斷拍板了。",
            en: "Today we really need to make firm decisions about the launch.",
            es: "Hoy tenemos que tomar decisiones firmes sobre el lanzamiento.",
            nl: "Vandaag moeten we echt definitief beslissen over de lancering."
          }
        },
        {
          target: "Wat ... betreft",
          pron: "vaht ... buh-TREFT",
          meaning: {
            "zh-TW": "至於⋯⋯／就⋯⋯而言",
            en: "As for ... / regarding ...",
            es: "En cuanto a ... / respecto a ...",
            nl: "Om in een gesprek duidelijk een nieuw onderwerp aan te snijden."
          },
          exampleTarget: "Wat de planning betreft, hebben we twee extra weken nodig.",
          exampleTrans: {
            "zh-TW": "就時程而言，我們需要多兩週的時間。",
            en: "As for the timeline, we need two extra weeks.",
            es: "En cuanto al calendario, necesitamos dos semanas adicionales.",
            nl: "Als we naar de planning kijken, hebben we twee weken extra nodig."
          }
        },
        {
          target: "Mocht je nog vragen hebben",
          pron: "mokht yuh nokh VRAH-khuh HEB-uh",
          meaning: {
            "zh-TW": "若您還有任何問題（優雅的 B2 商務條件倒裝句）",
            en: "Should you have any further questions (polished B2 conditional)",
            es: "En caso de que tengas más preguntas (condicional formal B2)",
            nl: "Beleefde, zakelijke manier om te zeggen: als je nog vragen hebt."
          },
          exampleTarget: "Mocht je nog aandachtspunten zien, dan hoor ik het graag.",
          exampleTrans: {
            "zh-TW": "如果您還看到任何需要注意的地方，歡迎隨時告訴我。",
            en: "Should you spot any points of attention, I'd gladly hear them.",
            es: "Si detectas algún otro punto a mejorar, estaré encantado de saberlo.",
            nl: "Als je nog verbeterpunten ziet, laat het me dan zeker weten."
          }
        }
      ]
    }
  ];
})();
