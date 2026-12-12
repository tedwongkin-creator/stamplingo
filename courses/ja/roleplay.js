(function () {
  window.CourseRoleplays = window.CourseRoleplays || {};
  window.CourseRoleplays["ja"] = [
  {
    "id": "rp_ja_a1_izakaya",
    "level": "A1",
    "icon": "🍺",
    "nativeTitle": "渋谷の居酒屋で注文",
    "title": {
      "zh-TW": "在澀谷的居酒屋點餐",
      "en": "Ordering at a Shibuya Izakaya",
      "es": "Pidiendo en una izakaya de Shibuya",
      "nl": "Bestellen in een izakaya in Shibuya"
    },
    "setting": {
      "zh-TW": "星期五晚上，你和一位朋友走進東京澀谷巷弄裡熱鬧的居酒屋。練習說人數、點第一杯生啤酒與烏龍茶、詢問今日推薦（おすすめ）、點烤雞串拼盤，最後禮貌結帳（おかいけい）。",
      "en": "Friday night in a lively Shibuya alley izakaya with a friend. Tell the staff your party size, order your first drinks, ask for today's recommendations (osusume), order yakitori, and ask for the check (okaikei).",
      "es": "Viernes por la noche en una animada izakaya de Shibuya con un amigo. Indica cuántas personas son, pide las primeras bebidas, pregunta por las recomendaciones del día (osusume), pide yakitori y solicita la cuenta (okaikei).",
      "nl": "Vrijdagavond in een gezellige izakaya in een zijstraat van Shibuya met een vriend. Geef aan met hoeveel jullie zijn, bestel de eerste drankjes, vraag naar de aanrader van vandaag (osusume), bestel yakitori en vraag om de rekening (okaikei)."
    },
    "npcName": "健太 (Kenta)",
    "npcAvatar": "🧑‍🍳",
    "npcRole": {
      "zh-TW": "居酒屋店員",
      "en": "Izakaya Server",
      "es": "Camarero de izakaya",
      "nl": "Izakaya-medewerker"
    },
    "turns": [
      {
        "npc": "いらっしゃいませ！何名様ですか？",
        "npcTrans": {
          "zh-TW": "歡迎光臨！請問幾位呢？",
          "en": "Welcome! How many people in your party?",
          "es": "¡Bienvenidos! ¿Cuántas personas son?",
          "nl": "Welkom! Met hoeveel personen bent u?"
        },
        "goal": {
          "zh-TW": "告訴店員你們是「兩個人」（用正確的人數量詞）。",
          "en": "Tell the server there are two people using the proper person counter.",
          "es": "Dile al camarero que son dos personas usando el contador correcto.",
          "nl": "Vertel de medewerker dat jullie met z'n tweeën zijn met het juiste telwoord."
        },
        "options": [
          {
            "text": "こんばんは！二個です。お願いします。",
            "trans": {
              "zh-TW": "晚安！是兩個（物品量詞）。麻煩您了。",
              "en": "Good evening! Two (counter for small objects). Please.",
              "es": "¡Buenas noches! Dos (contador para objetos pequeños). Por favor.",
              "nl": "Goedenavond! Twee (telwoord voor kleine voorwerpen). Alstublieft."
            },
            "tier": "trap",
            "feedback": {
              "zh-TW": "小心量詞陷阱！「にこ」用來數小物品（如蘋果、包子），數人一定要用專屬量詞：一人（ひとり）、二人（ふたり）、三人（さんにん）！",
              "en": "Watch the counter trap! 二個 (niko) counts small objects, never people. For people, use 一人 (hitori), 二人 (futari), 三人 (sannin)!",
              "es": "¡Cuidado con el contador! 二個 (niko) cuenta objetos pequeños, nunca personas. Para personas usa 一人 (hitori), 二人 (futari), 三人 (sannin).",
              "nl": "Let op het telwoord! 二個 (niko) telt kleine voorwerpen, geen mensen. Voor mensen gebruik je 一人 (hitori), 二人 (futari), 三人 (sannin)!"
            },
            "npcReact": "あはは、「二個」じゃなくて「二人」ですね！お二人様ですね、こちらへどうぞ！"
          },
          {
            "text": "こんばんは！二人です。お願いします。",
            "trans": {
              "zh-TW": "晚安！我們兩位，麻煩您了。",
              "en": "Good evening! Two people, please.",
              "es": "¡Buenas noches! Somos dos personas, por favor.",
              "nl": "Goedenavond! Twee personen, alstublieft."
            },
            "tier": "best",
            "feedback": {
              "zh-TW": "非常道地！準確使用不規則人數讀音「ふたり」，再加上「おねがいします」，禮貌又自然。",
              "en": "Spot on! Using the irregular person counter 二人 (futari) plus お願いします sounds polite and completely natural.",
              "es": "¡Perfecto! Usar el contador irregular 二人 (futari) junto con お願いします suena educado y muy natural.",
              "nl": "Helemaal goed! Het onregelmatige telwoord 二人 (futari) met お願いします klinkt beleefd en natuurlijk."
            },
            "npcReact": "お二人様ですね！カウンター席へご案内しますね。"
          },
          {
            "text": "二人。",
            "trans": {
              "zh-TW": "兩個。",
              "en": "Two people.",
              "es": "Dos.",
              "nl": "Twee."
            },
            "tier": "ok",
            "feedback": {
              "zh-TW": "店員完全聽得懂，不過單說一個詞略顯生硬；加上「〜です。おねがいします。」會更有禮貌。",
              "en": "Completely understood, though a bare word feels a bit abrupt. Adding です and お願いします makes it much friendlier.",
              "es": "Se entiende sin problema, pero suena algo seco. Añadir です y お願いします resulta mucho más cordial.",
              "nl": "Prima te begrijpen, maar wat kortaf. Met です en お願いします klinkt het meteen een stuk vriendelijker."
            },
            "npcReact": "はい、お二人様ですね！こちらのお席へどうぞ。"
          }
        ]
      },
      {
        "npc": "お飲み物は何になさいますか？",
        "npcTrans": {
          "zh-TW": "請問飲料要點些什麼呢？",
          "en": "What would you like to drink?",
          "es": "¿Qué desean tomar de bebida?",
          "nl": "Wat wilt u graag drinken?"
        },
        "goal": {
          "zh-TW": "用居酒屋常見說法先點一杯生啤酒和一杯烏龍茶。",
          "en": "Order one draft beer and one oolong tea in classic izakaya style.",
          "es": "Pide una cerveza de barril y un té oolong al estilo clásico de izakaya.",
          "nl": "Bestel een tapbiertje en een oolongthee op z'n izakaya's."
        },
        "options": [
          {
            "text": "とりあえず、生ビールを一つとウーロン茶を一つお願いします。",
            "trans": {
              "zh-TW": "先來一杯生啤酒和一杯烏龍茶，麻煩您了。",
              "en": "For starters, one draft beer and one oolong tea, please.",
              "es": "Para empezar, una cerveza de barril y un té oolong, por favor.",
              "nl": "Om te beginnen één tapbier en één oolongthee, alstublieft."
            },
            "tier": "best",
            "feedback": {
              "zh-TW": "超道地的日本居酒屋開場白！「とりあえずなま」（先來杯生啤）是日本上班族最愛的經典說法！",
              "en": "Pure local magic! Opening with とりあえず生ビール ('draft beer to start') is the ultimate Japanese izakaya phrase.",
              "es": "¡Nivel local total! Empezar con とりあえず生ビール («para empezar, una de barril») es la frase icónica de toda izakaya.",
              "nl": "Echt Japans! Beginnen met とりあえず生ビール ('om te beginnen een tapbiertje') is dé klassieke izakaya-uitdrukking."
            },
            "npcReact": "かしこまりました！生ビール一つとウーロン茶一つ、すぐにお持ちします！"
          },
          {
            "text": "ビールとウーロン茶をください。",
            "trans": {
              "zh-TW": "請給我啤酒和烏龍茶。",
              "en": "Beer and oolong tea, please.",
              "es": "Cerveza y té oolong, por favor.",
              "nl": "Bier en oolongthee, alstublieft."
            },
            "tier": "ok",
            "feedback": {
              "zh-TW": "文法正確也能點成功，但沒說明數量和生啤／瓶裝啤；加上「〜をひとつ」和「なまビール」更清楚道地。",
              "en": "Grammatically fine and understood, though specifying ひとつ (one each) and 生ビール (draft) makes ordering even smoother.",
              "es": "Correcto y comprensible, aunque especificar ひとつ (uno de cada) y 生ビール (de barril) evita preguntas extra.",
              "nl": "Grammaticaal prima, maar met ひとつ (elk één) en 生ビール (tapbier) bestel je nog duidelijker en lokaler."
            },
            "npcReact": "ビールは生でよろしいですか？一つずつお持ちしますね！"
          },
          {
            "text": "生ビールとウーロン茶を食べたいです。",
            "trans": {
              "zh-TW": "我想「吃」生啤酒和烏龍茶。",
              "en": "I want to 'eat' draft beer and oolong tea.",
              "es": "Quiero «comer» cerveza de barril y té oolong.",
              "nl": "Ik wil tapbier en oolongthee 'eten'."
            },
            "tier": "trap",
            "feedback": {
              "zh-TW": "動詞選錯囉！飲料要用「のむ」（喝），不能用「たべる」（吃）；點餐時直接用「〜をおねがいします」最自然。",
              "en": "Wrong verb! Drinks take 飲む (drink), not 食べる (eat). Better yet, simply order with 〜をお願いします.",
              "es": "¡Verbo incorrecto! Para bebidas se usa 飲む (beber), no 食べる (comer). Al pedir, usa 〜をお願いします.",
              "nl": "Verkeerd werkwoord! Drankjes gebruik je met 飲む (drinken), niet 食べる (eten). Nog beter: zeg gewoon 〜をお願いします."
            },
            "npcReact": "お飲み物なので「飲む」ですね！生とウーロン茶、すぐご用意しますよ。"
          }
        ]
      },
      {
        "npc": "お待たせしました、生ビールとウーロン茶です。お料理はお決まりですか？",
        "npcTrans": {
          "zh-TW": "久等了，這是生啤酒和烏龍茶。請問餐點決定好了嗎？",
          "en": "Thanks for waiting—here are your draft beer and oolong tea. Have you decided on food?",
          "es": "Gracias por esperar, aquí tienen la cerveza y el té oolong. ¿Ya decidieron la comida?",
          "nl": "Bedankt voor het wachten, hier zijn het bier en de oolongthee. Weet u al wat u wilt eten?"
        },
        "goal": {
          "zh-TW": "詢問店員今天有哪些推薦菜色（おすすめ）。",
          "en": "Ask the server what today's recommended dishes are.",
          "es": "Pregúntale al camarero cuáles son las recomendaciones de hoy.",
          "nl": "Vraag de medewerker wat de aanraders van vandaag zijn."
        },
        "options": [
          {
            "text": "おいしい料理は何ですか？",
            "trans": {
              "zh-TW": "好吃的料理是什麼？",
              "en": "What is a delicious dish?",
              "es": "¿Cuál es un plato delicioso?",
              "nl": "Wat is een lekker gerecht?"
            },
            "tier": "ok",
            "feedback": {
              "zh-TW": "店員聽得懂你的意思，不過問「什麼好吃」略顯籠統，直接用關鍵字「おすすめ」（推薦）會道地得多！",
              "en": "Understood, though 'what is delicious?' sounds a little broad. Using おすすめ (osusume, recommendation) is much more idiomatic!",
              "es": "Se entiende, pero preguntar «¿qué está rico?» suena algo general; usar おすすめ (recomendación) es mucho más natural.",
              "nl": "Begrijpelijk, maar 'wat is lekker?' klinkt wat algemeen. Het woord おすすめ (aanrader) klinkt veel lokaler!"
            },
            "npcReact": "どれも自信作ですが、特に焼き鳥の盛り合わせが人気ですよ！"
          },
          {
            "text": "今日のおすすめをあげますか？",
            "trans": {
              "zh-TW": "你會把今天的推薦「給我（主語錯誤）」嗎？",
              "en": "Will you 'give' today's recommendation (wrong verb direction)?",
              "es": "¿Me «das» la recomendación de hoy (verbo incorrecto)?",
              "nl": "Geef je de aanrader van vandaag (verkeerd werkwoord)?"
            },
            "tier": "trap",
            "feedback": {
              "zh-TW": "小心「あげる」的陷阱！日語的「あげる」只能用於「我／別人給第三方」，不能用來請對方給你資訊；要問「なんですか」或「おしえていただけますか」！",
              "en": "Watch out for あげる! It means giving outward, never toward yourself. Ask 今日のおすすめは何ですか？ instead!",
              "es": "¡Cuidado con あげる! Nunca se usa para pedir que te den algo a ti. Pregunta 今日のおすすめは何ですか？",
              "nl": "Let op あげる! Dat betekent weggeven aan een ander, nooit aan jezelf. Vraag liever: 今日のおすすめは何ですか？"
            },
            "npcReact": "「教えていただけますか」ですね！今日は焼き鳥の盛り合わせが一番人気ですよ。"
          },
          {
            "text": "すみません、今日のおすすめは何ですか？",
            "trans": {
              "zh-TW": "不好意思，請問今天的推薦料理是什麼？",
              "en": "Excuse me, what is today's recommendation?",
              "es": "Disculpe, ¿cuál es la recomendación de hoy?",
              "nl": "Excuseer, wat is vandaag de aanrader?"
            },
            "tier": "best",
            "feedback": {
              "zh-TW": "完美提問！「きょうのおすすめはなんですか」是走進日本居酒屋、拉麵店、壽司店的萬用神句！",
              "en": "Perfect question! 今日のおすすめは何ですか？ works like magic in every izakaya, ramen shop, and sushi bar in Japan.",
              "es": "¡Pregunta perfecta! 今日のおすすめは何ですか？ sirve en cualquier izakaya, bar de ramen o restaurante de sushi.",
              "nl": "Perfecte vraag! 今日のおすすめは何ですか？ werkt geweldig in elke izakaya, ramenbar of sushizaak in Japan."
            },
            "npcReact": "今日は炭火の焼き鳥盛り合わせと、揚げたての唐揚げがおすすめですよ！"
          }
        ]
      },
      {
        "npc": "今日は炭火の焼き鳥盛り合わせと、揚げたての唐揚げがおすすめですよ！",
        "npcTrans": {
          "zh-TW": "今天推薦炭火烤雞串拼盤和現炸日式炸雞喔！",
          "en": "Today I recommend our charcoal-grilled yakitori platter and freshly fried karaage!",
          "es": "¡Hoy recomiendo el surtido de yakitori a la brasa y el karaage recién frito!",
          "nl": "Vandaag raad ik onze op houtskool gegrilde yakitori-schotel en vers gebakken karaage aan!"
        },
        "goal": {
          "zh-TW": "點一份烤雞串拼盤和一份日式炸雞，並使用正確的通用量詞「ひとつ」。",
          "en": "Order one yakitori platter and one karaage using the general counter ひとつ.",
          "es": "Pide un surtido de yakitori y un karaage usando el contador general ひとつ.",
          "nl": "Bestel één yakitori-schotel en één karaage met het algemene telwoord ひとつ."
        },
        "options": [
          {
            "text": "じゃあ、焼き鳥の盛り合わせを一つと、唐揚げを一つお願いします。",
            "trans": {
              "zh-TW": "那請給我一份烤雞串拼盤和一份日式炸雞。",
              "en": "Then please give us one yakitori platter and one karaage.",
              "es": "Entonces pónganos un surtido de yakitori y un karaage, por favor.",
              "nl": "Doe dan maar één yakitori-schotel en één karaage, alstublieft."
            },
            "tier": "best",
            "feedback": {
              "zh-TW": "點菜流暢滿分！點單道料理用通用量詞「ひとつ、ふたつ、みっつ」最安全百搭，「じゃあ」也讓對話銜接超自然。",
              "en": "Flawless ordering! Using the versatile counter 一つ (hitotsu) for dishes and opening with じゃあ ('then...') sounds super natural.",
              "es": "¡Pedido impecable! El contador general 一つ (hitotsu) es ideal para platos, y empezar con じゃあ suena muy fluido.",
              "nl": "Vlekkeloos besteld! Het algemene telwoord 一つ (hitotsu) is ideaal voor gerechten, en じゃあ maakt de overgang natuurlijk."
            },
            "npcReact": "はい！焼き鳥盛り合わせ一つと唐揚げ一つ、承りました！"
          },
          {
            "text": "焼き鳥の盛り合わせと唐揚げ、ください。",
            "trans": {
              "zh-TW": "烤雞串拼盤和炸雞，請給我。",
              "en": "Yakitori platter and karaage, please.",
              "es": "Surtido de yakitori y karaage, por favor.",
              "nl": "Yakitori-schotel en karaage, alstublieft."
            },
            "tier": "ok",
            "feedback": {
              "zh-TW": "可以順利點到餐，不過加上助詞「を」與份數「ひとつ」能避免店員再次確認份數，聽起來也更流利。",
              "en": "Gets the order across, though adding particle を and the quantity 一つ saves follow-up questions and sounds smoother.",
              "es": "Funciona para pedir, pero incluir la partícula を y la cantidad 一つ evita dudas y suena más fluido.",
              "nl": "Het lukt om te bestellen, maar met het partikel を en het aantal 一つ klinkt het vloeiender en duidelijker."
            },
            "npcReact": "それぞれお一つずつでよろしいですか？すぐお作りしますね！"
          },
          {
            "text": "焼き鳥の盛り合わせを一人と、唐揚げを一人お願いします。",
            "trans": {
              "zh-TW": "請給我「一個人」烤雞串拼盤和「一個人」炸雞。",
              "en": "Please give me 'one person' of yakitori platter and 'one person' of karaage.",
              "es": "Por favor, «una persona» de surtido de yakitori y «una persona» de karaage.",
              "nl": "Mag ik 'één persoon' yakitori-schotel en 'één persoon' karaage."
            },
            "tier": "trap",
            "feedback": {
              "zh-TW": "量詞又混在一起啦！「ひとり」是「一個人」，點一份餐點要用「ひとつ」或「いちにんまえ」（一人份）！",
              "en": "Counter mix-up! 一人 (hitori) means 'one person'. For dishes, use 一つ (hitotsu) or 一人前 (ichininmae, one serving)!",
              "es": "¡Confusión de contadores! 一人 (hitori) es «una persona». Para platos usa 一つ (hitotsu) o 一人前 (una ración).",
              "nl": "Telwoorden door elkaar! 一人 (hitori) betekent 'één persoon'. Gebruik voor gerechten 一つ (hitotsu) of 一人前 (één portie)."
            },
            "npcReact": "お料理は「一つ」ですね！焼き鳥と唐揚げ、一つずつご用意します！"
          }
        ]
      },
      {
        "npc": "ご注文は以上ですか？ほかに何かお持ちしましょうか？",
        "npcTrans": {
          "zh-TW": "請問點餐就這些嗎？還需要幫您拿些什麼嗎？",
          "en": "Is that everything for your order? Can I bring you anything else?",
          "es": "¿Eso sería todo para su pedido? ¿Desean que les traiga algo más?",
          "nl": "Was dat alles voor uw bestelling? Kan ik verder nog iets voor u meenemen?"
        },
        "goal": {
          "zh-TW": "禮貌地向店員要兩杯冰水／開水（おみず）。",
          "en": "Politely ask the server for two glasses of cold water.",
          "es": "Pide educadamente al camarero dos vasos de agua fría.",
          "nl": "Vraag de medewerker beleefd om twee glazen koud water."
        },
        "options": [
          {
            "text": "あ、お湯を二ついただけますか？",
            "trans": {
              "zh-TW": "啊，可以給我兩杯「熱水／開水（滾水）」嗎？",
              "en": "Oh, may I have two cups of hot/boiling water?",
              "es": "Ah, ¿me puede traer dos vasos de agua caliente?",
              "nl": "O, mag ik twee glazen heet water?"
            },
            "tier": "trap",
            "feedback": {
              "zh-TW": "小心「おゆ」和「おみず」的區別！「おゆ」是熱水（甚至泡澡熱水），要喝涼水／冰水一定要說「おみず」！",
              "en": "Watch the classic お湯 vs お水 trap! お湯 (oyu) is hot water, whereas drinking/cold water is お水 (omizu).",
              "es": "¡Cuidado con お湯 frente a お水! お湯 (oyu) es agua caliente; para agua fría o natural siempre di お水 (omizu).",
              "nl": "Pas op voor het verschil tussen お湯 en お水! お湯 (oyu) is heet water; voor koud drinkwater zeg je altijd お水 (omizu)."
            },
            "npcReact": "熱いお湯でよろしいですか？冷たいお水でしたらすぐお持ちしますよ！"
          },
          {
            "text": "水を二つください。",
            "trans": {
              "zh-TW": "請給我兩杯水。",
              "en": "Two waters, please.",
              "es": "Dos aguas, por favor.",
              "nl": "Twee water, alstublieft."
            },
            "tier": "ok",
            "feedback": {
              "zh-TW": "意思完全清楚！加上美化語「おみず」並用「〜をいただけますか？」會顯得更溫柔有禮。",
              "en": "Totally clear! Adding polite prefix お (お水) and using いただけますか ('may I receive') makes it extra graceful.",
              "es": "Muy claro, pero añadir el prefijo cortés お (お水) y usar いただけますか suena mucho más fino.",
              "nl": "Helemaal duidelijk, maar met het beleefde voorvoegsel お (お水) en いただけますか klinkt het nog hoffelijker."
            },
            "npcReact": "はい、冷たいお水をお二つですね！すぐお持ちします。"
          },
          {
            "text": "はい、以上です。あ、お水を二ついただけますか？",
            "trans": {
              "zh-TW": "是的，先這樣。啊，請問可以給我們兩杯水嗎？",
              "en": "Yes, that's all. Oh, could we please have two glasses of water?",
              "es": "Sí, eso es todo. Ah, ¿nos podría traer dos vasos de agua?",
              "nl": "Ja, dat was alles. O, mogen we alstublieft twee glazen water?"
            },
            "tier": "best",
            "feedback": {
              "zh-TW": "滿分禮儀！「いじょうです」（就這些）呼應店員的提問，再加上「おみずをふたついただけますか」，宛如母語者！",
              "en": "10/10 politeness! Answering 以上です ('that's all') plus お水を二ついただけますか sounds effortlessly native.",
              "es": "¡Cortesía de diez! Responder 以上です («eso es todo») y pedir お水を二ついただけますか suena totalmente nativo.",
              "nl": "Topbeleefdheid! 以上です ('dat is alles') gevolgd door お水を二ついただけますか klinkt helemaal als een moedertaalspreker."
            },
            "npcReact": "はい、もちろんです！冷たいお水お二つ、すぐにお持ちしますね。"
          }
        ]
      },
      {
        "npc": "（食事のあと）お皿をお下げしてもよろしいですか？ほかにご注文はございますか？",
        "npcTrans": {
          "zh-TW": "（用餐後）請問可以幫您收盤子嗎？還需要加點什麼嗎？",
          "en": "(After the meal) May I clear your plates? Would you like to order anything else?",
          "es": "(Después de comer) ¿Puedo retirar los platos? ¿Desean pedir algo más?",
          "nl": "(Na het eten) Mag ik de borden weghalen? Wilt u nog iets bijbestellen?"
        },
        "goal": {
          "zh-TW": "表示吃飽了，並用自然禮貌的日語請店員結帳（おかいけい）。",
          "en": "Thank the server and politely ask for the bill (okaikei).",
          "es": "Agradece la comida y pide educadamente la cuenta (okaikei).",
          "nl": "Bedank voor het eten en vraag beleefd om de rekening (okaikei)."
        },
        "options": [
          {
            "text": "おいしかったです！お金を払いたいです。",
            "trans": {
              "zh-TW": "好好吃！我想付錢。",
              "en": "It was delicious! I want to pay money.",
              "es": "¡Estuvo delicioso! Quiero pagar dinero.",
              "nl": "Het was heerlijk! Ik wil geld betalen."
            },
            "tier": "ok",
            "feedback": {
              "zh-TW": "稱讚「おいしかったです」很加分！不過「おかねをはらいたい」略直白，結帳固定說「おかいけいをおねがいします」最道地。",
              "en": "Praising the food is lovely! Instead of direct お金を払いたい, use the natural restaurant phrase お会計をお願いします.",
              "es": "¡Elogiar la comida es genial! En vez del literal お金を払いたい, usa la expresión natural お会計をお願いします.",
              "nl": "Een compliment voor het eten is altijd fijn! Gebruik voor de rekening liever de vaste uitdrukking お会計をお願いします."
            },
            "npcReact": "ありがとうございます！お会計ですね、伝票をお持ちします。"
          },
          {
            "text": "ごちそうさまでした！とてもおいしかったです。お会計をお願いします。",
            "trans": {
              "zh-TW": "謝謝款待！非常好吃。麻煩幫我們結帳。",
              "en": "Thank you for the meal! It was really delicious. May we have the check, please?",
              "es": "¡Muchas gracias por la comida! Estuvo riquísimo. La cuenta, por favor.",
              "nl": "Hartelijk dank voor het heerlijke eten! Mogen we de rekening, alstublieft?"
            },
            "tier": "best",
            "feedback": {
              "zh-TW": "完美收尾！「ごちそうさまでした」加上「おかいけいをおねがいします」，店員一定會笑開懷！",
              "en": "A textbook Japanese finish! Pairing ごちそうさまでした with お会計をお願いします will earn a big smile from any server.",
              "es": "¡Cierre de libro! Combinar ごちそうさまでした con お会計をお願いします siempre saca una gran sonrisa.",
              "nl": "Een droomafsluiting! ごちそうさまでした samen met お会計をお願いします zorgt gegarandeerd voor een glimlach."
            },
            "npcReact": "ありがとうございます！お会計はテーブルで承りますね。またのお越しをお待ちしております！"
          },
          {
            "text": "ごちそうさまでした！お金をください。",
            "trans": {
              "zh-TW": "謝謝款待！請給我錢。",
              "en": "Thank you for the meal! Please give me money.",
              "es": "¡Gracias por la comida! Por favor, deme dinero.",
              "nl": "Bedankt voor het eten! Geef mij alstublieft geld."
            },
            "tier": "trap",
            "feedback": {
              "zh-TW": "哎呀！說成「おかねをください」變成跟店員討錢了！要請餐廳結帳，記得說「おかいけいをおねがいします」喔！",
              "en": "Whoa—お金をください asks the server to hand YOU money! Always ask for the bill with お会計をお願いします.",
              "es": "¡Uy! お金をください significa pedirle dinero al camarero. Para pedir la cuenta di siempre お会計をお願いします.",
              "nl": "Oeps! Met お金をください vraag je de ober om jou geld te geven! Zeg altijd お会計をお願いします voor de rekening."
            },
            "npcReact": "えっ、お金をあげるんですか！？お会計ですね、伝票をお持ちしますね！"
          }
        ]
      }
    ],
    "keyPhrases": [
      {
        "target": "二人です。お願いします。",
        "pron": "ふたりです。おねがいします (futari desu. onegaishimasu)",
        "meaning": {
          "zh-TW": "我們兩位，麻煩您了。",
          "en": "Two people, please.",
          "es": "Somos dos personas, por favor.",
          "nl": "Twee personen, alstublieft."
        },
        "exampleTarget": "こんばんは、二人です。カウンター席でもいいですか？",
        "exampleTrans": {
          "zh-TW": "晚安，我們兩位。坐吧台座位也可以嗎？",
          "en": "Good evening, two people. Is counter seating okay?",
          "es": "Buenas noches, somos dos. ¿Podemos sentarnos en la barra?",
          "nl": "Goedenavond, twee personen. Mogen we aan de bar zitten?"
        }
      },
      {
        "target": "とりあえず生ビールをお願いします。",
        "pron": "とりあえず なまビールを おねがいします (toriaezu nama-bīru o onegaishimasu)",
        "meaning": {
          "zh-TW": "先來一杯生啤酒，麻煩了。",
          "en": "A draft beer to start, please.",
          "es": "Para empezar, una cerveza de barril, por favor.",
          "nl": "Om te beginnen een tapbier, alstublieft."
        },
        "exampleTarget": "とりあえず生ビールを二つと、枝豆をお願いします。",
        "exampleTrans": {
          "zh-TW": "先來兩杯生啤酒和一份毛豆，謝謝。",
          "en": "Two draft beers and edamame to start, please.",
          "es": "Para empezar, dos cervezas de barril y edamame, por favor.",
          "nl": "Om te beginnen twee tapbiertjes en edamame, alstublieft."
        }
      },
      {
        "target": "今日のおすすめは何ですか？",
        "pron": "きょうの おすすめは なんですか (kyō no osusume wa nan desu ka)",
        "meaning": {
          "zh-TW": "請問今天的推薦菜色是什麼？",
          "en": "What is today's recommendation?",
          "es": "¿Cuál es la recomendación de hoy?",
          "nl": "Wat is de aanrader van vandaag?"
        },
        "exampleTarget": "すみません、今日のおすすめは何ですか？魚料理が好きです。",
        "exampleTrans": {
          "zh-TW": "不好意思，請問今天推薦什麼呢？我喜歡魚料理。",
          "en": "Excuse me, what do you recommend today? I like fish dishes.",
          "es": "Disculpe, ¿qué recomienda hoy? Me gustan los platos de pescado.",
          "nl": "Excuseer, wat raadt u vandaag aan? Ik houd van visgerechten."
        }
      },
      {
        "target": "〜を一つお願いします。",
        "pron": "〜を ひとつ おねがいします (~ o hitotsu onegaishimasu)",
        "meaning": {
          "zh-TW": "請給我一份……（萬用點餐量詞）",
          "en": "One order of ..., please.",
          "es": "Una ración de ..., por favor.",
          "nl": "Eén portie ..., alstublieft."
        },
        "exampleTarget": "焼き鳥の盛り合わせを一つと、ポテトサラダを一つお願いします。",
        "exampleTrans": {
          "zh-TW": "請給我一份烤雞串拼盤和一份馬鈴薯沙拉。",
          "en": "One yakitori platter and one potato salad, please.",
          "es": "Un surtido de yakitori y una ensalada de patata, por favor.",
          "nl": "Eén yakitori-schotel en één aardappelsalade, alstublieft."
        }
      },
      {
        "target": "お水をいただけますか？",
        "pron": "おみずを いただけますか (omizu o itadakemasu ka)",
        "meaning": {
          "zh-TW": "請問可以給我一杯水嗎？",
          "en": "Could I please have some water?",
          "es": "¿Me podría traer agua, por favor?",
          "nl": "Mag ik alstublieft wat water?"
        },
        "exampleTarget": "すみません、冷たいお水を二ついただけますか？",
        "exampleTrans": {
          "zh-TW": "不好意思，可以給我們兩杯冰水嗎？",
          "en": "Excuse me, could we have two glasses of cold water?",
          "es": "Disculpe, ¿nos puede traer dos vasos de agua fría?",
          "nl": "Pardon, mogen we twee glazen koud water?"
        }
      },
      {
        "target": "お会計をお願いします。",
        "pron": "おかいけいを おねがいします (okaikei o onegaishimasu)",
        "meaning": {
          "zh-TW": "麻煩幫我們結帳。",
          "en": "May I have the bill, please?",
          "es": "La cuenta, por favor.",
          "nl": "De rekening, alstublieft."
        },
        "exampleTarget": "ごちそうさまでした！すみません、お会計をお願いします。",
        "exampleTrans": {
          "zh-TW": "謝謝款待！不好意思，麻煩幫我們結帳。",
          "en": "Thank you for the meal! Excuse me, check please.",
          "es": "¡Gracias por la comida! Disculpe, la cuenta por favor.",
          "nl": "Bedankt voor het eten! Pardon, mogen we afrekenen?"
        }
      }
    ]
  },
  {
    "id": "rp_ja_a2_station",
    "level": "A2",
    "icon": "🚅",
    "nativeTitle": "新宿駅とSuica",
    "title": {
      "zh-TW": "新宿車站與 Suica",
      "en": "Shinjuku Station and Suica",
      "es": "La estación de Shinjuku y la tarjeta Suica",
      "nl": "Station Shinjuku en Suica"
    },
    "setting": {
      "zh-TW": "你置身全球最繁忙的新宿車站，準備搭山手線去澀谷，但刷卡進站時 Suica 餘額不足亮起紅燈！向親切的站務員詢問月台號碼、車程與轉車、儲值（チャージ）方式以及出口位置。",
      "en": "You are in bustling Shinjuku Station heading to Shibuya on the Yamanote Line, when your Suica card beeps with insufficient balance at the gate! Ask the station attendant about platforms, travel time, topping up (charge), and exits.",
      "es": "Estás en la concurrida estación de Shinjuku camino a Shibuya en la línea Yamanote, y tu tarjeta Suica pita por falta de saldo en el torno. Pregunta al empleado por el andén, la duración, cómo recargar (charge) y las salidas.",
      "nl": "Je staat op het bruisende station Shinjuku op weg naar Shibuya met de Yamanote-lijn, maar je Suica-kaart piept bij het poortje wegens te weinig saldo! Vraag de medewerker naar het perron, reistijd, opladen (charge) en uitgangen."
    },
    "npcName": "佐藤 (Sato)",
    "npcAvatar": "🧑‍✈️",
    "npcRole": {
      "zh-TW": "站務員",
      "en": "Station Attendant",
      "es": "Empleado de estación",
      "nl": "Stationsmedewerker"
    },
    "turns": [
      {
        "npc": "こんにちは！何かお困りですか？",
        "npcTrans": {
          "zh-TW": "你好！請問有什麼需要幫忙的嗎？",
          "en": "Hello! Can I help you with something?",
          "es": "¡Hola! ¿Necesita ayuda con algo?",
          "nl": "Hallo! Kan ik u ergens mee helpen?"
        },
        "goal": {
          "zh-TW": "詢問往澀谷方向的山手線從幾號月台發車。",
          "en": "Ask which platform the Yamanote Line bound for Shibuya departs from.",
          "es": "Pregunta desde qué andén sale la línea Yamanote con destino a Shibuya.",
          "nl": "Vraag van welk perron de Yamanote-lijn richting Shibuya vertrekt."
        },
        "options": [
          {
            "text": "すみません、渋谷行きの山手線は何番線から出ますか？",
            "trans": {
              "zh-TW": "不好意思，請問開往澀谷的山手線從幾號月台發車？",
              "en": "Excuse me, which platform does the Yamanote Line for Shibuya leave from?",
              "es": "Disculpe, ¿de qué andén sale la línea Yamanote hacia Shibuya?",
              "nl": "Pardon, vanaf welk perron vertrekt de Yamanote-lijn richting Shibuya?"
            },
            "tier": "best",
            "feedback": {
              "zh-TW": "太精準了！「〜ゆき」（開往……）和「なんばんせん」（幾號月台）是日本搭電車必備黃金詞彙！",
              "en": "Super precise! Combining 〜行き (bound for) and 何番線 (which platform) is textbook commuter Japanese.",
              "es": "¡Precisión total! Combinar 〜行き (con destino a) y 何番線 (qué andén) es japonés ferroviario de libro.",
              "nl": "Helemaal raak! 〜行き (richting) en 何番線 (welk perron) zijn dé sleutelwoorden voor Japanse treinen."
            },
            "npcReact": "渋谷行きですね。山手線は十四番線から出ますよ！お急ぎでしたら埼京線でも行けます。"
          },
          {
            "text": "渋谷の電車はどこですか？",
            "trans": {
              "zh-TW": "澀谷的電車在哪裡？",
              "en": "Where is the Shibuya train?",
              "es": "¿Dónde está el tren de Shibuya?",
              "nl": "Waar is de trein van Shibuya?"
            },
            "tier": "ok",
            "feedback": {
              "zh-TW": "站務員能明白你要去澀谷，不過說成「しぶやゆきのやまのてせんはなんばんせんですか」能更快得到確切月台號碼。",
              "en": "The attendant understands, though asking with 渋谷行き (bound for Shibuya) and 何番線 (which platform) gets you an instant exact answer.",
              "es": "Se entiende, pero preguntar con 渋谷行き y 何番線 te da el andén exacto de inmediato.",
              "nl": "De medewerker begrijpt je, maar met 渋谷行き en 何番線 hoor je meteen het juiste perronnummer."
            },
            "npcReact": "渋谷へ行く山手線ですね？十四番線ホームですよ。"
          },
          {
            "text": "すみません、渋谷からの山手線は何番線ですか？",
            "trans": {
              "zh-TW": "不好意思，請問「從澀谷發車」的山手線是幾號月台？",
              "en": "Excuse me, which platform is the Yamanote Line 'from Shibuya'?",
              "es": "Disculpe, ¿en qué andén está la línea Yamanote «desde Shibuya»?",
              "nl": "Pardon, welk perron is de Yamanote-lijn 'vanaf Shibuya'?"
            },
            "tier": "trap",
            "feedback": {
              "zh-TW": "方向反囉！「しぶやから」意思是「從澀谷出發（來到新宿）」，要去澀谷必須說「しぶやゆき」（往澀谷方向）！",
              "en": "Opposite direction! 渋谷から means coming FROM Shibuya—to go TO Shibuya, always say 渋谷行き (Shibuya-yuki).",
              "es": "¡Dirección contraria! 渋谷から significa «desde Shibuya»; para ir hacia allá di 渋谷行き.",
              "nl": "Verkeerde richting! 渋谷から betekent 'vanaf Shibuya'; om ernaartoe te gaan zeg je 渋谷行き."
            },
            "npcReact": "あ、渋谷へ「行く」電車ですね！渋谷行きなら十四番線ですよ。"
          }
        ]
      },
      {
        "npc": "山手線は十四番線です。お急ぎでしたら、すぐ隣のホームから埼京線でも行けますよ。",
        "npcTrans": {
          "zh-TW": "山手線在十四號月台。如果您趕時間，旁邊月台的埼京線也可以到喔。",
          "en": "The Yamanote Line is Platform 14. If you're in a hurry, you can also take the Saikyo Line from the adjacent platform.",
          "es": "La línea Yamanote sale del andén 14. Si tiene prisa, también puede tomar la línea Saikyo en el andén contiguo.",
          "nl": "De Yamanote-lijn is op perron 14. Als u haast heeft, kunt u ook de Saikyo-lijn nemen vanaf het perron ernaast."
        },
        "goal": {
          "zh-TW": "詢問坐到澀谷要花幾分鐘，以及需不需要轉車（のりかえ）。",
          "en": "Ask how many minutes it takes to Shibuya and whether a transfer (norikae) is needed.",
          "es": "Pregunta cuántos minutos tarda hasta Shibuya y si hace falta transbordo (norikae).",
          "nl": "Vraag hoeveel minuten het duurt naar Shibuya en of je moet overstappen (norikae)."
        },
        "options": [
          {
            "text": "渋谷まで何時かかりますか？乗り換えますか？",
            "trans": {
              "zh-TW": "到澀谷要花「幾點鐘」？要轉車嗎？",
              "en": "What 'o'clock' does it take to Shibuya? Transfer?",
              "es": "¿Qué «hora del reloj» tarda hasta Shibuya? ¿Se transborda?",
              "nl": "Hoeveel 'uur van de klok' duurt het naar Shibuya? Overstappen?"
            },
            "tier": "trap",
            "feedback": {
              "zh-TW": "時間詞陷阱！「なんじ」是問時刻（現在幾點），問所需時間長短一定要用「なんぷん」（幾分鐘）或「なんじかん」（幾小時）！",
              "en": "Time-word trap! 何時 (nanji) asks clock time ('what o'clock?'). For travel duration, use 何分 (nanpun) or 何時間 (nanjikan)!",
              "es": "¡Trampa de tiempo! 何時 (nanji) pregunta la hora del reloj; para duración usa 何分 (minutos) o 何時間 (horas).",
              "nl": "Tijdvalkuil! 何時 (nanji) vraagt hoe laat het is; voor reistijd gebruik je 何分 (minuten) of 何時間 (uren)."
            },
            "npcReact": "所要時間ですね！何分かというと、山手線なら七分ほどで、乗り換えはありませんよ。"
          },
          {
            "text": "渋谷まで何分かかりますか？乗り換えは必要ですか？",
            "trans": {
              "zh-TW": "請問到澀谷需要幾分鐘？需要轉車嗎？",
              "en": "How many minutes does it take to Shibuya? Is a transfer needed?",
              "es": "¿Cuántos minutos tarda hasta Shibuya? ¿Hace falta hacer transbordo?",
              "nl": "Hoeveel minuten duurt het naar Shibuya? Moet ik overstappen?"
            },
            "tier": "best",
            "feedback": {
              "zh-TW": "非常清楚流暢！「〜までなんぷんかかりますか」加上「のりかえはひつようですか」，在日本坐車完全不怕迷路！",
              "en": "Crystal clear! 〜まで何分かかりますか plus 乗り換えは必要ですか is an unbeatable travel combo.",
              "es": "¡Clarísimo! 〜まで何分かかりますか junto con 乗り換えは必要ですか te resuelve cualquier trayecto.",
              "nl": "Kraaihelder! 〜まで何分かかりますか en 乗り換えは必要ですか vormen een gouden reiscombinatie."
            },
            "npcReact": "山手線で七分くらい、埼京線なら一駅で五分ですよ。どちらも乗り換えなしで着きます！"
          },
          {
            "text": "何分ですか？乗り換えはありますか？",
            "trans": {
              "zh-TW": "幾分鐘？有轉車嗎？",
              "en": "How many minutes? Is there a transfer?",
              "es": "¿Cuántos minutos? ¿Hay transbordo?",
              "nl": "Hoeveel minuten? Is er een overstap?"
            },
            "tier": "ok",
            "feedback": {
              "zh-TW": "站務員懂你的問題，不過用動詞「かかりますか」（花費時間）和「ひつようですか」（需要嗎）會更自然完整。",
              "en": "Understood! Using the verb かかりますか ('does it take?') and 必要ですか ('is it necessary?') sounds much more polished.",
              "es": "Se entiende bien, pero usar かかりますか («¿tarda?») y 必要ですか («¿es necesario?») suena más completo.",
              "nl": "Prima te volgen, maar met かかりますか ('duurt het') en 必要ですか ('is nodig') klinkt het veel vloeiender."
            },
            "npcReact": "七分ほどで着きますし、乗り換えもありませんよ！"
          }
        ]
      },
      {
        "npc": "あ、改札でエラーが出ましたね。Suicaの残高が足りないようです。",
        "npcTrans": {
          "zh-TW": "啊，驗票閘門出現錯誤了呢。看來是您的 Suica 餘額不足。",
          "en": "Oh, the ticket gate showed an error. It looks like your Suica balance is too low.",
          "es": "Ah, el torno dio un error. Parece que el saldo de su Suica es insuficiente.",
          "nl": "O, het poortje gaf een foutmelding. Het lijkt erop dat uw Suica-saldo te laag is."
        },
        "goal": {
          "zh-TW": "詢問在哪裡可以幫 Suica 儲值（チャージ）。",
          "en": "Ask where you can top up (charge) your Suica card.",
          "es": "Pregunta dónde puedes recargar (charge) tu tarjeta Suica.",
          "nl": "Vraag waar je je Suica-kaart kunt opladen (charge)."
        },
        "options": [
          {
            "text": "Suicaにお金を入れたいです。どこですか？",
            "trans": {
              "zh-TW": "我想把錢放進 Suica 裡，在哪裡呢？",
              "en": "I want to put money into my Suica. Where is it?",
              "es": "Quiero meter dinero en la Suica. ¿Dónde está?",
              "nl": "Ik wil geld op mijn Suica zetten. Waar is dat?"
            },
            "tier": "ok",
            "feedback": {
              "zh-TW": "這個說法對方能聽懂，不過日本交通卡儲值一律用片假名「チャージする」，學會它立刻像在地通勤族！",
              "en": "Understood, though Japan universally uses チャージする (chāji suru) for topping up IC cards—super handy to remember!",
              "es": "Se entiende, aunque en Japón todo el mundo dice チャージする para recargar tarjetas de transporte.",
              "nl": "Begrijpelijk, maar in Japan zegt iedereen チャージする voor het opladen van OV-kaarten."
            },
            "npcReact": "チャージですね！すぐ左のピンク色の券売機でできますよ。"
          },
          {
            "text": "そうなんですか！Suicaはどこでチャージできますか？",
            "trans": {
              "zh-TW": "原來如此！請問 Suica 在哪裡可以儲值呢？",
              "en": "Oh, I see! Where can I top up my Suica?",
              "es": "¡Vaya! ¿Dónde puedo recargar mi Suica?",
              "nl": "O, echt waar! Waar kan ik mijn Suica opladen?"
            },
            "tier": "best",
            "feedback": {
              "zh-TW": "道地滿分！「どこでチャージできますか」簡潔準確，搭 JR、地鐵或私鐵都通用！",
              "en": "Spot on! どこでチャージできますか ('where can I charge/top up?') works at every station across Japan.",
              "es": "¡De diez! どこでチャージできますか funciona en todas las estaciones de Japón.",
              "nl": "Helemaal raak! どこでチャージできますか werkt op elk station in heel Japan."
            },
            "npcReact": "すぐ左にあるピンク色の券売機で簡単にチャージできますよ！"
          },
          {
            "text": "そうなんですか！Suicaはどこでキャンセルできますか？",
            "trans": {
              "zh-TW": "原來如此！請問 Suica 在哪裡可以「取消／退掉」？",
              "en": "Oh, I see! Where can I 'cancel' my Suica?",
              "es": "¡Ah! ¿Dónde puedo «cancelar» mi Suica?",
              "nl": "O, echt! Waar kan ik mijn Suica 'annuleren'?"
            },
            "tier": "trap",
            "feedback": {
              "zh-TW": "片假名搞混啦！「キャンセル」是取消，「儲值」是「チャージ」（charge）喔！",
              "en": "Katakana mix-up! キャンセル means cancel, whereas topping up your IC card is チャージ (charge).",
              "es": "¡Confusión de katakana! キャンセル es cancelar; recargar la tarjeta es チャージ (charge).",
              "nl": "Katakana door elkaar! キャンセル betekent annuleren; opladen is チャージ (charge)."
            },
            "npcReact": "キャンセルではなくて「チャージ」ですね！左の券売機で残高を増やせますよ。"
          }
        ]
      },
      {
        "npc": "すぐ左にあるピンク色の券売機でチャージできますよ。",
        "npcTrans": {
          "zh-TW": "就在左手邊那台粉紅色的售票機就可以儲值喔。",
          "en": "You can top it up at the pink ticket machine right on your left.",
          "es": "Puede recargarla en la máquina expendedora rosa justo a su izquierda.",
          "nl": "U kunt opladen bij de roze kaartautomaat direct aan uw linkerhand."
        },
        "goal": {
          "zh-TW": "詢問是否可以用信用卡儲值，還是只能用現金（げんきん）。",
          "en": "Ask whether you can top up with a credit card or only with cash (genkin).",
          "es": "Pregunta si se puede recargar con tarjeta de crédito o solo en efectivo (genkin).",
          "nl": "Vraag of je met een creditcard kunt opladen of alleen contant (genkin)."
        },
        "options": [
          {
            "text": "クレジットカードをチャージしたいです。",
            "trans": {
              "zh-TW": "我想「幫信用卡儲值」。",
              "en": "I want to 'top up my credit card.'",
              "es": "Quiero «recargar mi tarjeta de crédito».",
              "nl": "Ik wil 'mijn creditcard opladen'."
            },
            "tier": "trap",
            "feedback": {
              "zh-TW": "助詞陷阱！用「を」變成幫信用卡儲值了；表示「使用信用卡（工具）儲值」，必須用助詞「で」（クレジットカードでもチャージできますか）！",
              "en": "Particle trap! Using を makes the credit card what you're topping up. For payment method, use で (クレジットカードで)!",
              "es": "¡Trampa de partícula! Con を dices que recargas la tarjeta de crédito. Para el medio de pago usa で.",
              "nl": "Partikelvalkuil! Met を laad je de creditcard zelf op. Gebruik で voor het betaalmiddel (クレジットカードで)!"
            },
            "npcReact": "クレジットカード「で」チャージですね！すみませんが、こちらの券売機は現金のみなんです。"
          },
          {
            "text": "カードは大丈夫ですか？",
            "trans": {
              "zh-TW": "刷卡可以嗎？",
              "en": "Is a card okay?",
              "es": "¿Sirve tarjeta?",
              "nl": "Is een kaart goed?"
            },
            "tier": "ok",
            "feedback": {
              "zh-TW": "日常這樣問沒問題，不過明確說「クレジットカードでもチャージできますか？それとも現金だけですか？」更清楚具體。",
              "en": "Totally fine in speech, though asking クレジットカードでもチャージできますか？それとも現金だけですか？ is clearer and great N4 practice.",
              "es": "Sirve en el día a día, aunque preguntar por tarjeta o efectivo (それとも現金だけですか) es más claro.",
              "nl": "Prima in een kort gesprekje, maar vragen naar creditcard of alleen contant (現金だけ) is veel duidelijker."
            },
            "npcReact": "すみませんが、物理カードのSuicaへのチャージは現金のみになります。"
          },
          {
            "text": "クレジットカードでもチャージできますか？それとも現金だけですか？",
            "trans": {
              "zh-TW": "請問用信用卡也可以儲值嗎？還是只能用現金呢？",
              "en": "Can I top it up with a credit card too, or is it cash only?",
              "es": "¿Se puede recargar también con tarjeta de crédito o solo con efectivo?",
              "nl": "Kan ik ook met een creditcard opladen, of alleen met contant geld?"
            },
            "tier": "best",
            "feedback": {
              "zh-TW": "超實用的 N4 句型！「〜でもできますか？それとも〜だけですか？」清楚問出二選一，而且提醒了日本實體 Suica 機台多半只收現金的實況！",
              "en": "Awesome N4 phrasing! 〜でもできますか？それとも〜だけですか？ cleanly asks an either-or question—and physical Suica machines really are cash-only!",
              "es": "¡Excelente fraseo de N4! 〜でもできますか？それとも〜だけですか？ plantea la disyuntiva con total claridad.",
              "nl": "Prachtige N4-zin! 〜でもできますか？それとも〜だけですか？ stelt een heldere keuzevraag."
            },
            "npcReact": "すみませんが、券売機でのチャージは現金のみになります。千円札から使えますよ。"
          }
        ]
      },
      {
        "npc": "チャージは現金のみになります。ほかに気になることはありますか？",
        "npcTrans": {
          "zh-TW": "儲值只能使用現金喔。還有其他想確認的事嗎？",
          "en": "Top-ups are cash only. Is there anything else you'd like to know?",
          "es": "La recarga es solo en efectivo. ¿Tiene alguna otra duda?",
          "nl": "Opladen kan alleen contant. Heeft u verder nog vragen?"
        },
        "goal": {
          "zh-TW": "順便問一下去新宿高速巴士總站（バスタ新宿）從哪個出口（でぐち）最近。",
          "en": "While you're here, ask which exit (deguchi) is closest to Busta Shinjuku bus terminal.",
          "es": "Aprovecha para preguntar qué salida (deguchi) queda más cerca de la terminal de autobuses Busta Shinjuku.",
          "nl": "Vraag meteen welke uitgang (deguchi) het dichtst bij busterminal Busta Shinjuku ligt."
        },
        "options": [
          {
            "text": "わかりました。ついでに、バスタ新宿へはどの出口が一番近いですか？",
            "trans": {
              "zh-TW": "我了解了。順便請問一下，去新宿巴士總站從哪個出口最近呢？",
              "en": "Got it. By the way, which exit is closest to Busta Shinjuku?",
              "es": "Entendido. Por cierto, ¿qué salida es la más cercana a Busta Shinjuku?",
              "nl": "Begrepen. Trouwens, welke uitgang is het dichtst bij Busta Shinjuku?"
            },
            "tier": "best",
            "feedback": {
              "zh-TW": "超自然！「ついでに」（順便）加上「どのでぐちがいちばんちかいですか」，在迷宮般的新宿車站超救命！",
              "en": "So natural! ついでに ('while I'm at it') plus どの出口が一番近いですか is a lifesaver in labyrinthine Shinjuku Station.",
              "es": "¡Muy natural! ついでに («ya de paso») junto con どの出口が一番近いですか te salva en el laberinto de Shinjuku.",
              "nl": "Heel natuurlijk! ついでに ('nu ik er toch ben') met どの出口が一番近いですか is goud waard op station Shinjuku."
            },
            "npcReact": "バスタ新宿なら、新南改札を出てすぐ正面のエスカレーターを上がれば着きますよ！"
          },
          {
            "text": "バスタ新宿の出口はどこですか？",
            "trans": {
              "zh-TW": "新宿巴士總站的出口在哪裡？",
              "en": "Where is the exit for Busta Shinjuku?",
              "es": "¿Dónde está la salida de Busta Shinjuku?",
              "nl": "Waar is de uitgang voor Busta Shinjuku?"
            },
            "tier": "ok",
            "feedback": {
              "zh-TW": "簡單有效！如果加上「どの出口が一番近いですか」會更有禮貌，也更能應對擁有多個出口的大站。",
              "en": "Short and effective! Asking どの出口が一番近いですか ('which exit is closest?') works even better in mega-stations with dozens of exits.",
              "es": "Directo y eficaz, aunque どの出口が一番近いですか es aún más útil en estaciones con decenas de salidas.",
              "nl": "Kort en duidelijk, maar どの出口が一番近いですか werkt nog beter op grote stations met talloze uitgangen."
            },
            "npcReact": "新南改札を出てすぐ正面ですよ！案内表示も出ています。"
          },
          {
            "text": "バスタ新宿へはどの入口が一番近いですか？",
            "trans": {
              "zh-TW": "去新宿巴士總站哪個「入口」最近？",
              "en": "Which 'entrance' is closest to Busta Shinjuku?",
              "es": "¿Cuál es la «entrada» más cercana a Busta Shinjuku?",
              "nl": "Welke 'ingang' is het dichtst bij Busta Shinjuku?"
            },
            "tier": "trap",
            "feedback": {
              "zh-TW": "小心「いりぐち」（入口）和「でぐち」（出口）搞反！人在車站裡要往外走時，要問「でぐち」（出口）喔！",
              "en": "Watch 入口 (iriguchi, entrance) vs 出口 (deguchi, exit)! When leaving a station, always ask for the 出口 (exit).",
              "es": "¡No confundas 入口 (entrada) con 出口 (salida)! Al salir de la estación pregunta siempre por 出口.",
              "nl": "Verwar 入口 (ingang) en 出口 (uitgang) niet! Als je het station verlaat, vraag je altijd naar 出口."
            },
            "npcReact": "駅の「出口」ですね！新南改札から出ると一番近いですよ。"
          }
        ]
      },
      {
        "npc": "新南改札を出てすぐ正面ですよ。気をつけていってらっしゃい！",
        "npcTrans": {
          "zh-TW": "從新南剪票口出去正對面就是了。路上小心，祝您順利！",
          "en": "It's straight ahead right outside the New South Gate. Have a safe trip!",
          "es": "Está justo enfrente al salir por la puerta Shin-Minami. ¡Que tenga buen viaje!",
          "nl": "Direct rechtdoor zodra u de Nieuwe Zuiduitgang uitloopt. Goede reis!"
        },
        "goal": {
          "zh-TW": "熱情又禮貌地感謝站務員的詳細解說，表達「幫了大忙」。",
          "en": "Warmly thank the station attendant for explaining so clearly ('That really helped!').",
          "es": "Agradece cálidamente al empleado por explicarlo tan bien («¡Me ha ayudado muchísimo!»).",
          "nl": "Bedank de stationsmedewerker hartelijk voor de duidelijke uitleg ('Dat heeft enorm geholpen!')."
        },
        "options": [
          {
            "text": "ありがとうございます。行きます。",
            "trans": {
              "zh-TW": "謝謝，我走了。",
              "en": "Thank you. I'm going.",
              "es": "Gracias. Me voy.",
              "nl": "Bedankt. Ik ga."
            },
            "tier": "ok",
            "feedback": {
              "zh-TW": "有禮貌地說了謝謝，不過「いきます」結尾稍顯生硬；加上「たすかりました！」（真是幫大忙了）會瞬間溫暖百倍。",
              "en": "Polite enough, though ending with 行きます feels abrupt. Adding 助かりました ('that really saved/helped me!') sounds wonderfully warm.",
              "es": "Educado, aunque terminar con 行きます suena brusco. Añadir 助かりました («¡qué gran ayuda!») es mucho más cálido.",
              "nl": "Beleefd genoeg, maar 行きます klinkt wat droog. Met 助かりました ('u heeft me enorm geholpen!') klinkt het veel warmer."
            },
            "npcReact": "どういたしまして！いってらっしゃいませ。"
          },
          {
            "text": "お疲れ様でした！さようなら。",
            "trans": {
              "zh-TW": "辛苦了（職場同事用語）！永別／再見了。",
              "en": "Good work today (workplace colleague phrase)! Farewell forever.",
              "es": "¡Buen trabajo (frase entre colegas)! Adiós definitivo.",
              "nl": "Goed gewerkt (collega-uitdrukking)! Vaarwel."
            },
            "tier": "trap",
            "feedback": {
              "zh-TW": "文化陷阱！「おつかれさまでした」多用於同公司同事，不常對陌生站務員說；「さようなら」也有久別感。改用「ありがとうございます、たすかりました！」最自然！",
              "en": "Cultural trap! お疲れ様でした is mainly for coworkers, and さようなら sounds oddly final. Say ありがとうございます、助かりました！ instead.",
              "es": "¡Trampa cultural! お疲れ様でした es sobre todo entre compañeros de trabajo y さようなら suena demasiado definitivo. Usa 助かりました.",
              "nl": "Culturele valkuil! お疲れ様でした zeg je vooral tegen collega's en さようなら klinkt te definitief. Zeg liever 助かりました!"
            },
            "npcReact": "あはは、ご丁寧にありがとうございます！よい一日をお過ごしください。"
          },
          {
            "text": "詳しく教えていただき、ありがとうございます！本当に助かりました。",
            "trans": {
              "zh-TW": "非常謝謝您詳細地告訴我！真是幫大忙了。",
              "en": "Thank you for explaining in such detail! You really helped me out.",
              "es": "¡Muchas gracias por explicármelo con tanto detalle! Me ha ayudado muchísimo.",
              "nl": "Hartelijk dank voor de uitgebreide uitleg! U heeft me enorm geholpen."
            },
            "tier": "best",
            "feedback": {
              "zh-TW": "完美收尾！「たすかりました」是日本人每天都會說的高頻感謝語，代表「您真的幫了我一個大忙」！",
              "en": "Golden phrasing! 助かりました (tasukarimashita) is one of Japan's most beloved everyday expressions of heartfelt thanks.",
              "es": "¡Expresión de oro! 助かりました (tasukarimashita) es una de las formas más naturales y cálidas de agradecer en Japón.",
              "nl": "Gouden formulering! 助かりました (tasukarimashita) is een van de mooiste alledaagse manieren om dankbaarheid te tonen in Japan."
            },
            "npcReact": "とんでもないです！どうぞお気をつけて、いってらっしゃいませ。"
          }
        ]
      }
    ],
    "keyPhrases": [
      {
        "target": "〜行きは何番線ですか？",
        "pron": "〜ゆきは なんばんせんですか (~-yuki wa nan-bansen desu ka)",
        "meaning": {
          "zh-TW": "請問開往……的車在幾號月台？",
          "en": "Which platform is the train bound for ...?",
          "es": "¿En qué andén sale el tren hacia ...?",
          "nl": "Op welk perron vertrekt de trein richting ...?"
        },
        "exampleTarget": "すみません、横浜行きの電車は何番線から出ますか？",
        "exampleTrans": {
          "zh-TW": "不好意思，開往橫濱的電車從幾號月台發車？",
          "en": "Excuse me, which platform does the train for Yokohama depart from?",
          "es": "Disculpe, ¿de qué andén sale el tren hacia Yokohama?",
          "nl": "Pardon, vanaf welk perron vertrekt de trein naar Yokohama?"
        }
      },
      {
        "target": "〜まで何分かかりますか？",
        "pron": "〜まで なんぷん かかりますか (~ made nanpun kakarimasu ka)",
        "meaning": {
          "zh-TW": "請問到……需要花幾分鐘？",
          "en": "How many minutes does it take to ...?",
          "es": "¿Cuántos minutos se tarda hasta ...?",
          "nl": "Hoeveel minuten duurt het naar ...?"
        },
        "exampleTarget": "新宿から渋谷まで電車で何分かかりますか？",
        "exampleTrans": {
          "zh-TW": "從新宿搭電車到澀谷要幾分鐘？",
          "en": "How many minutes does it take by train from Shinjuku to Shibuya?",
          "es": "¿Cuántos minutos tarda el tren de Shinjuku a Shibuya?",
          "nl": "Hoeveel minuten duurt de trein van Shinjuku naar Shibuya?"
        }
      },
      {
        "target": "乗り換えは必要ですか？",
        "pron": "のりかえは ひつようですか (norikae wa hitsuyō desu ka)",
        "meaning": {
          "zh-TW": "請問需要轉車嗎？",
          "en": "Is a transfer necessary?",
          "es": "¿Hace falta hacer transbordo?",
          "nl": "Moet ik overstappen?"
        },
        "exampleTarget": "羽田空港まで行きたいのですが、途中で乗り換えは必要ですか？",
        "exampleTrans": {
          "zh-TW": "我想去羽田機場，請問中途需要轉車嗎？",
          "en": "I'd like to go to Haneda Airport—do I need to transfer on the way?",
          "es": "Quiero ir al aeropuerto de Haneda, ¿hace falta transbordo por el camino?",
          "nl": "Ik wil naar luchthaven Haneda, moet ik onderweg overstappen?"
        }
      },
      {
        "target": "Suicaをチャージしたいです。",
        "pron": "スイカを チャージ したいです (Suika o chāji shitai desu)",
        "meaning": {
          "zh-TW": "我想幫 Suica 儲值。",
          "en": "I want to top up my Suica card.",
          "es": "Quiero recargar mi tarjeta Suica.",
          "nl": "Ik wil mijn Suica-kaart opladen."
        },
        "exampleTarget": "すみません、Suicaを二千円分チャージしたいのですが。",
        "exampleTrans": {
          "zh-TW": "不好意思，我想幫 Suica 儲值兩千日圓。",
          "en": "Excuse me, I'd like to top up my Suica with 2,000 yen.",
          "es": "Disculpe, quisiera recargar 2.000 yenes en mi Suica.",
          "nl": "Pardon, ik wil graag 2.000 yen op mijn Suica opladen."
        }
      },
      {
        "target": "どの出口が一番近いですか？",
        "pron": "どの でぐちが いちばん ちかいですか (dono deguchi ga ichiban chikai desu ka)",
        "meaning": {
          "zh-TW": "請問哪一個出口最近？",
          "en": "Which exit is the closest?",
          "es": "¿Qué salida es la más cercana?",
          "nl": "Welke uitgang is het dichtstbij?"
        },
        "exampleTarget": "東京都庁へ行くには、どの出口が一番近いですか？",
        "exampleTrans": {
          "zh-TW": "要去東京都廳的話，哪一個出口最近？",
          "en": "To go to the Tokyo Metropolitan Government Building, which exit is closest?",
          "es": "Para ir al edificio del Gobierno Metropolitano de Tokio, ¿qué salida queda más cerca?",
          "nl": "Welke uitgang is het dichtstbij voor het stadhuis van Tokio?"
        }
      },
      {
        "target": "本当に助かりました！",
        "pron": "ほんとうに たすかりました (hontō ni tasukarimashita)",
        "meaning": {
          "zh-TW": "真是幫了大忙！",
          "en": "That really helped me out!",
          "es": "¡De verdad me ha ayudado muchísimo!",
          "nl": "Dat heeft me echt enorm geholpen!"
        },
        "exampleTarget": "道を教えてくださって、本当に助かりました！",
        "exampleTrans": {
          "zh-TW": "謝謝您為我指路，真是幫了大忙！",
          "en": "Thank you for showing me the way—that was a huge help!",
          "es": "Muchas gracias por indicarme el camino, ¡me ha salvado!",
          "nl": "Heel erg bedankt voor het wijzen van de weg, dat heeft enorm geholpen!"
        }
      }
    ]
  },
  {
    "id": "rp_ja_b1_baito",
    "level": "B1",
    "icon": "💼",
    "nativeTitle": "カフェのバイト面接",
    "title": {
      "zh-TW": "咖啡廳打工面試",
      "en": "Part-Time Café Job Interview",
      "es": "Entrevista de trabajo en una cafetería",
      "nl": "Sollicitatiegesprek voor een café-bijbaan"
    },
    "setting": {
      "zh-TW": "你來到一家人氣咖啡廳參加打工（バイト）面試，面對和藹卻重視禮貌的高橋店長。練習用得體的敬語自我介紹、說明應徵動機、排班彈性、在留卡工作資格，並提出加分的結尾提問。",
      "en": "You are interviewing for a part-time job (baito) at a popular café with Manager Takahashi. Practice polite self-introductions, motivation, shift availability, Residence Card work status, and a strong closing question.",
      "es": "Estás en una entrevista para un trabajo a tiempo parcial (baito) en una popular cafetería con la gerente Takahashi. Practica la presentación formal, la motivación, los turnos, el permiso de trabajo de la tarjeta de residencia y una buena pregunta final.",
      "nl": "Je hebt een sollicitatiegesprek voor een bijbaan (baito) in een populair café met manager Takahashi. Oefen beleefde introductie, motivatie, beschikbaarheid voor diensten, werkvergunning op je verblijfskaart en een sterke slotvraag."
    },
    "npcName": "高橋店長 (Manager Takahashi)",
    "npcAvatar": "👩‍💼",
    "npcRole": {
      "zh-TW": "咖啡廳店長",
      "en": "Café Manager",
      "es": "Gerente de cafetería",
      "nl": "Cafémanager"
    },
    "turns": [
      {
        "npc": "本日はお越しいただきありがとうございます。まずは簡単に自己紹介をお願いできますか？",
        "npcTrans": {
          "zh-TW": "非常感謝您今天前來。首先可以請您簡單自我介紹一下嗎？",
          "en": "Thank you for coming today. First, could you briefly introduce yourself?",
          "es": "Muchas gracias por venir hoy. Primero, ¿podría presentarse brevemente?",
          "nl": "Hartelijk dank voor uw komst vandaag. Kunt u zich om te beginnen kort voorstellen?"
        },
        "goal": {
          "zh-TW": "用禮貌得體的敬語介紹自己、簽證身分與應徵熱忱。",
          "en": "Introduce yourself politely with your visa status and enthusiasm.",
          "es": "Preséntate con cortesía mencionando tu visado y tu entusiasmo.",
          "nl": "Stel jezelf beleefd voor met je visumstatus en enthousiasme."
        },
        "options": [
          {
            "text": "リンです。ワーホリで日本に来ました。よろしくお願いします。",
            "trans": {
              "zh-TW": "我是林，打工度假來日本的，請多指教。",
              "en": "I'm Lin. I came to Japan on a working holiday. Nice to meet you.",
              "es": "Soy Lin. Vine a Japón con working holiday. Mucho gusto.",
              "nl": "Ik ben Lin. Ik ben op een working holiday naar Japan gekomen. Aangenaam."
            },
            "tier": "ok",
            "feedback": {
              "zh-TW": "禮貌形（です・ます）基本過關，不過在面試中用謙讓語「〜ともうします」與「はたらかせていただきたい」會瞬間讓店長印象大加分！",
              "en": "Polite です/ます works fine, though interview keigo like 〜と申します ('my name is') and 働かせていただきたい elevates your first impression dramatically!",
              "es": "El nivel です/ます es aceptable, pero usar 〜と申します y 働かせていただきたい en una entrevista causa una impresión mucho más profesional.",
              "nl": "Beleefd です/ます volstaat, maar sollicitatie-keigo zoals 〜と申します en 働かせていただきたい maakt direct een veel sterkere indruk."
            },
            "npcReact": "リンさんですね、わざわざありがとうございます！ではいくつか質問させてくださいね。"
          },
          {
            "text": "リンだよ！コーヒーが大好きだから来てみたんだ。",
            "trans": {
              "zh-TW": "我叫林喔！因為超愛咖啡就來看看啦。",
              "en": "Hey, I'm Lin! I love coffee so I dropped by.",
              "es": "¡Soy Lin! Como me encanta el café me pasé por aquí.",
              "nl": "Hoi, ik ben Lin! Ik ben gek op koffie dus ik dacht, ik kom eens langs."
            },
            "tier": "trap",
            "feedback": {
              "zh-TW": "面試大忌！對初次見面的店長說平輩口語（ためぐち「〜だよ」「〜なんだ」）非常失禮，打工面試至少要用「です・ます」或基礎謙讓語！",
              "en": "Interview red flag! Using casual plain speech (タメ口: 〜だよ) with a hiring manager is a serious faux pas in Japan. Always use polite Japanese!",
              "es": "¡Error grave de entrevista! Usar lenguaje coloquial (〜だよ) con un gerente resulta muy descortés en Japón. Usa siempre registro cortés.",
              "nl": "Grote sollicitatiefout! Informele taal (〜だよ) tegen een manager is zeer onbeleefd in Japan. Gebruik altijd beleefd Japans!"
            },
            "npcReact": "あ、面接ですので、できれば丁寧な言葉でお話しいただけますか？緊張されていますよね。"
          },
          {
            "text": "初めまして、リンと申します。ワーキングホリデーで来日しており、ぜひこちらで働かせていただきたいと思い応募しました。よろしくお願いいたします。",
            "trans": {
              "zh-TW": "初次見面，我姓林。我是以打工度假簽證來到日本，非常希望能有機會在此工作而前來應徵，請多多指教。",
              "en": "Pleased to meet you, my name is Lin. I am in Japan on a working holiday and applied because I would truly love the opportunity to work here. Thank you for your time.",
              "es": "Mucho gusto, me llamo Lin. Estoy en Japón con visado working holiday y me postulé porque me encantaría trabajar aquí. Quedo a su disposición.",
              "nl": "Aangenaam, mijn naam is Lin. Ik ben op een working holiday in Japan en heb gesolliciteerd omdat ik hier heel graag zou willen werken. Ik kijk ernaar uit."
            },
            "tier": "best",
            "feedback": {
              "zh-TW": "教科書等級的滿分自我介紹！「〜ともうします」＋「はたらかせていただきたい」＋「よろしくおねがいいたします」展現高度誠意與語言實力！",
              "en": "Textbook perfection! 〜と申します, 働かせていただきたい, and よろしくお願いいたします immediately signal professionalism and warmth.",
              "es": "¡Introducción de diez! 〜と申します, 働かせていただきたい y よろしくお願いいたします transmiten gran seriedad y entusiasmo.",
              "nl": "Uit het boekje! 〜と申します, 働かせていただきたい en よろしくお願いいたします stralen meteen professionaliteit uit."
            },
            "npcReact": "とても丁寧なご挨拶ですね！ワーキングホリデーでいらしているのですね、素敵です。"
          }
        ]
      },
      {
        "npc": "ありがとうございます。数あるお店の中から、どうしてうちのカフェに応募してくれたのですか？",
        "npcTrans": {
          "zh-TW": "謝謝您。在這麼多店家之中，為什麼會選擇應徵我們這家咖啡廳呢？",
          "en": "Thank you. Out of so many shops, why did you choose to apply to our café?",
          "es": "Muchas gracias. Entre tantas cafeterías, ¿por qué decidió postularse a la nuestra?",
          "nl": "Dank u wel. Waarom heeft u uit zoveel zaken juist bij ons café gesolliciteerd?"
        },
        "goal": {
          "zh-TW": "結合實際來店體驗與服務熱忱，具體說明應徵動機。",
          "en": "Give a genuine motivation connecting the café's atmosphere with your desire to contribute.",
          "es": "Explica una motivación sincera conectando el ambiente del café con tu deseo de aportar.",
          "nl": "Geef een oprechte motivatie die de sfeer van het café verbindt met jouw inzet."
        },
        "options": [
          {
            "text": "先日お客として伺った際、温かい雰囲気と丁寧な接客に感動し、自分もその一員になりたいと思ったからです。",
            "trans": {
              "zh-TW": "因為前幾天以客人身分造訪時，對店裡溫暖的氣氛和細心的服務深受感動，心想自己也想成為其中一員。",
              "en": "Because when I visited as a customer the other day, I was moved by the warm atmosphere and attentive service, and wanted to become part of this team.",
              "es": "Porque cuando vine como cliente hace unos días me conmovió el ambiente cálido y el trato atento, y quise formar parte del equipo.",
              "nl": "Omdat ik laatst als gast langskwam en geraakt was door de warme sfeer en attente bediening, en daar graag deel van uit wil maken."
            },
            "tier": "best",
            "feedback": {
              "zh-TW": "無懈可擊！先實際到店消費觀察，再用謙讓語「うかがった」（拜訪）與「そのいちいんになりたい」（想成為一員），店長聽了心花怒放！",
              "en": "Unbeatable! Mentioning a real visit with humble 伺った (ukagatta) and wanting to join the team (一員になりたい) wins every manager over.",
              "es": "¡Imbatible! Citar una visita real con el verbo humilde 伺った y querer formar parte del equipo conquista a cualquier gerente.",
              "nl": "Onverslaanbaar! Een echt bezoek noemen met het bescheiden 伺った en deel willen worden van het team overtuigt elke manager."
            },
            "npcReact": "わあ、実際に来てくださったんですね！そう言っていただけて本当にうれしいです。"
          },
          {
            "text": "時給が高くて、平日も暇そうに見えたからです。",
            "trans": {
              "zh-TW": "因為時薪很高，而且平日看起來很閒。",
              "en": "Because the hourly wage is high and weekdays looked pretty dead/easy.",
              "es": "Porque pagan bien por hora y entre semana parecía haber poco trabajo.",
              "nl": "Omdat het uurloon hoog is en het er doordeweeks lekker rustig uitzag."
            },
            "tier": "trap",
            "feedback": {
              "zh-TW": "千萬別在面試說店家「看起來很閒」（ひまそう）！這不但冒犯店長的生意，還會讓人覺得你想偷懶！",
              "en": "Never tell a shop owner their store looks 'idle/dead' (暇そう)! It insults their business and signals low work ethic.",
              "es": "¡Nunca digas que el negocio parece «vacío o aburrido» (暇そう)! Ofende al gerente y da mala impresión laboral.",
              "nl": "Zeg nooit tegen een eigenaar dat de zaak er 'rustig/leeg' (暇そう) uitziet! Dat klinkt respectloos en gemakzuchtig."
            },
            "npcReact": "えっ、暇そうに見えましたか……？実際はランチタイムなどかなり忙しいですよ。"
          },
          {
            "text": "駅から近くておしゃれだから、働きやすそうだと思いました。",
            "trans": {
              "zh-TW": "因為離車站很近又很時髦，覺得應該很好上班。",
              "en": "It's close to the station and stylish, so I thought it looked convenient to work here.",
              "es": "Está cerca de la estación y tiene mucho estilo, así que me pareció cómodo para trabajar.",
              "nl": "Het is dicht bij het station en stijlvol, dus het leek me prettig om hier te werken."
            },
            "tier": "ok",
            "feedback": {
              "zh-TW": "誠實又合理，不過偏重自身便利；如果多補一句欣賞店裡的氛圍或服務態度，說服力會更強。",
              "en": "Honest and understandable, though focused mainly on convenience. Adding what you admire about the café's hospitality makes it much stronger.",
              "es": "Sincero y lógico, pero centrado solo en tu comodidad. Añadir lo que valoras del servicio del café convence mucho más.",
              "nl": "Eerlijk en begrijpelijk, maar vooral op eigen gemak gericht. Noem er ook bij wat je bewondert aan de sfeer of service."
            },
            "npcReact": "なるほど、通勤しやすいのも大事ですよね。うちの雰囲気も気に入っていただけたら嬉しいです。"
          }
        ]
      },
      {
        "npc": "ちなみに、週に何日くらい、どの時間帯にシフトに入れますか？",
        "npcTrans": {
          "zh-TW": "順便問一下，您每週大概可以排幾天班？哪些時段方便呢？",
          "en": "By the way, about how many days a week and during which hours can you work shifts?",
          "es": "Por cierto, ¿cuántos días a la semana y en qué horarios podría hacer turnos?",
          "nl": "Trouwens, hoeveel dagen per week en op welke tijden kunt u diensten draaien?"
        },
        "goal": {
          "zh-TW": "清楚說明自己每週可排三到四天班，以及平日上午與週末皆可配合。",
          "en": "Clearly state you can work 3–4 days a week, covering weekday mornings and weekends.",
          "es": "Indica claramente que puedes trabajar 3 o 4 días por semana, mañanas entre semana y fines de semana.",
          "nl": "Geef duidelijk aan dat je 3 tot 4 dagen per week kunt werken, zowel doordeweekse ochtenden als weekenden."
        },
        "options": [
          {
            "text": "気が向いたときにいつでも入れますよ。",
            "trans": {
              "zh-TW": "我興致來的時候隨時都可以排班喔。",
              "en": "I can jump in whenever I feel like it.",
              "es": "Puedo venir cuando me apetezca.",
              "nl": "Ik kom wel werken wanneer ik er zin in heb."
            },
            "tier": "trap",
            "feedback": {
              "zh-TW": "致命失言！「きがむいたとき」（看心情）會讓店長覺得你不穩定、無法信任排班！務必給出具體天數與時段。",
              "en": "Deal-breaker! 気が向いたとき ('whenever I feel like it') signals total unreliability. Always give concrete days and hours.",
              "es": "¡Frase fatal! 気が向いたとき («cuando me apetezca») proyecta falta de compromiso. Da siempre días y horarios concretos.",
              "nl": "Afknapper! 気が向いたとき ('wanneer ik zin heb') komt onbetrouwbaar over. Geef altijd concrete dagen en tijden door."
            },
            "npcReact": "うーん、シフトは二週間前に決めますので、ある程度決まった曜日でお願いしたいですね。"
          },
          {
            "text": "週に三日くらい大丈夫です。朝がいいです。",
            "trans": {
              "zh-TW": "一週大概三天沒問題，早上比較好。",
              "en": "About three days a week is fine. Mornings are good.",
              "es": "Unos tres días a la semana está bien. Prefiero las mañanas.",
              "nl": "Ongeveer drie dagen per week is prima. Ochtenden zijn fijn."
            },
            "tier": "ok",
            "feedback": {
              "zh-TW": "資訊有傳達清楚，但如果改用「シフトにはいれます」（可以進班）和「たいおうかのうです」（可以配合），專業度立馬升級！",
              "en": "Clear info! Swapping in workplace terms like シフトに入れます ('can work shifts') and 対応可能です ('available/flexible') sounds much sharper.",
              "es": "La información queda clara, pero usar シフトに入れます y 対応可能です eleva mucho tu nivel profesional.",
              "nl": "Duidelijke info, maar met termen als シフトに入れます en 対応可能です klink je meteen een stuk professioneler."
            },
            "npcReact": "朝の時間帯に入れる方は助かります！土日もたまにお願いできますか？"
          },
          {
            "text": "週に三、四日ほどシフトに入れます。平日の午前中と、土日もどちらでも対応可能です。",
            "trans": {
              "zh-TW": "我每週大約可以排三到四天班。平日上午，以及週六、週日兩天都可以配合。",
              "en": "I can work shifts around three to four days a week. I'm available weekday mornings as well as both Saturday and Sunday.",
              "es": "Puedo cubrir turnos unos tres o cuatro días a la semana. Tengo disponibilidad las mañanas entre semana y tanto sábados como domingos.",
              "nl": "Ik kan ongeveer drie tot vier dagen per week diensten draaien. Ik ben beschikbaar op doordeweekse ochtenden en zowel op zaterdag als zondag."
            },
            "tier": "best",
            "feedback": {
              "zh-TW": "店長最愛聽的答案！明確天數＋「シフトにはいれます」＋「たいおうかのうです」，而且能配合週末在餐飲打工超搶手！",
              "en": "Music to a manager's ears! Concrete days, シフトに入れます, 対応可能です, plus weekend flexibility make you a top candidate.",
              "es": "¡Música para cualquier gerente! Días concretos, シフトに入れます, 対応可能です y disponibilidad en fin de semana te destacan.",
              "nl": "Muziek in de oren van elke manager! Concrete dagen, シフトに入れます, 対応可能です en weekendbeschikbaarheid scoren maximaal."
            },
            "npcReact": "土日も対応可能なんですね！週末は特に人手が欲しいので、すごく助かります。"
          }
        ]
      },
      {
        "npc": "接客や飲食店の経験はありますか？日本語での接客は不安ではありませんか？",
        "npcTrans": {
          "zh-TW": "請問您有服務業或餐飲店的經驗嗎？用日語接待客人會不會感到不安呢？",
          "en": "Do you have customer-service or food-industry experience? Are you nervous about serving customers in Japanese?",
          "es": "¿Tiene experiencia en atención al cliente o hostelería? ¿Le preocupa atender en japonés?",
          "nl": "Heeft u ervaring in de bediening of horeca? Vindt u het spannend om gasten in het Japans te helpen?"
        },
        "goal": {
          "zh-TW": "正面回應自身經驗，並展現願意勤做筆記、積極學習敬語的態度。",
          "en": "Share your experience positively and show eagerness to take notes and master keigo.",
          "es": "Comparte tu experiencia en positivo y muestra disposición para tomar notas y dominar el keigo.",
          "nl": "Deel je ervaring positief en laat zien dat je actief aantekeningen maakt en keigo wilt leren."
        },
        "options": [
          {
            "text": "母国で接客経験があります。日本の敬語はまだ勉強中ですが、メモを取りながら早く覚えるように努力します。",
            "trans": {
              "zh-TW": "我在母國有服務業經驗。日本的敬語雖然還在學習中，但我會一邊做筆記一邊努力盡快記熟。",
              "en": "I have customer-service experience in my home country. I'm still studying Japanese keigo, but I will take notes and work hard to master it quickly.",
              "es": "Tengo experiencia de atención al cliente en mi país. Aún estoy estudiando el keigo, pero tomaré notas y me esforzaré por aprenderlo rápido.",
              "nl": "Ik heb ervaring in de klantenservice in mijn thuisland. Ik ben nog bezig met keigo, maar ik zal aantekeningen maken en hard werken om het snel onder de knie te krijgen."
            },
            "tier": "best",
            "feedback": {
              "zh-TW": "超加分的謙虛與積極態度！日本職場特別欣賞「メモをとりながら」（邊做筆記邊學）與「どりょくします」（努力改進）的學習精神。",
              "en": "A winning mix of humility and drive! Japanese employers adore hearing メモを取りながら ('while taking notes') and 努力します ('I'll work hard').",
              "es": "¡Combinación ganadora de humildad e iniciativa! En Japón valoran muchísimo メモを取りながら (tomar notas) y 努力します.",
              "nl": "Een sterke mix van bescheidenheid en inzet! Japanse werkgevers waarderen メモを取りながら (aantekeningen maken) enorm."
            },
            "npcReact": "その前向きな姿勢が一番大事ですよ！うちにも敬語マニュアルがあるので安心してくださいね。"
          },
          {
            "text": "敬語は面倒なので、英語だけで接客したいです。",
            "trans": {
              "zh-TW": "因為敬語很麻煩，所以我只想用英語接待客人。",
              "en": "Keigo is a hassle, so I want to serve customers in English only.",
              "es": "El keigo es un fastidio, así que quiero atender solo en inglés.",
              "nl": "Keigo is maar gedoe, dus ik wil gasten alleen in het Engels bedienen."
            },
            "tier": "trap",
            "feedback": {
              "zh-TW": "直接出局的回答！「めんどう」（嫌麻煩）加上拒絕說日語敬語，在日本服務業面試是絕對 NG 的態度。",
              "en": "Instant rejection! Calling keigo 面倒 ('a hassle') and refusing to speak Japanese to customers is a total no-go in Japanese hospitality.",
              "es": "¡Descarte inmediato! Llamar al keigo 面倒 («molesto») y negarse a usarlo es inaceptable en la hostelería japonesa.",
              "nl": "Direct afgewezen! Keigo 面倒 ('gedoe') noemen en weigeren Japans te spreken is een absolute no-go in de Japanse horeca."
            },
            "npcReact": "うーん、地元のお客さまも多いので、少しずつでも日本語の接客をお願いしたいのですが……。"
          },
          {
            "text": "経験は少しだけですけど、がんばります。",
            "trans": {
              "zh-TW": "經驗只有一點點，但我會加油的。",
              "en": "I only have a little experience, but I'll do my best.",
              "es": "Solo tengo un poco de experiencia, pero me esforzaré.",
              "nl": "Ik heb maar een beetje ervaring, maar ik doe mijn best."
            },
            "tier": "ok",
            "feedback": {
              "zh-TW": "誠實有幹勁，不過「がんばります」較籠統；具體說出你打算「做筆記、每天複習」會讓店長更放心。",
              "en": "Honest and enthusiastic, though がんばります alone is a bit vague. Explaining HOW you'll learn (like taking notes) reassures the manager.",
              "es": "Sincero y animoso, aunque がんばります solo resulta algo vago; detallar cómo aprenderás da mucha más confianza.",
              "nl": "Eerlijk en gemotiveerd, al is がんばります wat algemeen. Vertellen hóe je gaat leren (zoals notities maken) overtuigt meer."
            },
            "npcReact": "やる気があっていいですね！最初は先輩がつくので一緒に覚えていきましょう。"
          }
        ]
      },
      {
        "npc": "在留カードの就労許可は問題ないでしょうか？あと、通勤時間はどれくらいかかりますか？",
        "npcTrans": {
          "zh-TW": "請問您的在留卡工作許可沒有問題嗎？另外通勤時間大概需要多久呢？",
          "en": "Is your work permission on your Residence Card all set? Also, how long is your commute?",
          "es": "¿El permiso de trabajo de su tarjeta de residencia está en orden? Además, ¿cuánto dura su trayecto hasta aquí?",
          "nl": "Is de werkvergunning op uw verblijfskaart in orde? En hoe lang is uw reistijd hierheen?"
        },
        "goal": {
          "zh-TW": "確認自己持打工度假簽證可合法工作，並清楚告知通勤時間約二十分鐘。",
          "en": "Confirm your working-holiday visa permits work and state your 20-minute train commute.",
          "es": "Confirma que tu visado working holiday permite trabajar e indica tu trayecto de 20 minutos en tren.",
          "nl": "Bevestig dat je met je working-holiday-visum mag werken en meld je reistijd van 20 minuten met de trein."
        },
        "options": [
          {
            "text": "ビザは大丈夫です。うちから二十分ぐらいです。",
            "trans": {
              "zh-TW": "簽證沒問題，從我家過來大概二十分鐘。",
              "en": "My visa is fine. It's about 20 minutes from my home.",
              "es": "El visado está bien. Son unos veinte minutos desde mi casa.",
              "nl": "Mijn visum is in orde. Het is ongeveer twintig minuten vanaf mijn huis."
            },
            "tier": "ok",
            "feedback": {
              "zh-TW": "重點都有回答到！如果用「しゅうろうかのうです」（可以工作）和「でんしゃでにじゅっぷんほどでかよえます」（搭電車約二十分鐘通勤），會更顯正式可靠。",
              "en": "Hits both points clearly! Using 就労可能です ('permitted to work') and 電車で二十分ほどで通えます ('20-minute train commute') sounds even more polished.",
              "es": "Responde ambos puntos con claridad, aunque 就労可能です y 通えます suenan mucho más formales y seguros.",
              "nl": "Beide vragen zijn beantwoord, maar 就労可能です en 通えます klinken net een stuk zakelijker."
            },
            "npcReact": "二十分なら通いやすいですね！交通費も支給されますのでご安心ください。"
          },
          {
            "text": "はい、ワーキングホリデービザですので就労可能です。最寄り駅からは電車で二十分ほどで通えます。",
            "trans": {
              "zh-TW": "是的，我持打工度假簽證，所以可以合法工作。從最近的車站搭電車大約二十分鐘就能通勤。",
              "en": "Yes, I am on a working-holiday visa, so I am permitted to work. I can commute from my nearest station in about twenty minutes by train.",
              "es": "Sí, tengo visado working holiday, así que puedo trabajar legalmente. Desde mi estación más cercana tardo unos veinte minutos en tren.",
              "nl": "Ja, ik heb een working-holiday-visum, dus ik mag werken. Vanaf mijn dichtstbijzijnde station reis ik in ongeveer twintig minuten met de trein."
            },
            "tier": "best",
            "feedback": {
              "zh-TW": "滿分專業回答！精準運用「しゅうろうかのう」（可工作）、「もよりえき」（最近車站）、「かよえます」（可通勤），無可挑剔！",
              "en": "Flawless N3 workplace Japanese! 就労可能 (work-eligible), 最寄り駅 (nearest station), and 通えます (can commute) show total mastery.",
              "es": "¡Japonés laboral N3 impecable! 就労可能, 最寄り駅 y 通えます demuestran gran dominio.",
              "nl": "Uitstekend zakelijk N3-Japans! 就労可能, 最寄り駅 en 通えます tonen echt niveau."
            },
            "npcReact": "それは安心ですね！最寄り駅から二十分でしたら交通費も全額支給できますよ。"
          },
          {
            "text": "在留カードは今家に忘れてきましたが、たぶん働けると思います。",
            "trans": {
              "zh-TW": "我今天把在留卡忘在家裡了，不過我想大概可以工作吧。",
              "en": "I forgot my Residence Card at home today, though I think I can probably work.",
              "es": "Hoy dejé mi tarjeta de residencia en casa, pero creo que probablemente puedo trabajar.",
              "nl": "Ik ben mijn verblijfskaart thuis vergeten, maar ik denk dat ik waarschijnlijk wel mag werken."
            },
            "tier": "trap",
            "feedback": {
              "zh-TW": "重大法律與面試地雷！在日本外國人依法必須隨身攜帶在留卡，而且面試說「たぶん」（大概）會讓雇主不敢錄用！",
              "en": "Major legal and interview red flag! Foreign residents in Japan are legally required to carry their Residence Card at all times, and saying 'probably' (たぶん) worries employers.",
              "es": "¡Alerta legal y laboral! En Japón es obligatorio llevar siempre la tarjeta de residencia encima, y decir «probablemente» preocupa a cualquier empleador.",
              "nl": "Grote juridische en sollicitatievalkuil! In Japan moet je je verblijfskaart altijd bij je dragen, en 'waarschijnlijk' (たぶん) maakt werkgevers huiverig."
            },
            "npcReact": "あ、在留カードは常に携帯が必要なのでお気をつけくださいね。次回必ず原本をお持ちください。"
          }
        ]
      },
      {
        "npc": "とてもスムーズですね。最後に、こちらのお店について何か質問はありますか？",
        "npcTrans": {
          "zh-TW": "聊得非常順利呢。最後，請問您對我們店裡有什麼問題想問嗎？",
          "en": "That went very smoothly. Finally, do you have any questions about our café?",
          "es": "Todo ha ido muy bien. Por último, ¿tiene alguna pregunta sobre nuestra cafetería?",
          "nl": "Dat verliep heel soepel. Heeft u tot slot nog vragen over ons café?"
        },
        "goal": {
          "zh-TW": "提出一個積極的入職準備問題（如培訓流程與需準備物品），並禮貌感謝店長撥冗面試。",
          "en": "Ask a proactive onboarding question (training/items to bring) and thank the manager for their time.",
          "es": "Haz una pregunta proactiva sobre la formación o qué llevar y agradece el tiempo de la entrevista.",
          "nl": "Stel een proactieve vraag over de inwerkperiode of benodigdheden en bedank de manager voor de tijd."
        },
        "options": [
          {
            "text": "いつから有給休暇を取れますか？もう帰ってもいいですか？",
            "trans": {
              "zh-TW": "請問我什麼時候可以請有薪假？現在可以回家了嗎？",
              "en": "When can I take paid leave? Can I go home now?",
              "es": "¿Cuándo puedo pedir vacaciones pagadas? ¿Ya me puedo ir a casa?",
              "nl": "Wanneer kan ik betaald verlof opnemen? Mag ik nu naar huis?"
            },
            "tier": "trap",
            "feedback": {
              "zh-TW": "收尾大扣分！剛面試就急著問「もうかえってもいいですか」（可以走了嗎）和請假，會讓之前的努力前功盡棄！",
              "en": "Rough ending! Asking 'Can I leave now?' right after asking about time off undoes all the goodwill you built.",
              "es": "¡Mal cierre! Preguntar «¿Ya me puedo ir?» junto con vacaciones justo al final arruina la buena impresión previa.",
              "nl": "Onhandig einde! Meteen vragen naar verlof en of je al naar huis mag, doet alle goede indruk teniet."
            },
            "npcReact": "あ、はい、面接は以上ですのでお帰りいただいて大丈夫です。結果は後日ご連絡しますね。"
          },
          {
            "text": "制服はありますか？今日はありがとうございました。",
            "trans": {
              "zh-TW": "請問有制服嗎？謝謝您今天。",
              "en": "Is there a uniform? Thank you for today.",
              "es": "¿Hay uniforme? Muchas gracias por hoy.",
              "nl": "Is er een uniform? Bedankt voor vandaag."
            },
            "tier": "ok",
            "feedback": {
              "zh-TW": "問制服是很實際的問題！如果順便詢問培訓流程，並以「ほんじつはおじかんをいただきありがとうございました」作結，完整度就滿分了！",
              "en": "Asking about uniforms is practical! Adding a question about training and closing with 本日はお時間をいただきありがとうございました makes it 10/10.",
              "es": "Preguntar por el uniforme es práctico; sumar la formación y cerrar con 本日はお時間をいただきありがとうございました lo borda.",
              "nl": "Vragen naar het uniform is praktisch; met een vraag over inwerken en 本日はお時間をいただきありがとうございました scoor je maximaal."
            },
            "npcReact": "はい、エプロンをお貸ししますよ！今日はお越しいただきありがとうございました。"
          },
          {
            "text": "もし採用していただけた場合、研修期間の流れや準備しておくべき持ち物があれば教えていただけますか？本日はお時間をいただきありがとうございました。",
            "trans": {
              "zh-TW": "如果有機會承蒙錄取的話，可以請問培訓期間的流程，以及需要事先準備的物品嗎？非常感謝您今天撥冗面試。",
              "en": "If I am fortunate enough to be hired, could you tell me how the training period works and what items I should prepare? Thank you very much for your time today.",
              "es": "Si tuviera la suerte de ser contratado, ¿podría indicarme cómo es el periodo de formación y qué debería preparar? Muchas gracias por su tiempo hoy.",
              "nl": "Mocht ik aangenomen worden, kunt u mij dan vertellen hoe de inwerkperiode verloopt en wat ik vooraf moet meenemen? Hartelijk dank voor uw tijd vandaag."
            },
            "tier": "best",
            "feedback": {
              "zh-TW": "錄取率爆表的完美結尾！先謙虛說「もしさいようしていただけたばあい」，再展現想提早準備的責任感，最後用正式商務感謝語收尾！",
              "en": "Instant-hire energy! Staying humble with もし採用していただけた場合, asking about training prep, and closing with 本日はお時間をいただきありがとうございました is peak N3 mastery.",
              "es": "¡Cierre de contratación inmediata! Humildad con もし採用していただけた場合, interés por la formación y despedida formal impecable.",
              "nl": "Direct aangenomen! Bescheiden met もし採用していただけた場合, betrokken bij het inwerken en een vlekkeloze formele afsluiting."
            },
            "npcReact": "素晴らしいご質問ですね！エプロンはお貸ししますし、最初の二週間は丁寧な研修があります。ぜひ前向きに検討させてください！"
          }
        ]
      }
    ],
    "keyPhrases": [
      {
        "target": "〜と申します。",
        "pron": "〜と もうします (~ to mōshimasu)",
        "meaning": {
          "zh-TW": "我姓／名叫……（面試與商務必備謙讓語）",
          "en": "My name is ... (humble formal self-introduction)",
          "es": "Me llamo ... (presentación formal humilde)",
          "nl": "Mijn naam is ... (bescheiden formele voorstelling)"
        },
        "exampleTarget": "初めまして、リンと申します。本日はよろしくお願いいたします。",
        "exampleTrans": {
          "zh-TW": "初次見面，我叫林。今天請多多指教。",
          "en": "Pleased to meet you, my name is Lin. Thank you for meeting with me today.",
          "es": "Mucho gusto, me llamo Lin. Muchas gracias por recibirme hoy.",
          "nl": "Aangenaam, mijn naam is Lin. Hartelijk dank voor het gesprek vandaag."
        }
      },
      {
        "target": "週に三、四日ほどシフトに入れます。",
        "pron": "しゅうに さんよっかほど シフトに はいれます (shū ni san-yokka hodo shifuto ni hairemasu)",
        "meaning": {
          "zh-TW": "每週大約可以排三到四天班。",
          "en": "I can work shifts about three to four days a week.",
          "es": "Puedo hacer turnos unos tres o cuatro días por semana.",
          "nl": "Ik kan ongeveer drie tot vier dagen per week diensten werken."
        },
        "exampleTarget": "学校がない日は、週に三、四日ほどシフトに入れます。",
        "exampleTrans": {
          "zh-TW": "沒有課的日子，我每週大約可以排三到四天班。",
          "en": "On days without class, I can work shifts three to four days a week.",
          "es": "Los días sin clase puedo cubrir turnos tres o cuatro días a la semana.",
          "nl": "Op lesvrije dagen kan ik drie tot vier dagen per week diensten draaien."
        }
      },
      {
        "target": "土日も対応可能です。",
        "pron": "どにちも たいおう かのうです (donichi mo taiō kanō desu)",
        "meaning": {
          "zh-TW": "星期六與星期日也可以配合。",
          "en": "I am available on weekends as well.",
          "es": "También tengo disponibilidad los fines de semana.",
          "nl": "Ik ben ook in het weekend beschikbaar."
        },
        "exampleTarget": "忙しい時間帯や土日も対応可能ですので、ぜひお任せください。",
        "exampleTrans": {
          "zh-TW": "尖峰時段與週末我都可以配合，請放心交給我。",
          "en": "I'm available during busy hours and weekends too, so please count on me.",
          "es": "Puedo cubrir horas punta y fines de semana, así que cuente conmigo.",
          "nl": "Ik ben beschikbaar tijdens spitsuren en weekenden, dus u kunt op mij rekenen."
        }
      },
      {
        "target": "まだ勉強中ですが、努力します。",
        "pron": "まだ べんきょうちゅうですが、どりょくします (mada benkyō-chū desu ga, doryoku shimasu)",
        "meaning": {
          "zh-TW": "雖然還在學習中，但我會全力努力。",
          "en": "I'm still studying, but I will work hard.",
          "es": "Aún estoy aprendiendo, pero me esforzaré al máximo.",
          "nl": "Ik ben nog aan het leren, maar ik zal hard mijn best doen."
        },
        "exampleTarget": "敬語はまだ勉強中ですが、メモを取りながら努力します。",
        "exampleTrans": {
          "zh-TW": "敬語雖然還在學習中，但我會邊做筆記邊努力進步。",
          "en": "I'm still learning keigo, but I'll work hard while taking notes.",
          "es": "Todavía estoy aprendiendo el keigo, pero me esforzaré tomando notas.",
          "nl": "Ik leer nog keigo, maar ik zet me in terwijl ik aantekeningen maak."
        }
      },
      {
        "target": "本日はお時間をいただきありがとうございました。",
        "pron": "ほんじつは おじかんを いただき ありがとうございました (honjitsu wa ojikan o itadaki arigatō gozaimashita)",
        "meaning": {
          "zh-TW": "非常感謝您今天撥冗面試／抽出寶貴時間。",
          "en": "Thank you very much for taking the time to meet with me today.",
          "es": "Muchas gracias por dedicarme su tiempo hoy.",
          "nl": "Hartelijk dank dat u vandaag tijd voor mij heeft vrijgemaakt."
        },
        "exampleTarget": "貴重なお話を聞けてうれしかったです。本日はお時間をいただきありがとうございました。",
        "exampleTrans": {
          "zh-TW": "很高興能聽到這麼寶貴的分享。感謝您今天撥冗接見。",
          "en": "I was glad to hear such valuable insights. Thank you for your time today.",
          "es": "Me alegró escuchar información tan valiosa. Gracias por su tiempo hoy.",
          "nl": "Ik vond het fijn om zoveel waardevolle uitleg te krijgen. Hartelijk dank voor uw tijd vandaag."
        }
      },
      {
        "target": "よろしくお願いいたします。",
        "pron": "よろしく おねがい いたします (yoroshiku onegai itashimasu)",
        "meaning": {
          "zh-TW": "請多多指教／拜託您了（正式謙讓語）",
          "en": "I humbly ask for your favorable consideration / nice to meet you (formal).",
          "es": "Quedo a su entera disposición / mucho gusto (formal).",
          "nl": "Bij voorbaat hartelijk dank / aangenaam (formeel)."
        },
        "exampleTarget": "精一杯がんばりますので、よろしくお願いいたします。",
        "exampleTrans": {
          "zh-TW": "我會竭盡全力加油，請多多指教。",
          "en": "I will give it my very best, so thank you for your consideration.",
          "es": "Daré lo mejor de mí; quedo a su disposición.",
          "nl": "Ik zal mijn uiterste best doen; bij voorbaat hartelijk dank."
        }
      }
    ]
  },
  {
    "id": "rp_ja_b2_ward",
    "level": "B2",
    "icon": "🏛️",
    "nativeTitle": "区役所での住民登録と引っ越し",
    "title": {
      "zh-TW": "在區役所辦理住民登錄與搬家手續",
      "en": "Resident Registration & Moving at the Ward Office",
      "es": "Registro de residencia y mudanza en la oficina de distrito",
      "nl": "Inschrijving en verhuizing bij het stadsdeelkantoor"
    },
    "setting": {
      "zh-TW": "抵達日本打工度假的第一週，你來到東京世田谷區役所，準備在十四天期限內辦理遷入登記（てんにゅうとどけ）、加入國民健康保險，並申請開銀行帳戶所需的住民票謄本（じゅうみんひょうのうつし）。",
      "en": "During your first week in Japan on a working holiday, you visit Setagaya Ward Office to complete moving-in registration (tennyū-todoke) within 14 days, enroll in National Health Insurance, and request a Certificate of Residence (jūminhyō) to open a bank account.",
      "es": "En tu primera semana de working holiday en Japón, acudes a la oficina de distrito de Setagaya para tramitar el empadronamiento (tennyū-todoke) en el plazo de 14 días, inscribirte en el Seguro Nacional de Salud y pedir un certificado de residencia (jūminhyō) para abrir una cuenta bancaria.",
      "nl": "In je eerste week in Japan op een working holiday bezoek je het stadsdeelkantoor van Setagaya om binnen 14 dagen je inschrijving (tennyū-todoke) te regelen, je aan te melden voor de nationale zorgverzekering en een uittreksel (jūminhyō) aan te vragen voor een bankrekening."
    },
    "npcName": "中村職員 (Clerk Nakamura)",
    "npcAvatar": "👨‍💼",
    "npcRole": {
      "zh-TW": "區役所窗口人員",
      "en": "Ward Office Clerk",
      "es": "Funcionario de distrito",
      "nl": "Gemeenteambtenaar"
    },
    "turns": [
      {
        "npc": "番号札の十二番でお待ちの方、三番窓口へどうぞ。本日はどのようなご用件でしょうか？",
        "npcTrans": {
          "zh-TW": "持十二號號碼牌的民眾，請到三號窗口。請問今天要辦理什麼業務呢？",
          "en": "Number 12, please step up to Counter 3. How may I assist you today?",
          "es": "Número 12, pase por favor a la ventanilla 3. ¿En qué trámite podemos ayudarle hoy?",
          "nl": "Nummer 12, u mag naar balie 3. Waarmee kan ik u vandaag van dienst zijn?"
        },
        "goal": {
          "zh-TW": "清楚表達自己剛入境日本，想辦理「遷入登記」（てんにゅうとどけ）與「國民健康保險」加入手續。",
          "en": "State clearly that you just entered Japan and want to file a moving-in notice (tennyū-todoke) and enroll in National Health Insurance.",
          "es": "Indica claramente que acabas de entrar a Japón y deseas tramitar el registro de entrada (tennyū-todoke) y el Seguro Nacional de Salud.",
          "nl": "Geef duidelijk aan dat je net in Japan bent aangekomen en je inschrijving (tennyū-todoke) en zorgverzekering wilt regelen."
        },
        "options": [
          {
            "text": "先週末に日本へ入国しまして、転出届を出したいのですが。",
            "trans": {
              "zh-TW": "我上週末剛入境日本，想提交「遷出申報書」。",
              "en": "I entered Japan last weekend and would like to submit a 'moving-out notice.'",
              "es": "Entré en Japón el fin de semana pasado y quiero presentar un «aviso de baja por mudanza».",
              "nl": "Ik ben vorig weekend Japan binnengekomen en wil een 'uitschrijvingsformulier' indienen."
            },
            "tier": "trap",
            "feedback": {
              "zh-TW": "關鍵行政詞彙搞反啦！「てんしゅつとどけ」（轉出屆）是搬走時辦的，剛搬進新地址或剛入境日本要辦的是「てんにゅうとどけ」（轉入屆）！",
              "en": "Crucial admin mix-up! 転出届 (tenshutsu-todoke) is for moving OUT; registering a new address after arrival is 転入届 (tennyū-todoke)!",
              "es": "¡Confusión administrativa clave! 転出届 es para darse de baja al mudarse fuera; para empadronarse al llegar es 転入届.",
              "nl": "Belangrijke term verwisseld! 転出届 is voor uitschrijven bij vertrek; inschrijven op een nieuw adres is 転入届!"
            },
            "npcReact": "新しく住み始める場合は「転出届」ではなく「転入届」ですね！こちらで手続きできますよ。"
          },
          {
            "text": "住所の登録と保険の手続きをしたいです。",
            "trans": {
              "zh-TW": "我想辦地址登錄和保險手續。",
              "en": "I want to register my address and do insurance paperwork.",
              "es": "Quiero registrar mi dirección y hacer el trámite del seguro.",
              "nl": "Ik wil mijn adres registreren en mijn verzekering regelen."
            },
            "tier": "ok",
            "feedback": {
              "zh-TW": "意思完全正確，窗口人員立刻懂！如果能說出正式名詞「てんにゅうとどけ」與「こくみんけんこうほけん」，加上柔化句尾「〜のですが」，就是完美的 N2 水準！",
              "en": "Clear and accurate! Naming 転入届 (moving-in notice) and 国民健康保険 (National Health Insurance) with a soft 〜のですが takes it to true N2 polish.",
              "es": "Muy correcto y comprensible; usar los términos oficiales 転入届 y 国民健康保険 con 〜のですが te da un nivel N2 excelente.",
              "nl": "Duidelijk en correct; met de officiële termen 転入届 en 国民健康保険 plus 〜のですが klink je als een echte N2-spreker."
            },
            "npcReact": "承知いたしました。転入届と国民健康保険の加入手続きですね。"
          },
          {
            "text": "先週末に日本へ入国しまして、転入届の手続きと国民健康保険の加入をお願いしたいのですが。",
            "trans": {
              "zh-TW": "我上週末剛入境日本，想麻煩辦理遷入登記手續，以及加入國民健康保險。",
              "en": "I arrived in Japan last weekend, and I would like to complete my moving-in registration and enroll in National Health Insurance, please.",
              "es": "Llegué a Japón el fin de semana pasado y desearía tramitar mi registro de residencia y afiliarme al Seguro Nacional de Salud.",
              "nl": "Ik ben vorig weekend in Japan aangekomen en zou graag mijn inschrijving en deelname aan de nationale zorgverzekering willen regelen."
            },
            "tier": "best",
            "feedback": {
              "zh-TW": "無可挑剔的 N2 行政日語！「〜しまして」優雅銜接背景，「てんにゅうとどけ」與「こくみんけんこうほけんのかにゅう」精準專業，句尾「〜のですが」禮貌緩衝！",
              "en": "Impeccable N2 civic Japanese! 〜しまして sets context smoothly, the exact official terms shine, and trailing 〜のですが softens your request naturally.",
              "es": "¡Japonés administrativo N2 impecable! 〜しまして introduce el contexto, los términos oficiales son exactos y 〜のですが suaviza la solicitud.",
              "nl": "Onberispelijk bestuurlijk N2-Japans! 〜しまして leidt de situatie netjes in, de officiële termen kloppen exact en 〜のですが verzacht het verzoek."
            },
            "npcReact": "承知いたしました。ご来日おめでとうございます！それでは書類を確認させていただきますね。"
          }
        ]
      },
      {
        "npc": "転入届の用紙と、在留カード、パスポートはお持ちでしょうか？",
        "npcTrans": {
          "zh-TW": "請問您有帶遷入申報書表格、在留卡和護照嗎？",
          "en": "Do you have your moving-in form, Residence Card, and passport with you?",
          "es": "¿Trae consigo el formulario de registro, la tarjeta de residencia y el pasaporte?",
          "nl": "Heeft u het inschrijfformulier, uw verblijfskaart en uw paspoort bij u?"
        },
        "goal": {
          "zh-TW": "遞交表格、在留卡與護照，並禮貌詢問是否可以用親筆簽名（しょめい）代替印章（いんかん）。",
          "en": "Present your documents politely and ask if a signature (shomei) is acceptable instead of a seal (inkan).",
          "es": "Entrega los documentos con cortesía y pregunta si puedes firmar a mano (shomei) en lugar de usar sello (inkan).",
          "nl": "Geef de documenten beleefd af en vraag of een handtekening (shomei) volstaat in plaats van een stempel (inkan)."
        },
        "options": [
          {
            "text": "はい、こちらが在留カードとパスポートです。書類の記入は済ませましたが、印鑑の代わりに署名でもよろしいでしょうか？",
            "trans": {
              "zh-TW": "是的，這是我的在留卡和護照。表格已經填寫完畢，請問可以用簽名代替印章嗎？",
              "en": "Yes, here are my Residence Card and passport. I have finished filling out the form—would a signature be acceptable in place of a seal?",
              "es": "Sí, aquí tiene mi tarjeta de residencia y pasaporte. Ya rellené el formulario, ¿puedo poner mi firma en lugar de un sello?",
              "nl": "Ja, hier zijn mijn verblijfskaart en paspoort. Ik heb het formulier ingevuld; mag een handtekening ook in plaats van een stempel?"
            },
            "tier": "best",
            "feedback": {
              "zh-TW": "極致道地！「きにゅうはすませました」（已填妥）、「いんかんのかわりにしょめいでもよろしいでしょうか」（用簽名代替印章可以嗎）完全是標準官方窗口高級日語！",
              "en": "Masterclass phrasing! 記入は済ませました ('finished filling out') plus 印鑑の代わりに署名でもよろしいでしょうか ('is a signature okay instead of a seal?') is gold-standard N2.",
              "es": "¡Fraseo magistral! 記入は済ませました y 印鑑の代わりに署名でもよろしいでしょうか son puro nivel N2.",
              "nl": "Meesterlijk geformuleerd! 記入は済ませました en 印鑑の代わりに署名でもよろしいでしょうか zijn topniveau N2."
            },
            "npcReact": "はい、ご署名で全く問題ございません！きれいにご記入いただきありがとうございます。"
          },
          {
            "text": "在留カードはスマホの写真とコピーだけ持ってきました。原本はいらないですよね？",
            "trans": {
              "zh-TW": "在留卡我只帶了手機照片和影本，不需要正本對吧？",
              "en": "I only brought a smartphone photo and photocopy of my Residence Card. You don't need the original, right?",
              "es": "Solo traje una foto en el móvil y una fotocopia de la tarjeta de residencia. No hace falta el original, ¿verdad?",
              "nl": "Ik heb alleen een foto op mijn telefoon en een kopie van mijn verblijfskaart meegenomen. Het origineel is niet nodig, toch?"
            },
            "tier": "trap",
            "feedback": {
              "zh-TW": "辦理失敗警告！區役所必須在「在留卡正本（げんぽん）」的背面印上新住址，影本或照片完全無法辦理，請務必攜帶正本！",
              "en": "Procedure blocker! The ward office must print your new address directly onto the back of your ORIGINAL Residence Card (原本)—copies or photos are never accepted.",
              "es": "¡Trámite bloqueado! La oficina debe imprimir tu dirección en el reverso de la tarjeta de residencia ORIGINAL (原本); nunca aceptan copias.",
              "nl": "Aanvraag geblokkeerd! De gemeente moet je nieuwe adres achterop je ORIGINELE verblijfskaart (原本) printen; kopieën worden nooit geaccepteerd."
            },
            "npcReact": "恐れ入りますが、在留カードの裏面に住所を印字いたしますので、必ず原本が必要になります。"
          },
          {
            "text": "はい、これです。ハンコはありませんが大丈夫ですか？",
            "trans": {
              "zh-TW": "好，這些。我沒有印章，沒關係嗎？",
              "en": "Yes, here they are. I don't have a stamp—is that okay?",
              "es": "Sí, aquí están. No tengo sello, ¿está bien?",
              "nl": "Ja, dit zijn ze. Ik heb geen stempel, is dat oké?"
            },
            "tier": "ok",
            "feedback": {
              "zh-TW": "窗口人員完全聽得懂，也能順利辦好！不過正式場合用「こちらです」「いんかん」「しょめいでもよろしいでしょうか」會更典雅得體。",
              "en": "Completely understood and works fine! Using こちらです, 印鑑, and 署名でもよろしいでしょうか elevates it to crisp formal register.",
              "es": "Se entiende perfectamente; usar こちらです, 印鑑 y 署名でもよろしいでしょうか eleva mucho la formalidad.",
              "nl": "Prima te begrijpen; met こちらです, 印鑑 en 署名でもよろしいでしょうか klinkt het een stuk formeler."
            },
            "npcReact": "はい、サインで大丈夫ですよ。こちらにお名前をご記入ください。"
          }
        ]
      },
      {
        "npc": "ご署名で問題ございません。念のため、新しいご住所の建物名とお部屋番号を確認させていただけますか？",
        "npcTrans": {
          "zh-TW": "簽名完全沒問題。為了慎重起見，可以請您確認一下新住址的大樓名稱與房號嗎？",
          "en": "A signature is completely fine. Just to be sure, could I confirm the building name and room number of your new address?",
          "es": "Con la firma no hay problema. Por precaución, ¿puedo confirmar el nombre del edificio y el número de habitación de su nueva dirección?",
          "nl": "Een handtekening is helemaal prima. Mag ik voor de zekerheid nog de gebouwnaam en het kamernummer van uw nieuwe adres controleren?"
        },
        "goal": {
          "zh-TW": "準確報出新住址與房號，並貼心詢問是否需要在信箱上貼名字以利收政府郵件。",
          "en": "Confirm your exact address and room number, and ask whether you should put your name on the mailbox for official mail.",
          "es": "Confirma tu dirección exacta y número de habitación, y pregunta si conviene poner tu nombre en el buzón para el correo oficial.",
          "nl": "Bevestig je exacte adres en kamernummer, en vraag of je je naam op de brievenbus moet zetten voor officiële post."
        },
        "options": [
          {
            "text": "三軒茶屋のシェアハウスの三〇二です。",
            "trans": {
              "zh-TW": "是三軒茶屋合租公寓的 302 房。",
              "en": "It's room 302 of the Sangenjaya sharehouse.",
              "es": "Es la habitación 302 de la casa compartida de Sangenjaya.",
              "nl": "Het is kamer 302 van het gedeelde huis in Sangenjaya."
            },
            "tier": "ok",
            "feedback": {
              "zh-TW": "有回答到重點，不過報正式住址時把「丁目・番地・號室」念完整，並確認收件信箱細節會避免重要公文（如 My Number 通知書）寄丟！",
              "en": "Covers the basics, though giving the full chōme-banchi-room address and checking mailbox labeling helps ensure official notices (like My Number) don't bounce!",
              "es": "Da lo básico, aunque decir la dirección completa con chōme, banchi y habitación evita que se devuelva correo oficial importante.",
              "nl": "De basis klopt, maar het volledige adres noemen en checken of je naam op de brievenbus moet, voorkomt gemiste officiële post."
            },
            "npcReact": "ありがとうございます。世田谷区三軒茶屋二丁目五番地の三〇二号室でお間違いないですね。"
          },
          {
            "text": "住所はまだよく覚えていませんが、最寄り駅の名前だけでも登録できますか？",
            "trans": {
              "zh-TW": "我還不太記得地址，只登記最近車站的名字可以嗎？",
              "en": "I don't really remember the address yet—can I register with just the nearest station name?",
              "es": "Todavía no recuerdo bien la dirección, ¿puedo registrarme solo con el nombre de la estación?",
              "nl": "Ik weet het adres nog niet precies; kan ik me alleen met de naam van het dichtstbijzijnde station inschrijven?"
            },
            "tier": "trap",
            "feedback": {
              "zh-TW": "絕對不行！住民登錄必須精確到番地與房號，出發去區役所前一定要把租賃合約上的完整日文住址拍下來或抄好！",
              "en": "Impossible! Resident registration requires the exact street block and room number—always bring your lease or exact Japanese address!",
              "es": "¡Imposible! El empadronamiento exige la dirección exacta hasta el número de habitación; lleva siempre tu contrato de alquiler.",
              "nl": "Onmogelijk! Voor inschrijving heb je het exacte adres inclusief kamernummer nodig; neem altijd je huurcontract mee."
            },
            "npcReact": "申し訳ございませんが、正確な番地とお部屋番号がないと登録できないのです。契約書はお持ちですか？"
          },
          {
            "text": "はい、世田谷区三軒茶屋二丁目五番地のシェアハウス、三〇二号室です。郵便受けに名前を出しておいた方がよろしいでしょうか？",
            "trans": {
              "zh-TW": "是的，是世田谷區三軒茶屋二丁目五番地的合租公寓 302 號房。請問在信箱上貼出名字會比較好嗎？",
              "en": "Yes, it is Room 302 of the sharehouse at 2-5 Sangenjaya, Setagaya-ku. Should I make sure to put my name on the mailbox?",
              "es": "Sí, es la habitación 302 de la casa compartida en Sangenjaya 2-5, Setagaya-ku. ¿Convendría poner mi nombre en el buzón?",
              "nl": "Ja, kamer 302 van het gedeelde huis op Sangenjaya 2-5, Setagaya-ku. Is het verstandig mijn naam op de brievenbus te zetten?"
            },
            "tier": "best",
            "feedback": {
              "zh-TW": "超懂日本生活的神級提問！日本郵差投遞掛號或區役所通知時會核對「ゆうびんうけ」（信箱）上的姓名，住合租公寓特別需要注意這點！",
              "en": "Pro-level Japan living! Japanese postal carriers check names on the mailbox (郵便受け) before delivering ward-office mail—especially vital in sharehouses!",
              "es": "¡Nivel experto en vivir en Japón! Correos comprueba el nombre en el buzón (郵便受け) para entregar notificaciones oficiales, clave en casas compartidas.",
              "nl": "Echt pro-niveau wonen in Japan! Japanse postbezorgers controleren de naam op de brievenbus (郵便受け), wat bij gedeelde huizen cruciaal is!"
            },
            "npcReact": "はい、まさにその通りです！マイナンバー通知や保険証が届きますので、ぜひ郵便受けにお名前を出しておいてください。"
          }
        ]
      },
      {
        "npc": "続いて国民健康保険ですが、前年の日本での所得がない場合、保険料の軽減対象になることがあります。",
        "npcTrans": {
          "zh-TW": "接下來關於國民健康保險，如果您前一年在日本沒有所得，有可能符合保費減免對象喔。",
          "en": "Next, regarding National Health Insurance: if you had no income in Japan last year, you may qualify for reduced premiums.",
          "es": "A continuación, sobre el Seguro Nacional de Salud: si no tuvo ingresos en Japón el año pasado, podría optar a una reducción de la cuota.",
          "nl": "Vervolgens over de nationale zorgverzekering: als u vorig jaar geen inkomen in Japan had, komt u mogelijk in aanmerking voor premiekorting."
        },
        "goal": {
          "zh-TW": "感謝說明，並禮貌詢問保費繳費單是否日後寄送，以及能否在超商或透過帳戶扣款（こうざふりかえ）繳納。",
          "en": "Thank the clerk and ask if payment slips will be mailed later, and whether you can pay at a konbini or by bank auto-debit.",
          "es": "Agradece la explicación y pregunta si los recibos llegarán por correo y si se puede pagar en un konbini o por domiciliación bancaria.",
          "nl": "Bedank voor de uitleg en vraag of de betaalstroken per post komen en of je bij de konbini of via automatische incasso kunt betalen."
        },
        "options": [
          {
            "text": "詳しくご説明いただきありがとうございます。保険料の納付書は後日郵送されますか？コンビニや口座振替でも支払えるのでしょうか？",
            "trans": {
              "zh-TW": "謝謝您詳細的說明。請問保費繳費單會日後郵寄過來嗎？可以在便利商店或用銀行帳戶自動扣款繳納嗎？",
              "en": "Thank you for the detailed explanation. Will the premium payment slips be mailed later? Can they be paid at a convenience store or via bank auto-debit?",
              "es": "Muchas gracias por la explicación detallada. ¿Las boletas de pago se envían por correo más adelante? ¿Se pueden pagar en un konbini o por domiciliación bancaria?",
              "nl": "Hartelijk dank voor de duidelijke uitleg. Worden de betaalstroken later per post verstuurd? Kan ik bij een konbini of via automatische incasso betalen?"
            },
            "tier": "best",
            "feedback": {
              "zh-TW": "N2 行政語彙大滿貫！「のうふしょ」（繳費單）、「ごじつゆうそう」（日後郵寄）、「こうざふりかえ」（帳戶自動扣款），完全像在日本生活多年的老手！",
              "en": "N2 vocabulary grand slam! 納付書 (payment slip), 後日郵送 (mailed later), and 口座振替 (bank auto-debit) show total real-world fluency.",
              "es": "¡Pleno de vocabulario N2! 納付書 (boleta), 後日郵送 (envío posterior) y 口座振替 (domiciliación) demuestran dominio real.",
              "nl": "N2-woordenschat van topniveau! 納付書 (betaalstrook), 後日郵送 (later per post) en 口座振替 (automatische incasso) klinken geweldig."
            },
            "npcReact": "はい、来月中に納付書が郵送されます。コンビニでもお支払いいただけますし、口座開設後に口座振替へ切り替えることもできますよ。"
          },
          {
            "text": "わかりました。保険料はどうやって払えばいいですか？",
            "trans": {
              "zh-TW": "我懂了。請問保費要怎麼繳呢？",
              "en": "I see. How should I pay the insurance premiums?",
              "es": "Entendido. ¿Cómo debo pagar las cuotas del seguro?",
              "nl": "Begrepen. Hoe moet ik de zorgpremie betalen?"
            },
            "tier": "ok",
            "feedback": {
              "zh-TW": "實用又直接！如果在開頭加一句感謝說明，並具體問到超商或帳戶扣款（こうざふりかえ），表達會更有深度與禮貌。",
              "en": "Practical and direct! Thanking the clerk first and asking specifically about konbini payment or 口座振替 (auto-debit) makes it shine at N2.",
              "es": "Práctico y directo; agradecer primero y mencionar el konbini o 口座振替 lo eleva a nivel N2.",
              "nl": "Praktisch en duidelijk; eerst bedanken en specifiek vragen naar konbini of 口座振替 tilt het naar N2."
            },
            "npcReact": "後日ご自宅に納付書が届きますので、コンビニや銀行でお支払いいただけますよ。"
          },
          {
            "text": "たぶん病院には行かないので、健康保険には入らなくてもいいですか？",
            "trans": {
              "zh-TW": "我大概不會去醫院，所以可以不用加健康保險嗎？",
              "en": "I probably won't go to the hospital, so can I skip enrolling in health insurance?",
              "es": "Seguramente no iré al hospital, ¿puedo no inscribirme en el seguro médico?",
              "nl": "Ik ga waarschijnlijk toch niet naar het ziekenhuis, mag ik de zorgverzekering overslaan?"
            },
            "tier": "trap",
            "feedback": {
              "zh-TW": "重要法規誤區！在日本居留超過三個月的外國住民，依法「必須」加入國民健康保險（若沒有公司社保），而且看病自付額只要三成，超實用！",
              "en": "Legal misconception! Residents staying over 3 months in Japan are legally REQUIRED to join National Health Insurance—and it covers 70% of medical costs!",
              "es": "¡Error legal! Quienes residen más de 3 meses en Japón están obligados por ley a afiliarse al Seguro Nacional de Salud (que cubre el 70 %).",
              "nl": "Wettelijk misverstand! Iedereen die langer dan 3 maanden in Japan woont, is wettelijk verplicht zich aan te sluiten (en het vergoedt 70%!)."
            },
            "npcReact": "恐れ入りますが、日本に三か月以上お住まいの方は法律上、国民健康保険への加入が義務となっております。"
          }
        ]
      },
      {
        "npc": "ほかに銀行口座の開設などで、住民票の写しなどは必要ですか？",
        "npcTrans": {
          "zh-TW": "另外像是開銀行帳戶等用途，請問您還需要申請住民票謄本之類的文件嗎？",
          "en": "Also, for things like opening a bank account, do you need a Certificate of Residence (jūminhyō copy)?",
          "es": "Además, por ejemplo para abrir una cuenta bancaria, ¿necesita una copia del certificado de residencia (jūminhyō)?",
          "nl": "Heeft u verder, bijvoorbeeld voor het openen van een bankrekening, nog een uittreksel uit het bevolkingsregister (jūminhyō) nodig?"
        },
        "goal": {
          "zh-TW": "申請一份住民票謄本（量詞：いっつう）用於開銀行帳戶，並註明不需記載 My Number。",
          "en": "Request one jūminhyō copy (counter: ittsū) for opening a bank account, without My Number printed on it.",
          "es": "Solicita un ejemplar del jūminhyō (contador: ittsū) para abrir una cuenta bancaria, sin el número My Number.",
          "nl": "Vraag één exemplaar van de jūminhyō aan (telwoord: ittsū) voor een bankrekening, zonder vermelding van My Number."
        },
        "options": [
          {
            "text": "はい、銀行のために住民票を一つください。",
            "trans": {
              "zh-TW": "好，為了辦銀行請給我一張住民票。",
              "en": "Yes, please give me one jūminhyō for the bank.",
              "es": "Sí, deme un jūminhyō para el banco, por favor.",
              "nl": "Ja, geef mij maar één jūminhyō voor de bank."
            },
            "tier": "ok",
            "feedback": {
              "zh-TW": "可以申請成功，不過正式文件量詞是「いっつう」（一通），而且提前說明是否記載 My Number 能省下往返確認的時間！",
              "en": "Works fine! Using the document counter 一通 (ittsū) and specifying whether to omit My Number makes the transaction seamless.",
              "es": "Funciona bien; usar el contador oficial 一通 (ittsū) e indicar si omitir My Number agiliza mucho el trámite.",
              "nl": "Werkt prima! Met het officiële telwoord 一通 (ittsū) en aangeven of My Number erop moet, verloopt alles vlekkeloos."
            },
            "npcReact": "承知いたしました。住民票の写しを一通ですね。マイナンバーの記載は不要でよろしいですか？"
          },
          {
            "text": "はい、住民票の原本をそのまま持ち帰りたいです。",
            "trans": {
              "zh-TW": "是的，我想把住民票的「原本」直接帶回家。",
              "en": "Yes, I want to take the 'original master record' of the jūminhyō home with me.",
              "es": "Sí, quiero llevarme a casa el «registro original» del jūminhyō.",
              "nl": "Ja, ik wil het 'originele registerstuk' van de jūminhyō mee naar huis nemen."
            },
            "tier": "trap",
            "feedback": {
              "zh-TW": "日本行政冷知識陷阱！住民票原本保存在區役所系統中，民眾拿到的永遠叫做「じゅうみんひょうのうつし」（住民票謄本／核證副本），不是自己拿去影印的複本喔！",
              "en": "Famous Japanese admin nuance! The original ledger stays at City Hall, so the official document you request is always called 住民票の写し (certified copy)!",
              "es": "¡Detalle clave de Japón! El registro original permanece en el ayuntamiento; el documento oficial siempre se pide como 住民票の写し.",
              "nl": "Bekend Japans detail! Het originele register blijft bij de gemeente; het officiële uittreksel heet altijd 住民票の写し!"
            },
            "npcReact": "原本は役所でお預かりしておりますので、公的な「住民票の写し」を一通発行いたしますね！"
          },
          {
            "text": "はい、銀行口座を開設するために住民票の写しを一通いただきたいです。マイナンバーの記載は不要でお願いします。",
            "trans": {
              "zh-TW": "是的，為了開設銀行帳戶，我想申請一份住民票謄本。My Number 的記載不需要，麻煩您了。",
              "en": "Yes, I would like one certified copy of my Certificate of Residence to open a bank account. Please omit the My Number.",
              "es": "Sí, quisiera un ejemplar del certificado de residencia para abrir una cuenta bancaria. Sin inclusión del My Number, por favor.",
              "nl": "Ja, ik ontvang graag één uittreksel uit het bevolkingsregister om een bankrekening te openen. Vermelding van het My Number is niet nodig."
            },
            "tier": "best",
            "feedback": {
              "zh-TW": "神級操作！「こうざをかいせつする」（開戶）、「じゅうみんひょうのうつしをいっつう」（一份謄本）、「きさいはふよう」（不需記載），連日本人都佩服！",
              "en": "Absolute mastery! 口座を開設する (open an account), 一通 (one official copy), and 記載は不要 (omit listing) will impress even native clerks!",
              "es": "¡Dominio absoluto! 口座を開設する, 一通 y 記載は不要 impresionan incluso a los funcionarios locales.",
              "nl": "Absolute beheersing! 口座を開設する, 一通 en 記載は不要 maken zelfs op Japanse ambtenaren indruk!"
            },
            "npcReact": "承知いたしました！マイナンバー記載なしで住民票の写しを一通、手数料三百円でご用意いたします。"
          }
        ]
      },
      {
        "npc": "かしこまりました。在留カードの裏面に新住所を記載しますので、三十分ほどお待ちいただけますか？番号でお呼びいたします。",
        "npcTrans": {
          "zh-TW": "明白了。我們會在您的在留卡背面登載新住址，可以請您稍候大約三十分鐘嗎？完成後會叫號通知您。",
          "en": "Certainly. We will print your new address on the back of your Residence Card, so could you wait about thirty minutes? We will call your number.",
          "es": "Muy bien. Vamos a imprimir su nueva dirección en el reverso de la tarjeta de residencia; ¿podría esperar unos treinta minutos? Le llamaremos por su número.",
          "nl": "Begrepen. Wij vermelden uw nieuwe adres op de achterkant van uw verblijfskaart; kunt u ongeveer dertig minuten wachten? We roepen uw nummer om."
        },
        "goal": {
          "zh-TW": "禮貌回應會在大廳等候，並順便確認辦完這裡後是否還需要跑其他窗口。",
          "en": "Politely acknowledge you'll wait in the lobby and ask whether you need to visit any other counter afterward.",
          "es": "Responde con cortesía que esperarás en el vestíbulo y pregunta si debes acudir a alguna otra ventanilla después.",
          "nl": "Bevestig beleefd dat je in de wachtruimte wacht en vraag of je daarna nog langs een andere balie moet."
        },
        "options": [
          {
            "text": "三十分は長すぎます。今すぐ五分で終わらせてください。",
            "trans": {
              "zh-TW": "三十分鐘太久了，請現在立刻五分鐘內幫我辦完。",
              "en": "Thirty minutes is way too long. Finish it right now in five minutes.",
              "es": "Treinta minutos es demasiado. Termínelo ahora mismo en cinco minutos.",
              "nl": "Dertig minuten is veel te lang. Rond het nu meteen in vijf minuten af."
            },
            "tier": "trap",
            "feedback": {
              "zh-TW": "大忌！日本區役所辦理跨部門系統登錄與卡片印製本來就需要二十至四十分鐘，催促命令只會造成雙方尷尬。",
              "en": "Big etiquette trap! Japanese ward offices genuinely take 20–40 minutes for cross-department processing and printing; demanding 5-minute rush service is considered very rude.",
              "es": "¡Gran error de etiqueta! En las oficinas de distrito los trámites tardan normalmente 20-40 minutos; exigir prisa resulta muy descortés.",
              "nl": "Grote etiquettefout! Bij Japanse stadsdeelkantoren duurt verwerking standaard 20 tot 40 minuten; druk uitoefenen is zeer onbeleefd."
            },
            "npcReact": "大変申し訳ございませんが、順番にシステム登録を行っておりますので、少々お時間をいただいております。"
          },
          {
            "text": "承知いたしました。ロビーでお待ちしております。こちらの手続きが終われば、ほかに回る窓口はございませんか？",
            "trans": {
              "zh-TW": "好的，我明白了，我會在大廳等候。請問這邊的手續辦完後，還有其他需要去的窗口嗎？",
              "en": "Understood, I will wait in the lobby. Once this procedure is finished, are there any other counters I need to visit?",
              "es": "Entendido, esperaré en el vestíbulo. Cuando termine este trámite, ¿hay alguna otra ventanilla a la que deba acudir?",
              "nl": "Begrepen, ik wacht in de hal. Als deze aanvraag klaar is, zijn er dan nog andere balies waar ik langs moet?"
            },
            "tier": "best",
            "feedback": {
              "zh-TW": "完美收官！「しょうちいたしました」（謹遵辦理／明白了）、「おまちしております」（恭候）加上確認後續窗口，展現高階日語的從容與周到！",
              "en": "A masterly N2 finish! 承知いたしました, お待ちしております, and checking for any remaining counters shows both grace and sharp practical sense.",
              "es": "¡Final magistral de N2! 承知いたしました, お待ちしております y confirmar si faltan ventanillas demuestra elegancia y previsión.",
              "nl": "Een meesterlijke N2-afsluiting! 承知いたしました, お待ちしております en checken of er nog een balie volgt toont klasse en overzicht."
            },
            "npcReact": "こちらが終わりましたら、お隣の国民健康保険窓口へご案内いたします。本日はおつかれさまでした！"
          },
          {
            "text": "わかりました。あちらで三十分待ちますね。",
            "trans": {
              "zh-TW": "好的，那我在那邊等三十分鐘喔。",
              "en": "Okay, I'll wait over there for thirty minutes.",
              "es": "Vale, esperaré allí treinta minutos.",
              "nl": "Oké, ik wacht daar dertig minuten."
            },
            "tier": "ok",
            "feedback": {
              "zh-TW": "親切自然沒問題！想衝刺 N2 敬語的話，可以把「わかりました」升級為「しょうちいたしました」，並順口確認下一步窗口流程。",
              "en": "Warm and natural! For full N2 polish, upgrade わかりました to 承知いたしました and confirm if any other counters come next.",
              "es": "Cercano y natural; para un nivel N2 completo, cambia わかりました por 承知いたしました y pregunta por los siguientes pasos.",
              "nl": "Vriendelijk en natuurlijk; voor echt N2-niveau kun je わかりました opwaarderen naar 承知いたしました."
            },
            "npcReact": "ありがとうございます。準備ができ次第、十二番でお呼びいたしますね。"
          }
        ]
      }
    ],
    "keyPhrases": [
      {
        "target": "転入届の手続きをお願いします。",
        "pron": "てんにゅうとどけの てつづきを おねがいします (tennyū-todoke no tetsuzuki o onegaishimasu)",
        "meaning": {
          "zh-TW": "麻煩幫我辦理遷入登記手續。",
          "en": "I'd like to do my moving-in registration, please.",
          "es": "Quisiera tramitar mi registro de entrada (empadronamiento).",
          "nl": "Ik wil graag mijn inschrijving bij verhuizing regelen."
        },
        "exampleTarget": "先週引っ越してきたので、転入届の手続きをお願いします。",
        "exampleTrans": {
          "zh-TW": "我上週剛搬過來，想麻煩辦理遷入登記手續。",
          "en": "I moved in last week, so I'd like to process my moving-in registration.",
          "es": "Me mudé la semana pasada, así que deseo tramitar mi registro de residencia.",
          "nl": "Ik ben vorige week verhuisd, dus ik wil graag mijn inschrijving regelen."
        }
      },
      {
        "target": "国民健康保険に加入したいです。",
        "pron": "こくみん けんこう ほけんに かにゅうしたいです (kokumin kenkō hoken ni kanyū shitai desu)",
        "meaning": {
          "zh-TW": "我想加入國民健康保險。",
          "en": "I would like to enroll in National Health Insurance.",
          "es": "Deseo afiliarme al Seguro Nacional de Salud.",
          "nl": "Ik wil me aanmelden voor de nationale zorgverzekering."
        },
        "exampleTarget": "住民登録とあわせて、国民健康保険に加入したいです。",
        "exampleTrans": {
          "zh-TW": "我想連同住民登錄一起辦理加入國民健康保險。",
          "en": "Along with resident registration, I'd like to enroll in National Health Insurance.",
          "es": "Junto con el empadronamiento, quiero afiliarme al Seguro Nacional de Salud.",
          "nl": "Samen met mijn inschrijving wil ik me aanmelden voor de nationale zorgverzekering."
        }
      },
      {
        "target": "印鑑の代わりに署名でもよろしいでしょうか？",
        "pron": "いんかんの かわりに しょめいでも よろしいでしょうか (inkan no kawari ni shomei demo yoroshii deshō ka)",
        "meaning": {
          "zh-TW": "請問可以用簽名代替印章嗎？",
          "en": "Would a signature be acceptable in place of a personal seal?",
          "es": "¿Sirve mi firma en lugar de un sello personal?",
          "nl": "Volstaat een handtekening ook in plaats van een stempel?"
        },
        "exampleTarget": "まだ印鑑を作っていないのですが、印鑑の代わりに署名でもよろしいでしょうか？",
        "exampleTrans": {
          "zh-TW": "我還沒刻印章，請問可以用簽名代替印章嗎？",
          "en": "I haven't had a seal made yet—would a signature be okay instead?",
          "es": "Aún no me he hecho un sello; ¿puedo firmar en lugar de sellar?",
          "nl": "Ik heb nog geen stempel laten maken; mag ik ook gewoon tekenen?"
        }
      },
      {
        "target": "住民票の写しを一通いただけますか？",
        "pron": "じゅうみんひょうの うつしを いっつう いただけますか (jūminhyō no utsushi o ittsū itadakemasu ka)",
        "meaning": {
          "zh-TW": "請問可以申請一份住民票謄本嗎？",
          "en": "May I have one certified copy of my Certificate of Residence?",
          "es": "¿Podría darme un ejemplar del certificado de residencia?",
          "nl": "Mag ik één uittreksel uit het bevolkingsregister ontvangen?"
        },
        "exampleTarget": "銀行口座を開設したいので、住民票の写しを一通いただけますか？",
        "exampleTrans": {
          "zh-TW": "因為我想開銀行帳戶，可以申請一份住民票謄本嗎？",
          "en": "Since I want to open a bank account, may I get one copy of my Certificate of Residence?",
          "es": "Como quiero abrir una cuenta bancaria, ¿me puede emitir un certificado de residencia?",
          "nl": "Omdat ik een bankrekening wil openen, mag ik één uittreksel aanvragen?"
        }
      },
      {
        "target": "口座振替で支払えますか？",
        "pron": "こうざ ふりかえで しはらえますか (kōza furikae de shiharaemasu ka)",
        "meaning": {
          "zh-TW": "請問可以用銀行帳戶自動扣款繳納嗎？",
          "en": "Can I pay via automatic bank transfer?",
          "es": "¿Se puede pagar mediante domiciliación bancaria?",
          "nl": "Kan ik via automatische incasso betalen?"
        },
        "exampleTarget": "毎月の保険料は、銀行の口座振替で支払えますか？",
        "exampleTrans": {
          "zh-TW": "每個月的保險費可以用銀行帳戶自動扣款繳納嗎？",
          "en": "Can the monthly insurance premiums be paid by automatic bank transfer?",
          "es": "¿Se pueden domiciliar las cuotas mensuales del seguro en el banco?",
          "nl": "Kunnen de maandelijkse verzekeringspremies via automatische incasso worden betaald?"
        }
      },
      {
        "target": "承知いたしました。",
        "pron": "しょうち いたしました (shōchi itashimashita)",
        "meaning": {
          "zh-TW": "好的，我明白了。（正式禮貌回應）",
          "en": "Understood / Certainly. (formal polite acknowledgment)",
          "es": "Entendido / Por supuesto. (respuesta formal cortés)",
          "nl": "Begrepen / Zeker. (formeel en beleefd antwoord)"
        },
        "exampleTarget": "承知いたしました。それでは番号が呼ばれるまでロビーでお待ちしております。",
        "exampleTrans": {
          "zh-TW": "明白了。那我會在大廳等候叫號。",
          "en": "Understood. In that case, I will wait in the lobby until my number is called.",
          "es": "Entendido. Entonces esperaré en el vestíbulo hasta que llamen mi número.",
          "nl": "Begrepen. Dan wacht ik in de hal tot mijn nummer wordt omgeroepen."
        }
      }
    ]
  }
];
})();
