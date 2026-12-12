(function () {
  window.CourseRoleplays = window.CourseRoleplays || {};
  window.CourseRoleplays["de"] = [
    {
      id: "rp_de_a1_cafe",
      level: "A1",
      icon: "☕",
      nativeTitle: "Im Café in Berlin",
      title: {
        "zh-TW": "在柏林的咖啡館",
        en: "At a Café in Berlin",
        es: "En una cafetería de Berlín",
        nl: "In een café in Berlijn"
      },
      setting: {
        "zh-TW": "你在柏林十字山區一家溫馨的咖啡館。你想點一杯咖啡和一個德式結麵包（Brezel），回答內用或外帶（zum Mitnehmen），並學會德國結帳時「分開付還是一起付」與給小費的正確說法。",
        en: "You’re at a cozy neighborhood café in Berlin-Kreuzberg. Order coffee and a pretzel (Brezel), choose dine-in or to-go (zum Mitnehmen), and master German bill-splitting and tipping etiquette.",
        es: "Estás en una acogedora cafetería de Berlín-Kreuzberg. Pide café y un pretzel (Brezel), indica si es para tomar allí o para llevar (zum Mitnehmen) y domina cómo pagar y dejar propina en Alemania.",
        nl: "Je bent in een gezellig café in Berlijn-Kreuzberg. Bestel koffie en een Brezel, kies tussen ter plekke of meenemen (zum Mitnehmen) en leer hoe afrekenen en fooi geven in Duitsland werken."
      },
      npcName: "Lukas",
      npcAvatar: "🧑‍🍳",
      npcRole: {
        "zh-TW": "柏林咖啡師",
        en: "Berlin Barista",
        es: "Barista en Berlín",
        nl: "Barista in Berlijn"
      },
      turns: [
        {
          npc: "Hallo! Schön, dass du da bist. Was darf ich dir bringen?",
          npcTrans: {
            "zh-TW": "哈囉！很高興你來。請問想點些什麼？",
            en: "Hello! Nice to see you. What can I get for you?",
            es: "¡Hola! Qué bien verte. ¿Qué te puedo traer?",
            nl: "Hallo! Leuk dat je er bent. Wat mag ik voor je maken?"
          },
          goal: {
            "zh-TW": "禮貌地點一杯加燕麥奶的卡布奇諾。",
            en: "Politely order a cappuccino with oat milk.",
            es: "Pide educadamente un capuchino con leche de avena.",
            nl: "Bestel beleefd een cappuccino met havermelk."
          },
          options: [
            {
              text: "Hallo! Ich hätte gern einen Cappuccino mit Hafermilch, bitte.",
              trans: {
                "zh-TW": "哈囉！請給我一杯加燕麥奶的卡布奇諾，謝謝。",
                en: "Hello! I’d like a cappuccino with oat milk, please.",
                es: "¡Hola! Quisiera un capuchino con leche de avena, por favor.",
                nl: "Hallo! Ik zou graag een cappuccino met havermelk willen, alstublieft."
              },
              tier: "best",
              feedback: {
                "zh-TW": "完美滿分！「Ich hätte gern ...」是德國點餐最禮貌自然的句型，而且陽性名詞 der Cappuccino 在受格正確變成「einen Cappuccino」！",
                en: "Spot on! 'Ich hätte gern ...' is the gold-standard polite ordering phrase in Germany, and masculine 'der Cappuccino' correctly takes accusative 'einen'!",
                es: "¡Perfecto! «Ich hätte gern ...» es la fórmula más educada para pedir en Alemania, y el masculino «der Cappuccino» va correctamente en acusativo («einen»).",
                nl: "Helemaal top! 'Ich hätte gern ...' is de beleefdste bestelzin in Duitsland, en mannelijk 'der Cappuccino' krijgt netjes de accusatief 'einen'!"
              },
              npcReact: "Sehr gern, ein Cappuccino mit Hafermilch kommt sofort!"
            },
            {
              text: "Hallo, ich möchte Cappuccino mit Hafermilch.",
              trans: {
                "zh-TW": "哈囉，我想要燕麥奶卡布奇諾。",
                en: "Hello, I would like cappuccino with oat milk.",
                es: "Hola, quiero capuchino con leche de avena.",
                nl: "Hallo, ik wil graag cappuccino met havermelk."
              },
              tier: "ok",
              feedback: {
                "zh-TW": "對方完全聽得懂也很有禮貌，不過加上不定冠詞「einen」與句尾的「bitte」（Ich möchte gern einen Cappuccino ..., bitte）會更道地。",
                en: "Polite and clear! Adding the accusative article 'einen' and 'bitte' ('Ich möchte gern einen Cappuccino..., bitte') makes it sound even more natural.",
                es: "Claro y educado, aunque añadir el artículo «einen» y «bitte» sonará mucho más natural en alemán.",
                nl: "Duidelijk en beleefd, maar met het lidwoord 'einen' en 'bitte' klinkt het meteen veel natuurlijker."
              },
              npcReact: "Alles klar, einen Cappuccino mit Hafermilch mache ich dir gern!"
            },
            {
              text: "Ich will ein Cappuccino mit Hafermilch!",
              trans: {
                "zh-TW": "我要一個（冠詞錯誤）燕麥奶卡布奇諾！",
                en: "I want a (wrong article) cappuccino with oat milk!",
                es: "¡Quiero un (artículo incorrecto) capuchino con leche de avena!",
                nl: "Ik wil een (fout lidwoord) cappuccino met havermelk!"
              },
              tier: "trap",
              feedback: {
                "zh-TW": "小心雙重地雷：在德國點餐說「Ich will ...」聽起來很沒禮貌（像在命令）；而且 der Cappuccino 是陽性，受格必須用「einen」！",
                en: "Double trap! 'Ich will ...' sounds blunt and demanding in German cafés, and masculine 'der Cappuccino' requires accusative 'einen', not 'ein'!",
                es: "¡Doble trampa! «Ich will ...» suena brusco al pedir, y «der Cappuccino» es masculino, así que exige «einen» en acusativo, no «ein».",
                nl: "Dubbele valkuil: 'Ich will ...' klinkt onbeleefd bij het bestellen, en mannelijk 'der Cappuccino' moet 'einen' zijn in de accusatief!"
              },
              npcReact: "Haha, kein Stress! Einen Cappuccino mit Hafermilch mache ich dir trotzdem gern."
            }
          ]
        },
        {
          npc: "Möchtest du auch etwas zu essen? Unsere Brezeln sind gerade frisch aus dem Ofen!",
          npcTrans: {
            "zh-TW": "你也想吃點什麼嗎？我們的德國結麵包（Brezel）剛剛新鮮出爐喔！",
            en: "Would you like something to eat too? Our pretzels are fresh out of the oven!",
            es: "¿Te apetece también algo de comer? ¡Nuestros pretzels acaban de salir del horno!",
            nl: "Wil je er ook iets bij eten? Onze Brezeln komen net vers uit de oven!"
          },
          goal: {
            "zh-TW": "加點一個塗奶油的德國結麵包（Butterbrezel）。",
            en: "Add a fresh pretzel with butter.",
            es: "Añade un pretzel recién hecho con mantequilla.",
            nl: "Bestel er een verse Brezel met boter bij."
          },
          options: [
            {
              text: "Ja! Ich nehme ein Brezel mit Butter.",
              trans: {
                "zh-TW": "好！我要一個（冠詞錯誤）奶油結麵包。",
                en: "Yes! I’ll take a (wrong gender) pretzel with butter.",
                es: "¡Sí! Tomo un (género incorrecto) pretzel con mantequilla.",
                nl: "Ja! Ik neem een (fout geslacht) Brezel met boter."
              },
              tier: "trap",
              feedback: {
                "zh-TW": "冠詞陷阱！「Brezel」是陰性名詞（die Brezel），所以一定要說「eine Brezel」（或直接說 eine Butterbrezel），不是 ein Brezel！",
                en: "Gender trap! 'die Brezel' is feminine in German, so it must be 'eine Brezel' (or 'eine Butterbrezel'), never 'ein Brezel'!",
                es: "¡Trampa de género! «die Brezel» es femenino en alemán, así que debe ser «eine Brezel», nunca «ein Brezel».",
                nl: "Geslachtsvalkuil: 'die Brezel' is vrouwelijk, dus het is altijd 'eine Brezel' (of 'eine Butterbrezel'), nooit 'ein Brezel'!"
              },
              npcReact: "Gern, eine frische Butterbrezel packe ich dir direkt dazu!"
            },
            {
              text: "Oh ja, sehr gern! Ich nehme noch eine Brezel mit Butter, bitte.",
              trans: {
                "zh-TW": "好啊，太棒了！請再給我一個奶油結麵包，謝謝。",
                en: "Oh yes, gladly! I’ll also take a pretzel with butter, please.",
                es: "¡Oh, sí, con mucho gusto! Me llevo también un pretzel con mantequilla, por favor.",
                nl: "O ja, heel graag! Ik neem er ook nog een Brezel met boter bij, alstublieft."
              },
              tier: "best",
              feedback: {
                "zh-TW": "非常道地！「Ich nehme noch eine Brezel ...」搭配「sehr gern」既熱情又自然，陰性冠詞 eine 也完全正確。",
                en: "Super natural! 'Ich nehme noch eine Brezel mit Butter, bitte' with 'sehr gern' sounds warm and completely authentic.",
                es: "¡Muy natural! «Ich nehme noch eine Brezel mit Butter, bitte» junto con «sehr gern» suena cálido y totalmente auténtico.",
                nl: "Heel natuurlijk! 'Ich nehme noch eine Brezel mit Butter, bitte' met 'sehr gern' klinkt vriendelijk en helemaal Duits."
              },
              npcReact: "Super Wahl, die ist noch richtig knusprig!"
            },
            {
              text: "Ja, eine Brezel mit Butter auch.",
              trans: {
                "zh-TW": "好，也要一個奶油結麵包。",
                en: "Yes, a pretzel with butter too.",
                es: "Sí, un pretzel con mantequilla también.",
                nl: "Ja, ook een Brezel met boter."
              },
              tier: "ok",
              feedback: {
                "zh-TW": "冠詞「eine Brezel」用對了！如果加上完整動詞「Ich nehme noch ...」會聽起來更有禮貌流暢。",
                en: "Correct gender ('eine Brezel')! Adding a verb like 'Ich nehme noch eine Brezel mit Butter, bitte' makes it flow much more politely.",
                es: "El género («eine Brezel») es correcto, pero añadir «Ich nehme noch ...» y «bitte» suena más fluido y cortés.",
                nl: "Juist geslacht ('eine Brezel')! Met een werkwoord zoals 'Ich nehme noch...' en 'bitte' klinkt het nog prettiger."
              },
              npcReact: "Alles klar, eine Butterbrezel kommt auch dazu!"
            }
          ]
        },
        {
          npc: "Möchtest du das hier essen oder zum Mitnehmen?",
          npcTrans: {
            "zh-TW": "請問要在這裡內用，還是要外帶呢？",
            en: "Would you like to have that here or to go?",
            es: "¿Lo quieres para tomar aquí o para llevar?",
            nl: "Wil je het hier opeten of om mee te nemen?"
          },
          goal: {
            "zh-TW": "告訴店員你要外帶，因為你正趕著去上德語課。",
            en: "Tell the barista you want it to go because you’re heading to German class.",
            es: "Dile al barista que es para llevar porque vas camino de tu clase de alemán.",
            nl: "Zeg dat je het wilt meenemen omdat je naar je Duitse les gaat."
          },
          options: [
            {
              text: "Zum Mitnehmen, ich gehe Deutschkurs.",
              trans: {
                "zh-TW": "外帶，我去德語課。",
                en: "To go, I go German class.",
                es: "Para llevar, voy clase alemán.",
                nl: "Om mee te nemen, ik ga Duitse les."
              },
              tier: "ok",
              feedback: {
                "zh-TW": "「Zum Mitnehmen」答得很好！不過「去上德語課」需要介系詞「zum」（Ich gehe gleich zum Deutschkurs）。",
                en: "'Zum Mitnehmen' is right! Just remember the preposition for going to class: 'zum Deutschkurs'.",
                es: "«Zum Mitnehmen» está perfecto, pero ir a clase necesita la preposición «zum»: «zum Deutschkurs».",
                nl: "'Zum Mitnehmen' klopt! Vergeet alleen het voorzetsel niet: 'ich gehe zum Deutschkurs'."
              },
              npcReact: "Verstehe! Dann packe ich dir alles gut ein. Viel Spaß im Kurs!"
            },
            {
              text: "Zu mitnehmen, bitte! Ich bin nicht hier essen.",
              trans: {
                "zh-TW": "（文法錯誤）外帶，謝謝！我不是在這裡吃。",
                en: "(Grammar error) To take along, please! I am not here eat.",
                es: "(Error gramatical) Para llevar, por favor. No estoy comer aquí.",
                nl: "(Grammaticafout) Om mee te nemen! Ik ben niet hier eten."
              },
              tier: "trap",
              feedback: {
                "zh-TW": "注意固定片語！「外帶」一律是「zum Mitnehmen」（zu + dem + 名詞化動詞大寫），而且德語沒有英文的「I am eating」進行式結構！",
                en: "Watch the fixed phrase! 'To go' is always 'zum Mitnehmen' (zu + dem + capitalized verb-noun), and German never uses 'ich bin essen' for progressive!",
                es: "¡Ojo con la frase fija! «Para llevar» es siempre «zum Mitnehmen» (con mayúscula), y el alemán no usa «ich bin essen» como gerundio.",
                nl: "Let op: 'meenemen' als vaste uitdrukking is altijd 'zum Mitnehmen' (met hoofdletter), en in het Duits zeg je niet 'ich bin essen'!"
              },
              npcReact: "Ah, zum Mitnehmen also! Kein Problem, ich gebe dir eine Tüte."
            },
            {
              text: "Zum Mitnehmen, bitte — ich gehe gleich zum Deutschkurs.",
              trans: {
                "zh-TW": "請幫我外帶，謝謝——我待會兒要去上德語課。",
                en: "To go, please — I’m heading to my German class right now.",
                es: "Para llevar, por favor; voy enseguida a mi clase de alemán.",
                nl: "Om mee te nemen, alstublieft — ik ga zo meteen naar mijn Duitse les."
              },
              tier: "best",
              feedback: {
                "zh-TW": "超順暢！「Zum Mitnehmen, bitte」加上「zum Deutschkurs」，兩個「zum」用得無懈可擊！",
                en: "Smooth and accurate! Both 'Zum Mitnehmen' and 'zum Deutschkurs' are spot-on everyday Berlin German.",
                es: "¡Impecable! Tanto «Zum Mitnehmen» como «zum Deutschkurs» suenan totalmente naturales.",
                nl: "Vloeiend en foutloos! Zowel 'Zum Mitnehmen' als 'zum Deutschkurs' kloppen helemaal."
              },
              npcReact: "Perfekt, ich packe dir die Brezel in eine Papiertüte. Viel Erfolg im Kurs!"
            }
          ]
        },
        {
          npc: "Hier sind dein Cappuccino und die Brezel! Dein Freund hat eben noch einen Espresso bestellt. Möchtet ihr schon bezahlen?",
          npcTrans: {
            "zh-TW": "這是你的卡布奇諾和結麵包！你的朋友剛剛還點了一杯濃縮咖啡。你們現在就要結帳了嗎？",
            en: "Here are your cappuccino and pretzel! Your friend also just ordered an espresso. Would you like to pay now?",
            es: "¡Aquí tienes tu capuchino y el pretzel! Tu amigo acaba de pedir un expreso. ¿Queréis pagar ya?",
            nl: "Hier zijn je cappuccino en de Brezel! Je vriend bestelde net ook nog een espresso. Willen jullie al afrekenen?"
          },
          goal: {
            "zh-TW": "禮貌地表示現在就要結帳。",
            en: "Politely say that you would like to pay now.",
            es: "Di educadamente que queréis pagar ahora.",
            nl: "Zeg beleefd dat jullie nu graag willen afrekenen."
          },
          options: [
            {
              text: "Ja, gern! Wir möchten bitte bezahlen.",
              trans: {
                "zh-TW": "好的，麻煩了！我們想結帳，謝謝。",
                en: "Yes, please! We’d like to pay, please.",
                es: "¡Sí, por favor! Quisiéramos pagar, por favor.",
                nl: "Ja, graag! We willen graag afrekenen, alstublieft."
              },
              tier: "best",
              feedback: {
                "zh-TW": "滿分禮貌！「Wir möchten bitte bezahlen」（或 zahlen）是德國餐廳與咖啡館最標準的結帳請求。",
                en: "Textbook politeness! 'Wir möchten bitte bezahlen' (or 'zahlen') is the go-to phrase across Germany.",
                es: "¡Educación perfecta! «Wir möchten bitte bezahlen» (o «zahlen») es la frase estándar en toda Alemania.",
                nl: "Perfect beleefd! 'Wir möchten bitte bezahlen' (of 'zahlen') is de standaardzin in heel Duitsland."
              },
              npcReact: "Sehr gern! Kommt sofort."
            },
            {
              text: "Ja, wir wollen bezahlen die Rechnung jetzt.",
              trans: {
                "zh-TW": "好，我們要現在付那個帳單。（語序錯誤）",
                en: "Yes, we want to pay the bill now. (Word-order error)",
                es: "Sí, queremos pagar la cuenta ahora. (Error de orden)",
                nl: "Ja, wij willen betalen de rekening nu. (Woordvolgordefout)"
              },
              tier: "trap",
              feedback: {
                "zh-TW": "動詞框（Satzklammer）陷阱！有情態動詞「wollen / möchten」時，原形動詞「bezahlen」必須放到句子最後面：「Wir möchten die Rechnung jetzt bezahlen」。",
                en: "Verb-bracket trap! With modal verbs ('wollen/möchten'), the infinitive 'bezahlen' must go to the very END: 'Wir möchten die Rechnung jetzt bezahlen'!",
                es: "¡Trampa del paréntesis verbal! Con verbos modales, el infinitivo «bezahlen» va al FINAL: «Wir möchten die Rechnung jetzt bezahlen».",
                nl: "Werkwoordtang-valkuil! Bij 'wollen/möchten' moet de infinitief 'bezahlen' helemaal achteraan: 'Wir möchten die Rechnung jetzt bezahlen'."
              },
              npcReact: "Klar, kein Problem — ich rechne das kurz zusammen."
            },
            {
              text: "Ja, bezahlen bitte.",
              trans: {
                "zh-TW": "好，請結帳。",
                en: "Yes, pay please.",
                es: "Sí, pagar por favor.",
                nl: "Ja, betalen alstublieft."
              },
              tier: "ok",
              feedback: {
                "zh-TW": "簡短清楚，對方完全聽得懂；加上主詞與「möchten」（Wir möchten bitte bezahlen）會更溫和有禮。",
                en: "Short and clear! Adding a subject and 'möchten' ('Wir möchten bitte bezahlen') sounds warmer and more polished.",
                es: "Corto y claro; añadir «Wir möchten bitte bezahlen» suena más amable y natural.",
                nl: "Kort en duidelijk; met 'Wir möchten bitte bezahlen' klinkt het wat warmer."
              },
              npcReact: "Alles klar, mache ich sofort!"
            }
          ]
        },
        {
          npc: "Zahlt ihr zusammen oder getrennt?",
          npcTrans: {
            "zh-TW": "請問你們要一起付（zusammen）還是分開付（getrennt）？",
            en: "Are you paying together or separately?",
            es: "¿Pagáis juntos o por separado?",
            nl: "Betalen jullie samen of apart?"
          },
          goal: {
            "zh-TW": "告訴店員你們要一起付，並詢問可不可以刷卡。",
            en: "Tell the barista you’re paying together and ask if you can pay by card.",
            es: "Dile que pagáis juntos y pregunta si se puede pagar con tarjeta.",
            nl: "Zeg dat jullie samen betalen en vraag of je met pinpas kunt betalen."
          },
          options: [
            {
              text: "Zusammen. Mit Karte?",
              trans: {
                "zh-TW": "一起付。可以刷卡嗎？",
                en: "Together. By card?",
                es: "Juntos. ¿Con tarjeta?",
                nl: "Samen. Met pin?"
              },
              tier: "ok",
              feedback: {
                "zh-TW": "在忙碌的柏林咖啡館這樣說沒問題！不過完整問一句「Kann ich mit Karte zahlen?」更顯得你的德語從容有禮。",
                en: "Works fine in a busy café! Saying the full question 'Kann ich mit Karte zahlen?' sounds much smoother and friendlier.",
                es: "Funciona en una cafetería con prisa, pero formular «Kann ich mit Karte zahlen?» suena mucho más fluido y cortés.",
                nl: "Werkt prima bij drukte, maar de volledige vraag 'Kann ich mit Karte zahlen?' klinkt veel verzorgder."
              },
              npcReact: "Ja, zusammen geht klar — Karte nehmen wir ab 5 Euro!"
            },
            {
              text: "Zusammen, bitte! Kann ich mit Karte zahlen?",
              trans: {
                "zh-TW": "請算在一起，謝謝！我可以刷卡嗎？",
                en: "Together, please! Can I pay by card?",
                es: "¡Juntos, por favor! ¿Puedo pagar con tarjeta?",
                nl: "Samen, alstublieft! Kan ik met mijn kaart betalen?"
              },
              tier: "best",
              feedback: {
                "zh-TW": "超道地！「Zusammen, bitte!」（一起付）與「Kann ich mit Karte zahlen?」（可以刷卡嗎）是德國用餐每天必用的兩大黃金句！",
                en: "Spot on! 'Zusammen, bitte!' (or 'Getrennt, bitte!') plus 'Kann ich mit Karte zahlen?' are two daily German survival essentials.",
                es: "¡Excelente! «Zusammen, bitte!» y «Kann ich mit Karte zahlen?» son dos frases imprescindibles cada día en Alemania.",
                nl: "Helemaal raak! 'Zusammen, bitte!' en 'Kann ich mit Karte zahlen?' zijn twee onmisbare zinnen in Duitsland."
              },
              npcReact: "Na klar, Kartenzahlung geht bei uns problemlos!"
            },
            {
              text: "Ja, getrennt und zusammen, ich bezahle mit der Geld!",
              trans: {
                "zh-TW": "好，分開又一起，我用「那個（錯誤冠詞）」錢付！",
                en: "Yes, separate and together, I pay with the (wrong article) money!",
                es: "Sí, separado y juntos, pago con el (artículo incorrecto) dinero.",
                nl: "Ja, apart en samen, ik betaal met de (fout lidwoord) geld!"
              },
              tier: "trap",
              feedback: {
                "zh-TW": "小心詞義與冠詞！「getrennt」（分開）和「zusammen」（一起）是相反詞，不能混用；另外刷卡叫「mit Karte」，付現叫「bar」，而 Geld 是中性（das Geld）。",
                en: "Watch the contrast! 'getrennt' (separately) and 'zusammen' (together) are opposites. Say 'mit Karte' for card or 'bar' for cash (and it's 'das Geld')!",
                es: "¡Cuidado! «getrennt» (separado) y «zusammen» (juntos) son opuestos. Para tarjeta di «mit Karte» y para efectivo «bar».",
                nl: "Pas op: 'getrennt' en 'zusammen' zijn tegenstellingen! Zeg 'mit Karte' (pinnen) of 'bar' (contant), en het is 'das Geld'."
              },
              npcReact: "Haha, also alles zusammen auf eine Rechnung, oder? Mit Karte geht natürlich!"
            }
          ]
        },
        {
          npc: "Das macht dann 8,40 Euro zusammen. Einfach hier oben auflegen!",
          npcTrans: {
            "zh-TW": "總共是 8.40 歐元。卡片直接輕貼在上面感應就可以了！",
            en: "That comes to €8.40 altogether. Just tap right here on top!",
            es: "Son 8,40 euros en total. ¡Solo acerca la tarjeta aquí arriba!",
            nl: "Dat is dan €8,40 bij elkaar. Je kunt je pas gewoon hierboven tegenaan houden!"
          },
          goal: {
            "zh-TW": "使用道地的德國湊整數給小費說法（湊成 9 歐元），並向店員親切道別。",
            en: "Round the bill up to €9 as a tip the authentic German way and say a warm goodbye.",
            es: "Redondea la cuenta a 9 € como propina al estilo alemán y despídete con amabilidad.",
            nl: "Rond het bedrag op z'n Duits af naar €9 als fooi en neem vriendelijk afscheid."
          },
          options: [
            {
              text: "Machen Sie bitte 9 Euro! Vielen Dank und einen schönen Tag noch!",
              trans: {
                "zh-TW": "請算 9 歐元就好！非常謝謝你，祝你有美好的一天！",
                en: "Make it €9, please! Thank you very much and have a lovely day!",
                es: "¡Déjelo en 9 euros, por favor! ¡Muchas gracias y que tenga un buen día!",
                nl: "Maakt u er maar 9 euro van! Heel erg bedankt en nog een fijne dag!"
              },
              tier: "best",
              feedback: {
                "zh-TW": "完全像德國在地人！在德國給小費會直接說出含小費的總金額（例如「Machen Sie bitte 9 Euro」或「Mach gern 9 Euro」），店員會在刷卡機直接輸入 9 歐元！",
                en: "100% local! In Germany you state the rounded total INCLUDING tip up front ('Machen Sie bitte 9 Euro' or 'Stimmt so' with cash)—and wishing 'einen schönen Tag noch' seals it warmly!",
                es: "¡100 % local! En Alemania se dice directamente el total redondeado con propina («Machen Sie bitte 9 Euro») antes de pagar.",
                nl: "Helemaal zoals Duitsers het doen! Je noemt het afgeronde eindbedrag inclusief fooi ('Machen Sie bitte 9 Euro') vóór het betalen."
              },
              npcReact: "Oh, vielen lieben Dank! Ich tippe 9 Euro ein. Dir auch einen tollen Tag!"
            },
            {
              text: "9 Euro, bitte. Danke und tschüss!",
              trans: {
                "zh-TW": "9 歐元，謝謝。謝謝，掰掰！",
                en: "9 euros, please. Thanks and bye!",
                es: "9 euros, por favor. ¡Gracias y adiós!",
                nl: "9 euro, alstublieft. Bedankt en doei!"
              },
              tier: "ok",
              feedback: {
                "zh-TW": "德國湊整數給小費的概念完全正確！如果說「Machen Sie bitte 9 Euro」（或對用 du 的年輕店員說「Mach bitte 9 Euro」），語氣會更親切自然。",
                en: "Right tipping habit! Saying 'Machen Sie bitte 9 Euro' (or 'Mach bitte 9 Euro' with 'du') sounds even warmer and more idiomatic.",
                es: "¡Buena costumbre de propina! Decir «Machen Sie bitte 9 Euro» (o «Mach bitte 9 Euro» tuteando) resulta aún más natural.",
                nl: "Goed afgerond! Met 'Machen Sie bitte 9 Euro' (of 'Mach bitte 9 Euro' bij du) klinkt het nog vriendelijker."
              },
              npcReact: "Super, danke dir! Bis zum nächsten Mal!"
            },
            {
              text: "Danke! Hier sind 20 Euro. Danke!",
              trans: {
                "zh-TW": "謝謝！這是 20 歐元。謝謝！（文化地雷：給錢時說 Danke 代表不用找了！）",
                en: "Thanks! Here’s €20. Thanks! (Cultural trap: saying 'Danke' while handing cash means 'Keep ALL the change!')",
                es: "¡Gracias! Aquí tiene 20 €. ¡Gracias! (Trampa cultural: decir «Danke» al dar efectivo significa «¡quédese todo el cambio!»)",
                nl: "Bedankt! Hier is €20. Bedankt! (Culturele valkuil: 'Danke' zeggen bij contant geven betekent 'laat de rest maar zitten'!)"
              },
              tier: "trap",
              feedback: {
                "zh-TW": "德國超經典文化地雷！遞出大鈔時說「Danke」等於說「不用找了（全部當小費）」！想拿找零請說「Bitte schön」或明確講出含小費總額（例如「Machen Sie 9 Euro」）。",
                en: "Classic German cultural trap! Saying 'Danke' while handing over a €20 bill signals 'Keep ALL the change!' Say 'Bitte schön' when handing cash, or state the exact total ('9 Euro, bitte').",
                es: "¡Trampa cultural clásica en Alemania! Decir «Danke» al entregar un billete de 20 € significa «quédese con toda la vuelta». Di «Bitte schön» o el total exacto.",
                nl: "Beroemde Duitse valkuil! Zeg je 'Danke' als je €20 geeft, dan betekent dat 'houd de hele rest maar'! Zeg 'Bitte schön' of noem het exacte eindbedrag."
              },
              npcReact: "Whoa, sicher? 11,60 Euro Trinkgeld ist ein bisschen viel — ich gebe dir lieber Wechselgeld raus!"
            }
          ]
        }
      ],
      keyPhrases: [
        {
          target: "Ich hätte gern einen Kaffee.",
          pron: "/ɪç ˈhɛtə ɡɛʁn ˈaɪ̯nən ˈkafe/",
          meaning: {
            "zh-TW": "請問可以給我一杯咖啡嗎？（最禮貌的點餐句）",
            en: "I would like a coffee, please. (most polite ordering form)",
            es: "Quisiera un café, por favor. (forma más educada de pedir)",
            nl: "Ik zou graag een koffie willen. (beleefdste bestelzin)"
          },
          exampleTarget: "Guten Morgen! Ich hätte gern einen Cappuccino mit Hafermilch.",
          exampleTrans: {
            "zh-TW": "早安！請給我一杯加燕麥奶的卡布奇諾。",
            en: "Good morning! I’d like a cappuccino with oat milk.",
            es: "¡Buenos días! Quisiera un capuchino con leche de avena.",
            nl: "Goedemorgen! Ik zou graag een cappuccino met havermelk willen."
          }
        },
        {
          target: "Zum Mitnehmen, bitte.",
          pron: "/tsʊm ˈmɪtneːmən ˈbɪtə/",
          meaning: {
            "zh-TW": "請幫我外帶。",
            en: "To go / takeaway, please.",
            es: "Para llevar, por favor.",
            nl: "Om mee te nemen, alstublieft."
          },
          exampleTarget: "Die Brezel nehme ich zum Mitnehmen, bitte.",
          exampleTrans: {
            "zh-TW": "這個德式結麵包請幫我外帶，謝謝。",
            en: "I’ll take the pretzel to go, please.",
            es: "Me llevo el pretzel para llevar, por favor.",
            nl: "De Brezel neem ik graag mee, alstublieft."
          }
        },
        {
          target: "Wir möchten bitte bezahlen.",
          pron: "/viːɐ̯ ˈmœçtən ˈbɪtə bəˈtsaːlən/",
          meaning: {
            "zh-TW": "我們想結帳，麻煩了。",
            en: "We would like to pay, please.",
            es: "Quisiéramos pagar, por favor.",
            nl: "We willen graag afrekenen, alstublieft."
          },
          exampleTarget: "Entschuldigung, wir möchten bitte bezahlen!",
          exampleTrans: {
            "zh-TW": "不好意思，我們想要結帳！",
            en: "Excuse me, we’d like to pay, please!",
            es: "Disculpe, ¡quisiéramos pagar, por favor!",
            nl: "Pardon, we willen graag afrekenen!"
          }
        },
        {
          target: "Zusammen oder getrennt?",
          pron: "/tsuˈzamən ˈoːdɐ ɡəˈtʁɛnt/",
          meaning: {
            "zh-TW": "一起付還是分開付？",
            en: "Together or separately?",
            es: "¿Juntos o por separado?",
            nl: "Samen of apart?"
          },
          exampleTarget: "Zahlen wir heute getrennt oder zusammen?",
          exampleTrans: {
            "zh-TW": "我們今天要分開付還是一起付？",
            en: "Are we paying separately or together today?",
            es: "¿Pagamos hoy por separado o juntos?",
            nl: "Betalen we vandaag apart of samen?"
          }
        },
        {
          target: "Kann ich mit Karte zahlen?",
          pron: "/kan ɪç mɪt ˈkaʁtə ˈtsaːlən/",
          meaning: {
            "zh-TW": "請問可以刷卡嗎？",
            en: "Can I pay by card?",
            es: "¿Puedo pagar con tarjeta?",
            nl: "Kan ik met pinpas betalen?"
          },
          exampleTarget: "Entschuldigung, kann ich hier mit Karte zahlen oder nur bar?",
          exampleTrans: {
            "zh-TW": "不好意思，這裡可以刷卡還是只收現金？",
            en: "Excuse me, can I pay by card here or cash only?",
            es: "Disculpe, ¿puedo pagar con tarjeta aquí o solo en efectivo?",
            nl: "Pardon, kan ik hier pinnen of alleen contant betalen?"
          }
        },
        {
          target: "Machen Sie bitte 9 Euro. / Stimmt so!",
          pron: "/ˈmaxən ziː ˈbɪtə nɔʏ̯n ˈɔʏ̯ʁo/",
          meaning: {
            "zh-TW": "請算 9 歐元就好。／不用找了！（德式給小費說法）",
            en: "Make it €9, please. / Keep the change! (German tipping)",
            es: "Déjelo en 9 euros, por favor. / ¡Quédese con el cambio!",
            nl: "Maakt u er maar 9 euro van. / Laat maar zitten! (fooi)"
          },
          exampleTarget: "8,40 Euro? Machen Sie bitte 9 Euro — vielen Dank!",
          exampleTrans: {
            "zh-TW": "8.40 歐元嗎？請算 9 歐元就好——非常謝謝！",
            en: "€8.40? Make it €9, please — thank you very much!",
            es: "¿8,40 euros? Déjelo en 9 euros, por favor; ¡muchas gracias!",
            nl: "€8,40? Maakt u er maar 9 euro van — heel erg bedankt!"
          }
        }
      ]
    },
    {
      id: "rp_de_a2_bahn",
      level: "A2",
      icon: "🚆",
      nativeTitle: "Am Hauptbahnhof München",
      title: {
        "zh-TW": "在慕尼黑中央車站",
        en: "At Munich Central Station",
        es: "En la Estación Central de Múnich",
        nl: "Op München Hauptbahnhof"
      },
      setting: {
        "zh-TW": "你在慕尼黑中央車站（München Hbf），準備搭區間快車前往紐倫堡。電子看板突然顯示誤點（Verspätung）且月台變更，你趕緊到德鐵服務台（DB Information）詢問月台、Deutschlandticket 規定與轉車銜接（Anschlusszug）。",
        en: "You’re at Munich Central Station (München Hbf) heading to Nuremberg by regional train. The board suddenly flashes a delay (Verspätung) and platform change, so you ask the DB Information desk about your platform, Deutschlandticket rules, and connecting train (Anschlusszug).",
        es: "Estás en la Estación Central de Múnich (München Hbf) rumbo a Núremberg en tren regional. El panel muestra de pronto retraso (Verspätung) y cambio de vía, así que preguntas en el mostrador de DB por la vía, las normas del Deutschlandticket y el tren de enlace (Anschlusszug).",
        nl: "Je bent op München Hauptbahnhof onderweg naar Neurenberg met de regionale trein. Het bord meldt plots vertraging (Verspätung) en een spoorwijziging, dus je vraagt bij de DB-balie naar het spoor, de regels van het Deutschlandticket en je aansluiting (Anschlusszug)."
      },
      npcName: "Frau Weber",
      npcAvatar: "👩‍✈️",
      npcRole: {
        "zh-TW": "德鐵服務人員",
        en: "DB Information Staff",
        es: "Personal de información de DB",
        nl: "Medewerkster DB-informatiebalie"
      },
      turns: [
        {
          npc: "Guten Tag, DB Information! Wie kann ich Ihnen helfen?",
          npcTrans: {
            "zh-TW": "日安，這裡是德鐵服務台！請問有什麼我可以幫您的？",
            en: "Good day, DB Information! How can I help you?",
            es: "¡Buenos días, información de DB! ¿En qué puedo ayudarle?",
            nl: "Goedendag, DB-informatie! Waarmee kan ik u helpen?"
          },
          goal: {
            "zh-TW": "有禮貌地確認開往紐倫堡的 RE 列車是不是誤點了 25 分鐘。",
            en: "Politely verify whether the RE train to Nuremberg really has a 25-minute delay.",
            es: "Confirma educadamente si el tren RE hacia Núremberg tiene de verdad 25 minutos de retraso.",
            nl: "Vraag beleefd na of de RE naar Neurenberg echt 25 minuten vertraging heeft."
          },
          options: [
            {
              text: "Entschuldigung, der RE nach Nürnberg — 25 Minuten Verspätung?",
              trans: {
                "zh-TW": "不好意思，開往紐倫堡的 RE——誤點 25 分鐘嗎？",
                en: "Excuse me, the RE to Nuremberg — 25 minutes delay?",
                es: "Disculpe, el RE a Núremberg, ¿25 minutos de retraso?",
                nl: "Pardon, de RE naar Neurenberg — 25 minuten vertraging?"
              },
              tier: "ok",
              feedback: {
                "zh-TW": "對方能馬上聽懂你的問題！不過加上動詞「hat」（Hat der RE nach Nürnberg wirklich 25 Minuten Verspätung?）句子會更完整自然。",
                en: "Completely understood right away! Adding the verb 'hat' ('Hat der RE nach Nürnberg wirklich 25 Minuten Verspätung?') makes it a full, polished A2 question.",
                es: "Se entiende al instante, pero añadir el verbo «hat» («Hat der RE nach Nürnberg wirklich 25 Minuten Verspätung?») completa la frase mucho mejor.",
                nl: "Meteen duidelijk, maar met het werkwoord 'hat' ('Hat der RE nach Nürnberg wirklich 25 Minuten Verspätung?') wordt het een nette volledige zin."
              },
              npcReact: "Ja, leider stimmt das — der RE 1 hat aktuell 25 Minuten Verspätung."
            },
            {
              text: "Guten Tag! Entschuldigung, hat der RE nach Nürnberg wirklich 25 Minuten Verspätung?",
              trans: {
                "zh-TW": "日安！不好意思，請問開往紐倫堡的 RE 真的誤點了 25 分鐘嗎？",
                en: "Good day! Excuse me, is the RE to Nuremberg really 25 minutes delayed?",
                es: "¡Buenos días! Disculpe, ¿el RE hacia Núremberg lleva de verdad 25 minutos de retraso?",
                nl: "Goedendag! Pardon, heeft de RE naar Neurenberg echt 25 minuten vertraging?"
              },
              tier: "best",
              feedback: {
                "zh-TW": "完美提問！「Verspätung haben」動詞搭配正確，是非問句把動詞「hat」放第一位，開頭還有親切的問候。",
                en: "Excellent! 'Verspätung haben' is used accurately, the yes/no question fronts 'hat' cleanly, and the polite greeting sets a great tone.",
                es: "¡Excelente! «Verspätung haben» está perfectamente usado, la pregunta empieza por el verbo «hat» y el saludo es muy cortés.",
                nl: "Uitstekend! 'Verspätung haben' klopt helemaal, de ja/nee-vraag begint keurig met 'hat' en de begroeting is netjes."
              },
              npcReact: "Guten Tag! Ja, leider hat der RE 1 wegen einer Signalstörung 25 Minuten Verspätung."
            },
            {
              text: "Hallo! Ist der RE nach Nürnberg 25 Minuten Verspätung?",
              trans: {
                "zh-TW": "哈囉！開往紐倫堡的 RE 「是」25 分鐘誤點嗎？（動詞錯誤）",
                en: "Hello! Is the RE to Nuremberg 25 minutes delay? (Wrong verb)",
                es: "¡Hola! ¿Es el RE a Núremberg 25 minutos retraso? (Verbo incorrecto)",
                nl: "Hallo! Is de RE naar Neurenberg 25 minuten vertraging? (Fout werkwoord)"
              },
              tier: "trap",
              feedback: {
                "zh-TW": "常見錯誤！德語說火車誤點不是用 sein（ist），而是用 haben：「Der Zug HAT Verspätung」（或者用形容詞 verspätet：Der Zug ist verspätet）。",
                en: "Classic verb trap! In German a train HAS a delay ('hat Verspätung'), not 'ist Verspätung' (unless you use the adjective 'verspätet').",
                es: "¡Trampa clásica de verbo! En alemán un tren TIENE retraso («hat Verspätung»), nunca «ist Verspätung».",
                nl: "Klassieke fout: in het Duits HEEFT een trein vertraging ('hat Verspätung'), net als in het Nederlands, nooit 'ist Verspätung'!"
              },
              npcReact: "Ja, genau — der Zug hat leider 25 Minuten Verspätung."
            }
          ]
        },
        {
          npc: "Wegen der Verspätung gibt es heute auch eine Gleisänderung.",
          npcTrans: {
            "zh-TW": "因為這次誤點，今天也有月台變更喔。",
            en: "Because of the delay there is also a platform change today.",
            es: "Debido al retraso, hoy también hay un cambio de vía.",
            nl: "Vanwege de vertraging is er vandaag ook een spoorwijziging."
          },
          goal: {
            "zh-TW": "詢問這班火車今天改從哪一個月台發車。",
            en: "Ask which platform the train is departing from today.",
            es: "Pregunta desde qué vía sale el tren hoy.",
            nl: "Vraag vanaf welk spoor de trein vandaag vertrekt."
          },
          options: [
            {
              text: "Von welchem Gleis fährt der Zug heute ab?",
              trans: {
                "zh-TW": "請問這班火車今天從哪一個月台發車？",
                en: "From which platform is the train departing today?",
                es: "¿Desde qué vía sale el tren hoy?",
                nl: "Vanaf welk spoor vertrekt de trein vandaag?"
              },
              tier: "best",
              feedback: {
                "zh-TW": "文法一百昏！「von」固定接與格（das Gleis → welchem Gleis），而且可分動詞「abfahren」完美拆開把「ab」放在句尾！",
                en: "Flawless A2 grammar! 'von' triggers dative ('welchem Gleis'), and separable verb 'abfahren' cleanly sends 'ab' to the end!",
                es: "¡Gramática A2 impecable! «von» rige dativo («welchem Gleis») y el verbo separable «abfahren» manda «ab» al final.",
                nl: "Foutloze A2-grammatica! 'von' krijgt datief ('welchem Gleis') en scheidbaar 'abfahren' zet 'ab' keurig achteraan."
              },
              npcReact: "Er fährt heute nicht von Gleis 22, sondern von Gleis 14 ab."
            },
            {
              text: "Welches Gleis ist der Zug heute?",
              trans: {
                "zh-TW": "這班車今天是哪個月台？",
                en: "Which platform is the train today?",
                es: "¿Qué vía es el tren hoy?",
                nl: "Welk spoor is de trein vandaag?"
              },
              tier: "ok",
              feedback: {
                "zh-TW": "服務人員能秒懂，但加上「von welchem Gleis」與「fährt ... ab」會道地非常多！",
                en: "Easy to understand, though using 'Von welchem Gleis fährt der Zug heute ab?' sounds much more authentic.",
                es: "Se entiende bien, pero «Von welchem Gleis fährt der Zug heute ab?» suena mucho más auténtico.",
                nl: "Goed te begrijpen, maar 'Von welchem Gleis fährt der Zug heute ab?' klinkt veel natuurlijker."
              },
              npcReact: "Der Zug fährt heute von Gleis 14 ab, nicht von Gleis 22."
            },
            {
              text: "Von welche Gleis abfährt der Zug heute?",
              trans: {
                "zh-TW": "這班火車今天從哪個（格位與可分動詞錯誤）月台發車？",
                en: "From which (wrong case & unsplit verb) platform departs the train today?",
                es: "¿Desde qué vía (caso y verbo separable incorrectos) sale el tren hoy?",
                nl: "Vanaf welk spoor (foute naamval en niet gescheiden werkwoord) vertrekt de trein vandaag?"
              },
              tier: "trap",
              feedback: {
                "zh-TW": "雙重陷阱：「von」後面要接與格（welchem Gleis）；另外「abfahren」在主句中一定要拆開：「fährt ... ab」，絕不能寫成「abfährt」！",
                en: "Double grammar trap! 'von' takes dative ('welchem Gleis'), and separable 'abfahren' MUST split in main clauses: 'fährt ... ab', never 'abfährt'!",
                es: "¡Doble trampa! «von» rige dativo («welchem Gleis») y el verbo separable «abfahren» DEBE separarse en oración principal: «fährt ... ab».",
                nl: "Dubbele valkuil: 'von' vraagt om datief ('welchem Gleis') en 'abfahren' moet in een hoofdzin splitsen: 'fährt ... ab'!"
              },
              npcReact: "Der Zug fährt heute von Gleis 14 ab — merken Sie sich am besten gleich die 14!"
            }
          ]
        },
        {
          npc: "Übrigens fährt in zehn Minuten auch ein ICE direkt nach Nürnberg von Gleis 18.",
          npcTrans: {
            "zh-TW": "順帶一提，十分鐘後第 18 月台也有一班 ICE 直達紐倫堡喔。",
            en: "By the way, an ICE also leaves directly for Nuremberg from platform 18 in ten minutes.",
            es: "Por cierto, en diez minutos también sale un ICE directo a Núremberg desde la vía 18.",
            nl: "Overigens vertrekt er over tien minuten ook een ICE direct naar Neurenberg vanaf spoor 18."
          },
          goal: {
            "zh-TW": "說明自己只有 Deutschlandticket，禮貌詢問這樣能不能改搭那班 ICE。",
            en: "Explain that you only have the Deutschlandticket and ask if you’re allowed to take that ICE.",
            es: "Explica que solo tienes el Deutschlandticket y pregunta si puedes tomar ese ICE.",
            nl: "Leg uit dat je alleen een Deutschlandticket hebt en vraag of je daarmee in die ICE mag."
          },
          options: [
            {
              text: "Super! Ich nehme einfach den ICE mit meinem Deutschlandticket!",
              trans: {
                "zh-TW": "太棒了！那我就拿我的 Deutschlandticket 直接搭那班 ICE！",
                en: "Awesome! I’ll just take the ICE with my Deutschlandticket!",
                es: "¡Genial! ¡Pues tomo el ICE con mi Deutschlandticket!",
                nl: "Super! Dan pak ik gewoon de ICE met mijn Deutschlandticket!"
              },
              tier: "trap",
              feedback: {
                "zh-TW": "荷包警報！Deutschlandticket 原則上只適用區域交通（RE/RB/S-Bahn），就算誤點 25 分鐘也不能直接免費上 ICE，查到會被罰至少 60 歐元！務必先向工作人員確認。",
                en: "Wallet warning! The Deutschlandticket only covers regional transit—boarding an ICE without buying an ICE ticket (or specific DB waiver) risks a €60 fine! Always ask first.",
                es: "¡Alerta de multa! El Deutschlandticket solo cubre trenes regionales; subir a un ICE sin billete válido conlleva una multa mínima de 60 €. Pregunta siempre antes.",
                nl: "Boete-alert! Het Deutschlandticket geldt niet voor de ICE; zomaar instappen kan je een boete van €60 opleveren. Vraag het altijd eerst na!"
              },
              npcReact: "Halt, stopp! Mit dem Deutschlandticket dürfen Sie den ICE leider nicht nutzen — sonst müssen Sie ein neues Ticket kaufen!"
            },
            {
              text: "Ich habe nur das Deutschlandticket. Darf ich damit auch den ICE nehmen?",
              trans: {
                "zh-TW": "我只有德國月票（Deutschlandticket）。請問用這張票也可以搭 ICE 嗎？",
                en: "I only have the Deutschlandticket. Am I allowed to take the ICE with it too?",
                es: "Solo tengo el Deutschlandticket. ¿Puedo tomar también el ICE con él?",
                nl: "Ik heb alleen het Deutschlandticket. Mag ik daarmee ook de ICE nemen?"
              },
              tier: "best",
              feedback: {
                "zh-TW": "問得太聰明又精準！「dürfen」用來詢問規定許可（Darf ich ...?），「damit」指代前一句的月票，完全是模範 A2 句子！",
                en: "Smart and accurate! 'Darf ich ...?' is ideal for asking about official rules, and 'damit' refers neatly back to the Deutschlandticket.",
                es: "¡Muy inteligente y preciso! «Darf ich ...?» es ideal para preguntar por normas oficiales, y «damit» retoma el abono con elegancia.",
                nl: "Slim en correct! 'Darf ich ...?' is perfect voor regels, en 'damit' verwijst mooi terug naar het Deutschlandticket."
              },
              npcReact: "Gut, dass Sie fragen! Nein, das Deutschlandticket gilt nur im Nahverkehr, also leider nicht im ICE."
            },
            {
              text: "Ich habe Deutschlandticket. Ist ICE möglich?",
              trans: {
                "zh-TW": "我有 Deutschlandticket。ICE 可以嗎？",
                en: "I have Deutschlandticket. Is ICE possible?",
                es: "Tengo Deutschlandticket. ¿ICE es posible?",
                nl: "Ik heb Deutschlandticket. Is ICE mogelijk?"
              },
              tier: "ok",
              feedback: {
                "zh-TW": "重點都有問到、避免被罰錢！補上冠詞與「darf ich ... nehmen?」會更自然完整。",
                en: "You asked the right question and avoided a fine! Adding articles and 'Darf ich damit den ICE nehmen?' makes it sound much smoother.",
                es: "¡Hiciste la pregunta clave y evitaste la multa! Añadir los artículos y «Darf ich damit den ICE nehmen?» lo hará sonar más fluido.",
                nl: "Slim dat je het vraagt! Met lidwoorden en 'Darf ich damit den ICE nehmen?' klinkt je Duits nog vloeiender."
              },
              npcReact: "Leider nein, das Deutschlandticket gilt nur für Regionalzüge wie den RE."
            }
          ]
        },
        {
          npc: "Sie bleiben also beim RE 1 auf Gleis 14. Müssen Sie unterwegs noch umsteigen?",
          npcTrans: {
            "zh-TW": "那您還是搭第 14 月台的 RE 1。請問您中途還需要轉車（umsteigen）嗎？",
            en: "So you’ll stick with the RE 1 on platform 14. Do you still need to transfer along the way?",
            es: "Entonces seguirá con el RE 1 en la vía 14. ¿Tiene que hacer transbordo durante el trayecto?",
            nl: "Dan blijft u dus bij de RE 1 op spoor 14. Moet u onderweg nog overstappen?"
          },
          goal: {
            "zh-TW": "告訴對方你要在因戈爾施塔特（Ingolstadt）轉車，擔心趕不上銜接列車（Anschlusszug）。",
            en: "Explain that you have to transfer in Ingolstadt and ask if you’ll still make your connecting train.",
            es: "Explica que tienes que hacer transbordo en Ingolstadt y pregunta si alcanzarás el tren de enlace.",
            nl: "Leg uit dat je in Ingolstadt moet overstappen en vraag of je je aansluitende trein nog haalt."
          },
          options: [
            {
              text: "Ja, ich muss in Ingolstadt umsteigen. Schaffe ich meinen Anschlusszug noch?",
              trans: {
                "zh-TW": "對，我必須在因戈爾施塔特轉車。請問我還趕得上我的銜接列車嗎？",
                en: "Yes, I have to transfer in Ingolstadt. Will I still make my connecting train?",
                es: "Sí, tengo que hacer transbordo en Ingolstadt. ¿Alcanzaré todavía mi tren de enlace?",
                nl: "Ja, ik moet in Ingolstadt overstappen. Haal ik mijn aansluitende trein nog?"
              },
              tier: "best",
              feedback: {
                "zh-TW": "太道地了！德國人搭火車最常用「schaffen」（趕上／做到）搭配「meinen Anschlusszug」（受格），一聽就是老手！",
                en: "Super authentic! 'Schaffe ich meinen Anschlusszug noch?' ('Will I still make my connection?') is the exact sentence Germans use every day.",
                es: "¡Auténtico al 100 %! «Schaffe ich meinen Anschlusszug noch?» es exactamente lo que dicen los alemanes en la estación.",
                nl: "Heel authentiek! 'Schaffe ich meinen Anschlusszug noch?' is precies hoe Duitsers het dagelijks zeggen."
              },
              npcReact: "Ich schaue kurz im System nach ... Hm, das wird leider sehr knapp in Ingolstadt."
            },
            {
              text: "Ja, in Ingolstadt umsteigen. Wartet der Zug für mich?",
              trans: {
                "zh-TW": "對，在因戈爾施塔特轉車。火車會等我嗎？",
                en: "Yes, transfer in Ingolstadt. Does the train wait for me?",
                es: "Sí, transbordo en Ingolstadt. ¿El tren espera por mí?",
                nl: "Ja, overstappen in Ingolstadt. Wacht de trein op mij?"
              },
              tier: "ok",
              feedback: {
                "zh-TW": "意思清楚，不過注意「等待某人」要用「warten AUF + 受格」（auf mich），而不是 für mich；用「Schaffe ich meinen Anschlusszug noch?」更專業！",
                en: "Clear meaning! Just note 'wait for' is 'warten AUF' ('auf mich'), not 'für mich'—and 'Schaffe ich meinen Anschlusszug noch?' sounds super natural.",
                es: "Se entiende bien, pero «esperar a» es «warten AUF» («auf mich»), no «für mich».",
                nl: "Duidelijk, let alleen op: 'wachten op' is 'warten AUF' ('auf mich'), niet 'für mich'."
              },
              npcReact: "Lassen Sie mich kurz nachsehen — bei 25 Minuten Verspätung wird der Anschluss leider knapp."
            },
            {
              text: "Ja, weil ich muss in Ingolstadt umsteigen, mein Anschlusszug ist weg?",
              trans: {
                "zh-TW": "對，因為我必須（weil 語序錯誤）在因戈爾施塔特轉車，我的銜接車跑了嗎？",
                en: "Yes, because I must (weil word-order error) transfer in Ingolstadt, is my connection gone?",
                es: "Sí, porque tengo que (error de orden con weil) hacer transbordo en Ingolstadt, ¿se ha ido mi enlace?",
                nl: "Ja, omdat ik moet (weil-woordvolgordefout) overstappen in Ingolstadt, is mijn aansluiting weg?"
              },
              tier: "trap",
              feedback: {
                "zh-TW": "「weil」語序陷阱！在標準書面與正確德語中，「weil」是從屬連接詞，會把變化動詞推到子句最後：「weil ich in Ingolstadt umsteigen MUSS」。",
                en: "'weil' word-order trap! Remember 'weil' pushes the conjugated verb to the END of the clause: 'weil ich in Ingolstadt umsteigen MUSS'!",
                es: "¡Trampa de orden con «weil»! Recuerda que «weil» envía el verbo conjugado al final: «weil ich in Ingolstadt umsteigen MUSS».",
                nl: "'weil'-valkuil! Na 'weil' gaat het vervoegde werkwoord naar het einde: 'weil ich in Ingolstadt umsteigen MUSS'."
              },
              npcReact: "Ich prüfe das sofort für Sie — leider sieht es für den Anschluss knapp aus."
            }
          ]
        },
        {
          npc: "Wahrscheinlich verpassen Sie diesen Anschluss. Aber keine Sorge, es gibt eine gute Alternative!",
          npcTrans: {
            "zh-TW": "您很可能趕不上那班銜接列車。不過別擔心，有一個不錯的替代方案！",
            en: "You will probably miss that connection. Don’t worry though, there’s a good alternative!",
            es: "Probablemente perderá ese enlace. ¡Pero no se preocupe, hay una buena alternativa!",
            nl: "Waarschijnlijk mist u die aansluiting. Maar geen zorgen, er is een goed alternatief!"
          },
          goal: {
            "zh-TW": "詢問下一班替代列車幾點發車，以及需不需要再另外買票。",
            en: "Ask when the next alternative train leaves and whether you need a new ticket.",
            es: "Pregunta a qué hora sale el siguiente tren alternativo y si necesitas comprar otro billete.",
            nl: "Vraag hoe laat de volgende trein vertrekt en of je een nieuw kaartje nodig hebt."
          },
          options: [
            {
              text: "Wann fährt der nächste Zug, und brauche ich ein neues Ticket?",
              trans: {
                "zh-TW": "請問下一班火車什麼時候發車，而且我需要買新票嗎？",
                en: "When does the next train leave, and do I need a new ticket?",
                es: "¿Cuándo sale el próximo tren y necesito un billete nuevo?",
                nl: "Wanneer vertrekt de volgende trein, en heb ik een nieuw kaartje nodig?"
              },
              tier: "best",
              feedback: {
                "zh-TW": "清楚俐落！「der nächste Zug」（主格）和「ein neues Ticket」（中性受格）的形容詞詞尾全對，問題直擊重點。",
                en: "Crisp and accurate! Both adjective endings ('der nächste Zug' and 'ein neues Ticket') are spot on, and you ask both key details cleanly.",
                es: "¡Claro y preciso! Las terminaciones («der nächste Zug» y «ein neues Ticket») son exactas.",
                nl: "Helder en foutloos! Zowel 'der nächste Zug' als 'ein neues Ticket' zijn grammaticaal helemaal goed."
              },
              npcReact: "Der nächste Regionalzug fährt 30 Minuten später, und Ihr Deutschlandticket gilt natürlich weiter!"
            },
            {
              text: "Wann kommt die nächste Zug und muss ich bezahlen neu?",
              trans: {
                "zh-TW": "下一班（冠詞錯誤）火車什麼時候來，還有我必須重新付嗎？",
                en: "When comes the (wrong gender) next train and must I pay new?",
                es: "¿Cuándo viene la (género incorrecto) próximo tren y debo pagar nuevo?",
                nl: "Wanneer komt de (fout geslacht) volgende trein en moet ik opnieuw betalen?"
              },
              tier: "trap",
              feedback: {
                "zh-TW": "注意名詞性別！「Zug」是陽性名詞（der Zug → der nächste Zug），不是陰性 die Zug；而且要說「ein neues Ticket kaufen / brauchen」。",
                en: "Watch the gender! 'der Zug' is masculine ('der nächste Zug', never 'die nächste Zug'), and say 'brauche ich ein neues Ticket?' for buying a new ticket.",
                es: "¡Ojo con el género! «der Zug» es masculino («der nächste Zug», no «die Zug»), y para billete nuevo di «brauche ich ein neues Ticket?».",
                nl: "Let op het geslacht: 'der Zug' is mannelijk ('der nächste Zug', niet 'die Zug'), en zeg 'brauche ich ein neues Ticket?'."
              },
              npcReact: "Der nächste Zug fährt eine halbe Stunde später, und mit dem Deutschlandticket müssen Sie nichts neu zahlen!"
            },
            {
              text: "Wann fährt der nächste Zug? Ist mein Ticket noch gültig?",
              trans: {
                "zh-TW": "下一班車幾點開？我的票還有效嗎？",
                en: "When does the next train leave? Is my ticket still valid?",
                es: "¿A qué hora sale el próximo tren? ¿Sigue siendo válido mi billete?",
                nl: "Hoe laat vertrekt de volgende trein? Is mijn ticket nog geldig?"
              },
              tier: "ok",
              feedback: {
                "zh-TW": "文法完全正確，「gültig」（有效的）用得很棒！也可以加上「brauche ich ein neues Ticket?」確認無需補票。",
                en: "Grammatically correct and great use of 'gültig' (valid)! Smoothly combining both clauses with 'und' makes your spoken German flow even better.",
                es: "¡Gramaticalmente correcto y gran uso de «gültig» (válido)! Unir ambas preguntas con «und» lo hace aún más fluido.",
                nl: "Grammaticaal helemaal goed en mooi gebruik van 'gültig'! Met 'und' erbij vloeit het gesprek nog natuurlijker."
              },
              npcReact: "In einer halben Stunde in Ingolstadt — und ja, Ihr Deutschlandticket bleibt natürlich gültig!"
            }
          ]
        },
        {
          npc: "Ich drucke Ihnen die neue Verbindung kurz aus. Gehen Sie einfach geradeaus bis zu Gleis 14. Gute Fahrt!",
          npcTrans: {
            "zh-TW": "我幫您把新的轉車時刻印出來。您只要直走就到第 14 月台了。祝您旅途愉快！",
            en: "I’ll quickly print out the new connection for you. Just walk straight ahead to platform 14. Have a good trip!",
            es: "Le imprimo enseguida la nueva conexión. Siga todo recto hasta la vía 14. ¡Buen viaje!",
            nl: "Ik print de nieuwe verbinding even voor u uit. Loop gewoon rechtdoor naar spoor 14. Goede reis!"
          },
          goal: {
            "zh-TW": "以正確的敬稱（Sie）誠摯感謝 Frau Weber 並道別。",
            en: "Warmly thank Frau Weber using the proper formal register (Sie) and say goodbye.",
            es: "Agradece calurosamente a Frau Weber usando el trato formal (Sie) y despídete.",
            nl: "Bedank Frau Weber hartelijk met de juiste beleefdheidsvorm (Sie) en neem afscheid."
          },
          options: [
            {
              text: "Danke dir, Frau Weber! Tschüssi!",
              trans: {
                "zh-TW": "謝謝「你（du）」，韋伯女士！掰掰囉！",
                en: "Thanks to you (informal 'dir'), Frau Weber! Bye-bye!",
                es: "¡Gracias a ti (informal), Frau Weber! ¡Chaito!",
                nl: "Dank je wel (informeel 'dir'), Frau Weber! Doei!"
              },
              tier: "trap",
              feedback: {
                "zh-TW": "稱謂地雷！前面雙方全程使用敬稱「Sie」，而且你叫了「Frau Weber」，卻突然冒出平稱「dir」和超口語「Tschüssi」！對服務人員請保持一致使用「Ihnen / Ihre Hilfe」與「Auf Wiedersehen」。",
                en: "Register trap! Mixing formal 'Frau Weber' with informal 'dir' and cutesy 'Tschüssi' clashes awkwardly—stick to 'Vielen Dank für Ihre Hilfe' and 'Auf Wiedersehen!'",
                es: "¡Trampa de registro! Mezclar «Frau Weber» con el informal «dir» y «Tschüssi» choca mucho: mantén «Ihre Hilfe» y «Auf Wiedersehen».",
                nl: "Aanspreekvalkuil! 'Frau Weber' combineren met informeel 'dir' en 'Tschüssi' botst: blijf consequent bij 'Ihre Hilfe' en 'Auf Wiedersehen'."
              },
              npcReact: "Gern geschehen! Auf Wiedersehen und gute Reise!"
            },
            {
              text: "Danke für die Hilfe! Auf Wiedersehen!",
              trans: {
                "zh-TW": "謝謝幫忙！再見！",
                en: "Thanks for the help! Goodbye!",
                es: "¡Gracias por la ayuda! ¡Adiós!",
                nl: "Bedankt voor de hulp! Tot ziens!"
              },
              tier: "ok",
              feedback: {
                "zh-TW": "有禮貌且得體！如果加上「Vielen Dank für Ihre Hilfe」並祝對方工作愉快，會更顯得親切大方。",
                en: "Polite and appropriate! Upgrading to 'Vielen Dank für Ihre Hilfe' adds extra warmth.",
                es: "Educado y adecuado; decir «Vielen Dank für Ihre Hilfe» añade un toque aún más cálido.",
                nl: "Netjes en gepast! 'Vielen Dank für Ihre Hilfe' klinkt net nog wat warmer."
              },
              npcReact: "Sehr gern! Eine angenehme Weiterfahrt nach Nürnberg!"
            },
            {
              text: "Vielen Dank für Ihre Hilfe, Frau Weber! Auf Wiedersehen und noch einen schönen Tag!",
              trans: {
                "zh-TW": "非常感謝您的協助，韋伯女士！再見，祝您今天愉快！",
                en: "Thank you very much for your help, Frau Weber! Goodbye and have a lovely rest of your day!",
                es: "¡Muchas gracias por su ayuda, Frau Weber! ¡Adiós y que tenga un buen día!",
                nl: "Heel erg bedankt voor uw hulp, Frau Weber! Tot ziens en nog een fijne dag!"
              },
              tier: "best",
              feedback: {
                "zh-TW": "滿分禮儀！敬稱「Ihre Hilfe」（大寫 I）與「Auf Wiedersehen」前後一致，還自然送上祝福，德國服務人員聽了一定笑開懷。",
                en: "Impeccable politeness! Formal 'Ihre Hilfe', 'Auf Wiedersehen', and 'noch einen schönen Tag' keep the register consistent and warm.",
                es: "¡Cortesía impecable! «Ihre Hilfe», «Auf Wiedersehen» y «noch einen schönen Tag» mantienen un tono cálido y coherente.",
                nl: "Onberispelijk beleefd! Formeel 'Ihre Hilfe', 'Auf Wiedersehen' en een vriendelijke wens sluiten perfect aan."
              },
              npcReact: "Herzlichen Dank, das wünsche ich Ihnen auch! Gute Fahrt!"
            }
          ]
        }
      ],
      keyPhrases: [
        {
          target: "Der Zug hat 25 Minuten Verspätung.",
          pron: "/deːɐ̯ tsuːk hat ˈfʏnfʊntˌtsvantsɪç miˈnuːtən fɛɐ̯ˈʃpɛːtʊŋ/",
          meaning: {
            "zh-TW": "這班火車誤點了 25 分鐘。",
            en: "The train is 25 minutes delayed.",
            es: "El tren lleva 25 minutos de retraso.",
            nl: "De trein heeft 25 minuten vertraging."
          },
          exampleTarget: "Entschuldigung, hat der RE nach Nürnberg wirklich 25 Minuten Verspätung?",
          exampleTrans: {
            "zh-TW": "不好意思，開往紐倫堡的 RE 真的誤點了 25 分鐘嗎？",
            en: "Excuse me, is the RE to Nuremberg really 25 minutes late?",
            es: "Disculpe, ¿el RE a Núremberg lleva de verdad 25 minutos de retraso?",
            nl: "Pardon, heeft de RE naar Neurenberg echt 25 minuten vertraging?"
          }
        },
        {
          target: "Von welchem Gleis fährt der Zug ab?",
          pron: "/fɔn ˈvɛlçəm ɡlaɪ̯s fɛːɐ̯t deːɐ̯ tsuːk ap/",
          meaning: {
            "zh-TW": "這班火車從哪一個月台發車？",
            en: "Which platform does the train depart from?",
            es: "¿Desde qué vía sale el tren?",
            nl: "Vanaf welk spoor vertrekt de trein?"
          },
          exampleTarget: "Von welchem Gleis fährt der Regionalexpress heute ab?",
          exampleTrans: {
            "zh-TW": "區間快車今天從哪一個月台發車？",
            en: "Which platform does the regional express depart from today?",
            es: "¿Desde qué vía sale hoy el tren regional exprés?",
            nl: "Vanaf welk spoor vertrekt de Regionalexpress vandaag?"
          }
        },
        {
          target: "Ich muss in Ingolstadt umsteigen.",
          pron: "/ɪç mʊs ɪn ˈɪŋɡɔlʃtat ˈʊmˌʃtaɪ̯ɡən/",
          meaning: {
            "zh-TW": "我必須在因戈爾施塔特轉車。",
            en: "I have to transfer in Ingolstadt.",
            es: "Tengo que hacer transbordo en Ingolstadt.",
            nl: "Ik moet in Ingolstadt overstappen."
          },
          exampleTarget: "Muss ich auf dem Weg nach Nürnberg einmal umsteigen?",
          exampleTrans: {
            "zh-TW": "我去紐倫堡的路上必須轉一次車嗎？",
            en: "Do I have to change trains once on the way to Nuremberg?",
            es: "¿Tengo que cambiar de tren una vez camino a Núremberg?",
            nl: "Moet ik onderweg naar Neurenberg één keer overstappen?"
          }
        },
        {
          target: "Schaffe ich meinen Anschlusszug noch?",
          pron: "/ˈʃafə ɪç ˈmaɪ̯nən ˈanʃlʊsˌtsuːk nɔx/",
          meaning: {
            "zh-TW": "我還趕得上我的銜接列車嗎？",
            en: "Will I still make my connecting train?",
            es: "¿Alcanzaré todavía mi tren de enlace?",
            nl: "Haal ik mijn aansluitende trein nog?"
          },
          exampleTarget: "Mein Zug ist spät — schaffe ich meinen Anschlusszug noch?",
          exampleTrans: {
            "zh-TW": "我的火車誤點了——我還趕得上銜接列車嗎？",
            en: "My train is late—will I still catch my connecting train?",
            es: "Mi tren va con retraso; ¿llegaré a tiempo a mi tren de enlace?",
            nl: "Mijn trein is te laat — haal ik mijn aansluitende trein nog?"
          }
        },
        {
          target: "Gilt das Deutschlandticket hier?",
          pron: "/ɡɪlt das ˈdɔʏ̯tʃlantˌtɪkət hiːɐ̯/",
          meaning: {
            "zh-TW": "德國月票在這裡適用／有效嗎？",
            en: "Is the Deutschlandticket valid here?",
            es: "¿Es válido aquí el Deutschlandticket?",
            nl: "Is het Deutschlandticket hier geldig?"
          },
          exampleTarget: "Entschuldigung, gilt das Deutschlandticket auch in diesem Zug?",
          exampleTrans: {
            "zh-TW": "不好意思，德國月票在這班車上也適用嗎？",
            en: "Excuse me, is the Deutschlandticket valid on this train too?",
            es: "Disculpe, ¿el Deutschlandticket sirve también en este tren?",
            nl: "Pardon, geldt het Deutschlandticket ook in deze trein?"
          }
        },
        {
          target: "Vielen Dank für Ihre Hilfe!",
          pron: "/ˈfiːlən daŋk fyːɐ̯ ˈiːʁə ˈhɪlfə/",
          meaning: {
            "zh-TW": "非常感謝您的協助！",
            en: "Thank you very much for your help!",
            es: "¡Muchas gracias por su ayuda!",
            nl: "Heel erg bedankt voor uw hulp!"
          },
          exampleTarget: "Vielen Dank für Ihre Hilfe und noch einen schönen Tag!",
          exampleTrans: {
            "zh-TW": "非常感謝您的協助，祝您今天愉快！",
            en: "Thank you very much for your help and have a lovely day!",
            es: "¡Muchas gracias por su ayuda y que pase un buen día!",
            nl: "Heel erg bedankt voor uw hulp en nog een fijne dag!"
          }
        }
      ]
    },
    {
      id: "rp_de_b1_wg",
      level: "B1",
      icon: "🏠",
      nativeTitle: "WG-Casting & Anmeldung",
      title: {
        "zh-TW": "柏林合租面試與戶籍登記",
        en: "WG-Casting & Anmeldung",
        es: "WG-Casting y empadronamiento (Anmeldung)",
        nl: "WG-Casting & inschrijving (Anmeldung)"
      },
      setting: {
        "zh-TW": "你受邀到柏林一間三人合租公寓（WG）看房兼面試（WG-Casting）。主租客 Jonas 邀請你進廚房喝杯茶，你需要展現好室友特質，同時問清楚暖租（Warmmiete）、押金（Kaution）與入籍登記所需的房東證明（Wohnungsgeberbestätigung）。",
        en: "You’ve been invited to a 3-person WG-Casting in Berlin. Main tenant Jonas welcomes you into the kitchen for tea—make a warm impression while clarifying Warmmiete, deposit (Kaution), and the Wohnungsgeberbestätigung required for Anmeldung.",
        es: "Te han invitado a un WG-Casting en un piso compartido de 3 personas en Berlín. El inquilino principal, Jonas, te invita a un té en la cocina: da una buena impresión mientras aclaras la Warmmiete, la fianza (Kaution) y el certificado del arrendador para el Anmeldung.",
        nl: "Je bent uitgenodigd voor een WG-Casting (hospiteeravond) in een driepersoons WG in Berlijn. Hoofdhuurder Jonas nodigt je uit in de keuken: maak een goede indruk en check Warmmiete, borg (Kaution) en de Wohnungsgeberbestätigung voor je Anmeldung."
      },
      npcName: "Jonas",
      npcAvatar: "🧑‍💻",
      npcRole: {
        "zh-TW": "WG 主租客／未來室友",
        en: "Main Tenant / Future Flatmate",
        es: "Inquilino principal / Futuro compañero",
        nl: "Hoofdhuurder / Toekomstige huisgenoot"
      },
      turns: [
        {
          npc: "Hey, komm rein! Schön, dass es geklappt hat. Erzähl doch erst mal kurz, was dich nach Berlin geführt hat!",
          npcTrans: {
            "zh-TW": "嗨，快進來！很高興你順利來了。先簡單聊聊是什麼把你帶到柏林的吧！",
            en: "Hey, come on in! Glad you could make it. First tell me briefly what brought you to Berlin!",
            es: "¡Hola, pasa! Qué bien que hayas podido venir. Cuéntame primero brevemente qué te ha traído a Berlín.",
            nl: "Hé, kom binnen! Leuk dat het gelukt is. Vertel eerst eens kort wat jou naar Berlijn heeft gebracht!"
          },
          goal: {
            "zh-TW": "親切介紹自己拿打工度假簽證來柏林，想改善德語並找一份咖啡館或設計相關工作。",
            en: "Warmly introduce yourself as a Working Holiday visitor in Berlin eager to improve your German and work locally.",
            es: "Preséntate cordialmente diciendo que estás con visado Working Holiday, quieres mejorar tu alemán y trabajar en Berlín.",
            nl: "Stel je vriendelijk voor met je Working-Holiday-visum en vertel enthousiast over je plannen in Berlijn."
          },
          options: [
            {
              text: "Hi Jonas, danke für die Einladung! Ich bin mit einem Working-Holiday-Visum hier, möchte mein Deutsch verbessern und bald in einem Café arbeiten.",
              trans: {
                "zh-TW": "嗨 Jonas，謝謝你的邀請！我是拿打工度假簽證來這裡的，想精進德語，而且很快會去咖啡館工作。",
                en: "Hi Jonas, thanks for inviting me! I’m here on a Working Holiday visa, want to improve my German, and will soon work in a café.",
                es: "¡Hola Jonas, gracias por la invitación! Estoy aquí con un visado Working Holiday, quiero mejorar mi alemán y pronto trabajaré en una cafetería.",
                nl: "Hoi Jonas, bedankt voor de uitnodiging! Ik ben hier met een Working-Holiday-visum, wil mijn Duits verbeteren en binnenkort in een café werken."
              },
              tier: "best",
              feedback: {
                "zh-TW": "第一印象超棒！道謝自然、介紹具體又有活力，「mit einem Working-Holiday-Visum」（與格）與情態動詞語序都無懈可擊。",
                en: "Fantastic first impression! Grateful, lively, and concrete—both dative 'mit einem Working-Holiday-Visum' and verb structure are spot on.",
                es: "¡Primera impresión fantástica! Agradecido, concreto y con gramática perfecta («mit einem Working-Holiday-Visum»).",
                nl: "Geweldige eerste indruk! Vriendelijk, concreet en grammaticaal helemaal zuiver."
              },
              npcReact: "Cool, das klingt spannend! Und dein Deutsch ist schon echt super."
            },
            {
              text: "Hallo, ich habe Working-Holiday-Visum und suche schnell ein Zimmer.",
              trans: {
                "zh-TW": "你好，我有打工度假簽證，正在趕快找一間房。",
                en: "Hello, I have Working Holiday visa and am quickly looking for a room.",
                es: "Hola, tengo visado Working Holiday y busco rápido una habitación.",
                nl: "Hallo, ik heb Working-Holiday-visum en zoek snel een kamer."
              },
              tier: "ok",
              feedback: {
                "zh-TW": "意思清楚，不過在德國 WG-Casting 裡室友很看重個性與互動，只說「急著找房間」顯得有點功利；多分享一點生活與計畫會加分很多！",
                en: "Clear, though German flatmates want to get to know YOU—not just hear that you urgently need a bed! Sharing a bit about your goals warms up the chat immediately.",
                es: "Claro, pero en un WG-Casting buscan afinidad personal, no solo alguien con prisa por una cama. Contar un poco más sobre ti ayuda muchísimo.",
                nl: "Duidelijk, maar bij een Duitse WG-Casting willen huisgenoten vooral jou leren kennen. Iets meer over jezelf vertellen werkt veel beter!"
              },
              npcReact: "Verstehe, die Suche in Berlin ist echt stressig! Erzähl ruhig noch ein bisschen von dir."
            },
            {
              text: "Guten Tag, Herr Jonas. Ich will nur ein billiges Zimmer und ich spreche nicht gern mit Mitbewohnern.",
              trans: {
                "zh-TW": "日安，Jonas 先生。我只想要便宜房間，而且我不喜歡跟室友說話。",
                en: "Good day, Mr. Jonas. I only want a cheap room and I don’t like talking to flatmates.",
                es: "Buenos días, señor Jonas. Solo quiero una habitación barata y no me gusta hablar con compañeros.",
                nl: "Goedendag, meneer Jonas. Ik wil alleen een goedkope kamer en ik praat niet graag met huisgenoten."
              },
              tier: "trap",
              feedback: {
                "zh-TW": "雙重致命傷！① 絕不能把「Herr」直接加在名字前面（Herr Jonas 不自然，而且 WG 裡大家互稱 du）；② 德國 WG 非常怕「Zweck-WG」的冷漠態度，這樣說幾乎會秒被淘汰！",
                en: "Double dealbreaker! Never pair 'Herr' with a first name (WG flatmates use 'du' right away), and saying you don't want to talk to flatmates is an instant rejection at a social WG-Casting!",
                es: "¡Doble error fatal! Nunca uses «Herr» con el nombre de pila (en una WG todos se tutean), y decir que no quieres hablar con tus compañeros te descarta al instante.",
                nl: "Dubbele misser! 'Herr' voor een voornaam bestaat niet (in een WG zeg je meteen 'du'), en zeggen dat je niet wilt praten met huisgenoten betekent direct een afwijzing!"
              },
              npcReact: "Oh, ähm ... du kannst mich einfach Jonas nennen! Wir suchen allerdings keine reine Zweck-WG."
            }
          ]
        },
        {
          npc: "Uns ist wichtig, dass man sich wohlfühlt. Wir kochen ab und zu zusammen und haben einen festen Putzplan. Wie stellst du dir das WG-Leben vor?",
          npcTrans: {
            "zh-TW": "我們很重視住起來自在舒服。我們偶爾會一起煮飯，也有固定的打掃輪值表（Putzplan）。你想像中的合租生活是什麼樣子呢？",
            en: "It’s important to us that everyone feels comfortable. We cook together now and then and follow a set cleaning rota (Putzplan). How do you picture WG life?",
            es: "Para nosotros es importante sentirse a gusto. Cocinamos juntos de vez en cuando y tenemos un horario fijo de limpieza (Putzplan). ¿Cómo te imaginas la vida en la WG?",
            nl: "Wij vinden het belangrijk dat iedereen zich thuis voelt. We koken af en toe samen en hebben een vast schoonmaakrooster (Putzplan). Hoe zie jij het WG-leven voor je?"
          },
          goal: {
            "zh-TW": "表達你很認同清楚的打掃輪值表，喜歡偶爾一起煮飯聊天，同時也尊重彼此的安靜空間。",
            en: "Say you appreciate a clear cleaning schedule, enjoy cooking together occasionally, and also respect quiet personal time.",
            es: "Expresa que valoras un horario claro de limpieza, disfrutas cocinando juntos de vez en cuando y también respetas el espacio personal.",
            nl: "Zeg dat je een duidelijk schoonmaakrooster fijn vindt, graag af en toe samen kookt en ook elkaars rust respecteert."
          },
          options: [
            {
              text: "Putzplan finde ich gut. Ich koche auch gern und bin ruhig.",
              trans: {
                "zh-TW": "我覺得打掃表很好。我也喜歡煮飯，而且很安靜。",
                en: "I think cleaning rota is good. I also like cooking and am quiet.",
                es: "El plan de limpieza me parece bien. También me gusta cocinar y soy tranquilo.",
                nl: "Schoonmaakrooster vind ik goed. Ik kook ook graag en ben rustig."
              },
              tier: "ok",
              feedback: {
                "zh-TW": "重點都表達到了！若能用「Ein klarer Putzplan klingt super」和「respektiere aber auch ...」把兩面平衡講出來，B1 表現會更出色。",
                en: "Good content! Expanding with a connector like 'aber auch' ('respektiere aber auch ruhige Abende') shows much richer B1 fluency.",
                es: "Buen contenido; unir las ideas con «aber auch» y añadir «Ein klarer Putzplan klingt super» elevará tu nivel a B1.",
                nl: "Prima inhoud! Met een volledige zin en een tegenstelling zoals 'aber auch' klinkt het meteen op echt B1-niveau."
              },
              npcReact: "Das passt gut zu uns — eine gute Mischung aus Gemeinschaft und Ruhe!"
            },
            {
              text: "Ein Putzplan ist mir egal, weil ich habe fast nie Zeit zum Putzen.",
              trans: {
                "zh-TW": "打掃表我無所謂，因為我（weil 語序錯誤）幾乎沒時間打掃。",
                en: "I don’t care about a cleaning rota because I (weil error) almost never have time to clean.",
                es: "El plan de limpieza me da igual porque (error de orden con weil) casi nunca tengo tiempo de limpiar.",
                nl: "Een schoonmaakrooster maakt me niet uit, omdat ik (weil-fout) bijna nooit tijd heb om schoon te maken."
              },
              tier: "trap",
              feedback: {
                "zh-TW": "文法與文化雙雷！①「weil」後面動詞要放句尾（weil ich fast nie Zeit HABE）；② 在德國 WG 說對 Putzplan 無所謂且沒時間打掃，絕對會被列入黑名單！",
                en: "Grammar + WG disaster! 'weil' sends 'habe' to the end ('weil ich fast nie Zeit habe'), and dismissing the Putzplan is the fastest way to lose a German flat-share!",
                es: "¡Desastre gramatical y social! «weil» manda «habe» al final, y despreciar el Putzplan te hace perder la habitación seguro.",
                nl: "Grammatica- én WG-ramp! Na 'weil' staat 'habe' achteraan, en zeggen dat je geen tijd hebt voor het Putzplan kost je gegarandeerd de kamer!"
              },
              npcReact: "Oh, also Sauberkeit in Küche und Bad ist uns ehrlich gesagt schon ziemlich wichtig..."
            },
            {
              text: "Ein klarer Putzplan klingt super! Ich koche sehr gern mal zusammen, respektiere aber auch, wenn jemand einfach seine Ruhe braucht.",
              trans: {
                "zh-TW": "清楚的打掃輪值表聽起來超棒！我很喜歡偶爾一起煮飯，但同時也很尊重大家需要自己安靜休息的時候。",
                en: "A clear cleaning rota sounds great! I really enjoy cooking together sometimes, while also respecting when someone simply needs their peace and quiet.",
                es: "¡Un horario claro de limpieza suena genial! Me encanta cocinar juntos de vez en cuando, pero también respeto cuando alguien necesita tranquilidad.",
                nl: "Een duidelijk schoonmaakrooster klinkt super! Ik kook heel graag af en toe samen, maar respecteer ook wanneer iemand gewoon even rust nodig heeft."
              },
              tier: "best",
              feedback: {
                "zh-TW": "滿分室友回答！「wenn」從屬子句語序完美，而且精準抓到德國 WG 最看重的「溫馨互動 + 尊重界線」黃金平衡！",
                en: "Dream flatmate answer! Your 'wenn'-clause word order is spotless, and you nailed the exact German WG sweet spot: social warmth plus respect for personal boundaries.",
                es: "¡Respuesta de compañero ideal! El orden de la oración con «wenn» es perfecto y das en el clavo con el equilibrio ideal de una WG alemana.",
                nl: "Droomantwoord voor elke WG! De woordvolgorde na 'wenn' is foutloos en je raakt precies de Duitse balans tussen gezelligheid en privacy."
              },
              npcReact: "Genau so sehen wir das auch! Du würdest echt gut zu uns passen."
            }
          ]
        },
        {
          npc: "Kommen wir kurz zu den Zahlen: Das Zimmer kostet 620 Euro Warmmiete im Monat. Hast du noch Fragen zu den Kosten?",
          npcTrans: {
            "zh-TW": "我們簡單聊一下費用：這間房每個月的暖租（Warmmiete）是 620 歐元。關於費用你還有什麼問題嗎？",
            en: "Let’s briefly go over the numbers: the room is €620 Warmmiete per month. Do you have any questions about the costs?",
            es: "Veamos brevemente los números: la habitación cuesta 620 euros de Warmmiete al mes. ¿Tienes alguna duda sobre los gastos?",
            nl: "Laten we kort de kosten bespreken: de kamer kost €620 Warmmiete per maand. Heb je nog vragen over de kosten?"
          },
          goal: {
            "zh-TW": "確認這 620 歐元的暖租裡是否已經包含電費（Strom）、網路（WLAN）與電視廣播費（Rundfunkbeitrag）。",
            en: "Ask whether electricity (Strom), Wi-Fi (WLAN), and the broadcasting fee are already included in the €620 Warmmiete.",
            es: "Pregunta si la electricidad (Strom), el wifi (WLAN) y la tasa audiovisual ya están incluidos en los 620 € de Warmmiete.",
            nl: "Vraag of stroom, wifi (WLAN) en de omroepbijdrage (Rundfunkbeitrag) al bij die €620 Warmmiete inbegrepen zijn."
          },
          options: [
            {
              text: "Sind Strom, WLAN und der Rundfunkbeitrag in der Warmmiete schon enthalten, oder kommen noch Nebenkosten dazu?",
              trans: {
                "zh-TW": "請問電費、無線網路和廣播電視費都已經包含在暖租裡了嗎，還是會有額外的雜費？",
                en: "Are electricity, Wi-Fi, and the broadcasting fee already included in the Warmmiete, or are there extra utility costs on top?",
                es: "¿La luz, el wifi y la tasa audiovisual ya están incluidos en la Warmmiete, o hay gastos adicionales aparte?",
                nl: "Zitten stroom, wifi en de omroepbijdrage al bij de Warmmiete in, of komen er nog extra kosten bij?"
              },
              tier: "best",
              feedback: {
                "zh-TW": "超專業的德國租屋內行問法！「in der Warmmiete enthalten」（包含在暖租內）和「dazukommen」（額外加上）都是道地合約用語，連德國必繳的 Rundfunkbeitrag（ARD/ZDF 費）都問到了！",
                en: "Pro-level German tenant question! 'in der Warmmiete enthalten' and 'dazukommen' are spot-on, and checking the mandatory 'Rundfunkbeitrag' (GEZ) avoids surprise bills!",
                es: "¡Pregunta de inquilino experto! «in der Warmmiete enthalten», «dazukommen» y comprobar el «Rundfunkbeitrag» te ahorran sorpresas.",
                nl: "Superprofessioneel gevraagd! 'in der Warmmiete enthalten', 'dazukommen' en de verplichte 'Rundfunkbeitrag' checken voorkomt verrassingen!"
              },
              npcReact: "Gute Frage! Heizung, Strom und WLAN sind schon drin — nur der Rundfunkbeitrag wird durch drei geteilt, also etwa 6 Euro pro Monat."
            },
            {
              text: "Ist 620 Euro alles inklusive, auch Strom und Internet?",
              trans: {
                "zh-TW": "620 歐元是全包嗎，包含電費跟網路？",
                en: "Is €620 all-inclusive, including electricity and internet?",
                es: "¿Los 620 euros son todo incluido, también luz e internet?",
                nl: "Is €620 all-in, ook stroom en internet?"
              },
              tier: "ok",
              feedback: {
                "zh-TW": "實用又直接！如果改用「Sind Strom und WLAN in der Warmmiete schon enthalten?」，文法（複數動詞 sind）和租屋詞彙都會更上一層樓。",
                en: "Practical and clear! Using 'in der Warmmiete enthalten' with plural verb agreement sounds much more idiomatic at B1.",
                es: "Práctico y claro; usar «in der Warmmiete enthalten» suena mucho más idiomático en nivel B1.",
                nl: "Praktisch en duidelijk; met 'in der Warmmiete enthalten' klinkt je Duits op echt B1-niveau."
              },
              npcReact: "Fast alles: Heizung, Strom und WLAN sind dabei, nur etwa 6 Euro für den Rundfunkbeitrag kommen noch dazu."
            },
            {
              text: "Warum ist die Warmmiete so heiß? Ich will lieber Kaltmiete zahlen ohne Heizung im Winter.",
              trans: {
                "zh-TW": "為什麼「暖租」這麼熱？我比較想付「冷租」，冬天不用暖氣。",
                en: "Why is the Warmmiete so hot? I’d rather pay Kaltmiete without heating in winter.",
                es: "¿Por qué la Warmmiete es tan caliente? Prefiero pagar Kaltmiete sin calefacción en invierno.",
                nl: "Waarom is de Warmmiete zo heet? Ik betaal liever Kaltmiete zonder verwarming in de winter."
              },
              tier: "trap",
              feedback: {
                "zh-TW": "租屋概念大誤會！「Warmmiete」是指包含暖氣與大樓雜費（Nebenkosten）的總租金，並不是讓租客自己挑「付冷租就不要暖氣」——所有租客都必須付 Warmmiete！",
                en: "Big housing misconception! 'Kaltmiete' vs. 'Warmmiete' isn't an optional choice—every tenant pays Kaltmiete PLUS utilities/heating (= Warmmiete)!",
                es: "¡Gran malentendido! No puedes elegir pagar solo «Kaltmiete»: todo inquilino paga el alquiler base más los gastos («Warmmiete»).",
                nl: "Groot misverstand! Je kunt niet kiezen voor alleen 'Kaltmiete': elke huurder betaalt kale huur plus stook- en servicekosten (= Warmmiete)."
              },
              npcReact: "Haha, nein — Warmmiete bedeutet einfach Miete inklusive Nebenkosten und Heizung, die zahlen wir alle zusammen!"
            }
          ]
        },
        {
          npc: "Die Kaution beträgt 900 Euro, und natürlich machen wir einen ordentlichen schriftlichen Untermietvertrag.",
          npcTrans: {
            "zh-TW": "押金（Kaution）是 900 歐元，而且我們當然會簽一份正式的書面轉租合約（Untermietvertrag）。",
            en: "The deposit (Kaution) is €900, and of course we’ll draw up a proper written sublease contract (Untermietvertrag).",
            es: "La fianza (Kaution) es de 900 euros y, por supuesto, haremos un contrato de subarrendamiento por escrito en regla.",
            nl: "De borg (Kaution) bedraagt €900, en natuurlijk maken we een net schriftelijk onderhuurcontract (Untermietvertrag)."
          },
          goal: {
            "zh-TW": "問清楚最關鍵的事：這間房能否在市民局辦理入籍登記（Anmeldung），以及房東會不會提供入住證明（Wohnungsgeberbestätigung）。",
            en: "Ask the crucial question: is official Anmeldung possible, and will you receive a Wohnungsgeberbestätigung?",
            es: "Haz la pregunta decisiva: si es posible el Anmeldung oficial y si recibirás la Wohnungsgeberbestätigung.",
            nl: "Stel de cruciale vraag: is officiële Anmeldung mogelijk en krijg je een Wohnungsgeberbestätigung?"
          },
          options: [
            {
              text: "Kann ich mich einfach heimlich anmelden, ohne dass die Vermieterin davon erfährt?",
              trans: {
                "zh-TW": "我可以偷偷去登記地址，不讓房東太太知道嗎？",
                en: "Can I just register secretly without the landlady finding out?",
                es: "¿Puedo empadronarme a escondidas sin que se entere la casera?",
                nl: "Kan ik me gewoon stiekem inschrijven zonder dat de verhuurster het merkt?"
              },
              tier: "trap",
              feedback: {
                "zh-TW": "法規與誠信地雷！在德國辦理 Anmeldung 依法必須檢附房東或主租客簽署的「Wohnungsgeberbestätigung」，根本不能偷偷登記，而且這樣問會讓對方懷疑你的誠信！",
                en: "Legal & trust trap! In Germany you legally NEED a signed 'Wohnungsgeberbestätigung' to register at the Bürgeramt—you cannot register secretly, and asking this destroys trust!",
                es: "¡Trampa legal y de confianza! En Alemania es obligatorio presentar la «Wohnungsgeberbestätigung» firmada; no se puede hacer en secreto.",
                nl: "Wettelijke én vertrouwensvalkuil! Voor Anmeldung is een ondertekende 'Wohnungsgeberbestätigung' wettelijk verplicht; stiekem inschrijven kan niet."
              },
              npcReact: "Nein, das geht gar nicht — für die Anmeldung brauchst du ja offiziell die Wohnungsgeberbestätigung! Aber bei uns ist alles legal."
            },
            {
              text: "Ist Anmeldung hier möglich? Ich brauche das Papier für Bürgeramt.",
              trans: {
                "zh-TW": "這裡可以做 Anmeldung 嗎？我需要給市民局的那張紙。",
                en: "Is Anmeldung possible here? I need the paper for Bürgeramt.",
                es: "¿Es posible el Anmeldung aquí? Necesito el papel para el Bürgeramt.",
                nl: "Is Anmeldung hier mogelijk? Ik heb het papier voor het Bürgeramt nodig."
              },
              tier: "ok",
              feedback: {
                "zh-TW": "你成功守住了最關鍵的底線！記住那份正式文件的名字「Wohnungsgeberbestätigung」，以及「beim Bürgeramt」，下次說出來會讓房東對你刮目相看。",
                en: "You asked the essential question! Learning the exact term 'Wohnungsgeberbestätigung' and 'beim Bürgeramt' will make you sound like a seasoned expat.",
                es: "¡Preguntaste lo más importante! Aprender el término exacto «Wohnungsgeberbestätigung» y «beim Bürgeramt» te dará mucha seguridad.",
                nl: "Je stelt de allerbelangrijkste vraag! Als je ook 'Wohnungsgeberbestätigung' en 'beim Bürgeramt' gebruikt, klink je als een kenner."
              },
              npcReact: "Ja, klar! Unsere Vermieterin ist einverstanden, du bekommst die Wohnungsgeberbestätigung sofort zum Einzug."
            },
            {
              text: "Das beruhigt mich sehr! Ist denn auch eine offizielle Anmeldung beim Bürgeramt möglich, und bekomme ich dafür die Wohnungsgeberbestätigung?",
              trans: {
                "zh-TW": "這讓我放心多了！請問這裡也可以在市民局辦理正式戶籍登記（Anmeldung），並拿到房東入住證明（Wohnungsgeberbestätigung）嗎？",
                en: "That’s very reassuring! Is official registration (Anmeldung) at the Bürgeramt also possible, and will I receive the Wohnungsgeberbestätigung for it?",
                es: "¡Eso me tranquiliza mucho! ¿También es posible el empadronamiento oficial (Anmeldung) en el Bürgeramt y recibiré la Wohnungsgeberbestätigung?",
                nl: "Dat stelt me erg gerust! Is een officiële inschrijving (Anmeldung) bij het Bürgeramt ook mogelijk, en krijg ik daarvoor de Wohnungsgeberbestätigung?"
              },
              tier: "best",
              feedback: {
                "zh-TW": "B1 完美表現！語氣詞「denn」讓提問聽起來自然不逼人，「Wohnungsgeberbestätigung」一字不差，既保護自己權益又不失禮貌！",
                en: "Textbook B1 mastery! The modal particle 'denn' softens the question warmly, and using 'Wohnungsgeberbestätigung' shows you know German bureaucracy inside out.",
                es: "¡Dominio total de B1! La partícula «denn» suaviza la pregunta y usar «Wohnungsgeberbestätigung» demuestra que conoces bien los trámites alemanes.",
                nl: "Perfect B1-niveau! Het partikel 'denn' maakt je vraag vriendelijk en met 'Wohnungsgeberbestätigung' laat je zien dat je de Duitse regels kent."
              },
              npcReact: "Auf jeden Fall! Alles läuft offiziell über die Hausverwaltung, die Wohnungsgeberbestätigung bekommst du direkt bei der Schlüsselübergabe."
            }
          ]
        },
        {
          npc: "Das Zimmer wäre übrigens ab dem ersten nächsten Monats frei. Würde das Einzugsdatum für dich passen?",
          npcTrans: {
            "zh-TW": "對了，這間房下個月一號就可以入住。這個入住日期對你來說方便嗎？",
            en: "By the way, the room would be available from the first of next month. Would that move-in date work for you?",
            es: "Por cierto, la habitación estaría libre a partir del día uno del mes que viene. ¿Te vendría bien esa fecha de entrada?",
            nl: "De kamer is trouwens vanaf de eerste van volgende maand vrij. Zou die verhuisdatum voor jou uitkomen?"
          },
          goal: {
            "zh-TW": "表示下個月一號非常合適，並詢問最晚什麼時候需要匯款押金（但前提是簽約交鑰匙之後）。",
            en: "Confirm the 1st works great and wisely ask when the deposit is due—noting you’d transfer it upon signing the contract.",
            es: "Confirma que el día 1 te va genial y pregunta con prudencia cuándo se paga la fianza tras firmar el contrato.",
            nl: "Bevestig dat de 1e goed uitkomt en vraag verstandig wanneer de borg na het tekenen van het contract overgemaakt wordt."
          },
          options: [
            {
              text: "Ja, der Erste passt perfekt! Wann würde ich die Kaution überweisen — nach der Vertragsunterschrift?",
              trans: {
                "zh-TW": "是的，一號非常適合！請問押金通常是在簽完合約後再匯款嗎？",
                en: "Yes, the first works perfectly! When would I transfer the deposit — after signing the contract?",
                es: "¡Sí, el día uno me viene perfecto! ¿Cuándo transferiría la fianza, tras firmar el contrato?",
                nl: "Ja, de eerste past perfect! Wanneer zou ik de borg overmaken — na het tekenen van het contract?"
              },
              tier: "best",
              feedback: {
                "zh-TW": "安全又聰明！「überweisen」（銀行轉帳）和「nach der Vertragsunterschrift」（簽約後）非常精準——在德國千萬不要還沒簽約看房就先轉帳，這是防詐騙鐵律！",
                en: "Smart and safe! 'überweisen' (wire transfer) and 'nach der Vertragsunterschrift' are spot-on—never pay a deposit before viewing and signing in Germany!",
                es: "¡Inteligente y seguro! «überweisen» y «nach der Vertragsunterschrift» son exactos: nunca pagues fianza antes de firmar.",
                nl: "Slim en veilig! 'überweisen' en 'nach der Vertragsunterschrift' zijn precies goed — betaal in Duitsland nooit borg vóór het tekenen!"
              },
              npcReact: "Klar, erst wenn der Vertrag unterschrieben ist und wir die Schlüssel übergeben — gar kein Stress!"
            },
            {
              text: "Der Erste ist gut! Soll ich dir die 900 Euro jetzt sofort bar ohne Quittung geben?",
              trans: {
                "zh-TW": "一號很好！我要現在立刻直接給你 900 歐元現金、不要收據嗎？",
                en: "The first is good! Should I give you the €900 in cash right now with no receipt?",
                es: "¡El uno está bien! ¿Te doy ahora mismo los 900 € en efectivo y sin recibo?",
                nl: "De eerste is goed! Zal ik je die €900 nu direct contant zonder kwitantie geven?"
              },
              tier: "trap",
              feedback: {
                "zh-TW": "防詐騙大忌！在德國租屋絕對不要在沒有正式書面合約與收據（Quittung）的情況下先付大額現金押金，務必簽約後再匯款或索取收據！",
                en: "Major scam risk! Never hand over cash deposits without a signed contract and written receipt ('Quittung')—even trustworthy flatmates expect a documented bank transfer.",
                es: "¡Gran riesgo de estafa! Nunca entregues fianzas en efectivo sin contrato firmado ni recibo («Quittung»).",
                nl: "Groot oplichtingsrisico! Geef nooit contant borg zonder getekend contract en kwitantie ('Quittung')!"
              },
              npcReact: "Auf keinen Fall! Mach das bitte nie ohne Vertrag und Quittung — bei uns überweist du ganz normal nach der Unterschrift."
            },
            {
              text: "Ja, der Erste passt mir gut. Wann bezahle ich die Kaution?",
              trans: {
                "zh-TW": "好，一號對我很合適。我什麼時候付押金？",
                en: "Yes, the first suits me well. When do I pay the deposit?",
                es: "Sí, el uno me viene bien. ¿Cuándo pago la fianza?",
                nl: "Ja, de eerste komt me goed uit. Wanneer betaal ik de borg?"
              },
              tier: "ok",
              feedback: {
                "zh-TW": "正確流暢！若用「überweisen」（轉帳）並確認是在簽約後付款，語氣會更細緻也更保護自己。",
                en: "Correct and fluent! Using 'überweisen' (transfer) and mentioning 'nach der Vertragsunterschrift' makes it even sharper.",
                es: "Correcto y fluido; usar «überweisen» y confirmar que es tras firmar el contrato suena aún más profesional.",
                nl: "Correct en vloeiend! Met 'überweisen' en 'nach der Vertragsunterschrift' klinkt het nog professioneler."
              },
              npcReact: "Ganz entspannt nach der Vertragsunterschrift per Überweisung!"
            }
          ]
        },
        {
          npc: "Wir haben morgen noch zwei weitere Besichtigungen, und dann bespreche ich mich kurz mit meiner Mitbewohnerin Lena.",
          npcTrans: {
            "zh-TW": "我們明天還有另外兩場看房，接著我會跟我室友 Lena 簡單討論一下。",
            en: "We have two more viewings tomorrow, and then I’ll briefly talk it over with my flatmate Lena.",
            es: "Mañana tenemos dos visitas más y luego lo comentaré brevemente con mi compañera Lena.",
            nl: "We hebben morgen nog twee bezichtigingen en daarna overleg ik even met mijn huisgenote Lena."
          },
          goal: {
            "zh-TW": "感謝 Jonas 撥空聊天，禮貌詢問大概什麼時候會有消息，並表達很期待回覆。",
            en: "Thank Jonas for the pleasant chat, politely ask roughly when they’ll let you know, and express enthusiasm.",
            es: "Agradece a Jonas la charla, pregunta con tacto cuándo avisarán aproximadamente y muestra ilusión.",
            nl: "Bedank Jonas voor het fijne gesprek, vraag beleefd wanneer ze ongeveer iets laten weten en toon enthousiasme."
          },
          options: [
            {
              text: "Okay, danke! Sag mir Bescheid, wenn du weißt.",
              trans: {
                "zh-TW": "好的，謝謝！你知道的時候跟我說。",
                en: "Okay, thanks! Let me know when you know.",
                es: "Vale, gracias. Avísame cuando sepas.",
                nl: "Oké, bedankt! Laat het me weten als je het weet."
              },
              tier: "ok",
              feedback: {
                "zh-TW": "自然友善！「Bescheid sagen / geben」很道地；若補上「Wann gebt ihr ungefähr Bescheid?」並表達感謝今天的愉快聊天，結尾會更加分！",
                en: "Friendly and natural ('Bescheid sagen')! Asking 'Wann gebt ihr ungefähr Bescheid?' and thanking them for the nice chat makes the exit much stronger.",
                es: "Amable y natural («Bescheid sagen»), aunque preguntar «Wann gebt ihr ungefähr Bescheid?» y agradecer la charla deja un cierre mucho mejor.",
                nl: "Vriendelijk en natuurlijk ('Bescheid sagen'), maar met een bedankje voor het gesprek en 'Wann gebt ihr ungefähr Bescheid?' sluit je veel sterker af."
              },
              npcReact: "Mach ich auf jeden Fall! Wir melden uns spätestens übermorgen Abend bei dir."
            },
            {
              text: "Vielen Dank für das nette Gespräch und den Tee! Wann gebt ihr ungefähr Bescheid? Ich würde mich riesig über eine Zusage freuen.",
              trans: {
                "zh-TW": "非常謝謝你愉快的聊天和熱茶！請問你們大概什麼時候會通知結果呢？如果能錄取我真的會超級開心。",
                en: "Thank you so much for the lovely chat and tea! Roughly when will you let me know? I’d be thrilled to hear a yes.",
                es: "¡Muchas gracias por la agradable charla y el té! ¿Cuándo avisaréis aproximadamente? Me haría muchísima ilusión recibir un sí.",
                nl: "Heel erg bedankt voor het fijne gesprek en de thee! Wanneer laten jullie ongeveer iets weten? Ik zou superblij zijn met een positief bericht."
              },
              tier: "best",
              feedback: {
                "zh-TW": "無可挑剔的 B1 收尾！「Bescheid geben」（通知消息）、虛擬式「Ich würde mich riesig über eine Zusage freuen」（若獲錄取我會非常開心）既真誠又完全不給壓力！",
                en: "Flawless B1 closing! 'Bescheid geben' (let know) and Konjunktiv II 'Ich würde mich riesig über eine Zusage freuen' sound warm, polite, and memorable.",
                es: "¡Cierre B1 impecable! «Bescheid geben» y el Konjunktiv II «Ich würde mich riesig über eine Zusage freuen» suenan cálidos y memorables.",
                nl: "Onberispelijk B1-slot! 'Bescheid geben' en Konjunktiv II 'Ich würde mich riesig über eine Zusage freuen' laten een geweldige indruk achter."
              },
              npcReact: "Das freut mich total! Spätestens übermorgen Abend schreiben wir dir — mach’s gut und bis bald!"
            },
            {
              text: "Nein, ihr müsst euch jetzt sofort entscheiden, sonst nehme ich das Zimmer nicht!",
              trans: {
                "zh-TW": "不行，你們現在立刻必須做決定，不然我就不租這間房了！",
                en: "No, you must decide right now, otherwise I won’t take the room!",
                es: "No, tenéis que decidir ahora mismo, ¡si no, no cojo la habitación!",
                nl: "Nee, jullie moeten nu meteen beslissen, anders neem ik de kamer niet!"
              },
              tier: "trap",
              feedback: {
                "zh-TW": "柏林租屋自殺行為！柏林一間好 WG 有上百人搶著要，當場施壓要求「立刻決定」只會瞬間破壞整場好氣氛。",
                en: "Berlin flat-hunt suicide! In a market where every WG has 100+ applicants, pressuring flatmates to decide on the spot instantly ruins all the goodwill you built.",
                es: "¡Suicidio inmobiliario en Berlín! Con más de 100 candidatos por habitación, presionar para que decidan en el acto arruina toda la entrevista.",
                nl: "Zelfmoord op de Berlijnse kamermarkt! Met meer dan 100 gegadigden verpest druk zetten om direct te beslissen meteen de hele sfeer."
              },
              npcReact: "Uff, wir entscheiden immer gemeinsam als WG — dann passt es zwischen uns wohl leider doch nicht."
            }
          ]
        }
      ],
      keyPhrases: [
        {
          target: "Sind Strom und WLAN in der Warmmiete enthalten?",
          pron: "/zɪnt ʃtʁoːm ʊnt ˈveːlaːn ɪn deːɐ̯ ˈvaʁmˌmiːtə ɛntˈhaltən/",
          meaning: {
            "zh-TW": "電費和無線網路都已經包含在暖租裡了嗎？",
            en: "Are electricity and Wi-Fi included in the Warmmiete?",
            es: "¿La electricidad y el wifi están incluidos en la Warmmiete?",
            nl: "Zitten stroom en wifi bij de Warmmiete inbegrepen?"
          },
          exampleTarget: "Sind Heizung, Strom und WLAN in der Warmmiete schon enthalten?",
          exampleTrans: {
            "zh-TW": "暖氣、電費和無線網路都已經包含在暖租裡了嗎？",
            en: "Are heating, electricity, and Wi-Fi already included in the Warmmiete?",
            es: "¿La calefacción, la luz y el wifi ya están incluidos en la Warmmiete?",
            nl: "Zitten verwarming, stroom en wifi al bij de Warmmiete inbegrepen?"
          }
        },
        {
          target: "Ist eine offizielle Anmeldung möglich?",
          pron: "/ɪst ˈaɪ̯nə ɔfiˈtsi̯ɛlə ˈanˌmɛldʊŋ ˈmøːklɪç/",
          meaning: {
            "zh-TW": "這裡可以辦理正式戶籍登記（Anmeldung）嗎？",
            en: "Is official address registration (Anmeldung) possible?",
            es: "¿Es posible el empadronamiento oficial (Anmeldung)?",
            nl: "Is een officiële inschrijving (Anmeldung) mogelijk?"
          },
          exampleTarget: "Mir ist sehr wichtig zu wissen, ob eine Anmeldung beim Bürgeramt möglich ist.",
          exampleTrans: {
            "zh-TW": "對我來說很重要的是確認能否在市民局辦理入籍登記。",
            en: "It’s very important for me to know whether registration at the Bürgeramt is possible.",
            es: "Para mí es muy importante saber si es posible empadronarse en el Bürgeramt.",
            nl: "Het is voor mij heel belangrijk om te weten of inschrijving bij het Bürgeramt mogelijk is."
          }
        },
        {
          target: "die Wohnungsgeberbestätigung",
          pron: "/diː ˈvoːnʊŋsɡeːbɐbəˌʃtɛːtɪɡʊŋ/",
          meaning: {
            "zh-TW": "房東入住證明（去市民局辦 Anmeldung 必帶文件）",
            en: "landlord’s confirmation of residence (required for Anmeldung)",
            es: "certificado del arrendador (obligatorio para el Anmeldung)",
            nl: "verhuurdersverklaring (verplicht voor Anmeldung)"
          },
          exampleTarget: "Bekomme ich die Wohnungsgeberbestätigung direkt zur Schlüsselübergabe?",
          exampleTrans: {
            "zh-TW": "我會在交鑰匙當天直接拿到房東入住證明嗎？",
            en: "Will I receive the landlord confirmation right at the key handover?",
            es: "¿Recibiré el certificado del arrendador en la misma entrega de llaves?",
            nl: "Krijg ik de verhuurdersverklaring direct bij de sleuteloverdracht?"
          }
        },
        {
          target: "Wie hoch ist die Kaution?",
          pron: "/viː hoːx ɪst diː kaʊ̯ˈtsi̯oːn/",
          meaning: {
            "zh-TW": "請問押金是多少？",
            en: "How much is the security deposit?",
            es: "¿A cuánto asciende la fianza?",
            nl: "Hoe hoog is de borg?"
          },
          exampleTarget: "Wie hoch ist die Kaution, und wann überweise ich sie?",
          exampleTrans: {
            "zh-TW": "請問押金是多少，而且我應該什麼時候匯款？",
            en: "How much is the deposit, and when do I transfer it?",
            es: "¿Cuánto es la fianza y cuándo debo transferirla?",
            nl: "Hoe hoog is de borg en wanneer maak ik die over?"
          }
        },
        {
          target: "einen gemeinsamen Putzplan haben",
          pron: "/ˈaɪ̯nən ɡəˈmaɪ̯nzaːmən ˈpʊtsˌplaːn ˈhaːbən/",
          meaning: {
            "zh-TW": "有一份共同的打掃輪值表",
            en: "to have a shared cleaning schedule",
            es: "tener un calendario de limpieza compartido",
            nl: "een gezamenlijk schoonmaakrooster hebben"
          },
          exampleTarget: "Ich finde es super, wenn alle einen gemeinsamen Putzplan haben.",
          exampleTrans: {
            "zh-TW": "我覺得大家一起照著共同的打掃輪值表走很棒。",
            en: "I think it’s great when everyone shares a cleaning schedule.",
            es: "Me parece genial cuando todos siguen un horario de limpieza compartido.",
            nl: "Ik vind het super als iedereen een gezamenlijk schoonmaakrooster heeft."
          }
        },
        {
          target: "Wann gebt ihr ungefähr Bescheid?",
          pron: "/van ɡeːpt iːɐ̯ ˈʊnɡəfɛːɐ̯ bəˈʃaɪ̯t/",
          meaning: {
            "zh-TW": "請問你們大概什麼時候會通知結果？",
            en: "Roughly when will you let me know?",
            es: "¿Cuándo avisaréis aproximadamente?",
            nl: "Wanneer laten jullie ongeveer iets weten?"
          },
          exampleTarget: "Vielen Dank für die Besichtigung! Wann gebt ihr ungefähr Bescheid?",
          exampleTrans: {
            "zh-TW": "非常感謝今天讓我來看房！請問大概什麼時候會有消息？",
            en: "Thank you very much for the viewing! Roughly when will you let me know?",
            es: "¡Muchas gracias por la visita! ¿Cuándo daréis una respuesta aproximadamente?",
            nl: "Heel erg bedankt voor de bezichtiging! Wanneer laten jullie ongeveer iets horen?"
          }
        }
      ]
    },
    {
      id: "rp_de_b2_buero",
      level: "B2",
      icon: "💼",
      nativeTitle: "Direktes Feedback im deutschen Büro",
      title: {
        "zh-TW": "德國辦公室裡的直率回饋",
        en: "Direct Feedback in a German Office",
        es: "Feedback directo en una oficina alemana",
        nl: "Directe feedback op een Duits kantoor"
      },
      setting: {
        "zh-TW": "你剛加入漢堡一間中型行銷公司的專案團隊。今天你需要向團隊主管 Frau Dr. Schneider 確認一份報告的回饋，同時妥善拿捏「Sie 與 du」的切換時機、面對德式不繞彎子的直率批評，以及在下班前優雅守住 Feierabend 界線。",
        en: "You recently joined a mid-sized marketing team in Hamburg. Today you’re reviewing a project report with team lead Frau Dr. Schneider—navigate formal Sie vs. du, handle unfiltered German directness professionally, and maintain healthy Feierabend boundaries.",
        es: "Acabas de incorporarte a un equipo de marketing en Hamburgo. Hoy revisas un informe con tu jefa, Frau Dr. Schneider: maneja el trato de Sie y du, recibe el feedback directo alemán con profesionalidad y protege el límite del Feierabend.",
        nl: "Je bent pas begonnen bij een middelgroot marketingbureau in Hamburg. Vandaag bespreek je een rapport met teamleidster Frau Dr. Schneider: navigeer tussen Sie en du, ga professioneel om met Duitse directheid en bewaak je Feierabend."
      },
      npcName: "Frau Dr. Schneider",
      npcAvatar: "👩‍💼",
      npcRole: {
        "zh-TW": "專案團隊主管",
        en: "Project Team Lead",
        es: "Jefa de equipo de proyectos",
        nl: "Teamleidster projecten"
      },
      turns: [
        {
          npc: "Guten Morgen! Setzen Sie sich doch gern. Sie wollten über Ihren Entwurf für die Kundenpräsentation sprechen?",
          npcTrans: {
            "zh-TW": "早安！請坐吧。您想討論一下您寫的客戶簡報初稿，對嗎？",
            en: "Good morning! Please have a seat. You wanted to go over your draft for the client presentation?",
            es: "¡Buenos días! Siéntese, por favor. ¿Quería comentar su borrador para la presentación al cliente?",
            nl: "Goedemorgen! Gaat u rustig zitten. U wilde uw concept voor de klantpresentatie bespreken?"
          },
          goal: {
            "zh-TW": "以得體的職場敬稱（Sie）開場，禮貌請主管針對報告架構與數據給予回饋。",
            en: "Open in proper formal register (Sie) and invite her feedback on the report’s structure and figures.",
            es: "Abre con trato formal (Sie) e invítala a darte su opinión sobre la estructura y las cifras del informe.",
            nl: "Open in correct formeel Duits (Sie) en vraag beleefd om haar feedback op de structuur en cijfers."
          },
          options: [
            {
              text: "Hey Schneider! Hast du kurz Zeit, dir meine Folien anzugucken?",
              trans: {
                "zh-TW": "嘿 Schneider！你有空快速看一下我的投影片嗎？",
                en: "Hey Schneider! Got a sec to check out my slides?",
                es: "¡Ey, Schneider! ¿Tienes un segundo para echar un ojo a mis diapositivas?",
                nl: "Hé Schneider! Heb je even tijd om mijn slides te bekijken?"
              },
              tier: "trap",
              feedback: {
                "zh-TW": "職場禮儀大紅牌！對方明確使用「Sie」，而且具有博士頭銜（Frau Dr. Schneider），未經對方主動提議就直呼姓氏並用「du」會被視為極度失禮！",
                en: "Major workplace faux pas! She clearly addresses you with 'Sie' and holds a doctorate ('Frau Dr. Schneider')—dropping titles and using 'du' uninvited is considered very disrespectful in traditional German firms!",
                es: "¡Grave error laboral! Ella te trata de «Sie» y tiene doctorado («Frau Dr. Schneider»): tutearla sin invitación y omitir «Frau» resulta muy descortés.",
                nl: "Grote misstap op de Duitse werkvloer! Zij zegt duidelijk 'Sie' en heet 'Frau Dr. Schneider' — ongevraagd tutoyeren en 'Hey Schneider' zeggen geldt als heel onbeleefd!"
              },
              npcReact: "Ähm ... guten Morgen. Bleiben wir fürs Erste bitte beim „Sie“ — schauen wir uns Ihre Unterlagen an."
            },
            {
              text: "Guten Morgen, Frau Dr. Schneider! Vielen Dank für Ihre Zeit. Ich würde mich sehr über Ihre Rückmeldung zur Struktur und den Zahlen freuen.",
              trans: {
                "zh-TW": "早安，施耐德博士！非常感謝您撥冗。我很希望能聽聽您對架構和數據的回饋意見。",
                en: "Good morning, Frau Dr. Schneider! Thank you very much for your time. I’d greatly appreciate your feedback on the structure and figures.",
                es: "¡Buenos días, Frau Dr. Schneider! Muchas gracias por su tiempo. Agradecería mucho su opinión sobre la estructura y las cifras.",
                nl: "Goedemorgen, Frau Dr. Schneider! Hartelijk dank voor uw tijd. Ik zou uw feedback op de structuur en de cijfers erg waarderen."
              },
              tier: "best",
              feedback: {
                "zh-TW": "無懈可擊的 B2 商務開場！正確使用「Frau Dr. Schneider」與虛擬式「Ich würde mich sehr über Ihre Rückmeldung freuen」，專業度拉滿。",
                en: "Impeccable B2 business opening! Using 'Frau Dr. Schneider' and Konjunktiv II 'Ich würde mich sehr über Ihre Rückmeldung freuen' exudes professionalism.",
                es: "¡Inicio profesional B2 impecable! «Frau Dr. Schneider» y el Konjunktiv II «Ich würde mich sehr über Ihre Rückmeldung freuen» transmiten total profesionalidad.",
                nl: "Onberispelijke zakelijke B2-opening! 'Frau Dr. Schneider' en Konjunktiv II 'Ich würde mich sehr über Ihre Rückmeldung freuen' stralen professionaliteit uit."
              },
              npcReact: "Sehr gern! Ich habe mir den Entwurf vorhin schon genau durchgesehen."
            },
            {
              text: "Guten Morgen, Frau Schneider. Danke für die Zeit. Was denken Sie über meinen Bericht?",
              trans: {
                "zh-TW": "早安，施耐德女士。謝謝撥時間。您對我的報告有什麼看法？",
                en: "Good morning, Frau Schneider. Thanks for the time. What do you think about my report?",
                es: "Buenos días, Frau Schneider. Gracias por el tiempo. ¿Qué opina de mi informe?",
                nl: "Goedemorgen, Frau Schneider. Bedankt voor uw tijd. Wat vindt u van mijn rapport?"
              },
              tier: "ok",
              feedback: {
                "zh-TW": "敬稱「Sie」用得很好！不過在德國職場，若對方名片或頭銜上有「Dr.」，正式場合通常會稱呼「Frau Dr. Schneider」，而且「Vielen Dank für Ihre Zeit」比「für die Zeit」更道地。",
                en: "Good use of 'Sie'! In formal German offices it's customary to include the academic title ('Frau Dr. Schneider') until invited otherwise, and say 'für Ihre Zeit'.",
                es: "Buen uso de «Sie», aunque en Alemania conviene incluir «Dr.» («Frau Dr. Schneider») hasta que indiquen lo contrario, y decir «für Ihre Zeit».",
                nl: "Goed gebruik van 'Sie'! In Duitsland noem je in formele situaties meestal ook de titel ('Frau Dr. Schneider') en zeg je 'für Ihre Zeit'."
              },
              npcReact: "Schauen wir direkt rein — ich habe ein paar klare Punkte notiert."
            }
          ]
        },
        {
          npc: "Also ganz offen: Die Zahlen auf Seite vier stimmen nicht mit der Tabelle überein, und der Mittelteil wirkt noch ziemlich unübersichtlich.",
          npcTrans: {
            "zh-TW": "那我就直說了：第四頁的數據跟表格對不起來，而且中間段落看起來還是相當雜亂不清楚。",
            en: "To be completely frank: the figures on page four don’t match the table, and the middle section still looks fairly cluttered.",
            es: "Para ser totalmente franca: las cifras de la página cuatro no coinciden con la tabla y la parte central todavía resulta bastante confusa.",
            nl: "Om heel eerlijk te zijn: de cijfers op pagina vier kloppen niet met de tabel en het middendeel oogt nog behoorlijk onoverzichtelijk."
          },
          goal: {
            "zh-TW": "冷靜且專業地接住這份德式直率回饋，感謝她點出問題並請她確認優先修改重點。",
            en: "Receive the blunt German feedback calmly and professionally—thank her for catching the issues and clarify the top priorities.",
            es: "Recibe el feedback directo alemán con serenidad y profesionalidad: agradécele que lo señalara y aclara qué priorizar.",
            nl: "Vang deze directe Duitse feedback kalm en professioneel op: bedank haar voor de scherpe blik en vraag welke punten prioriteit hebben."
          },
          options: [
            {
              text: "Vielen Dank für die klare Rückmeldung! Gut, dass Ihnen das aufgefallen ist — sollen wir kurz festhalten, welche Punkte ich zuerst überarbeiten sollte?",
              trans: {
                "zh-TW": "非常感謝您清楚明確的回饋！真好您注意到了這一點——我們要不要簡單確認一下，哪些部分我應該最優先修改？",
                en: "Thank you very much for the clear feedback! I’m glad you caught that — shall we briefly note which points I should revise first?",
                es: "¡Muchas gracias por el feedback tan claro! Qué bien que se haya dado cuenta; ¿anotamos brevemente qué puntos debería revisar primero?",
                nl: "Hartelijk dank voor de duidelijke feedback! Goed dat het u opviel — zullen we kort vastleggen welke punten ik als eerste moet aanpassen?"
              },
              tier: "best",
              feedback: {
                "zh-TW": "職場情商與德語雙滿分！在德國面對「sachliche Kritik」（就事論事的批評），最加分的反應就是不玻璃心、不找藉口，立刻切入解決方案（「kurz festhalten」「überarbeiten」）！",
                en: "Peak German workplace poise! Taking factual criticism without defensiveness and steering right to solutions ('festhalten', 'überarbeiten') wins instant respect.",
                es: "¡Aplomo laboral de diez! Aceptar la crítica objetiva sin ponerse a la defensiva y pasar directo a soluciones genera respeto inmediato.",
                nl: "Topreactie! Zakelijke kritiek zonder defensief te worden oppakken en direct naar een oplossing sturen levert direct veel respect op."
              },
              npcReact: "Sehr professionell, danke! Zuerst gleichen wir bitte die Tabelle ab, danach kürzen wir Seite fünf auf drei Kernbotschaften."
            },
            {
              text: "Oh, okay, tut mir leid. Ich korrigiere das.",
              trans: {
                "zh-TW": "喔，好，對不起。我會修改它。",
                en: "Oh, okay, I’m sorry. I’ll correct that.",
                es: "Oh, vale, lo siento. Lo corregiré.",
                nl: "O, oké, het spijt me. Ik pas het aan."
              },
              tier: "ok",
              feedback: {
                "zh-TW": "態度配合不錯，但不需要過度道歉（「tut mir leid」）；主動感謝清楚的回饋並確認修改優先順序，會展現更成熟的專業感。",
                en: "Cooperative, though over-apologizing isn't needed in German feedback culture—thanking her for the clarity and aligning on priorities projects much stronger confidence.",
                es: "Actitud colaboradora, pero no hace falta disculparse de más: agradecer la claridad y fijar prioridades proyecta mucha más seguridad.",
                nl: "Prima medewerking, maar je hoeft je niet overdreven te verontschuldigen; bedanken voor de duidelijkheid en prioriteiten afstemmen klinkt veel sterker."
              },
              npcReact: "Kein Grund zur Entschuldigung — dafür schauen wir ja gemeinsam drüber! Am wichtigsten ist erst mal die Tabelle."
            },
            {
              text: "Warum kritisieren Sie mich so hart? Ich habe den ganzen Tag daran gearbeitet!",
              trans: {
                "zh-TW": "您為什麼要這麼嚴厲地批評我？我一整天都在做這份報告耶！",
                en: "Why are you criticizing me so harshly? I worked on it all day!",
                es: "¿Por qué me critica tan duramente? ¡He trabajado en esto todo el día!",
                nl: "Waarom bekritiseert u mij zo hard? Ik heb hier de hele dag aan gewerkt!"
              },
              tier: "trap",
              feedback: {
                "zh-TW": "文化衝突陷阱！她批評的是「報告的數據和結構」（Sachebene），而不是針對你這個人（Beziehungsebene）。情緒化反問只會讓德國主管覺得難以進行客觀合作。",
                en: "Classic cultural clash! She critiqued the slides (factual level), NOT you personally. Reacting emotionally makes German managers feel objective teamwork is difficult.",
                es: "¡Clásico choque cultural! Criticó las cifras (plano objetivo), no a tu persona. Responder a la defensiva dificulta la colaboración en Alemania.",
                nl: "Typische cultuurbotsting! Zij bekritiseerde de inhoud, niet jou persoonlijk. Emotioneel reageren maakt zakelijk samenwerken in Duitsland lastig."
              },
              npcReact: "Moment — das war überhaupt nicht persönlich gemeint! Es geht mir nur darum, dass die Zahlen beim Kunden stimmen."
            }
          ]
        },
        {
          npc: "Der Kunde erwartet die finale Fassung morgen um 14 Uhr. Schaffen Sie die Überarbeitung bis morgen Vormittag, damit ich noch einmal drüberschauen kann?",
          npcTrans: {
            "zh-TW": "客戶明天下午兩點要拿到最終版。您明天中午前來得及改完，好讓我再最後看過一次嗎？",
            en: "The client expects the final version tomorrow at 2 p.m. Can you finish the revision by tomorrow morning so I can review it once more?",
            es: "El cliente espera la versión final mañana a las 14:00. ¿Podrá terminar la revisión para mañana por la mañana para que vuelva a revisarla?",
            nl: "De klant verwacht de definitieve versie morgen om 14 uur. Lukt de aanpassing voor morgenochtend, zodat ik er nog één keer naar kan kijken?"
          },
          goal: {
            "zh-TW": "務實地答覆進度安排：今天先把數據核對完成，明天上午十一點前交出修訂後的簡報。",
            en: "Give a realistic, structured commitment: fix the figures today and deliver the revised slides by 11 a.m. tomorrow.",
            es: "Da un compromiso realista y estructurado: ajustar hoy las cifras y entregar las diapositivas revisadas mañana antes de las 11:00.",
            nl: "Geef een realistische, duidelijke planning: vandaag de cijfers rechtzetten en morgen vóór 11 uur het herziene concept aanleveren."
          },
          options: [
            {
              text: "Kein Problem, ich bleibe heute einfach bis Mitternacht im Büro und schicke Ihnen alles nachts um zwei!",
              trans: {
                "zh-TW": "沒問題，我今天直接待在辦公室到半夜，凌晨兩點把全部寄給您！",
                en: "No problem, I’ll just stay at the office until midnight and email you everything at 2 a.m.!",
                es: "Sin problema, me quedo hoy en la oficina hasta medianoche y se lo mando todo a las dos de la madrugada.",
                nl: "Geen probleem, ik blijf vandaag gewoon tot middernacht op kantoor en mail u alles om twee uur 's nachts!"
              },
              tier: "trap",
              feedback: {
                "zh-TW": "德國勞動法與文化雙雷！德國《工時法》（Arbeitszeitgesetz）嚴格限制每日工時上限（通常 8–10 小時）與 11 小時休息間隔；說半夜寄信不僅違法，還會被視為不懂時間規劃！",
                en: "German labor-law & culture trap! Germany's Arbeitszeitgesetz strictly caps daily hours and mandates 11 hours of rest—staying until midnight signals poor planning, not dedication!",
                es: "¡Trampa legal y cultural! La ley laboral alemana limita estrictamente las horas diarias y exige 11 horas de descanso; trabajar de madrugada refleja mala organización.",
                nl: "Arbeidswet- én cultuurvalkuil! De Duitse Arbeitszeitgesetz begrenst werktijden streng; midden in de nacht mailen wordt gezien als slechte planning, niet als inzet!"
              },
              npcReact: "Um Himmels willen, bitte nicht! Wir achten hier streng auf das Arbeitszeitgesetz — morgen Vormittag reicht völlig."
            },
            {
              text: "Ja, ich denke, das schaffe ich bis morgen Vormittag.",
              trans: {
                "zh-TW": "好的，我想我明天中午前應該做得完。",
                en: "Yes, I think I can manage that by tomorrow morning.",
                es: "Sí, creo que puedo tenerlo listo para mañana por la mañana.",
                nl: "Ja, ik denk dat ik dat voor morgenochtend wel red."
              },
              tier: "ok",
              feedback: {
                "zh-TW": "可以接受，不過德國職場非常重視「Verlässlichkeit」（明確可靠的時間承諾），少說模糊的「ich denke」，直接給出具體時間點（例如 bis 11 Uhr）會更讓主管放心！",
                en: "Acceptable, though German teams prize 'Verlässlichkeit' (concrete reliability)—swapping vague 'ich denke' for a clear timestamp like 'bis 11 Uhr' builds far more trust.",
                es: "Aceptable, pero en Alemania se valora la precisión («Verlässlichkeit»): dar una hora concreta («bis 11 Uhr») en lugar de un vago «ich denke» genera más confianza.",
                nl: "Prima, maar in Duitsland scoort concrete betrouwbaarheid ('Verlässlichkeit') veel hoger: noem liever een vast tijdstip zoals 'bis 11 Uhr' in plaats van 'ich denke'."
              },
              npcReact: "Prima, planen wir einfach 11 Uhr als Übergabezeitpunkt ein, einverstanden?"
            },
            {
              text: "Das lässt sich gut einrichten: Ich prüfe die Zahlen noch heute Nachmittag und schicke Ihnen die überarbeitete Fassung morgen bis spätestens 11 Uhr.",
              trans: {
                "zh-TW": "這樣安排很順暢：我今天下午先把數據核對完，最晚明天上午十一點前把修訂版寄給您。",
                en: "That’s easy to arrange: I’ll verify the figures this afternoon and send you the revised version tomorrow by 11 a.m. at the latest.",
                es: "Se puede organizar bien: comprobaré las cifras esta misma tarde y le enviaré la versión revisada mañana a las 11:00 como muy tarde.",
                nl: "Dat is goed in te plannen: ik controleer de cijfers vanmiddag nog en stuur u de herziene versie morgen uiterlijk om 11 uur."
              },
              tier: "best",
              feedback: {
                "zh-TW": "超水準 B2 職場表達！「Das lässt sich gut einrichten」（反身被動替代結構）搭配精準時間「bis spätestens 11 Uhr」，完全展現德式可靠專業！",
                en: "Outstanding B2 business German! 'Das lässt sich gut einrichten' (passive substitute) plus 'bis spätestens 11 Uhr' radiates German-style reliability.",
                es: "¡Alemán profesional B2 sobresaliente! «Das lässt sich gut einrichten» y «bis spätestens 11 Uhr» transmiten total fiabilidad.",
                nl: "Uitstekend zakelijk B2-Duits! 'Das lässt sich gut einrichten' met een heldere deadline ('bis spätestens 11 Uhr') straalt Duitse betrouwbaarheid uit."
              },
              npcReact: "Hervorragend — bis 11 Uhr passt mir perfekt, dann habe ich genug Puffer vor dem Kundentermin."
            }
          ]
        },
        {
          npc: "Übrigens, da wir in den nächsten Monaten eng zusammenarbeiten werden: Wollen wir zum „Du“ übergehen? Ich bin Sabine.",
          npcTrans: {
            "zh-TW": "對了，既然我們接下來幾個月會密切合作：我們要不要改用「du」互稱呢？我叫 Sabine。",
            en: "By the way, since we’ll be working closely together over the coming months: shall we switch to 'du'? I’m Sabine.",
            es: "Por cierto, ya que vamos a trabajar estrechamente en los próximos meses: ¿pasamos a tutearnos («du»)? Me llamo Sabine.",
            nl: "Trouwens, nu we de komende maanden nauw gaan samenwerken: zullen we overstappen op 'du'? Ik ben Sabine."
          },
          goal: {
            "zh-TW": "欣然接受主管主動提議的「Du」，立刻自然切換為平稱並稱呼她的名字 Sabine。",
            en: "Warmly accept her offer of 'du', switching smoothly to informal 'du' and using her first name Sabine.",
            es: "Acepta con gusto su propuesta de tuteo, cambiando con naturalidad a «du» y llamándola Sabine.",
            nl: "Accepteer haar aanbod om te tutoyeren hartelijk, schakel direct over op 'du' en noem haar Sabine."
          },
          options: [
            {
              text: "Sehr gern, Sabine! Vielen Dank — das freut mich wirklich sehr.",
              trans: {
                "zh-TW": "非常樂意，Sabine！謝謝妳——我真的非常開心。",
                en: "Gladly, Sabine! Thank you — I’m really happy about that.",
                es: "¡Con mucho gusto, Sabine! Muchas gracias, me alegro muchísimo.",
                nl: "Heel graag, Sabine! Dank je wel — dat vind ik echt heel fijn."
              },
              tier: "best",
              feedback: {
                "zh-TW": "完美接球！當資深主管主動「das Du anbieten」時，大方回應「Sehr gern, Sabine!」並立刻叫她的名字，代表你完全懂這項德國職場里程碑！",
                en: "Smooth acceptance! When a senior German colleague offers 'das Du', replying warmly with their first name ('Sehr gern, Sabine!') marks a genuine trust milestone.",
                es: "¡Aceptación perfecta! Responder cálidamente con su nombre («Sehr gern, Sabine!») cuando ofrece el «du» sella una relación de confianza.",
                nl: "Perfect opgepakt! Warm reageren met haar voornaam ('Sehr gern, Sabine!') bezegelt meteen de nieuwe collegiale vertrouwensband."
              },
              npcReact: "Super, das macht die tägliche Abstimmung gleich viel angenehmer!"
            },
            {
              text: "Oh, danke Frau Sabine! Aber ich sage lieber weiter Sie zu Ihnen.",
              trans: {
                "zh-TW": "喔，謝謝 Sabine 女士！但我還是比較想繼續叫您 Sie。",
                en: "Oh, thanks Frau Sabine! But I’d rather keep calling you Sie.",
                es: "Oh, gracias Frau Sabine. Pero prefiero seguir tratándola de usted (Sie).",
                nl: "O, bedankt Frau Sabine! Maar ik blijf liever 'Sie' tegen u zeggen."
              },
              tier: "trap",
              feedback: {
                "zh-TW": "社交大失誤！在德國，主管主動提出「das Du anbieten」是一種高度信任的肯定；拒絕提議（還加上不存在的「Frau Sabine」）會讓對方覺得非常尷尬或被拒人於千里之外！",
                en: "Social awkwardness alert! Being offered 'das Du' by a German manager is a warm sign of trust—declining it (plus mixing 'Frau' with a first name) feels chilly and rejecting!",
                es: "¡Alerta de incomodidad! Que una jefa alemana ofrezca el «du» es un gran gesto de confianza: rechazarlo (y decir «Frau Sabine») resulta frío e incómodo.",
                nl: "Ongemakkelijke misser! Als een Duitse leidinggevende het 'du' aanbiedt, is dat een blijk van vertrouwen; het afwijzen (en 'Frau Sabine' zeggen) voelt kil aan!"
              },
              npcReact: "Oh, in Ordnung ... natürlich respektiere ich das, wenn Ihnen das „Sie“ lieber ist."
            },
            {
              text: "Ja, okay, danke! Gerne du.",
              trans: {
                "zh-TW": "好，OK，謝謝！樂意用 du。",
                en: "Yes, okay, thanks! Gladly du.",
                es: "Sí, vale, ¡gracias! Con gusto «du».",
                nl: "Ja, oké, bedankt! Graag 'du'."
              },
              tier: "ok",
              feedback: {
                "zh-TW": "答應得沒問題，不過記得馬上說出對方名字「Sabine」並加上「das freut mich sehr」，互動會立刻自然熱絡許多。",
                en: "Fine acceptance! Using her first name right away ('Sehr gern, Sabine! Das freut mich sehr.') makes the transition feel genuinely warm.",
                es: "Aceptación correcta, pero usar su nombre de pila enseguida («Sehr gern, Sabine!») hace la transición mucho más cálida.",
                nl: "Prima geaccepteerd, maar meteen haar voornaam noemen ('Sehr gern, Sabine!') maakt de overgang veel warmer."
              },
              npcReact: "Wunderbar, dann also ab jetzt Sabine!"
            }
          ]
        },
        {
          npc: "Ach, noch eine Kleinigkeit: Es ist zwar schon fünf vor sechs, aber falls dir noch Ideen für den Newsletter nächsten Monat einfallen, könnten wir das ja noch kurz anfangen.",
          npcTrans: {
            "zh-TW": "啊，還有一件小事：雖然已經五點五十五分了，不過如果妳對下個月的電子報有什麼想法，我們或許可以趁現在先稍微開個頭。",
            en: "Oh, one more small thing: I know it’s already five to six, but if you have any ideas for next month’s newsletter, maybe we could quickly get started on it.",
            es: "Ah, una cosita más: aunque ya son las seis menos cinco, si se te ocurren ideas para el boletín del mes que viene podríamos empezarlo brevemente ahora.",
            nl: "O, nog één kleinigheid: het is weliswaar al vijf voor zes, maar als je nog ideeën hebt voor de nieuwsbrief van volgende maand, kunnen we er misschien nog even aan beginnen."
          },
          goal: {
            "zh-TW": "禮貌且堅定地守住下班界線（Feierabend），主動提議明天早上精力充沛時再第一時間討論。",
            en: "Politely and confidently protect your Feierabend boundary by proposing to tackle the newsletter fresh first thing tomorrow.",
            es: "Protege tu límite del Feierabend con tacto y firmeza, proponiendo abordar el boletín mañana a primera hora con la mente fresca.",
            nl: "Bewaak je Feierabend beleefd maar duidelijk door voor te stellen het onderwerp morgenochtend fris als eerste op te pakken."
          },
          options: [
            {
              text: "Ich habe da tatsächlich schon ein paar Ideen — wollen wir die lieber morgen früh direkt als Erstes durchgehen, damit ich heute pünktlich Feierabend machen kann?",
              trans: {
                "zh-TW": "我確實已經有幾個想法了——我們要不要乾脆明天一大早第一個先討論這個，好讓我今天能準時下班呢？",
                en: "I actually do have a few ideas already — shall we go through them first thing tomorrow morning instead, so I can wrap up on time for Feierabend today?",
                es: "De hecho ya tengo varias ideas; ¿las revisamos mejor mañana a primera hora para que hoy pueda terminar puntualmente mi jornada?",
                nl: "Ik heb daar inderdaad al een paar ideeën over — zullen we die liever morgenochtend direct als eerste doornemen, zodat ik vandaag op tijd Feierabend kan maken?"
              },
              tier: "best",
              feedback: {
                "zh-TW": "教科書級的德式界線溝通！先展現積極度（「Ich habe schon ein paar Ideen」），再用「damit」清楚提出明早處理與準時下班，在德國反而會贏得高度尊重！",
                en: "Masterclass in German boundary-setting! Showing initiative ('schon ein paar Ideen') while clearly protecting Feierabend earns deep respect in Germany.",
                es: "¡Clase magistral de límites al estilo alemán! Mostrar iniciativa mientras proteges tu Feierabend con claridad despierta gran respeto.",
                nl: "Schoolvoorbeeld van Duitse grenzen stellen! Initiatief tonen én duidelijk kiezen voor een tijdige Feierabend wordt juist enorm gewaardeerd."
              },
              npcReact: "Absolut recht hast du! Morgen früh um neun mit frischem Kopf ist viel sinnvoller."
            },
            {
              text: "Können wir das morgen machen? Ich muss jetzt nach Hause.",
              trans: {
                "zh-TW": "我們可以明天再做嗎？我現在必須回家了。",
                en: "Can we do that tomorrow? I have to go home now.",
                es: "¿Podemos hacerlo mañana? Tengo que irme a casa ahora.",
                nl: "Kunnen we dat morgen doen? Ik moet nu naar huis."
              },
              tier: "ok",
              feedback: {
                "zh-TW": "清楚直接，在德國完全可以被接受！若再加上正向提案（「morgen früh direkt als Erstes durchgehen」），會更展現專業與團隊感。",
                en: "Direct and totally acceptable in Germany! Pairing it with a proactive slot ('morgen früh direkt als Erstes') elevates it to polished B2 diplomacy.",
                es: "Directo y totalmente aceptable en Alemania; añadir una propuesta concreta para mañana a primera hora lo eleva a un B2 excelente.",
                nl: "Direct en in Duitsland prima geaccepteerd; een concreet voorstel voor morgenochtend maakt het nog diplomatieker."
              },
              npcReact: "Na klar, kein Problem — schieben wir das einfach auf morgen früh!"
            },
            {
              text: "Schreib mir einfach heute Abend um 22 Uhr auf mein privates Handy, ich arbeite gern am späten Abend weiter!",
              trans: {
                "zh-TW": "你今晚十點直接傳訊息到我私人手機就好，我很喜歡深夜繼續工作！",
                en: "Just text my personal phone at 10 p.m. tonight, I love working late into the night!",
                es: "Escríbeme esta noche a las 22:00 a mi móvil personal, ¡me encanta seguir trabajando por la noche!",
                nl: "App me vanavond om 22 uur maar op mijn privételefoon, ik werk graag 's avonds laat door!"
              },
              tier: "trap",
              feedback: {
                "zh-TW": "模糊公私界線地雷！德國職場非常重視公私分明（Trennung von Beruf und Privatleben）與不打擾私人手機，主動要主管深夜聯絡私人號碼反而會讓團隊感到困擾！",
                en: "Work-life boundary trap! German offices strongly protect private phones and evening rest—inviting work texts at 10 p.m. blurs boundaries Germans carefully uphold.",
                es: "¡Trampa de límites laborales! En Alemania se protege mucho el teléfono privado y el descanso nocturno: pedir mensajes de trabajo a las 22:00 resulta fuera de lugar.",
                nl: "Werk-privé-valkuil! In Duitsland wordt het privénummer en de avondrust streng beschermd; voorstellen om om 22 uur te appen past niet in de Duitse werkcultuur."
              },
              npcReact: "Bloß nicht! Um 22 Uhr haben wir beide längst Feierabend — wir sprechen ganz entspannt morgen im Büro darüber."
            }
          ]
        },
        {
          npc: "Dann sind wir für heute bestens aufgestellt! Ich wünsche dir einen schönen Feierabend und bis morgen um neun.",
          npcTrans: {
            "zh-TW": "那我們今天就安排得非常妥當了！祝妳下班愉快，明天九點見。",
            en: "Then we’re all set for today! Have a lovely Feierabend and see you tomorrow at nine.",
            es: "¡Entonces por hoy lo dejamos todo muy bien encaminado! Que disfrutes del Feierabend y hasta mañana a las nueve.",
            nl: "Dan staan we er voor vandaag uitstekend voor! Ik wens je een fijne Feierabend en tot morgen om negen uur."
          },
          goal: {
            "zh-TW": "自然地用「du」向 Sabine 道謝，祝她下班愉快並約明天九點見。",
            en: "Warmly thank Sabine using 'du', wish her a relaxing Feierabend, and confirm seeing her tomorrow at nine.",
            es: "Agradece cordialmente a Sabine usando «du», deséale un feliz Feierabend y confirma para mañana a las nueve.",
            nl: "Bedank Sabine hartelijk met 'du', wens haar een fijne Feierabend en zeg tot morgen om negen uur."
          },
          options: [
            {
              text: "Danke, gleichfalls! Bis morgen!",
              trans: {
                "zh-TW": "謝謝，妳也是！明天見！",
                en: "Thanks, likewise! See you tomorrow!",
                es: "¡Gracias, igualmente! ¡Hasta mañana!",
                nl: "Bedankt, insgelijks! Tot morgen!"
              },
              tier: "ok",
              feedback: {
                "zh-TW": "「gleichfalls」（彼此彼此／你也是）超實用道地！如果順口加上她的名字 Sabine 與感謝今天的建設性討論，結尾就完美無缺了。",
                en: "'gleichfalls' (likewise) is super idiomatic! Adding 'Sabine' and thanking her for the constructive exchange makes the sign-off shine.",
                es: "«gleichfalls» (igualmente) es muy idiomático; añadir «Sabine» y agradecer la charla constructiva redondea el cierre.",
                nl: "'gleichfalls' (insgelijks) is heel idiomatisch! Met 'Sabine' en een bedankje voor het goede gesprek maak je het helemaal af."
              },
              npcReact: "Bis morgen früh — komm gut nach Hause!"
            },
            {
              text: "Vielen Dank, Frau Dr. Schneider! Ich wünsche Ihnen einen schönen Feierabend!",
              trans: {
                "zh-TW": "非常謝謝，施耐德博士！祝您（又切換回 Sie）下班愉快！",
                en: "Thank you very much, Frau Dr. Schneider! I wish you (switched back to Sie!) a lovely Feierabend!",
                es: "¡Muchas gracias, Frau Dr. Schneider! ¡Le deseo (vuelta a Sie) un feliz Feierabend!",
                nl: "Hartelijk dank, Frau Dr. Schneider! Ik wens u (terug naar Sie!) een fijne Feierabend!"
              },
              tier: "trap",
              feedback: {
                "zh-TW": "稱謂切換陷阱！兩分鐘前 Sabine 已經正式提議改用「du」，你也答應了；這時又退回「Frau Dr. Schneider」和「Ihnen」會顯得疏離或不自然。一旦接受「Du」就大方保持用「du」！",
                en: "Register slip! Once you’ve accepted 'das Du' from Sabine, switching back to 'Frau Dr. Schneider' and 'Ihnen' feels awkward and distant—stay confidently with 'du' and 'Sabine'!",
                es: "¡Desliz de registro! Una vez aceptado el «du» de Sabine, volver a «Frau Dr. Schneider» y «Ihnen» resulta extraño y frío: mantén el «du» con naturalidad.",
                nl: "Aanspreekfoutje! Zodra je het 'du' van Sabine hebt aangenomen, voelt terugvallen op 'Frau Dr. Schneider' en 'Ihnen' ongemakkelijk — blijf ontspannen bij 'du'!"
              },
              npcReact: "Haha, denk dran — ab jetzt einfach Sabine und „dir“! Schönen Feierabend!"
            },
            {
              text: "Danke dir für das konstruktive Gespräch, Sabine! Ich wünsche dir auch einen erholsamen Feierabend — bis morgen um neun!",
              trans: {
                "zh-TW": "謝謝妳今天富有建設性的討論，Sabine！也祝妳有個放鬆愉快的下班時光——明天九點見！",
                en: "Thank you for the constructive conversation, Sabine! I wish you a relaxing Feierabend too — see you tomorrow at nine!",
                es: "¡Gracias por la conversación tan constructiva, Sabine! Te deseo también un Feierabend reparador; ¡hasta mañana a las nueve!",
                nl: "Dank je wel voor het constructieve gesprek, Sabine! Ik wens jou ook een ontspannen Feierabend — tot morgen om negen uur!"
              },
              tier: "best",
              feedback: {
                "zh-TW": "滿分 B2 職場收官！自然延續「du / dir」與名字 Sabine，「konstruktives Gespräch」和「erholsamer Feierabend」兩組高階搭配更是錦上添花！",
                en: "A+ B2 workplace finish! Consistent 'dir' + 'Sabine', paired with elevated collocations 'konstruktives Gespräch' and 'erholsamer Feierabend', sounds effortlessly fluent.",
                es: "¡Cierre laboral B2 de sobresaliente! Coherencia perfecta con «dir» y «Sabine», además de combinaciones muy naturales como «konstruktives Gespräch» y «erholsamer Feierabend».",
                nl: "Schitterende B2-afsluiting! Consequent 'dir' en 'Sabine', gecombineerd met sterke woordcombinaties als 'konstruktives Gespräch' en 'erholsamer Feierabend'."
              },
              npcReact: "Danke dir! Erhol dich gut und bis morgen früh!"
            }
          ]
        }
      ],
      keyPhrases: [
        {
          target: "Vielen Dank für die offene Rückmeldung!",
          pron: "/ˈfiːlən daŋk fyːɐ̯ diː ˈɔfənə ˈʁʏkˌmɛldʊŋ/",
          meaning: {
            "zh-TW": "非常感謝這份坦率的回饋！",
            en: "Thank you very much for the candid feedback!",
            es: "¡Muchas gracias por el feedback tan sincero!",
            nl: "Hartelijk dank voor de open feedback!"
          },
          exampleTarget: "Vielen Dank für die offene Rückmeldung — ich arbeite die Punkte direkt ein.",
          exampleTrans: {
            "zh-TW": "非常感謝這份坦率的回饋——我會直接把這些重點修改進去。",
            en: "Thank you for the candid feedback—I’ll incorporate those points right away.",
            es: "Muchas gracias por el feedback sincero; incorporaré esos puntos enseguida.",
            nl: "Hartelijk dank voor de open feedback — ik verwerk de punten meteen."
          }
        },
        {
          target: "Wollen wir zum „Du“ übergehen?",
          pron: "/ˈvɔlən viːɐ̯ tsʊm duː ˈyːbɐˌɡeːən/",
          meaning: {
            "zh-TW": "我們要不要改用「du」互稱呢？",
            en: "Shall we switch to informal 'du'?",
            es: "¿Pasamos a tutearnos («du»)?",
            nl: "Zullen we overstappen op 'du' (tutoyeren)?"
          },
          exampleTarget: "Da wir jetzt im selben Team sind: Wollen wir zum „Du“ übergehen?",
          exampleTrans: {
            "zh-TW": "既然我們現在在同一個團隊：要不要改用「du」互稱呢？",
            en: "Since we’re on the same team now: shall we switch to 'du'?",
            es: "Ya que estamos en el mismo equipo: ¿pasamos al «du»?",
            nl: "Nu we in hetzelfde team zitten: zullen we overstappen op 'du'?"
          }
        },
        {
          target: "Das lässt sich gut einrichten.",
          pron: "/das lɛst zɪç ɡuːt ˈaɪ̯nˌʁɪçtən/",
          meaning: {
            "zh-TW": "這很好安排／可以順利配合。",
            en: "That can easily be arranged.",
            es: "Eso se puede organizar sin problema.",
            nl: "Dat valt goed te regelen / in te plannen."
          },
          exampleTarget: "Bis morgen um 11 Uhr? Ja, das lässt sich gut einrichten.",
          exampleTrans: {
            "zh-TW": "明天十一點前嗎？好的，這很好安排。",
            en: "By 11 a.m. tomorrow? Yes, that can easily be arranged.",
            es: "¿Para mañana a las 11:00? Sí, se puede organizar bien.",
            nl: "Voor morgen 11 uur? Ja, dat valt goed in te plannen."
          }
        },
        {
          target: "pünktlich Feierabend machen",
          pron: "/ˈpʏŋktlɪç ˈfaɪ̯ɐˌaːbənt ˈmaxən/",
          meaning: {
            "zh-TW": "準時下班、結束一天的工作",
            en: "to finish work on time for the day",
            es: "terminar puntualmente la jornada laboral",
            nl: "op tijd stoppen met werken (Feierabend maken)"
          },
          exampleTarget: "Wenn wir das morgen früh besprechen, können heute alle pünktlich Feierabend machen.",
          exampleTrans: {
            "zh-TW": "如果我們明天早上再討論這件事，大家今天就能準時下班了。",
            en: "If we discuss that tomorrow morning, everyone can finish work on time today.",
            es: "Si lo tratamos mañana por la mañana, hoy todos podrán salir a su hora.",
            nl: "Als we dat morgenochtend bespreken, kan iedereen vandaag op tijd Feierabend maken."
          }
        },
        {
          target: "etwas nicht persönlich nehmen",
          pron: "/ˈɛtvas nɪçt pɛɐ̯ˈzøːnlɪç ˈneːmən/",
          meaning: {
            "zh-TW": "不把某件事往心裡去／不當作針對個人",
            en: "not to take something personally",
            es: "no tomarse algo como algo personal",
            nl: "iets niet persoonlijk opvatten"
          },
          exampleTarget: "In Deutschland sollte man sachliche Kritik im Büro nicht persönlich nehmen.",
          exampleTrans: {
            "zh-TW": "在德國辦公室裡，不應該把就事論事的批評往心裡去。",
            en: "In Germany you shouldn’t take factual office criticism personally.",
            es: "En Alemania no conviene tomarse como algo personal las críticas objetivas en la oficina.",
            nl: "In Duitsland moet je zakelijke kritiek op kantoor niet persoonlijk opvatten."
          }
        },
        {
          target: "Ich wünsche dir einen erholsamen Feierabend!",
          pron: "/ɪç ˈvʏnʃə diːɐ̯ ˈaɪ̯nən ɛɐ̯ˈhoːlzaːmən ˈfaɪ̯ɐˌaːbənt/",
          meaning: {
            "zh-TW": "祝你有個放鬆愉快的下班時光！",
            en: "I wish you a relaxing evening off work!",
            es: "¡Te deseo un Feierabend muy reparador!",
            nl: "Ik wens je een ontspannen avond na het werk!"
          },
          exampleTarget: "Danke für das gute Gespräch — ich wünsche dir einen erholsamen Feierabend!",
          exampleTrans: {
            "zh-TW": "謝謝這場很棒的討論——祝你有個放鬆愉快的下班時光！",
            en: "Thanks for the great chat—I wish you a relaxing Feierabend!",
            es: "Gracias por la buena charla; ¡te deseo un Feierabend muy reparador!",
            nl: "Bedankt voor het goede gesprek — ik wens je een ontspannen Feierabend!"
          }
        }
      ]
    }
  ];
})();
