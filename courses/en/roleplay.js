(function () {
  window.CourseRoleplays = window.CourseRoleplays || {};
  window.CourseRoleplays["en"] = [
    {
      id: "rp_en_b1_coffee",
      level: "B1",
      icon: "☕",
      nativeTitle: "Coffee Shop & Small Talk",
      title: {
        "zh-TW": "咖啡店點餐與上班前閒聊",
        en: "Coffee Shop & Small Talk",
        es: "Cafetería y charla informal",
        nl: "Koffiebar & koetjes en kalfjes"
      },
      setting: {
        "zh-TW": "週一早上九點，你在公司轉角的咖啡店排隊買咖啡時巧遇同事 Hannah。趁著早會開始前，自然點餐並輕鬆敘舊。",
        en: "It's 9:00 a.m. on Monday at the corner café near the office. You bump into your colleague Hannah in line and catch up while ordering before stand-up.",
        es: "Es lunes a las 9:00 a. m. en la cafetería de la esquina cerca de la oficina. Te cruzas con tu compañera Hannah en la fila y charlan mientras piden antes de la reunión diaria.",
        nl: "Het is maandagochtend 9:00 uur in het koffietentje op de hoek bij kantoor. Je komt je collega Hannah tegen in de rij en praat bij terwijl jullie bestellen voor de stand-up."
      },
      npcName: "Hannah",
      npcAvatar: "👩‍💼",
      npcRole: {
        "zh-TW": "同事",
        en: "Colleague",
        es: "Compañera",
        nl: "Collega"
      },
      turns: [
        {
          npc: "Hey! Fancy running into you here. Feel like it's been ages since we properly caught up—how was your weekend?",
          npcTrans: {
            "zh-TW": "嗨！真巧在這裡遇到你。感覺我們好久沒好好敘舊了——你週末過得怎麼樣？",
            en: "Hi! What a nice surprise seeing you here. It feels like a long time since we really talked—how did your weekend go?",
            es: "¡Hola! Qué casualidad encontrarte aquí. Siento que hace siglos que no nos ponemos bien al día; ¿qué tal estuvo tu fin de semana?",
            nl: "Hé! Wat toevallig om jou hier tegen te komen. Het voelt alsof het eeuwen geleden is dat we echt hebben bijgepraat—hoe was je weekend?"
          },
          goal: {
            "zh-TW": "親切打招呼、簡短分享週末近況，並自然反問對方。",
            en: "Greet Hannah warmly, share a quick weekend update, and bounce the question back.",
            es: "Saluda con calidez, comenta brevemente tu fin de semana y devuélvele la pregunta.",
            nl: "Begroet Hannah hartelijk, vertel kort over je weekend en stel de vraag terug."
          },
          options: [
            {
              text: "Hi Hannah, good to see you. My weekend was nice and relaxing. How was your weekend?",
              trans: {
                "zh-TW": "嗨 Hannah，很高興見到你。我的週末很不錯又放鬆。你的週末怎麼樣？",
                en: "Friendly and polite, though a little textbook and repetitive with 'weekend'.",
                es: "Hola, Hannah, qué gusto verte. Mi fin de semana fue agradable y relajante. ¿Cómo estuvo tu fin de semana?",
                nl: "Hoi Hannah, leuk je te zien. Mijn weekend was fijn en ontspannend. Hoe was jouw weekend?"
              },
              tier: "ok",
              feedback: {
                "zh-TW": "禮貌又正確，完全可以溝通；不過連用兩次 weekend 略顯制式，口語說 How about yours? 會更自然。",
                en: "Polite and clear, though repeating 'weekend' sounds slightly textbook. 'How about yours?' flows more naturally.",
                es: "Educado y correcto, aunque repetir «fin de semana» suena un poco de libro. «How about yours?» fluye mejor.",
                nl: "Beleefd en duidelijk, maar twee keer 'weekend' klinkt wat schoolboekachtig. 'How about yours?' klinkt vlotter."
              },
              npcReact: "Pretty good, thanks! I actually got out of the city for a bit."
            },
            {
              text: "Hey Hannah! It really has been a while—my weekend was pretty chill, just caught up on some rest. How about yours?",
              trans: {
                "zh-TW": "嗨 Hannah！真的好久不見了——我週末蠻悠閒的，就補補眠休息一下。你呢？",
                en: "Warm, relaxed, and idiomatic: echoes 'catch up' naturally and uses 'How about yours?' smoothly.",
                es: "¡Hola, Hannah! Sí que ha pasado tiempo; mi fin de semana fue bastante tranquilo, solo aproveché para descansar. ¿Y el tuyo?",
                nl: "Hé Hannah! Het is inderdaad lang geleden—mijn weekend was lekker rustig, gewoon wat bijgeslapen. En dat van jou?"
              },
              tier: "best",
              feedback: {
                "zh-TW": "非常道地！pretty chill 和 caught up on some rest 語氣輕鬆自然，用 How about yours? 接話也很流暢。",
                en: "Super natural! 'Pretty chill' and 'caught up on some rest' sound effortless, and 'How about yours?' keeps the conversation flowing.",
                es: "¡Muy natural! «Pretty chill» y «caught up on some rest» suenan fluidos y auténticos, y «How about yours?» mantiene el ritmo.",
                nl: "Heel natuurlijk! 'Pretty chill' en 'caught up on some rest' klinken ontspannen en idiomatisch, en 'How about yours?' houdt het gesprek gaande."
              },
              npcReact: "Ooh, honestly that sounds heavenly! I actually went hiking up north on Saturday."
            },
            {
              text: "Hello Hannah. Yes, we did not meet for a long time. My weekend was boring, I just slept in my house.",
              trans: {
                "zh-TW": "你好 Hannah。是的，我們很久沒見面了。我的週末很無聊，我只在家裡睡覺。",
                en: "Overly stiff phrasing ('we did not meet') and blunt negativity ('boring') without returning the question.",
                es: "Hola, Hannah. Sí, no nos vimos durante mucho tiempo. Mi fin de semana fue aburrido, solo dormí en mi casa.",
                nl: "Hallo Hannah. Ja, wij hebben elkaar lange tijd niet ontmoet. Mijn weekend was saai, ik heb alleen in mijn huis geslapen."
              },
              tier: "trap",
              feedback: {
                "zh-TW": "直譯陷阱！we did not meet 和 in my house 偏中式直譯，加上沒反問對方，容易讓閒聊冷場。",
                en: "Literal translation trap! 'We did not meet' and 'in my house' sound stiff, and saying 'boring' without asking back stalls small talk.",
                es: "¡Trampa literal! «We did not meet» e «in my house» suenan rígidos, y decir «boring» sin devolver la pregunta frena la charla.",
                nl: "Letterlijke vertaalvalkuil! 'We did not meet' en 'in my house' klinken houterig, en zonder tegenvraag valt het gesprek stil."
              },
              npcReact: "Oh, fair enough—sometimes you just need to crash, right? I went for a hike myself."
            }
          ]
        },
        {
          npc: "The trails were gorgeous, though my legs are still feeling it today! Looks like we're up next—what are you going to get?",
          npcTrans: {
            "zh-TW": "步道風景超美，不過我今天腿還在痠！看來換我們了——你打算點什麼？",
            en: "The hiking trails were beautiful, though my legs are still sore today! It's our turn next—what are you ordering?",
            es: "Los senderos estaban preciosos, ¡aunque hoy todavía me duelen las piernas! Parece que nos toca: ¿qué vas a pedir?",
            nl: "De wandelpaden waren prachtig, al voel ik mijn benen vandaag nog steeds! Volgens mij zijn wij aan de beurt—wat ga jij nemen?"
          },
          goal: {
            "zh-TW": "呼應她的健行話題，並用自然的英語咖啡廳點餐方式說出想點的飲料。",
            en: "React briefly to her hike and state your coffee order naturally and politely.",
            es: "Reacciona brevemente a su caminata y pide tu café de forma natural y educada.",
            nl: "Reageer kort op haar wandeling en bestel je koffie op een natuurlijke, beleefde manier."
          },
          options: [
            {
              text: "Give me a medium oat latte with extra espresso. Make it fast, I really need to wake up.",
              trans: {
                "zh-TW": "給我一杯中杯燕麥奶拿鐵加一份濃縮。做快一點，我真的很需要提神。",
                en: "Way too blunt and bossy—'Give me' and 'Make it fast' sound rude to a barista and awkward to a colleague.",
                es: "Dame un latte mediano de avena con espresso extra. Hazlo rápido, de verdad necesito despertarme.",
                nl: "Geef mij een middelgrote haverlatte met extra espresso. Maak het snel, ik moet echt wakker worden."
              },
              tier: "trap",
              feedback: {
                "zh-TW": "語氣陷阱！在英語點餐說 Give me... 或 Make it fast 會顯得非常沒禮貌，對店員應使用 Could I get... 或 I'll have...。",
                en: "Tone trap! Saying 'Give me' or 'Make it fast' sounds rude in English cafés. Use softer phrasing like 'Could I get...' or 'I'll go with...'.",
                es: "¡Trampa de tono! Decir «Give me» o «Make it fast» suena brusco y descortés en inglés. Usa fórmulas suaves como «Could I get...» o «I'll go with...».",
                nl: "Toonvalkuil! 'Give me' en 'Make it fast' klinken erg onbeleefd in het Engels. Gebruik liever 'Could I get...' of 'I'll go with...'."
              },
              npcReact: "Whoa, rough morning! Easy on the barista—I'll grab a flat white too, please."
            },
            {
              text: "That sounds nice. I would like to order a medium latte with oat milk and one extra shot of espresso, please.",
              trans: {
                "zh-TW": "聽起來很棒。我想點一杯中杯燕麥奶拿鐵，再加一份濃縮咖啡，謝謝。",
                en: "Polite and accurate, though slightly long-winded for a busy morning café.",
                es: "Qué bien suena. Me gustaría pedir un latte mediano con leche de avena y un shot extra de espresso, por favor.",
                nl: "Dat klinkt leuk. Ik zou graag een middelgrote latte met havermelk en één extra shot espresso willen bestellen, alstublieft."
              },
              tier: "ok",
              feedback: {
                "zh-TW": "非常有禮貌且正確，但 I would like to order 稍微正式冗長，平常點餐說 I'll go with... 會更俐落道地。",
                en: "Polite and clear, just a touch wordy for a casual coffee run. 'I'll go with...' or 'Could I grab...' sounds more natural.",
                es: "Correcto y amable, aunque algo largo para una cafetería. «I'll go with...» o «Could I get...» suenan más naturales.",
                nl: "Netjes en correct, maar wat langdradig voor een koffietentje. 'I'll go with...' of 'Could I get...' klinkt vlotter."
              },
              npcReact: "Solid choice! I'll have a flat white, please—extra hot."
            },
            {
              text: "Sounds lovely! I think I'll go with a medium oat latte—and could I get an extra shot? It's been one of those mornings.",
              trans: {
                "zh-TW": "聽起來超讚！我想點中杯燕麥拿鐵——可以幫我多加一份濃縮嗎？今天早上真需要提神。",
                en: "Warm, natural café phrasing using 'I'll go with' and the relatable idiom 'one of those mornings'.",
                es: "¡Qué maravilla! Creo que voy a pedir un latte mediano de avena; ¿y podría añadirle un shot extra? Está siendo una de esas mañanas.",
                nl: "Klinkt heerlijk! Ik ga denk ik voor een middelgrote haverlatte—en mag ik er een extra shot bij? Het is weer zo'n ochtend."
              },
              tier: "best",
              feedback: {
                "zh-TW": "滿分！I'll go with... 是母語者超常用的點餐說法，one of those mornings（忙亂沒精神的早晨）也很有共鳴。",
                en: "Spot on! 'I'll go with...' is classic native café English, and 'one of those mornings' adds warm, relatable humor.",
                es: "¡Perfecto! «I'll go with...» es súper habitual al pedir café, y «one of those mornings» aporta humor cercano.",
                nl: "Precies goed! 'I'll go with...' is typisch alledaags Engels en 'one of those mornings' voegt herkenbare humor toe."
              },
              npcReact: "Ha, I hear you! Make mine a flat white, please—definitely need the caffeine too."
            }
          ]
        },
        {
          npc: "Oh, put your card away—I've got this! You totally bailed me out with those client slides last week.",
          npcTrans: {
            "zh-TW": "喔，把你的卡收起來——這攤我請！你上週幫我搞定客戶簡報真是救了我一命。",
            en: "Put your card away—I'm paying for both drinks! You really saved me with those client slides last week.",
            es: "¡Ay, guarda tu tarjeta, que invito yo! La semana pasada me salvaste por completo con la presentación del cliente.",
            nl: "Oh, stop je pasje maar weg—deze is van mij! Je hebt me vorige week echt uit de brand geholpen met die klantpresentatie."
          },
          goal: {
            "zh-TW": "大方得體地接受請客，並自然表示下次換你回請。",
            en: "Accept her generous offer gracefully and offer to get the next round.",
            es: "Acepta su gesto amablemente y ofrece invitar la próxima ronda.",
            nl: "Neem haar aanbod vriendelijk aan en bied aan om de volgende ronde te betalen."
          },
          options: [
            {
              text: "Oh, you really don't have to! Well, if you insist, thanks so much—next round is definitely on me.",
              trans: {
                "zh-TW": "哎呀，真的不用啦！好吧，既然你堅持，那太謝謝了——下一輪一定換我請。",
                en: "Graceful, appreciative, and natural: politely pushes back once, accepts warmly, and uses 'on me'.",
                es: "¡Ay, de verdad no hace falta! Bueno, si insistes, muchas gracias; la próxima ronda corre por mi cuenta sin falta.",
                nl: "Oh, dat hoeft echt niet! Nou, als je erop staat, heel erg bedankt—de volgende ronde is absoluut van mij."
              },
              tier: "best",
              feedback: {
                "zh-TW": "無懈可擊！先客氣推辭一句 if you insist，再爽快答謝並用 next round is on me 回請，完全符合英語社交默契。",
                en: "Effortlessly natural! A light 'you don't have to' followed by 'if you insist' and 'next round is on me' hits the exact cultural sweet spot.",
                es: "¡Impecable! Un ligero «you really don't have to» seguido de «if you insist» y «on me» encaja a la perfección en la cortesía inglesa.",
                nl: "Helemaal raak! Eerst kort beleefd tegenstribbelen, dan warm bedanken met 'next round is on me' past perfect bij de sociale etiquette."
              },
              npcReact: "Deal! I'll definitely hold you to that."
            },
            {
              text: "No, no, I cannot accept! You must not pay for me, I have enough money to buy my own coffee.",
              trans: {
                "zh-TW": "不不不，我不能接受！你不可以幫我付錢，我有足夠的錢自己買咖啡。",
                en: "Overly forceful refusal—saying 'I have enough money' can sound defensive or offended.",
                es: "¡No, no, no puedo aceptar! No debes pagar por mí, tengo suficiente dinero para comprar mi propio café.",
                nl: "Nee, nee, dat kan ik niet aannemen! Je mag niet voor mij betalen, ik heb genoeg geld om mijn eigen koffie te kopen."
              },
              tier: "trap",
              feedback: {
                "zh-TW": "文化與語氣陷阱！說 You must not 和 I have enough money 聽起來像生氣或覺得被看輕，反而讓好意的同事很尷尬。",
                en: "Cultural tone trap! 'You must not' and 'I have enough money' sound defensive, making a kind gesture feel awkward.",
                es: "¡Trampa cultural! «You must not» y «I have enough money» suenan a la defensiva y vuelven incómodo un gesto amable.",
                nl: "Culturele valkuil! 'You must not' en 'I have enough money' klinken defensief en maken een aardig gebaar ongemakkelijk."
              },
              npcReact: "Oh, I didn't mean it like that at all! I just wanted to say thanks—anyway, already tapped my card!"
            },
            {
              text: "Thank you very much, that is very kind of you. I will buy your coffee next time.",
              trans: {
                "zh-TW": "非常謝謝你，你人真好。下次我請你喝咖啡。",
                en: "Warm and polite, though slightly formal compared to casual colleague banter.",
                es: "Muchas gracias, eres muy amable. Yo te compraré el café la próxima vez.",
                nl: "Heel erg bedankt, dat is erg aardig van je. Ik koop de volgende keer koffie voor jou."
              },
              tier: "ok",
              feedback: {
                "zh-TW": "禮貌得體，完全沒問題；只是語氣偏正式，跟熟識同事說 thanks so much 或 next one's on me 會更親切。",
                en: "Kind and polite! It's just a bit formal for a friendly colleague—'thanks so much' and 'next one's on me' feel warmer.",
                es: "Muy amable y correcto, aunque algo formal entre colegas. «Thanks so much» y «next one's on me» suenan más cercanos.",
                nl: "Vriendelijk en beleefd, alleen net iets te formeel voor een collega. 'Thanks so much' en 'next one's on me' klinken losser."
              },
              npcReact: "Anytime! You've got yourself a deal."
            }
          ]
        },
        {
          npc: "So, while we wait—how's the new onboarding project shaping up? Has your workload eased up at all?",
          npcTrans: {
            "zh-TW": "對了，趁等咖啡的時候聊一下——新的新人培訓專案進展得如何？你的工作量有稍微輕鬆一點嗎？",
            en: "While we wait, how is the new onboarding project going? Has your workload become any lighter?",
            es: "Y bueno, mientras esperamos, ¿cómo va tomando forma el nuevo proyecto de incorporación? ¿Se ha aliviado un poco tu carga de trabajo?",
            nl: "Zeg, terwijl we wachten—hoe staat het ervoor met het nieuwe onboardingproject? Is je werkdruk al een beetje afgenomen?"
          },
          goal: {
            "zh-TW": "用平衡、專業又輕鬆的口吻分享工作近況，避免過度抱怨。",
            en: "Give a balanced, realistic update on your project without oversharing or venting harshly.",
            es: "Da una actualización equilibrada y realista de tu trabajo sin quejarte de más.",
            nl: "Geef een evenwichtige, realistische update over je werk zonder te heftig te klagen."
          },
          options: [
            {
              text: "It is going okay. Last week I had a lot of work, but now things are more organized.",
              trans: {
                "zh-TW": "進行得還可以。上週我有很多工作，但現在事情比較有條理了。",
                en: "Clear and accurate, though fairly plain and slightly flat in tone.",
                es: "Va bien. La semana pasada tuve mucho trabajo, pero ahora las cosas están más organizadas.",
                nl: "Het gaat wel oké. Vorige week had ik veel werk, maar nu zijn de zaken beter georganiseerd."
              },
              tier: "ok",
              feedback: {
                "zh-TW": "表達清楚也沒有語病，但稍顯平淡；加一點口語詞如 hectic 或 getting into a good rhythm 會更有畫面感。",
                en: "Clear and accurate, just a little flat. Adding natural expressions like 'hectic' or 'getting into a good rhythm' brings it to life.",
                es: "Claro y correcto, pero un poco plano. Expresiones como «hectic» o «getting into a good rhythm» lo hacen más vivo.",
                nl: "Duidelijk en correct, maar een beetje vlak. Uitdrukkingen als 'hectic' of 'getting into a good rhythm' maken het levendiger."
              },
              npcReact: "Glad to hear it's settling down—those early weeks are always intense."
            },
            {
              text: "Currently it is very tired for me. My manager gives too many tasks and I am completely destroyed.",
              trans: {
                "zh-TW": "目前這件事對我來說很累。我主管給太多任務，我已經徹底崩潰了。",
                en: "Confuses 'tired' vs 'tiring' and sounds overly dramatic/negative for casual morning small talk.",
                es: "Actualmente es muy cansado para mí. Mi jefe da demasiadas tareas y estoy completamente destruido.",
                nl: "Momenteel is het erg moe voor mij. Mijn manager geeft te veel taken en ik ben volledig kapot."
              },
              tier: "trap",
              feedback: {
                "zh-TW": "文法與語氣雙重陷阱！形容事情累人要用 tiring（不是 tired），且在咖啡店直接抱怨主管和說 destroyed 過於戲劇化。",
                en: "Grammar and tone trap! Things are 'tiring' (not 'tired'), and saying you're 'destroyed' while venting about your manager feels too heavy for café small talk.",
                es: "¡Trampa de gramática y tono! Un proyecto es «tiring» (no «tired»), y quejarse así del jefe resulta demasiado tenso para una charla casual.",
                nl: "Grammatica- en toonvalkuil! Een project is 'tiring' (niet 'tired'), en fel klagen over je manager is te zwaar voor een luchtig praatje."
              },
              npcReact: "Yikes, sorry to hear it's been so rough! Hope you can flag that in your next one-on-one."
            },
            {
              text: "It's picking up speed, actually—last week was a bit hectic, but we're finally getting into a good rhythm.",
              trans: {
                "zh-TW": "其實進度越來越順利了——上週有點兵荒馬亂，但我們終於抓到不錯的節奏。",
                en: "Balanced, upbeat, and idiomatic: uses 'picking up speed', 'hectic', and 'getting into a good rhythm'.",
                es: "La verdad es que está agarrando ritmo; la semana pasada fue algo agitada, pero por fin estamos encontrando una buena dinámica.",
                nl: "Het komt eigenlijk lekker op gang—vorige week was het wat hectisch, maar we zitten eindelijk in een goed ritme."
              },
              tier: "best",
              feedback: {
                "zh-TW": "超自然！先輕描淡寫提上週 hectic，再轉折到 getting into a good rhythm，既誠實又正向專業。",
                en: "Great phrasing! Balancing 'a bit hectic' with 'picking up speed' and 'getting into a good rhythm' sounds honest yet upbeat.",
                es: "¡Excelente! Equilibrar «a bit hectic» con «picking up speed» y «getting into a good rhythm» suena sincero y profesional.",
                nl: "Sterk geformuleerd! 'A bit hectic' combineren met 'picking up speed' en 'getting into a good rhythm' klinkt eerlijk én positief."
              },
              npcReact: "Love to hear that! Once the momentum kicks in, it feels so much better."
            }
          ]
        },
        {
          npc: "By the way, a few of us are grabbing lunch with the design crew on Thursday. Want to tag along?",
          npcTrans: {
            "zh-TW": "對了，我們幾個人週四要跟設計團隊一起吃午餐。你想順便一起來嗎？",
            en: "By the way, some of us are having lunch with the design team on Thursday. Would you like to join us?",
            es: "Por cierto, varios de nosotros vamos a almorzar con el equipo de diseño el jueves. ¿Te quieres apuntar?",
            nl: "Trouwens, een paar van ons gaan donderdag lunchen met het designteam. Zin om mee te gaan?"
          },
          goal: {
            "zh-TW": "表達樂意參加，並自然表示回座位確認行事曆後再通知她。",
            en: "Show enthusiasm for the invitation and mention you'll check your calendar and message her.",
            es: "Muestra entusiasmo por la invitación y di que revisarás tu calendario para avisarle.",
            nl: "Reageer enthousiast op de uitnodiging en zeg dat je je agenda checkt en haar een berichtje stuurt."
          },
          options: [
            {
              text: "Maybe I will eventually come, if I am not busy with actual things.",
              trans: {
                "zh-TW": "也許我最終會來，如果我沒有忙於實際的事情的話。",
                en: "Classic false-friend trap! 'Eventually' means 'in the end' (not 'possibly'), and 'actual' means 'real' (not 'current').",
                es: "Tal vez venga eventualmente, si no estoy ocupado con cosas actuales.",
                nl: "Misschien kom ik uiteindelijk wel, als ik niet druk ben met actuele dingen."
              },
              tier: "trap",
              feedback: {
                "zh-TW": "假朋友（false friends）陷阱！英文 eventually 是「最終」而非「可能」；actual 是「實際的」而非「目前的」（應用 current），聽起來也很冷淡。",
                en: "False-friend trap! 'Eventually' means 'in the end' (not 'maybe/possibly'), and 'actual' means 'real' (not 'current'). It also sounds lukewarm.",
                es: "¡Trampa de falsos amigos! «Eventually» significa «al final» (no «eventualmente/quizá») y «actual» significa «real» (no «actual/vigente»).",
                nl: "Valse-vriendenvalkuil! 'Eventually' betekent 'uiteindelijk' (niet 'eventueel') en 'actual' betekent 'werkelijk' (niet 'actueel')."
              },
              npcReact: "Uh, sure—no pressure at all! Just let me know if you end up free."
            },
            {
              text: "I'd love to! Let me double-check my calendar when I get to my desk, and I'll ping you on Slack.",
              trans: {
                "zh-TW": "我很樂意！我回座位再確認一下行事曆，等一下用 Slack 密你。",
                en: "Warm, enthusiastic, and natural workplace English: 'I'd love to', 'double-check', and 'ping you on Slack'.",
                es: "¡Me encantaría! Déjame revisar bien mi calendario cuando llegue a mi escritorio y te escribo por Slack.",
                nl: "Lijkt me superleuk! Ik check even mijn agenda zodra ik aan mijn bureau zit en dan stuur ik je een berichtje op Slack."
              },
              tier: "best",
              feedback: {
                "zh-TW": "地道職場英語！I'd love to 展現熱情，double-check my calendar 和 ping you on Slack 都是辦公室超常用表達。",
                en: "Awesome workplace English! 'I'd love to!' sounds genuinely warm, and 'double-check' + 'ping you on Slack' are everyday office staples.",
                es: "¡Inglés laboral súper natural! «I'd love to» suena cercano, y «double-check» junto con «ping you on Slack» son muy auténticos.",
                nl: "Top kantoor-Engels! 'I'd love to!' klinkt enthousiast en 'double-check' + 'ping you on Slack' zijn heel gebruikelijk."
              },
              npcReact: "Awesome—it'd be great to have you there! Just drop me a line whenever."
            },
            {
              text: "Yes, that sounds good. I will check my schedule later and send you a message.",
              trans: {
                "zh-TW": "好啊，聽起來不錯。我晚點看行程表再傳訊息給你。",
                en: "Clear and friendly, though a bit reserved compared to 'I'd love to!'.",
                es: "Sí, suena bien. Revisaré mi horario más tarde y te enviaré un mensaje.",
                nl: "Ja, dat klinkt goed. Ik kijk later in mijn rooster en stuur je een bericht."
              },
              tier: "ok",
              feedback: {
                "zh-TW": "意思完全正確也友善，但稍微偏平；開頭改成 I'd love to! 並縮寫 I'll 會更有熱情。",
                en: "Polite and clear, just slightly understated. Using contractions ('I'll') and 'I'd love to!' adds warmth.",
                es: "Correcto y cordial, pero algo contenido. Usar contracciones («I'll») y «I'd love to!» transmite más entusiasmo.",
                nl: "Netjes en duidelijk, maar iets ingetogen. Met samentrekkingen ('I'll') en 'I'd love to!' klink je enthousiaster."
              },
              npcReact: "Sounds good! Hope you can make it."
            }
          ]
        },
        {
          npc: "Oh, there's our order! Wait—it's almost 9:20 already. We'd better make a move before stand-up.",
          npcTrans: {
            "zh-TW": "喔，我們的咖啡好了！等等——已經快九點二十了。我們最好在早會前趕快回去。",
            en: "Our drinks are ready! Oh, it's nearly 9:20—we should head back before the stand-up meeting.",
            es: "¡Ah, ahí está nuestro pedido! Espera, ya son casi las 9:20. Mejor nos ponemos en marcha antes de la reunión.",
            nl: "Oh, daar is onze bestelling! Wacht—het is al bijna 9:20. We kunnen maar beter gaan voor de stand-up."
          },
          goal: {
            "zh-TW": "爽快同意回公司，並再次感謝她請喝咖啡，自然收尾。",
            en: "Agree to head back and thank Hannah again warmly for the coffee.",
            es: "Acepta volver a la oficina y agradécele de nuevo el café con calidez.",
            nl: "Stem in om terug te lopen en bedank Hannah nogmaals hartelijk voor de koffie."
          },
          options: [
            {
              text: "Good call—let's head back before the stand-up kicks off. Thanks again for the coffee, Hannah!",
              trans: {
                "zh-TW": "說得對——趁早會開始前先回去吧。再次謝謝你的咖啡，Hannah！",
                en: "Natural, warm wrap-up using 'Good call', 'head back', and 'kicks off'.",
                es: "Buena idea, volvamos antes de que arranque la reunión. ¡Gracias de nuevo por el café, Hannah!",
                nl: "Goed idee—laten we teruglopen voordat de stand-up begint. Nogmaals bedankt voor de koffie, Hannah!"
              },
              tier: "best",
              feedback: {
                "zh-TW": "完美收尾！Good call（好主意／說得對）和 kicks off（開始）道地又俐落，再補一句 Thanks again 讓好感度拉滿。",
                en: "Smooth finish! 'Good call', 'head back', and 'kicks off' sound totally natural, and thanking her again leaves a warm impression.",
                es: "¡Cierre impecable! «Good call», «head back» y «kicks off» suenan muy naturales, y volver a agradecer deja una gran impresión.",
                nl: "Perfecte afronding! 'Good call', 'head back' en 'kicks off' klinken heel natuurlijk, en nogmaals bedanken laat een fijne indruk achter."
              },
              npcReact: "My pleasure! Lead the way—let's see if we can beat the elevator rush."
            },
            {
              text: "Yes, it is getting late. Let's walk back to the office now. Thank you for the coffee.",
              trans: {
                "zh-TW": "對，時間晚了。我們現在走回辦公室吧。謝謝你的咖啡。",
                en: "Polite and clear, though a bit stiff and lacking contractions.",
                es: "Sí, se está haciendo tarde. Caminemos de vuelta a la oficina ahora. Gracias por el café.",
                nl: "Ja, het wordt laat. Laten we nu teruglopen naar kantoor. Bedankt voor de koffie."
              },
              tier: "ok",
              feedback: {
                "zh-TW": "正確又有禮貌，只是略微生硬；口語中用 head back 和 Thanks again 會更自然流暢。",
                en: "Accurate and polite, just slightly stiff. 'Head back' and 'Thanks again' make the goodbye sound warmer.",
                es: "Correcto y educado, aunque algo rígido. «Head back» y «Thanks again» hacen el cierre más cercano.",
                nl: "Correct en beleefd, maar iets stijfjes. 'Head back' en 'Thanks again' maken het afscheid warmer."
              },
              npcReact: "No problem at all! Let's go."
            },
            {
              text: "Okay, let's finish talking and go. See you in the meeting room.",
              trans: {
                "zh-TW": "好，我們別聊了快走吧。會議室見。",
                en: "Abrupt and dismissive—'finish talking' sounds rude, and 'See you in the meeting room' feels odd when walking together.",
                es: "Bien, dejemos de hablar y vámonos. Nos vemos en la sala de reuniones.",
                nl: "Oké, laten we stoppen met praten en gaan. Zie je in de vergaderruimte."
              },
              tier: "trap",
              feedback: {
                "zh-TW": "語氣陷阱！finish talking 聽起來像嫌對方囉嗦，而且兩人本來要一起走回公司，說 See you 反而顯得刻意疏離。",
                en: "Tone trap! 'Finish talking' sounds dismissive, and saying 'See you' when you're walking to the same office creates awkward distance.",
                es: "¡Trampa de tono! «Finish talking» suena cortante, y despedirse con «See you» cuando van al mismo lugar resulta frío.",
                nl: "Toonvalkuil! 'Finish talking' klinkt kortaf, en 'See you' zeggen terwijl jullie samen teruglopen voelt afstandelijk."
              },
              npcReact: "Oh—uh, okay! Guess I'll walk behind you then."
            }
          ]
        }
      ],
      keyPhrases: [
        {
          target: "catch up",
          pron: "/kætʃ ʌp/",
          meaning: {
            "zh-TW": "敘舊、更新彼此近況（也可指補回進度或補眠）",
            en: "To reconnect and share news after some time apart (or make up for lost rest/work)",
            es: "Ponerse al día con alguien (o recuperar sueño/trabajo atrasado)",
            nl: "Bijpraten met iemand (of achterstand/slaap inhalen)"
          },
          exampleTarget: "Let's grab a coffee and catch up sometime this week.",
          exampleTrans: {
            "zh-TW": "我們這週找時間買杯咖啡敘敘舊吧。",
            en: "Let's get coffee and share what's new with each other this week.",
            es: "Tomemos un café para ponernos al día esta semana.",
            nl: "Laten we deze week een kop koffie halen en bijpraten."
          }
        },
        {
          target: "go with",
          pron: "/ɡoʊ wɪð/",
          meaning: {
            "zh-TW": "選擇、決定點（某道餐點或方案）",
            en: "To choose or decide on an option, especially when ordering food or drinks",
            es: "Elegir o decidirse por una opción (muy común al pedir comida o bebida)",
            nl: "Kiezen voor een optie, vooral bij het bestellen van eten of drinken"
          },
          exampleTarget: "I think I'll go with an iced matcha latte today.",
          exampleTrans: {
            "zh-TW": "我今天想點一杯冰抹茶拿鐵。",
            en: "I think I'll choose an iced matcha latte today.",
            es: "Creo que hoy voy a pedir un matcha latte helado.",
            nl: "Ik ga vandaag denk ik voor een iced matcha latte."
          }
        },
        {
          target: "on me",
          pron: "/ɒn miː/",
          meaning: {
            "zh-TW": "我請客、算我的",
            en: "Paid for by me; my treat",
            es: "Corre por mi cuenta; invito yo",
            nl: "Op mijn kosten; ik trakteer"
          },
          exampleTarget: "Thanks for helping out—dinner is on me tonight!",
          exampleTrans: {
            "zh-TW": "謝謝你幫忙——今晚的晚餐我請客！",
            en: "Thanks for your help—I'm paying for dinner tonight!",
            es: "Gracias por ayudar; ¡la cena de esta noche corre por mi cuenta!",
            nl: "Bedankt voor je hulp—het diner vanavond is van mij!"
          }
        },
        {
          target: "pick up speed",
          pron: "/pɪk ʌp spiːd/",
          meaning: {
            "zh-TW": "加快腳步、進度上軌道",
            en: "To gain momentum and start progressing faster",
            es: "Agarrar ritmo; avanzar con más rapidez",
            nl: "Op stoom komen; sneller vooruitgaan"
          },
          exampleTarget: "The project started slowly, but it's really picking up speed now.",
          exampleTrans: {
            "zh-TW": "這個專案起步較慢，但現在進度真的加快很多。",
            en: "The project began slowly, but now it is moving much faster.",
            es: "El proyecto empezó despacio, pero ahora está agarrando mucho ritmo.",
            nl: "Het project begon langzaam, maar komt nu echt op gang."
          }
        },
        {
          target: "tag along",
          pron: "/tæɡ əˈlɒŋ/",
          meaning: {
            "zh-TW": "順便一起去、跟著加入",
            en: "To casually join someone or a group going somewhere",
            es: "Apuntarse o acompañar de forma informal a alguien o a un grupo",
            nl: "Gezellig meegaan of aansluiten bij iemand of een groep"
          },
          exampleTarget: "We're heading to the food market—feel free to tag along!",
          exampleTrans: {
            "zh-TW": "我們要去美食市集——歡迎一起來！",
            en: "We're going to the food market—you're welcome to join us!",
            es: "Vamos al mercado gastronómico; ¡si quieres, apúntate!",
            nl: "We gaan naar de foodmarkt—ga gerust mee!"
          }
        },
        {
          target: "kick off",
          pron: "/kɪk ɒf/",
          meaning: {
            "zh-TW": "正式開始、展開（會議或活動）",
            en: "To start or begin an event, meeting, or project",
            es: "Arrancar o dar inicio a una reunión, evento o proyecto",
            nl: "Aftrappen; beginnen (van een vergadering, evenement of project)"
          },
          exampleTarget: "Let's grab our notebooks before the workshop kicks off at ten.",
          exampleTrans: {
            "zh-TW": "趁工作坊十點開始前，先拿一下筆記本吧。",
            en: "Let's take our notebooks before the workshop starts at ten.",
            es: "Tomemos nuestros cuadernos antes de que arranque el taller a las diez.",
            nl: "Laten we onze notitieboekjes pakken voordat de workshop om tien uur begint."
          }
        }
      ]
    },
    {
      id: "rp_en_b1_meeting",
      level: "B1",
      icon: "📅",
      nativeTitle: "Project Deadline Sync",
      title: {
        "zh-TW": "專案期限同步：委婉說明瓶頸與排程",
        en: "Project Deadline Sync",
        es: "Reunión de plazos del proyecto",
        nl: "Projectdeadline afstemmen"
      },
      setting: {
        "zh-TW": "你正在和專案負責人 David 進行 15 分鐘的進度同步會議。因為第三方 API 突然變動導致功能延遲，你需要冷靜說明瓶頸，並提出務實的新時程。",
        en: "You're in a 15-minute sprint check-in with your project lead, David. A third-party API change delayed your feature, so you need to explain the bottleneck tactfully and propose a realistic timeline.",
        es: "Estás en una reunión rápida de 15 minutos con tu líder de proyecto, David. Un cambio en una API externa retrasó tu función y debes explicar el cuello de botella con tacto y proponer un calendario realista.",
        nl: "Je zit in een korte voortgangsbespreking van 15 minuten met je projectleider David. Een externe API-wijziging vertraagt jouw functie, dus je moet het knelpunt tactvol uitleggen en een realistische planning voorstellen."
      },
      npcName: "David",
      npcAvatar: "👨‍💻",
      npcRole: {
        "zh-TW": "專案負責人",
        en: "Project Lead",
        es: "Líder de proyecto",
        nl: "Projectleider"
      },
      turns: [
        {
          npc: "Hey! Thanks for hopping on. Quick pulse check—is the analytics dashboard still on track for Friday's release?",
          npcTrans: {
            "zh-TW": "嗨！謝謝上線。快速確認一下——數據分析儀表板還是能如期在週五上線嗎？",
            en: "Hi! Thanks for joining the call. Quick status check—will the analytics dashboard still be ready for Friday's launch?",
            es: "¡Hola! Gracias por conectarte. Chequeo rápido: ¿el panel de analítica sigue en fecha para el lanzamiento del viernes?",
            nl: "Hé! Fijn dat je even aansluit. Korte check—ligt het analytics-dashboard nog op schema voor de release van vrijdag?"
          },
          goal: {
            "zh-TW": "坦誠預警週五上線有困難，同時維持冷靜、建設性的語氣。",
            en: "Flag the Friday delay honestly right away while keeping a calm, constructive tone.",
            es: "Avisa con transparencia que el viernes está justo, manteniendo un tono sereno y constructivo.",
            nl: "Geef direct eerlijk aan dat vrijdag krap wordt, op een kalme en constructieve toon."
          },
          options: [
            {
              text: "No, Friday is impossible. Honestly, that deadline was way too short from the very beginning.",
              trans: {
                "zh-TW": "不行，週五不可能。老實說，那個期限從一開始就太短了。",
                en: "Blunt and defensive—blaming the original deadline immediately creates friction.",
                es: "No, el viernes es imposible. Honestamente, ese plazo fue demasiado corto desde el principio.",
                nl: "Nee, vrijdag is onmogelijk. Eerlijk gezegd was die deadline vanaf het begin al veel te krap."
              },
              tier: "trap",
              feedback: {
                "zh-TW": "職場語氣陷阱！直接說 impossible 並抱怨期限太短，會顯得推卸責任且情緒化；應該聚焦現況與解法。",
                en: "Workplace tone trap! Calling it 'impossible' and blaming the deadline sounds defensive. Focus on facts and next steps instead.",
                es: "¡Trampa laboral! Decir que es «impossible» y culpar al plazo suena defensivo. Céntrate en los hechos y en la solución.",
                nl: "Werkvloervalkuil! 'Impossible' zeggen en de deadline de schuld geven klinkt defensief. Focus liever op feiten en oplossingen."
              },
              npcReact: "Whoa, let's take a breath—we all signed off on Friday last Monday. What actually happened?"
            },
            {
              text: "Thanks for checking in, David. I wanted to give you a heads-up—we've hit a small snag, so Friday's looking tight.",
              trans: {
                "zh-TW": "謝謝確認，David。我正好想先跟你預警一下——我們遇到一點小狀況，所以週五可能會很趕。",
                en: "Composed, proactive, and diplomatic: uses 'give you a heads-up', 'hit a snag', and 'looking tight'.",
                es: "Gracias por preguntar, David. Quería avisarte con antelación: nos topamos con un pequeño contratiempo, así que el viernes se ve ajustado.",
                nl: "Bedankt voor het inchecken, David. Ik wilde je alvast waarschuwen—we zijn tegen een klein probleem aangelopen, dus vrijdag wordt krap."
              },
              tier: "best",
              feedback: {
                "zh-TW": "非常專業！give you a heads-up（提前告知）和 hit a snag（遇到卡關）語氣冷靜成熟，聽起來掌控力十足。",
                en: "Super professional! 'Give you a heads-up', 'hit a small snag', and 'Friday's looking tight' sound calm, transparent, and in control.",
                es: "¡Muy profesional! «Give you a heads-up», «hit a small snag» y «looking tight» transmiten calma, transparencia y control.",
                nl: "Zeer professioneel! 'Give you a heads-up', 'hit a small snag' en 'looking tight' klinken kalm, transparant en beheerst."
              },
              npcReact: "Appreciate the heads-up. Walk me through what's holding things up."
            },
            {
              text: "Hi David. Actually, we have a problem with the dashboard, so I don't think we can finish it by Friday.",
              trans: {
                "zh-TW": "嗨 David。其實我們儀表板遇到一個問題，所以我覺得週五前可能做不完。",
                en: "Honest and understandable, though 'have a problem' is a little blunt and vague.",
                es: "Hola, David. En realidad tenemos un problema con el panel, así que no creo que podamos terminarlo para el viernes.",
                nl: "Hoi David. Eigenlijk hebben we een probleem met het dashboard, dus ik denk niet dat we het voor vrijdag afkrijgen."
              },
              tier: "ok",
              feedback: {
                "zh-TW": "誠實又清楚，但 we have a problem 稍微直接了一點；換成 hit a snag 或 Friday's looking tight 會更有緩衝感。",
                en: "Honest and clear, though 'have a problem' sounds slightly blunt. Softening it with 'hit a snag' or 'looking tight' feels smoother.",
                es: "Sincero y claro, pero «have a problem» suena algo brusco. Suavizarlo con «hit a snag» o «looking tight» queda más profesional.",
                nl: "Eerlijk en duidelijk, maar 'have a problem' klinkt wat direct. Met 'hit a snag' of 'looking tight' klinkt het soepeler."
              },
              npcReact: "Got it—thanks for being upfront. What's blocking us right now?"
            }
          ]
        },
        {
          npc: "Leadership is expecting a demo first thing Monday morning, so I need the full picture. What's holding things up?",
          npcTrans: {
            "zh-TW": "高層週一早上第一件事就等著看展示，所以我需要了解全貌。目前卡在哪裡？",
            en: "Leadership expects a demo Monday morning, so I need all the details. What is causing the delay?",
            es: "La dirección espera una demostración el lunes a primera hora, así que necesito el panorama completo. ¿Qué lo está retrasando?",
            nl: "Het management verwacht maandagochtend vroeg een demo, dus ik heb het volledige beeld nodig. Wat houdt de boel op?"
          },
          goal: {
            "zh-TW": "客觀說明第三方 API 變動的技術瓶頸，不互相指責。",
            en: "Explain the technical bottleneck objectively without blaming coworkers.",
            es: "Explica el cuello de botella técnico con objetividad y sin culpar a otros colegas.",
            nl: "Leg het technische knelpunt objectief uit zonder collega's de schuld te geven."
          },
          options: [
            {
              text: "The payment vendor pushed an unexpected API change yesterday, which broke our data sync. We're waiting on their patch before we can wrap up testing.",
              trans: {
                "zh-TW": "金流廠商昨天臨時推了 API 改版，導致我們的資料同步中斷。我們正在等他們的修補程式，拿到才能完成測試。",
                en: "Crisp, factual, and blame-free: explains cause, impact, and current status clearly.",
                es: "El proveedor de pagos lanzó ayer un cambio inesperado en su API que rompió nuestra sincronización de datos. Estamos esperando su parche para terminar las pruebas.",
                nl: "De betaalprovider heeft gisteren een onverwachte API-wijziging doorgevoerd waardoor onze datasynchronisatie brak. We wachten op hun patch voordat we het testen kunnen afronden."
              },
              tier: "best",
              feedback: {
                "zh-TW": "簡潔有力！原因（unexpected API change）、影響（broke our data sync）、卡點（waiting on their patch）一句講清楚，完全不帶情緒。",
                en: "Clear and objective! You state the cause, the impact, and what's needed to wrap up testing without pointing fingers.",
                es: "¡Claro y objetivo! Explicas causa, impacto y estado actual con «wrap up testing» sin buscar culpables.",
                nl: "Helder en objectief! Je benoemt oorzaak, impact en vervolgstap ('wrap up testing') zonder met vingers te wijzen."
              },
              npcReact: "Ugh, classic vendor surprise. Thanks for breaking that down clearly."
            },
            {
              text: "The outside vendor changed their API yesterday, and now our sync doesn't work. We have to wait for them to fix it.",
              trans: {
                "zh-TW": "外部廠商昨天改了他們的 API，現在我們的同步不能運作。我們得等他們修好。",
                en: "Clear and factual, though using simpler phrasing than 'pushed a change' / 'patch' / 'wrap up testing'.",
                es: "El proveedor externo cambió su API ayer y ahora nuestra sincronización no funciona. Tenemos que esperar a que lo arreglen.",
                nl: "De externe leverancier heeft gisteren hun API aangepast en nu werkt onze synchronisatie niet. We moeten wachten tot zij het oplossen."
              },
              tier: "ok",
              feedback: {
                "zh-TW": "意思傳達得很清楚，也保持客觀；若能補充「等修補後還需要收尾測試（wrap up testing）」，主管會更清楚時程。",
                en: "Clear and objective! Adding what comes next (like wrapping up testing once the patch arrives) gives David an even fuller picture.",
                es: "Claro y objetivo; añadir qué falta después del arreglo (como terminar las pruebas) ayuda aún más a David.",
                nl: "Duidelijk en objectief; door ook te noemen dat het testen daarna nog moet worden afgerond, geef je David een completer beeld."
              },
              npcReact: "Okay, that makes sense. Timing couldn't be worse, though."
            },
            {
              text: "It's completely the vendor's fault, and honestly our backend team didn't check it early enough. Nobody told me about this.",
              trans: {
                "zh-TW": "這完全是廠商的錯，老實說我們後端團隊也沒提早檢查。根本沒人跟我說。",
                en: "Finger-pointing and complaining about teammates undermines trust and doesn't solve the problem.",
                es: "Es totalmente culpa del proveedor y, la verdad, nuestro equipo de backend no lo revisó a tiempo. Nadie me avisó.",
                nl: "Het is volledig de schuld van de leverancier en ons backendteam heeft het ook niet vroeg genoeg gecontroleerd. Niemand vertelde mij hier iets over."
              },
              tier: "trap",
              feedback: {
                "zh-TW": "職場地雷！把責任推給後端同事並說 Nobody told me，會讓主管覺得你缺乏團隊意識與解決問題的擔當。",
                en: "Teamwork trap! Blaming the backend team and saying 'Nobody told me' sounds defensive and erodes trust.",
                es: "¡Trampa de equipo! Culpar a backend y decir «Nobody told me» suena poco profesional y desgasta la confianza.",
                nl: "Teamworkvalkuil! Het backendteam de schuld geven en 'Nobody told me' zeggen ondermijnt het vertrouwen."
              },
              npcReact: "Let's not point fingers right now—we're on the same team. Focus on what we can do before Monday."
            }
          ]
        },
        {
          npc: "Is there any workaround we can use so we don't walk into Monday's leadership demo empty-handed?",
          npcTrans: {
            "zh-TW": "有沒有什麼替代方案，讓我們週一高層展示時不至於兩手空空？",
            en: "Is there a temporary solution so we still have something concrete to show at Monday's demo?",
            es: "¿Hay alguna solución alternativa para no llegar con las manos vacías a la demo del lunes con dirección?",
            nl: "Is er een tijdelijke oplossing zodat we maandag niet met lege handen bij de demo staan?"
          },
          goal: {
            "zh-TW": "提出務實的分階段解法（週一先展示快取畫面，週二上線即時資料）。",
            en: "Propose a practical phased solution: demo with cached data Monday, ship live sync Tuesday.",
            es: "Propón una solución práctica por fases: demo con datos en caché el lunes y sincronización en vivo el martes.",
            nl: "Stel een praktische gefaseerde oplossing voor: maandag demo met gecachte data, dinsdag de live synchronisatie."
          },
          options: [
            {
              text: "Yes, we can use saved sample data for the Monday demo, and then finish the real connection on Tuesday.",
              trans: {
                "zh-TW": "可以，我們週一展示先用存好的範例資料，然後週二再完成真正的連線。",
                en: "Practical and clear, though slightly informal phrasing compared to 'cached snapshot' and 'ship the live sync'.",
                es: "Sí, podemos usar datos de muestra guardados para la demo del lunes y terminar la conexión real el martes.",
                nl: "Ja, we kunnen opgeslagen voorbeelddata gebruiken voor de demo op maandag en dinsdag de echte koppeling afmaken."
              },
              tier: "ok",
              feedback: {
                "zh-TW": "方案務實可行！如果把 saved sample data 和 real connection 換成 cached snapshot 與 live sync，專業度會瞬間提升。",
                en: "Solid, practical plan! Swapping in workplace terms like 'cached snapshot' and 'ship the live sync' makes it sound even sharper.",
                es: "¡Buen plan práctico! Usar términos más precisos como «cached snapshot» y «ship the live sync» lo hace sonar aún más profesional.",
                nl: "Goed, praktisch plan! Met vaktermen als 'cached snapshot' en 'ship the live sync' klinkt het nog sterker."
              },
              npcReact: "That's workable—as long as we're transparent with leadership that it's sample data."
            },
            {
              text: "We can just pretend the data is live during the demo and hope nobody notices the difference.",
              trans: {
                "zh-TW": "我們展示時可以先假裝資料是即時的，希望沒人發現差別。",
                en: "Major ethics/trust trap: 'pretend' means actively deceiving leadership!",
                es: "Podemos fingir que los datos están en vivo durante la demo y esperar que nadie note la diferencia.",
                nl: "We kunnen tijdens de demo gewoon doen alsof de data live zijn en hopen dat niemand het verschil merkt."
              },
              tier: "trap",
              feedback: {
                "zh-TW": "誠信與用詞陷阱！pretend（假裝）帶欺騙含義，在商業簡報誤導高層風險極高；務必坦白說明是快取資料。",
                en: "Ethics and vocabulary trap! 'Pretend' suggests deceiving leadership, which is a huge professional risk—always be transparent about demo data.",
                es: "¡Trampa ética y léxica! «Pretend» implica engañar a dirección, un riesgo enorme. Siempre hay que ser transparente con los datos de demo.",
                nl: "Integriteitsvalkuil! 'Pretend' betekent het management misleiden—dat is een groot risico. Wees altijd transparant over demodata."
              },
              npcReact: "Whoa, definitely not! We never fake live data in front of execs—being transparent is non-negotiable."
            },
            {
              text: "Definitely—we can run the Monday demo using a cached snapshot so leadership sees the full UI, and ship the live sync by Tuesday afternoon.",
              trans: {
                "zh-TW": "當然可以——週一展示我們先用快取資料快照，讓高層看到完整介面，然後週二下午上線即時同步。",
                en: "Clear, proactive, and transparent: separates demo readiness from live release cleanly.",
                es: "Sin duda: podemos hacer la demo del lunes con una captura en caché para que dirección vea toda la interfaz, y lanzar la sincronización en vivo el martes por la tarde.",
                nl: "Zeker—we kunnen maandag de demo draaien met een gecachte snapshot zodat het management de volledige UI ziet, en dinsdagmiddag de live sync uitrollen."
              },
              tier: "best",
              feedback: {
                "zh-TW": "一流提案！不只給出具體解法（cached snapshot），還點出高層在乎的價值（sees the full UI）和明確上線時間（Tuesday afternoon）。",
                en: "Top-notch proposal! You address leadership's need to see the full UI while setting a concrete, transparent delivery window.",
                es: "¡Propuesta sobresaliente! Cubres lo que dirección necesita ver y propones una entrega concreta y transparente.",
                nl: "Uitstekend voorstel! Je laat zien wat het management wél krijgt te zien en geeft een concreet, transparant tijdspad."
              },
              npcReact: "Now that's a smart compromise—they get the full visual walkthrough, and we don't rush broken code."
            }
          ]
        },
        {
          npc: "I like the staged approach. How solid is Tuesday afternoon, though? Anything else that could knock it off track?",
          npcTrans: {
            "zh-TW": "我喜歡這個分階段的做法。不過週二下午有多穩？還有其他可能導致延誤的變數嗎？",
            en: "I like that phased plan. How confident are you in Tuesday afternoon, and are there any other risks?",
            es: "Me gusta el enfoque por fases. ¿Qué tan seguro es el martes por la tarde? ¿Hay algo más que pueda retrasarlo?",
            nl: "Die gefaseerde aanpak spreekt me aan. Hoe zeker is dinsdagmiddag? Is er nog iets anders dat roet in het eten kan gooien?"
          },
          goal: {
            "zh-TW": "給出務實承諾，同時清楚說明前提條件（廠商修補程式何時到位）與預警機制。",
            en: "Commit realistically while clearly stating the external dependency and your escalation plan.",
            es: "Comprométete con realismo indicando la dependencia externa y cómo avisarás si se retrasa.",
            nl: "Geef een realistische toezegging, inclusief de externe afhankelijkheid en je escalatieplan."
          },
          options: [
            {
              text: "If the vendor sends the fix tomorrow morning, we should be able to finish by Tuesday afternoon. I will tell you if there is a delay.",
              trans: {
                "zh-TW": "如果廠商明早把修正送來，我們應該能在週二下午前完成。如果有延誤我會告訴你。",
                en: "Sensible and realistic, though slightly less crisp than giving a clear time cutoff.",
                es: "Si el proveedor envía la corrección mañana por la mañana, deberíamos poder terminar el martes por la tarde. Te avisaré si hay algún retraso.",
                nl: "Als de leverancier de oplossing morgenochtend stuurt, moeten we dinsdagmiddag klaar kunnen zijn. Ik laat het je weten als er vertraging is."
              },
              tier: "ok",
              feedback: {
                "zh-TW": "很務實、也懂得設前提條件！如果把條件和時間說得更精準（例如 Provided... by noon、flag it right away），聽起來會更有把握。",
                en: "Realistic and responsible! Adding a crisp cutoff time ('by tomorrow noon') and 'flag it right away' strengthens executive confidence.",
                es: "Realista y prudente. Precisar una hora límite («by tomorrow noon») y usar «flag it right away» transmite aún más seguridad.",
                nl: "Realistisch en verstandig! Een concreet ijkmoment ('by tomorrow noon') en 'flag it right away' wekken nog meer vertrouwen."
              },
              npcReact: "Fair enough—just keep a close eye on that vendor window tomorrow."
            },
            {
              text: "Provided the vendor delivers the patch by tomorrow noon as promised, Tuesday at 3 p.m. is solid. If it slips, I'll flag it right away.",
              trans: {
                "zh-TW": "只要廠商照約定在明天中午前交付修補程式，週二下午三點上線就很穩。萬一延遲，我會第一時間回報。",
                en: "Crisp, accountable, and realistic: uses 'Provided...' to define the dependency and commits to early warning.",
                es: "Siempre que el proveedor entregue el parche mañana al mediodía como prometió, el martes a las 3 p. m. es seguro. Si se atrasa, te avisaré de inmediato.",
                nl: "Mits de leverancier de patch zoals beloofd morgen voor de middag oplevert, staat dinsdag 15:00 uur vast. Als het uitloopt, trek ik direct aan de bel."
              },
              tier: "best",
              feedback: {
                "zh-TW": "教科書等級的風險管理！Provided... 精準界定依賴條件，給出明確時間點（3 p.m.）加上 flag it right away，讓主管完全放心。",
                en: "Textbook stakeholder management! 'Provided...' frames the dependency cleanly, and 'If it slips, I'll flag it right away' builds real trust.",
                es: "¡Gestión de expectativas de manual! «Provided...» delimita la condición con precisión y «flag it right away» genera total confianza.",
                nl: "Stakeholdermanagement uit het boekje! 'Provided...' bakent de afhankelijkheid scherp af en 'flag it right away' wekt vertrouwen."
              },
              npcReact: "Love the clarity. No surprises is all I ask for."
            },
            {
              text: "I promise 100% it will be done Tuesday morning, no matter what happens.",
              trans: {
                "zh-TW": "我百分之百保證週二早上一定會完成，不管發生什麼事。",
                en: "Overpromising trap! Guaranteeing an outcome that depends on an external vendor sets you up to break trust.",
                es: "Prometo al 100 % que estará listo el martes por la mañana, pase lo que pase.",
                nl: "Ik beloof 100% dat het dinsdagochtend af is, wat er ook gebeurt."
              },
              tier: "trap",
              feedback: {
                "zh-TW": "過度承諾陷阱！當進度受限於外部廠商時說 promise 100% 和 no matter what，一旦跳票反而重傷專業信用。",
                en: "Overpromising trap! Never guarantee 100% when an external dependency is outside your control—realistic commitments earn far more respect.",
                es: "¡Trampa de prometer de más! Nunca garantices al 100 % algo que depende de un tercero; el realismo genera mucha más credibilidad.",
                nl: "Valkuil van te veel beloven! Beloof nooit 100% als je van een externe partij afhankelijk bent—realisme levert meer respect op."
              },
              npcReact: "Hold on—we don't even have the vendor patch yet! I'd rather have a realistic buffer than a broken promise."
            }
          ]
        },
        {
          npc: "Do you need me to loop in their account manager to speed up the patch, or pull in extra QA support?",
          npcTrans: {
            "zh-TW": "你需要我把他們的客戶經理拉進來催一下修補程式，或是多調派 QA 人手支援嗎？",
            en: "Would it help if I contact their account manager to push the fix faster, or bring in more QA testers?",
            es: "¿Necesitas que incluya a su gerente de cuenta para acelerar el parche, o que sume apoyo extra de QA?",
            nl: "Zal ik hun accountmanager erbij betrekken om de patch te bespoedigen, of extra QA-ondersteuning regelen?"
          },
          goal: {
            "zh-TW": "果斷善用主管資源請他協助催促廠商，並告知 QA 已經安排妥當。",
            en: "Accept targeted support decisively to unblock the vendor while confirming QA is covered.",
            es: "Acepta el apoyo clave para agilizar al proveedor y confirma que QA ya está coordinado.",
            nl: "Accepteer gerichte hulp om de leverancier achter de broek te zitten en bevestig dat QA al geregeld is."
          },
          options: [
            {
              text: "If you could nudge their account manager to prioritize our ticket, that'd be a huge help. QA is already lined up for Monday afternoon.",
              trans: {
                "zh-TW": "如果你能幫忙提醒他們的客戶經理優先處理我們的單子，那就幫大忙了。QA 那邊我已經約好週一下午測。",
                en: "Polite, decisive, and organized: uses 'nudge', 'prioritize our ticket', and 'lined up'.",
                es: "Si pudieras darle un toque a su gerente de cuenta para que prioricen nuestro ticket, sería una gran ayuda. QA ya está coordinado para el lunes por la tarde.",
                nl: "Als jij hun accountmanager een seintje kunt geven om ons ticket prioriteit te geven, zou dat enorm helpen. QA staat al ingepland voor maandagmiddag."
              },
              tier: "best",
              feedback: {
                "zh-TW": "超會向上管理！nudge（輕輕催促一下）委婉又精準，同時告知 QA is already lined up，展現你的主動性。",
                en: "Smart upward management! 'Nudge' is tactful yet clear, and 'QA is already lined up' shows you're thinking two steps ahead.",
                es: "¡Excelente gestión hacia arriba! «Nudge» es sutil y eficaz, y «already lined up» demuestra previsión.",
                nl: "Slim opwaarts management! 'Nudge' klinkt subtiel maar duidelijk, en 'already lined up' laat zien dat je vooruitdenkt."
              },
              npcReact: "On it—I'll shoot their account manager a quick note right after we hang up."
            },
            {
              text: "No, I don't need any help, I can handle everything by myself. Don't worry about it.",
              trans: {
                "zh-TW": "不用，我不需要任何幫忙，我自己全部都能處理。別擔心。",
                en: "Turning down helpful escalation when an external vendor is blocking the team slows everyone down.",
                es: "No, no necesito ayuda, puedo encargarme de todo solo. No te preocupes.",
                nl: "Nee, ik heb geen hulp nodig, ik regel alles zelf wel. Maak je geen zorgen."
              },
              tier: "trap",
              feedback: {
                "zh-TW": "單打獨鬥陷阱！外部廠商卡關時拒絕主管協助升級處理，容易拖慢專案；懂得善用團隊資源才是成熟表現。",
                en: "Solo-hero trap! Refusing executive leverage on an external blocker can cost precious time. Accepting targeted help shows maturity.",
                es: "¡Trampa del llanero solitario! Rechazar apoyo para destrabar a un proveedor externo puede costar tiempo valioso.",
                nl: "Alles-zelf-doen-valkuil! Hulp afwijzen bij een externe blokkade kost kostbare tijd; gerichte hulp aannemen toont juist professionaliteit."
              },
              npcReact: "I know you're capable, but sometimes an email from leadership moves a vendor ticket twice as fast—let me at least ping them."
            },
            {
              text: "Yes, please contact their account manager to ask them to hurry up. I already talked to QA.",
              trans: {
                "zh-TW": "好，請聯絡他們的客戶經理叫他們快一點。我已經跟 QA 說過了。",
                en: "Clear and helpful, though 'hurry up' sounds slightly abrupt compared to 'prioritize our ticket'.",
                es: "Sí, por favor contacta a su gerente de cuenta para pedirle que se apure. Ya hablé con QA.",
                nl: "Ja, neem alsjeblieft contact op met hun accountmanager om te vragen of ze op kunnen schieten. Ik heb QA al gesproken."
              },
              tier: "ok",
              feedback: {
                "zh-TW": "方向正確！只是 hurry up 在商務英文裡稍嫌急躁直白，改說 prioritize our ticket 或 expedite the fix 會更專業。",
                en: "Good instinct! Just note that 'hurry up' feels slightly blunt in business English—'prioritize our ticket' sounds much more polished.",
                es: "Buen criterio, pero «hurry up» suena algo brusco en inglés de negocios; «prioritize our ticket» es más elegante.",
                nl: "Goed idee, maar 'hurry up' klinkt wat direct in zakelijk Engels; 'prioritize our ticket' klinkt professioneler."
              },
              npcReact: "Got it—I'll reach out to them diplomatically and ask them to expedite it."
            }
          ]
        },
        {
          npc: "Awesome, we've got a solid game plan. Mind dropping a quick update in the project channel so everyone stays in the loop?",
          npcTrans: {
            "zh-TW": "太棒了，我們有明確的作戰計畫了。方便在專案頻道發個簡短更新，讓大家同步嗎？",
            en: "Great, we have a clear plan. Could you post a short summary in the project channel so the whole team stays informed?",
            es: "Genial, tenemos un buen plan. ¿Te importa dejar una actualización breve en el canal del proyecto para que todos estén al tanto?",
            nl: "Top, we hebben een goed plan. Zou je een korte update in het projectkanaal kunnen zetten zodat iedereen op de hoogte blijft?"
          },
          goal: {
            "zh-TW": "爽快接下後續行動，並主動承諾修補程式一到就隨時更新進度。",
            en: "Confirm ownership warmly and promise to keep David posted as soon as the patch arrives.",
            es: "Confirma que te encargas y promete mantener a David al tanto en cuanto llegue el parche.",
            nl: "Bevestig dat je het oppakt en beloof David op de hoogte te houden zodra de patch binnen is."
          },
          options: [
            {
              text: "Okay, I will inform the channel. Hopefully nothing else goes wrong this time.",
              trans: {
                "zh-TW": "好，我會通知頻道。希望這次不要再出別的狀況了。",
                en: "Pessimistic closing ('Hopefully nothing else goes wrong') leaves a worried impression.",
                es: "Vale, informaré al canal. Ojalá esta vez no salga nada más mal.",
                nl: "Oké, ik zal het kanaal informeren. Hopelijk gaat er deze keer niets anders mis."
              },
              tier: "trap",
              feedback: {
                "zh-TW": "收尾語氣陷阱！最後補一句 Hopefully nothing else goes wrong 會讓原本很穩的會議收在焦慮感上，反而削弱信心。",
                en: "Closing tone trap! Ending with 'Hopefully nothing else goes wrong' undercuts the confidence you just built.",
                es: "¡Trampa de cierre! Terminar con «Hopefully nothing else goes wrong» resta seguridad a un plan que acababas de dejar sólido.",
                nl: "Afsluitingsvalkuil! Eindigen met 'Hopefully nothing else goes wrong' ondermijnt het vertrouwen dat je net hebt opgebouwd."
              },
              npcReact: "Ha, let's stay positive—we've got a good buffer now. Talk soon!"
            },
            {
              text: "Sure, I will write a summary message in Slack after our meeting and update you later.",
              trans: {
                "zh-TW": "好，會議結束後我會在 Slack 寫一則摘要訊息，晚點再向你更新。",
                en: "Polite and clear, though slightly generic ('update you later') without naming the trigger.",
                es: "Claro, escribiré un mensaje resumen en Slack después de nuestra reunión y te actualizaré más tarde.",
                nl: "Zeker, ik schrijf na onze vergadering een samenvatting in Slack en geef je later een update."
              },
              tier: "ok",
              feedback: {
                "zh-TW": "穩健清楚！如果把 update you later 改成更具體的 keep you posted once the patch lands，會更有掌控感。",
                en: "Clear and reliable! Tying your follow-up to a specific milestone ('once the patch lands') sounds even sharper than 'later'.",
                es: "Claro y confiable; vincular el seguimiento a un hito concreto («once the patch lands») suena más preciso que «later».",
                nl: "Duidelijk en betrouwbaar; je update koppelen aan een concreet moment ('once the patch lands') klinkt nog sterker dan 'later'."
              },
              npcReact: "Perfect, thanks! Catch you tomorrow."
            },
            {
              text: "Will do—I'll post a quick recap in Slack right after this call and keep you posted once the patch lands.",
              trans: {
                "zh-TW": "沒問題——講完這通電話我馬上在 Slack 發簡短總結，修補程式一到位就隨時向你回報。",
                en: "Crisp, proactive, and reassuring: 'Will do', 'quick recap', and 'keep you posted'.",
                es: "Hecho: publicaré un resumen rápido en Slack justo después de esta llamada y te mantendré al tanto en cuanto llegue el parche.",
                nl: "Komt in orde—ik zet direct na dit gesprek een korte samenvatting in Slack en houd je op de hoogte zodra de patch binnen is."
              },
              tier: "best",
              feedback: {
                "zh-TW": "俐落滿分！Will do 是超道地的英語職場回應，搭配 quick recap 和 keep you posted，展現高度可靠感。",
                en: "Crisp and confident! 'Will do', 'quick recap', and 'keep you posted' are hallmark phrases of smooth workplace communication.",
                es: "¡Ágil y seguro! «Will do», «quick recap» y «keep you posted» son expresiones clave de la comunicación laboral fluida.",
                nl: "Vlot en zelfverzekerd! 'Will do', 'quick recap' en 'keep you posted' zijn typische professionele uitdrukkingen."
              },
              npcReact: "You're a star—thanks for handling this so proactively. Chat soon!"
            }
          ]
        }
      ],
      keyPhrases: [
        {
          target: "give someone a heads-up",
          pron: "/ɡɪv ˈsʌmwʌn ə ˈhɛdz ʌp/",
          meaning: {
            "zh-TW": "提前通知、先打聲招呼／預警",
            en: "To warn or inform someone in advance so they aren't caught off guard",
            es: "Avisar con antelación para que alguien no se lleve una sorpresa",
            nl: "Iemand alvast waarschuwen of vooraf op de hoogte brengen"
          },
          exampleTarget: "Just giving you a heads-up that the client call moved to 3 p.m.",
          exampleTrans: {
            "zh-TW": "先跟你說一聲，客戶電話改到下午三點了。",
            en: "Just letting you know in advance that the client call is now at 3 p.m.",
            es: "Solo te aviso con antelación que la llamada con el cliente pasó a las 3 p. m.",
            nl: "Even een seintje vooraf dat het klantgesprek naar 15:00 uur is verplaatst."
          }
        },
        {
          target: "hit a snag",
          pron: "/hɪt ə snæɡ/",
          meaning: {
            "zh-TW": "遇到小阻礙、卡關",
            en: "To encounter an unexpected minor obstacle or problem",
            es: "Toparse con un contratiempo o pequeño obstáculo inesperado",
            nl: "Tegen een onverwacht obstakel of probleempje aanlopen"
          },
          exampleTarget: "We hit a snag with the payment integration, so we need an extra day.",
          exampleTrans: {
            "zh-TW": "我們在金流串接上卡關了，所以需要多一天時間。",
            en: "We ran into an unexpected problem with the payment setup, so we need one more day.",
            es: "Nos topamos con un contratiempo en la integración de pagos, así que necesitamos un día extra.",
            nl: "We liepen tegen een probleem aan bij de betaalkoppeling, dus we hebben een extra dag nodig."
          }
        },
        {
          target: "wrap up",
          pron: "/ræp ʌp/",
          meaning: {
            "zh-TW": "收尾、完成（任務或會議）",
            en: "To finish or bring a task, meeting, or phase to a close",
            es: "Concluir, cerrar o dar los últimos retoques a una tarea o reunión",
            nl: "Afronden of afsluiten (van een taak of vergadering)"
          },
          exampleTarget: "Let's wrap up the final tests before we deploy.",
          exampleTrans: {
            "zh-TW": "部署之前我們先把最後的測試收尾吧。",
            en: "Let's finish the remaining tests before we launch.",
            es: "Terminemos las últimas pruebas antes de desplegar.",
            nl: "Laten we de laatste tests afronden voordat we uitrollen."
          }
        },
        {
          target: "workaround",
          pron: "/ˈwɜːrkəraʊnd/",
          meaning: {
            "zh-TW": "替代方案、變通辦法",
            en: "A temporary alternative method to bypass a problem until a full fix is ready",
            es: "Solución alternativa o temporal para sortear un problema",
            nl: "Een tijdelijke omweg of alternatieve oplossing voor een probleem"
          },
          exampleTarget: "Until the bug is patched, we have a simple workaround for users.",
          exampleTrans: {
            "zh-TW": "在臭蟲修補之前，我們先替使用者準備了一個簡單的替代方案。",
            en: "Before the bug is fixed, users can follow an easy temporary solution.",
            es: "Mientras corrigen el fallo, tenemos una solución temporal sencilla para los usuarios.",
            nl: "Totdat de bug is opgelost, hebben we een simpele tijdelijke oplossing voor gebruikers."
          }
        },
        {
          target: "loop in",
          pron: "/luːp ɪn/",
          meaning: {
            "zh-TW": "把某人拉進討論、納入知情範圍",
            en: "To include someone in an email thread, meeting, or conversation so they stay informed",
            es: "Incluir a alguien en una conversación o correo para mantenerlo al tanto",
            nl: "Iemand erbij betrekken of meenemen in een gesprek of e-mail"
          },
          exampleTarget: "Let's loop in the legal team before we finalize the contract.",
          exampleTrans: {
            "zh-TW": "定案合約前，先把法務團隊拉進來一起看吧。",
            en: "Let's include the legal team in the discussion before signing off on the contract.",
            es: "Incluyamos al equipo legal antes de cerrar el contrato.",
            nl: "Laten we het juridische team erbij betrekken voordat we het contract afronden."
          }
        },
        {
          target: "keep someone posted",
          pron: "/kiːp ˈsʌmwʌn ˈpoʊstɪd/",
          meaning: {
            "zh-TW": "隨時向某人更新最新進度",
            en: "To continue updating someone with the latest news or progress",
            es: "Mantener a alguien al tanto de las últimas novedades",
            nl: "Iemand op de hoogte houden van de laatste ontwikkelingen"
          },
          exampleTarget: "Thanks for looking into this—please keep me posted!",
          exampleTrans: {
            "zh-TW": "謝謝你幫忙查這件事——有消息請隨時告訴我！",
            en: "Thanks for checking on this—please let me know as updates come in!",
            es: "Gracias por revisar esto; ¡por favor mantenme al tanto!",
            nl: "Bedankt dat je hiernaar kijkt—houd me alsjeblieft op de hoogte!"
          }
        }
      ]
    },
    {
      id: "rp_en_b2_refund",
      level: "B2",
      icon: "💳",
      nativeTitle: "Resolving a Duplicate Charge",
      title: {
        "zh-TW": "客服通話：堅定且有禮貌地處理重複扣款",
        en: "Resolving a Duplicate Charge",
        es: "Reclamar un cobro duplicado",
        nl: "Dubbele afschrijving oplossen"
      },
      setting: {
        "zh-TW": "你在信用卡帳單上發現 CloudStream 重複扣款兩筆 $49.99。現在你致電帳務客服 Rachel，需要冷靜舉證、堅定婉拒折抵點數，並爭取全額退回原信用卡。",
        en: "You spotted a duplicate $49.99 charge from CloudStream on your credit card statement. You're calling billing support agent Rachel to present the facts, decline store credit firmly, and secure a full card refund.",
        es: "Detectaste un cobro duplicado de $49.99 de CloudStream en tu estado de cuenta. Llamas a Rachel, de soporte de facturación, para presentar las pruebas, rechazar el crédito en cuenta con firmeza y conseguir el reembolso a tu tarjeta.",
        nl: "Je hebt een dubbele afschrijving van $49,99 van CloudStream op je creditcardoverzicht ontdekt. Je belt facturatiemedewerker Rachel om de feiten te presenteren, winkeltegoed beleefd maar beslist af te wijzen en een volledige terugbetaling op je kaart te regelen."
      },
      npcName: "Rachel",
      npcAvatar: "🎧",
      npcRole: {
        "zh-TW": "帳務客服專員",
        en: "Billing Support Specialist",
        es: "Especialista de facturación",
        nl: "Facturatiespecialist"
      },
      turns: [
        {
          npc: "Thank you for calling CloudStream Billing, this is Rachel speaking. I've pulled up your account—how can I help you today?",
          npcTrans: {
            "zh-TW": "感謝致電 CloudStream 帳務中心，我是 Rachel。我已經調出您的帳戶資料了——請問今天有什麼我可以協助您的？",
            en: "Thanks for calling CloudStream Billing, I'm Rachel. I have your account open—what can I assist you with?",
            es: "Gracias por llamar a Facturación de CloudStream, le habla Rachel. Ya tengo su cuenta en pantalla; ¿en qué puedo ayudarle hoy?",
            nl: "Bedankt voor het bellen met CloudStream Facturatie, u spreekt met Rachel. Ik heb uw account erbij gepakt—waarmee kan ik u vandaag helpen?"
          },
          goal: {
            "zh-TW": "有禮貌且切中要點地說明重複扣款的金額與日期。",
            en: "State the billing issue clearly with the exact amount, date, and polite intent.",
            es: "Expón el cobro duplicado con claridad indicando el monto exacto y la fecha.",
            nl: "Leg de dubbele afschrijving helder uit met het exacte bedrag en de datum."
          },
          options: [
            {
              text: "Hi Rachel, thanks for picking up. I'm calling because I noticed a duplicate charge of $49.99 on my statement from May 3rd, and I'd like to get that sorted out.",
              trans: {
                "zh-TW": "嗨 Rachel，謝謝接聽。我打來是因為我在五月三號的帳單上發現一筆 $49.99 的重複扣款，希望能請你協助處理。",
                en: "Polite, composed, and specific: gives the amount, date, and goal ('get that sorted out') without hostility.",
                es: "Hola, Rachel, gracias por atender. Llamo porque noté un cobro duplicado de $49.99 en mi estado de cuenta del 3 de mayo y quisiera resolverlo.",
                nl: "Hoi Rachel, bedankt voor het opnemen. Ik bel omdat ik een dubbele afschrijving van $49,99 op mijn afschrift van 3 mei zag, en ik wil dat graag laten oplossen."
              },
              tier: "best",
              feedback: {
                "zh-TW": "高段位開場！先致謝建立合作氣氛，接著精準報出 duplicate charge、金額與日期，再用 get that sorted out 清楚表達訴求。",
                en: "Strong opening! Being calm and specific ('duplicate charge of $49.99 from May 3rd', 'get that sorted out') gets the agent on your side immediately.",
                es: "¡Excelente inicio! Ser claro y específico («duplicate charge», monto y fecha, «get that sorted out») predispone muy bien a la agente.",
                nl: "Sterke opening! Rustig en specifiek blijven ('duplicate charge', bedrag, datum, 'get that sorted out') zorgt dat de medewerker graag meewerkt."
              },
              npcReact: "Of course, I'd be happy to look into that for you right away."
            },
            {
              text: "Your company stole $49.99 from my card! I demand you return my money immediately.",
              trans: {
                "zh-TW": "你們公司從我卡裡偷了 $49.99！我要求你們立刻把錢還給我。",
                en: "Hostile and accusatory ('stole', 'demand') puts the support agent straight on the defensive.",
                es: "¡Su empresa robó $49.99 de mi tarjeta! Exijo que me devuelvan mi dinero de inmediato.",
                nl: "Jullie bedrijf heeft $49,99 van mijn kaart gestolen! Ik eis dat jullie mijn geld onmiddellijk teruggeven."
              },
              tier: "trap",
              feedback: {
                "zh-TW": "情緒陷阱！用 stole（偷）和 demand（強硬要求）指控第一線客服，只會讓對方進入防禦模式，反而拉長處理時間。",
                en: "Tone trap! Accusing an agent of stealing ('stole', 'demand') triggers defensiveness and makes resolution slower, not faster.",
                es: "¡Trampa de tono! Acusar de robo («stole») y exigir («demand») pone a la defensiva a quien puede ayudarte.",
                nl: "Toonvalkuil! Beschuldigen van diefstal ('stole') en eisen ('demand') zet de medewerker in de verdediging en vertraagt de oplossing."
              },
              npcReact: "I understand how frustrating an unexpected charge can be, sir/ma'am. Let me check the ledger calmly so we can see what happened."
            },
            {
              text: "Hello Rachel. I saw on my bank statement that you charged me $49.99 two times on May 3rd, and I want to fix this.",
              trans: {
                "zh-TW": "你好 Rachel。我在銀行帳單上看到你們五月三號扣了我兩次 $49.99，我想把這件事處理好。",
                en: "Clear and factual, though 'charged me two times' and 'I want to fix this' are a touch blunt.",
                es: "Hola, Rachel. Vi en mi estado bancario que me cobraron $49.99 dos veces el 3 de mayo y quiero arreglar esto.",
                nl: "Hallo Rachel. Ik zag op mijn bankafschrift dat jullie op 3 mei twee keer $49,99 hebben afgeschreven en ik wil dit oplossen."
              },
              tier: "ok",
              feedback: {
                "zh-TW": "事實清楚也沒失禮，但 duplicate charge 和 I'd like to get that sorted out 比 charged me two times 與 I want to 更道地圓融。",
                en: "Clear and polite enough! Using 'duplicate charge' and 'I'd like to get that sorted out' sounds smoother and more idiomatic.",
                es: "Claro y directo; decir «duplicate charge» y «I'd like to get that sorted out» suena más idiomático y diplomático.",
                nl: "Duidelijk en feitelijk; 'duplicate charge' en 'I'd like to get that sorted out' klinken idiomatischer en diplomatieker."
              },
              npcReact: "Got it—let me take a quick look at your billing history."
            }
          ]
        },
        {
          npc: "Hmm, on my screen I'm only seeing one active invoice for May 3rd. Are you sure the second line isn't just a temporary bank authorization hold?",
          npcTrans: {
            "zh-TW": "嗯，我畫面上只看到一筆五月三號的有效帳單。您確定第二筆不是銀行暫時的預授權扣款嗎？",
            en: "I only see one invoice for May 3rd on my end. Could the second charge just be a temporary pending hold from your bank?",
            es: "Mmm, en mi pantalla solo veo una factura activa del 3 de mayo. ¿Seguro que la segunda línea no es solo una retención temporal de autorización del banco?",
            nl: "Hmm, op mijn scherm zie ik maar één actieve factuur voor 3 mei. Weet u zeker dat de tweede regel niet slechts een tijdelijke reservering van de bank is?"
          },
          goal: {
            "zh-TW": "冷靜反駁「只是預授權」的推測，並主動提供已入帳且有兩組不同交易編號的具體證據。",
            en: "Politely push back on the hold assumption using concrete proof (both posted, two transaction IDs).",
            es: "Descarta con educación la hipótesis de la retención usando pruebas concretas (ambos cargos asentados y dos ID de transacción).",
            nl: "Weerleg beleefd de aanname van een reservering met concreet bewijs (beide definitief geboekt, twee transactienummers)."
          },
          options: [
            {
              text: "No, they are not pending anymore. Both payments went through and they have different reference numbers. I can tell you the numbers.",
              trans: {
                "zh-TW": "不是，它們已經不是待處理狀態了。兩筆付款都已入帳，而且有不同的參考編號。我可以唸給你聽。",
                en: "Clear and helpful with solid facts, though slightly plain in phrasing.",
                es: "No, ya no están pendientes. Ambos pagos se procesaron y tienen distintos números de referencia. Puedo dártelos.",
                nl: "Nee, ze staan niet meer in behandeling. Beide betalingen zijn doorgevoerd en hebben verschillende referentienummers. Ik kan ze voorlezen."
              },
              tier: "ok",
              feedback: {
                "zh-TW": "證據扎實、口氣冷靜！加上緩衝語（I thought so at first too）以及銀行常用詞 posted 和 transaction IDs 會更有說服力。",
                en: "Solid facts and calm tone! Adding a brief cushion ('I thought so at first too') and banking terms like 'posted' and 'transaction IDs' elevates it further.",
                es: "Buenos datos y tono sereno. Añadir «I thought so at first too» y términos bancarios como «posted» y «transaction IDs» lo hace aún más convincente.",
                nl: "Sterke feiten en kalme toon! Met een zachte brug ('I thought so at first too') en banktermen als 'posted' en 'transaction IDs' klinkt het nog overtuigender."
              },
              npcReact: "Oh, two separate reference numbers? Yes, please read those out so I can search our gateway logs."
            },
            {
              text: "I thought so at first too, but both charges have already posted—not pending—with two different transaction IDs. I'd be happy to read them out to you.",
              trans: {
                "zh-TW": "我一開始也這樣以為，但兩筆款項都已經正式入帳了——不是待處理——而且各有不同的交易編號。我很樂意唸給你查。",
                en: "Diplomatic, authoritative, and collaborative: validates her check, uses precise banking terms ('posted', 'transaction IDs'), and offers proof.",
                es: "Al principio pensé lo mismo, pero ambos cargos ya quedaron asentados —no pendientes— con dos ID de transacción distintos. Con gusto te los dicto.",
                nl: "Dat dacht ik eerst ook, maar beide bedragen zijn al definitief geboekt—niet meer gereserveerd—met twee verschillende transactie-ID's. Ik lees ze graag even voor."
              },
              tier: "best",
              feedback: {
                "zh-TW": "B2 談判典範！先說 I thought so at first too 幫對方留台階，再精準用 posted（已入帳）對比 pending（待處理）並主動報交易碼，專業度滿點。",
                en: "B2 persuasion at its best! Validating her guess ('I thought so at first too') before sharing precise proof ('posted', 'transaction IDs') keeps things smooth and decisive.",
                es: "¡Persuasión B2 ejemplar! Validar su suposición antes de dar pruebas precisas («posted», «transaction IDs») resuelve el caso rápido y sin roces.",
                nl: "Schoolvoorbeeld van B2-communicatie! Eerst haar gedachte erkennen en dan precies bewijs geven ('posted', 'transaction IDs') werkt snel en soepel."
              },
              npcReact: "Ah, thank you for checking that! Go ahead and read me both IDs—I'll trace them in our payment processor."
            },
            {
              text: "That's impossible, you are obviously looking at the wrong screen. My bank never makes mistakes.",
              trans: {
                "zh-TW": "那不可能，你顯然看錯畫面了。我的銀行從來不會出錯。",
                en: "Dismissive and confrontational—questioning the agent's competence instead of sharing verifiable details.",
                es: "Eso es imposible, obviamente estás mirando la pantalla equivocada. Mi banco nunca comete errores.",
                nl: "Dat is onmogelijk, je kijkt duidelijk naar het verkeerde scherm. Mijn bank maakt nooit fouten."
              },
              tier: "trap",
              feedback: {
                "zh-TW": "溝通陷阱！質疑客服看錯畫面（obviously looking at the wrong screen）不僅沒提供線索，還徒增對立；拿出交易編號才是最快解法。",
                en: "Communication trap! Insulting the agent's competence adds friction without providing the transaction details she actually needs to find the error.",
                es: "¡Trampa de comunicación! Cuestionar la capacidad de la agente solo genera fricción y no aporta los códigos que necesita para rastrear el error.",
                nl: "Communicatievalkuil! De medewerker aanvallen levert alleen weerstand op zonder de transactiegegevens te geven die ze nodig heeft."
              },
              npcReact: "I'm looking at your exact account profile—if you have a transaction ID from your bank, that would help me dig deeper."
            }
          ]
        },
        {
          npc: "Aha—you're right, I found it! Our gateway retried the payment by mistake. I'm so sorry about that. I can apply $49.99 as account credit toward next month's bill right now!",
          npcTrans: {
            "zh-TW": "啊哈——你說得對，我找到了！我們的金流系統誤觸重試付款。非常抱歉。我現在可以立刻把 $49.99 轉成帳戶折抵金，扣抵下個月帳單！",
            en: "You're right, I tracked it down—our payment system charged you twice by mistake. I apologize! I can immediately add $49.99 as credit for next month.",
            es: "¡Ajá, tienes razón, lo encontré! Nuestra pasarela reintentó el pago por error. Lo siento muchísimo. ¡Puedo aplicar $49.99 como crédito en tu cuenta para la factura del mes que viene ahora mismo!",
            nl: "Aha—u hebt gelijk, ik heb het gevonden! Onze betaalgateway heeft de betaling per ongeluk opnieuw uitgevoerd. Mijn excuses daarvoor. Ik kan direct $49,99 als tegoed op uw account zetten voor volgende maand!"
          },
          goal: {
            "zh-TW": "感謝她查出原因，但堅定婉拒帳戶折抵，要求全額退回原信用卡。",
            en: "Thank her for finding the error, politely decline account credit, and insist on a refund to your original card.",
            es: "Agradece que encontrara el fallo, rechaza con firmeza el crédito en cuenta y pide el reembolso a tu tarjeta original.",
            nl: "Bedank haar voor het opsporen van de fout, wijs het tegoed beslist af en vraag om terugbetaling op je oorspronkelijke kaart."
          },
          options: [
            {
              text: "Are you kidding me? Account credit is useless! You have no right to keep my money!",
              trans: {
                "zh-TW": "你在開我玩笑嗎？帳戶折抵根本沒用！你們沒權利扣住我的錢！",
                en: "Overly aggressive—even when you're in the right, snapping at the agent makes escalation harder.",
                es: "¿Es una broma? ¡El crédito en cuenta no sirve de nada! ¡No tienen derecho a quedarse con mi dinero!",
                nl: "Meen je dat nou? Accounttegoed is waardeloos! Jullie hebben geen recht om mijn geld vast te houden!"
              },
              tier: "trap",
              feedback: {
                "zh-TW": "過度激動陷阱！即使你完全站得住腳，說 Are you kidding me? 仍顯得失態；在英文談判裡，冷靜堅定（firm but polite）反而更有力量。",
                en: "Escalation trap! Even when you're 100% right, 'Are you kidding me?' escalates emotionally. Firm, calm boundaries carry far more authority.",
                es: "¡Trampa emocional! Aunque tengas toda la razón, decir «Are you kidding me?» tensa todo. Un límite firme y sereno tiene mucha más fuerza.",
                nl: "Escalatievalkuil! Zelfs als je volledig gelijk hebt, werkt 'Are you kidding me?' averechts. Een rustige, duidelijke grens is veel effectiever."
              },
              npcReact: "I completely understand why you're upset—I was only offering credit because it's instant, not to hold onto your money."
            },
            {
              text: "Thank you for finding the error, but I don't want account credit. Please refund the $49.99 directly to my credit card instead.",
              trans: {
                "zh-TW": "謝謝你找出錯誤，但我不要帳戶折抵。請把 $49.99 直接退回我的信用卡。",
                en: "Clear, polite, and direct—states your boundary cleanly, though slightly blunt with 'I don't want'.",
                es: "Gracias por encontrar el error, pero no quiero crédito en cuenta. Por favor reembolsa los $49.99 directamente a mi tarjeta de crédito.",
                nl: "Bedankt voor het vinden van de fout, maar ik wil geen accounttegoed. Stort de $49,99 alstublieft direct terug op mijn creditcard."
              },
              tier: "ok",
              feedback: {
                "zh-TW": "立場明確、禮貌得體！若點出「因為是貴司帳務錯誤（billing error on your end）」並用 I'd really prefer...，說服力會更上一層樓。",
                en: "Clear and polite! Adding the reason ('since it was a billing error on your end') and softening 'I don't want' to 'I'd prefer... rather than' sounds even more polished.",
                es: "Claro y respetuoso. Añadir la razón («since it was a billing error on your end») y usar «I'd prefer... rather than» suena aún más persuasivo.",
                nl: "Duidelijk en beleefd! De reden noemen ('since it was a billing error on your end') en 'I'd prefer... rather than' klinken nog sterker."
              },
              npcReact: "Totally fair—let me check what it takes to issue a direct card refund."
            },
            {
              text: "I appreciate you tracking that down, Rachel. However, since it was a billing error on your end, I'd really prefer a full refund back to my original card rather than account credit.",
              trans: {
                "zh-TW": "謝謝你幫忙查出來，Rachel。不過既然這是貴公司那邊的帳務錯誤，我還是希望能全額退回原本的信用卡，而不是帳戶折抵。",
                en: "Firm, courteous, and logical: thanks her ('tracking that down'), states responsibility neutrally ('on your end'), and sets a clear preference.",
                es: "Agradezco que lo hayas rastreado, Rachel. Sin embargo, dado que fue un error de facturación de su parte, preferiría un reembolso completo a mi tarjeta original en lugar de crédito en cuenta.",
                nl: "Ik waardeer het dat je dat hebt opgespoord, Rachel. Aangezien het echter een facturatiefout aan jullie kant was, geef ik echt de voorkeur aan een volledige terugbetaling op mijn oorspronkelijke kaart in plaats van tegoed."
              },
              tier: "best",
              feedback: {
                "zh-TW": "教科書級的「柔中帶剛」！tracking that down 表達感謝，on your end 客觀點出責任歸屬，再用 I'd really prefer... rather than... 堅定表明立場。",
                en: "Masterclass in being firm yet polite! 'Tracking that down' builds rapport, 'billing error on your end' states the principle calmly, and 'I'd prefer... rather than' sets a clear boundary.",
                es: "¡Clase magistral de firmeza cortés! «Tracking that down» genera cercanía, «on your end» aclara la responsabilidad sin atacar, y «I'd really prefer... rather than» fija el límite.",
                nl: "Meesterlijk beleefd én beslist! 'Tracking that down' toont waardering, 'on your end' benoemt de fout zakelijk en 'I'd really prefer... rather than' zet een heldere grens."
              },
              npcReact: "That makes complete sense, especially since it was our system error."
            }
          ]
        },
        {
          npc: "I totally get that—just a quick heads-up, though: a direct card refund needs supervisor sign-off and can take up to 14 business days, whereas credit hits instantly. Still want to go the refund route?",
          npcTrans: {
            "zh-TW": "我完全理解——不過先提醒您一下：直接退刷信用卡需要主管核准，最長可能要 14 個工作天，但折抵金馬上就生效。您還是要走退款流程嗎？",
            en: "I understand—just so you know, a card refund requires supervisor approval and can take up to 14 business days, while credit is immediate. Do you still prefer the refund?",
            es: "Lo entiendo perfectamente, aunque te aviso: el reembolso directo a la tarjeta requiere aprobación de un supervisor y puede tardar hasta 14 días hábiles, mientras que el crédito es inmediato. ¿Sigues prefiriendo el reembolso?",
            nl: "Dat snap ik helemaal—even ter info: een directe terugbetaling op uw kaart vereist goedkeuring van een supervisor en kan tot 14 werkdagen duren, terwijl tegoed direct zichtbaar is. Wilt u toch voor de terugbetaling gaan?"
          },
          goal: {
            "zh-TW": "不因流程較久而退讓，禮貌但堅定地請她轉請主管核准信用卡退款。",
            en: "Stand your ground calmly and ask her to escalate for supervisor approval.",
            es: "Mantente firme con calma y pídele que escale el caso para la aprobación del supervisor.",
            nl: "Blijf rustig bij je standpunt en vraag haar om goedkeuring van de supervisor te regelen."
          },
          options: [
            {
              text: "Fine, whatever, just give me the credit then if it's going to be such a hassle.",
              trans: {
                "zh-TW": "算了隨便吧，如果這麼麻煩的話那就給我折抵金好了。",
                en: "Caving in trap! Giving up your core goal ('Fine, whatever') leaves you with store credit and sounds passive-aggressive.",
                es: "Bueno, da igual, entonces dame el crédito si va a ser tanto lío.",
                nl: "Nou ja, laat maar, geef me dan dat tegoed maar als het zo'n gedoe is."
              },
              tier: "trap",
              feedback: {
                "zh-TW": "退讓陷阱！一聽到要等就說 Fine, whatever，不但放棄了原本應得的原卡退款，語氣還帶點負氣不甘。",
                en: "Goal & tone trap! Saying 'Fine, whatever' both gives up the refund you're entitled to and sounds passive-aggressive.",
                es: "¡Trampa de concesión! Decir «Fine, whatever» te hace renunciar al reembolso que te corresponde y suena pasivo-agresivo.",
                nl: "Toegeefvalkuil! Met 'Fine, whatever' geef je de terugbetaling op waar je recht op hebt én klink je passief-agressief."
              },
              npcReact: "Are you sure? I really don't mind asking my supervisor if you'd rather have it back on your card."
            },
            {
              text: "I understand it takes an extra step, and I'm fine waiting for the standard processing window—could you please escalate this to your supervisor so we can get the card refund underway?",
              trans: {
                "zh-TW": "我理解這需要多一道程序，我也願意等待一般作業時間——可以請你呈報主管，讓我們啟動信用卡退款嗎？",
                en: "Calm, firm, and crystal clear: acknowledges the process, removes the waiting objection, and uses 'escalate' + 'get underway'.",
                es: "Entiendo que requiere un paso adicional y no tengo problema en esperar el plazo estándar; ¿podrías escalarlo a tu supervisor para poner en marcha el reembolso a la tarjeta?",
                nl: "Ik begrijp dat het een extra stap kost en ik vind het prima om op de standaard verwerkingstijd te wachten—zou je dit aan je supervisor kunnen voorleggen zodat we de terugbetaling in gang kunnen zetten?"
              },
              tier: "best",
              feedback: {
                "zh-TW": "超有格局！直接化解「要等比較久」的阻力（I'm fine waiting for the standard processing window），再用 escalate 和 get... underway 穩穩推進退款。",
                en: "Composed and effective! You neutralize the delay friction and politely use 'escalate' and 'get the card refund underway' to keep things moving.",
                es: "¡Sereno y muy eficaz! Desactivas la objeción de la espera y usas «escalate» y «get underway» con total naturalidad.",
                nl: "Rustig en doeltreffend! Je neemt het bezwaar van de wachttijd weg en gebruikt 'escalate' en 'get underway' heel professioneel."
              },
              npcReact: "Absolutely—let me put you on a quick two-minute hold while I get my supervisor's sign-off."
            },
            {
              text: "That's okay, I don't mind waiting for the refund. Please ask your supervisor to approve the refund to my card.",
              trans: {
                "zh-TW": "沒關係，我不介意等退款。請麻煩你請主管核准退回我的信用卡。",
                en: "Polite and clear—keeps your boundary well, just slightly repetitive with 'refund'.",
                es: "Está bien, no me importa esperar el reembolso. Por favor pídele a tu supervisor que apruebe el reembolso a mi tarjeta.",
                nl: "Dat is prima, ik vind het niet erg om op de terugbetaling te wachten. Vraag uw supervisor alstublieft om de terugbetaling op mijn kaart goed te keuren."
              },
              tier: "ok",
              feedback: {
                "zh-TW": "立場很穩也有禮貌！只是連用了兩次 refund，改成 escalate this 和 get the card refund underway 會更有 B2 的流暢度。",
                en: "Clear and steady! Varying the phrasing instead of repeating 'refund' twice—like 'escalate this' and 'get it underway'—makes it sound even smoother.",
                es: "Firme y amable; evitar repetir «refund» dos veces con frases como «escalate this» y «get it underway» eleva el nivel.",
                nl: "Duidelijk en beslist; door niet twee keer 'refund' te herhalen maar 'escalate this' en 'get it underway' te gebruiken klinkt het vloeiender."
              },
              npcReact: "Sure thing! Give me just a couple of minutes on hold to get that approved."
            }
          ]
        },
        {
          npc: "Thanks for holding! My supervisor signed off right away—I've triggered the $49.99 refund back to your card, and you should see it within 5 to 7 business days.",
          npcTrans: {
            "zh-TW": "謝謝久候！我主管立刻核准了——我已經啟動 $49.99 退回您的信用卡，您應該會在 5 到 7 個工作天內看到入帳。",
            en: "Thanks for waiting! My supervisor approved it right away—the $49.99 card refund is processed and should arrive in 5–7 business days.",
            es: "¡Gracias por esperar! Mi supervisor lo aprobó enseguida: ya activé el reembolso de $49.99 a tu tarjeta y deberías verlo en 5 a 7 días hábiles.",
            nl: "Bedankt voor het wachten! Mijn supervisor heeft het direct goedgekeurd—ik heb de terugbetaling van $49,99 naar uw kaart in gang gezet en u zou het binnen 5 tot 7 werkdagen moeten zien."
          },
          goal: {
            "zh-TW": "禮貌索取書面退款確認信與案件編號，為自己留存紀錄。",
            en: "Politely ask for an email confirmation receipt and a case reference number for your records.",
            es: "Pide con amabilidad un correo de confirmación y un número de caso para tu registro.",
            nl: "Vraag beleefd om een bevestigingsmail en een referentienummer voor je eigen administratie."
          },
          options: [
            {
              text: "That's great to hear, thank you. Before we wrap up, could you email me a confirmation receipt and give me a case reference number for my records?",
              trans: {
                "zh-TW": "聽到這消息太好了，謝謝你。在我們結束通話前，可以寄一封確認收據給我，並給我一組案件編號留存紀錄嗎？",
                en: "Warm, thorough, and idiomatic: 'Before we wrap up', 'confirmation receipt', and 'for my records'.",
                es: "Qué buena noticia, gracias. Antes de terminar, ¿podrías enviarme un comprobante de confirmación por correo y darme un número de referencia del caso para mi registro?",
                nl: "Fijn om te horen, dank je wel. Voordat we afronden, zou je mij een bevestigingsbewijs kunnen mailen en een referentienummer kunnen geven voor mijn administratie?"
              },
              tier: "best",
              feedback: {
                "zh-TW": "細節控滿分！for my records（供我留存紀錄）是很道地又不帶質疑語氣的說法，讓客服很樂意配合。",
                en: "Spot on! 'For my records' is the magic polite phrase—it asks for documentation professionally without implying distrust.",
                es: "¡Excelente detalle! «For my records» es la frase ideal: pide respaldo escrito de forma profesional y sin sonar desconfiado.",
                nl: "Uitstekend! 'For my records' is de perfecte beleefde formule om schriftelijke bevestiging te vragen zonder wantrouwend te klinken."
              },
              npcReact: "Of course! I'm sending the receipt right now, and your case number is CS-84291."
            },
            {
              text: "Thank you. Can you also send me an email confirming the refund and tell me the ticket number?",
              trans: {
                "zh-TW": "謝謝你。你也可以寄一封確認退款的電子郵件給我，並告訴我單號嗎？",
                en: "Polite and practical—gets everything you need cleanly.",
                es: "Gracias. ¿También puedes enviarme un correo confirmando el reembolso y decirme el número de ticket?",
                nl: "Bedankt. Kun je me ook een e-mail sturen ter bevestiging van de terugbetaling en het ticketnummer geven?"
              },
              tier: "ok",
              feedback: {
                "zh-TW": "非常清楚實用！若把 Can you 改成 could you 並補上 for my records，語氣會更圓潤自然。",
                en: "Clear and practical! Switching 'Can you' to 'Could you' and adding 'for my records' gives it an extra B2 polish.",
                es: "Claro y práctico; cambiar «Can you» por «Could you» y añadir «for my records» lo hace aún más fino.",
                nl: "Duidelijk en praktisch; 'Could you' en 'for my records' geven het net dat beetje extra B2-finesse."
              },
              npcReact: "Absolutely—just hit send on the email, and your reference number is CS-84291."
            },
            {
              text: "Okay, I trust you. Just make sure it actually shows up, or I will call back very angry.",
              trans: {
                "zh-TW": "好，我相信你。只要確保它真的有入帳，不然我會很生氣地再打來。",
                en: "Misses getting written proof and ends with a needless threat.",
                es: "Bueno, confío en ti. Solo asegúrate de que realmente aparezca, o volveré a llamar muy enojado.",
                nl: "Oké, ik vertrouw je. Zorg er maar voor dat het echt verschijnt, anders bel ik heel boos terug."
              },
              tier: "trap",
              feedback: {
                "zh-TW": "實用與禮貌雙重失分！沒拿到單號和信件留底，還加了一句威脅（or I will call back very angry），對已經幫你解決問題的客服很不妥。",
                en: "Double trap! You skip getting a case number for protection AND add an unnecessary threat after the agent just solved your problem.",
                es: "¡Doble trampa! Te quedas sin comprobante por escrito y añades una amenaza innecesaria después de que la agente ya resolvió tu problema.",
                nl: "Dubbele valkuil! Je vraagt geen schriftelijk bewijs én voegt een onnodig dreigement toe nadat ze je juist heeft geholpen."
              },
              npcReact: "I promise it's processed—let me still email you the receipt and case #CS-84291 so you have peace of mind."
            }
          ]
        },
        {
          npc: "Alright, that confirmation email should be hitting your inbox right now, and your reference is #CS-84291. Is there anything else I can help you with today?",
          npcTrans: {
            "zh-TW": "好了，確認信現在應該已經寄到您的信箱，案件編號是 #CS-84291。請問今天還有其他需要我協助的地方嗎？",
            en: "The confirmation email should arrive in your inbox any second, and your case number is #CS-84291. Can I help with anything else?",
            es: "Listo, ese correo de confirmación debería estar llegando a tu bandeja ahora mismo, y tu referencia es #CS-84291. ¿Hay algo más en lo que pueda ayudarte hoy?",
            nl: "Goed, die bevestigingsmail zou nu in uw inbox moeten verschijnen en uw referentie is #CS-84291. Kan ik u vandaag verder nog ergens mee helpen?"
          },
          goal: {
            "zh-TW": "覆誦確認收到編號與信件，禮貌感謝 Rachel 並圓滿結束通話。",
            en: "Confirm you have the case number and email, thank Rachel warmly, and close the call.",
            es: "Confirma que recibiste el número y el correo, agradece a Rachel con amabilidad y cierra la llamada.",
            nl: "Bevestig dat je het nummer en de mail hebt, bedank Rachel vriendelijk en sluit het gesprek af."
          },
          options: [
            {
              text: "Yes, I wrote down the number and got the email. That's all for today, thank you for your help.",
              trans: {
                "zh-TW": "是的，我記下編號也收到信了。今天就這些，謝謝你的幫忙。",
                en: "Polite, clear, and complete—a good everyday closing.",
                es: "Sí, anoté el número y recibí el correo. Eso es todo por hoy, gracias por tu ayuda.",
                nl: "Ja, ik heb het nummer opgeschreven en de e-mail ontvangen. Dat was alles voor vandaag, bedankt voor je hulp."
              },
              tier: "ok",
              feedback: {
                "zh-TW": "禮貌又完整！如果順手覆誦一下編號並加一句 That covers everything / Thanks for your patience，聽起來會更從容道地。",
                en: "Polite and clear! Echoing the case number and using 'That covers everything' adds an extra touch of natural B2 polish.",
                es: "Amable y completo. Repetir el número de caso y usar «That covers everything» le da un toque aún más natural.",
                nl: "Beleefd en volledig. Het nummer even herhalen en 'That covers everything' toevoegen klinkt nog natuurlijker."
              },
              npcReact: "My pleasure! Have a wonderful rest of your day."
            },
            {
              text: "Nothing else. Next time please make sure your billing system actually works properly.",
              trans: {
                "zh-TW": "沒有別的事了。下次請確保你們的帳務系統真的有正常運作。",
                en: "Parting jab—blaming a front-line agent for backend software bugs leaves a sour final note.",
                es: "Nada más. La próxima vez por favor asegúrense de que su sistema de facturación funcione bien de verdad.",
                nl: "Verder niets. Zorg er de volgende keer alstublieft voor dat jullie facturatiesysteem echt goed werkt."
              },
              tier: "trap",
              feedback: {
                "zh-TW": "尾刀陷阱！問題已經圓滿解決，臨走前再酸客服一句系統爛，不但沒幫助（她不是工程師），也讓原本專業的通話失色。",
                en: "Parting-shot trap! After the agent resolved everything smoothly, a sarcastic parting jab sounds petty—she didn't code the billing system.",
                es: "¡Trampa del último comentario! Lanzar una pulla sarcástica después de que ya resolvieron tu caso resulta innecesario y poco elegante.",
                nl: "Naschopvalkuil! Een sarcastische sneer na een nette oplossing klinkt kleinzerig—de medewerker heeft het systeem niet gebouwd."
              },
              npcReact: "We've already flagged the glitch with engineering. Thanks for your patience, and take care."
            },
            {
              text: "Got it, #CS-84291—and the email just landed in my inbox. That covers everything. Thanks for your patience and help today, Rachel!",
              trans: {
                "zh-TW": "收到，#CS-84291——而且信剛進我信箱了。都處理完畢了。謝謝你今天的耐心和協助，Rachel！",
                en: "Warm, thorough, and natural: repeats the reference, confirms receipt ('landed in my inbox'), and closes graciously.",
                es: "Anotado, #CS-84291, y el correo acaba de llegar a mi bandeja. Con eso queda todo cubierto. ¡Gracias por tu paciencia y ayuda hoy, Rachel!",
                nl: "Genoteerd, #CS-84291—en de mail is net in mijn inbox binnengekomen. Daarmee is alles geregeld. Bedankt voor je geduld en hulp vandaag, Rachel!"
              },
              tier: "best",
              feedback: {
                "zh-TW": "完美收官！覆誦編號確保零誤會，landed in my inbox 和 That covers everything 超道地，最後連名帶姓致謝既大方又專業。",
                en: "Flawless wrap-up! Repeating the case number prevents mix-ups, 'landed in my inbox' and 'That covers everything' sound super natural, and thanking Rachel by name ends on a high note.",
                es: "¡Cierre impecable! Repetir el número evita errores, «landed in my inbox» y «That covers everything» suenan muy naturales, y despedirse por su nombre es un gran detalle.",
                nl: "Foutloze afronding! Het nummer herhalen voorkomt fouten, 'landed in my inbox' en 'That covers everything' klinken heel natuurlijk, en haar bij naam bedanken is attent."
              },
              npcReact: "You're so welcome! Thanks for being a pleasure to work with—have a great rest of your day!"
            }
          ]
        }
      ],
      keyPhrases: [
        {
          target: "sort out",
          pron: "/sɔːrt aʊt/",
          meaning: {
            "zh-TW": "處理好、解決（問題或混亂狀況）",
            en: "To resolve a problem, misunderstanding, or administrative issue",
            es: "Resolver o aclarar un problema o asunto pendiente",
            nl: "Uitzoeken en oplossen (van een probleem of kwestie)"
          },
          exampleTarget: "I called the airline to sort out the seat mix-up before our flight.",
          exampleTrans: {
            "zh-TW": "我在起飛前打給航空公司把座位搞混的事處理好了。",
            en: "I phoned the airline to resolve the seat confusion before we flew.",
            es: "Llamé a la aerolínea para resolver la confusión de asientos antes del vuelo.",
            nl: "Ik belde de luchtvaartmaatschappij om de stoelverwarring voor onze vlucht op te lossen."
          }
        },
        {
          target: "track down",
          pron: "/træk daʊn/",
          meaning: {
            "zh-TW": "查出、追蹤找到（紀錄、檔案或人）",
            en: "To locate a hard-to-find record, person, or piece of information",
            es: "Rastrear y localizar un registro, dato o persona difícil de hallar",
            nl: "Opsporen of terugvinden (van een gegeven, dossier of persoon)"
          },
          exampleTarget: "Thanks for tracking down the original invoice so quickly.",
          exampleTrans: {
            "zh-TW": "謝謝你這麼快就查出原本的發票。",
            en: "Thanks for finding the original invoice so fast.",
            es: "Gracias por localizar la factura original tan rápido.",
            nl: "Bedankt dat je de oorspronkelijke factuur zo snel hebt opgespoord."
          }
        },
        {
          target: "on your end",
          pron: "/ɒn jʊər ɛnd/",
          meaning: {
            "zh-TW": "在貴方／你那邊（常用於客觀界定系統或責任歸屬）",
            en: "From your side or organization's system/responsibility",
            es: "De tu lado o de parte de su empresa/sistema",
            nl: "Aan jouw/jullie kant (bijvoorbeeld in jullie systeem of verantwoordelijkheid)"
          },
          exampleTarget: "Could you check if the transfer went through on your end?",
          exampleTrans: {
            "zh-TW": "可以請你確認一下，你們那邊有收到這筆轉帳嗎？",
            en: "Can you verify whether the transfer shows up in your system?",
            es: "¿Podrías revisar si la transferencia figura de su lado?",
            nl: "Kun je kijken of de overboeking aan jullie kant is doorgekomen?"
          }
        },
        {
          target: "get something underway",
          pron: "/ɡɛt ˈsʌmθɪŋ ˌʌndərˈweɪ/",
          meaning: {
            "zh-TW": "讓某件事正式啟動、開始進行",
            en: "To start a process or get something moving",
            es: "Poner en marcha un trámite o proceso",
            nl: "Iets in gang zetten of opstarten"
          },
          exampleTarget: "Let's sign the paperwork today so we can get the refund underway.",
          exampleTrans: {
            "zh-TW": "我們今天就把文件簽一簽，好讓退款流程趕快啟動。",
            en: "Let's sign the forms today so the refund process can begin.",
            es: "Firmemos los documentos hoy para poner en marcha el reembolso.",
            nl: "Laten we de papieren vandaag tekenen zodat we de terugbetaling in gang kunnen zetten."
          }
        },
        {
          target: "for my records",
          pron: "/fɔːr maɪ ˈrɛkərdz/",
          meaning: {
            "zh-TW": "供我留存紀錄、建檔備查",
            en: "For my personal documentation and future reference",
            es: "Para mi registro o archivo personal",
            nl: "Voor mijn eigen administratie"
          },
          exampleTarget: "Could you send a PDF copy of the receipt for my records?",
          exampleTrans: {
            "zh-TW": "方便寄一份收據的 PDF 檔給我留存紀錄嗎？",
            en: "Could you email me a PDF receipt so I can keep it on file?",
            es: "¿Podrías enviarme una copia en PDF del recibo para mi registro?",
            nl: "Zou je een pdf-kopie van het betalingsbewijs kunnen sturen voor mijn administratie?"
          }
        },
        {
          target: "billing error",
          pron: "/ˈbɪlɪŋ ˈɛrər/",
          meaning: {
            "zh-TW": "帳務錯誤、計費失誤",
            en: "A mistake in charging or invoicing a customer",
            es: "Error de facturación o cobro indebido",
            nl: "Facturatiefout of foutieve afschrijving"
          },
          exampleTarget: "They waived the late fee immediately once they confirmed it was a billing error.",
          exampleTrans: {
            "zh-TW": "確認是帳務錯誤後，他們立刻免除了滯納金。",
            en: "They removed the late fee right away after confirming they made a charging mistake.",
            es: "Anularon el recargo de inmediato en cuanto confirmaron que fue un error de facturación.",
            nl: "Ze scholden de boete direct kwijt zodra ze bevestigden dat het om een facturatiefout ging."
          }
        }
      ]
    },
    {
      id: "rp_en_b2_debate",
      level: "B2",
      icon: "🗣️",
      nativeTitle: "Hybrid vs. Office Policy Debate",
      title: {
        "zh-TW": "混合辦公政策會議：以外交手腕與數據說服高層",
        en: "Hybrid vs. Office Policy Debate",
        es: "Debate sobre trabajo híbrido vs. oficina",
        nl: "Debat over hybride werken vs. kantoorbeleid"
      },
      setting: {
        "zh-TW": "營運副總 Marcus 剛提議下季起從每週進公司兩天改為五天全面進辦公室。你在高層會議中要展現外交手腕，先同理他的顧慮，再用數據說服他改採「同步錨定日」試辦方案。",
        en: "VP of Operations Marcus just proposed switching from two office days to a five-day return-to-office mandate next quarter. In this leadership meeting, push back diplomatically and persuade him toward a data-backed hybrid pilot.",
        es: "Marcus, vicepresidente de Operaciones, acaba de proponer pasar de dos días presenciales a cinco días obligatorios en la oficina el próximo trimestre. Debes discrepar con diplomacia y persuadirlo con datos hacia un piloto híbrido estructurado.",
        nl: "VP of Operations Marcus stelt voor om volgend kwartaal van twee kantoordagen naar vijf verplichte kantoordagen te gaan. In dit overleg geef je diplomatiek tegengas en overtuig je hem met data van een gestructureerde hybride proef."
      },
      npcName: "Marcus",
      npcAvatar: "👨‍💼",
      npcRole: {
        "zh-TW": "營運副總",
        en: "VP of Operations",
        es: "VP de Operaciones",
        nl: "VP Operations"
      },
      turns: [
        {
          npc: "Thanks for making time, everyone. Frankly, I feel spontaneous collaboration has dipped lately, so I'm leaning toward moving back to five days in the office next quarter. Thoughts?",
          npcTrans: {
            "zh-TW": "謝謝各位抽空。坦白說，我覺得最近的自發性協作變少了，所以我傾向下季恢復每週五天進辦公室。大家有什麼想法？",
            en: "Thanks for joining. Honestly, casual collaboration seems lower recently, so I'm considering a five-day office policy next quarter. What do you think?",
            es: "Gracias por hacerse un hueco. Francamente, siento que la colaboración espontánea ha bajado últimamente, así que me inclino por volver cinco días a la oficina el próximo trimestre. ¿Opiniones?",
            nl: "Bedankt dat jullie tijd hebben gemaakt. Eerlijk gezegd heb ik het gevoel dat spontane samenwerking de laatste tijd is afgenomen, dus ik neig ernaar om volgend kwartaal weer vijf dagen op kantoor te werken. Wat vinden jullie?"
          },
          goal: {
            "zh-TW": "先肯定 Marcus 重視協作的初衷，再圓融帶出不同觀點。",
            en: "Validate Marcus's underlying concern before diplomatically opening the floor to another angle.",
            es: "Valida la preocupación de Marcus antes de introducir con tacto otro punto de vista.",
            nl: "Erken Marcus' zorg over samenwerking voordat je diplomatiek een ander perspectief inbrengt."
          },
          options: [
            {
              text: "I understand why you want more collaboration, Marcus, but I think five days in the office might cause some problems for our teams.",
              trans: {
                "zh-TW": "我理解你為什麼想加強協作，Marcus，但我覺得五天進辦公室可能會對團隊造成一些問題。",
                en: "Respectful and reasonable, though slightly vague ('some problems') and using 'but' directly.",
                es: "Entiendo por qué quieres más colaboración, Marcus, pero creo que cinco días en la oficina podrían causar algunos problemas para nuestros equipos.",
                nl: "Ik begrijp waarom je meer samenwerking wilt, Marcus, maar ik denk dat vijf dagen op kantoor wat problemen kan geven voor onze teams."
              },
              tier: "ok",
              feedback: {
                "zh-TW": "有禮貌也很理性！不過「understand..., but...」稍微有對立感，改成 That said, I'd love to share a bit of nuance... 會更具高階說服力。",
                en: "Polite and measured! Swapping 'but' for 'That said' and offering 'nuance' instead of vague 'problems' sounds much more executive.",
                es: "Educado y sensato; cambiar «but» por «That said» y hablar de «nuance» en lugar de «some problems» suena mucho más ejecutivo.",
                nl: "Beleefd en redelijk; 'That said' en 'a bit of nuance' klinken diplomatieker en sterker dan 'but' en 'some problems'."
              },
              npcReact: "Fair enough—what specific concerns are you hearing from the teams?"
            },
            {
              text: "With all due respect, a five-day office mandate is completely outdated and nobody on the team wants it.",
              trans: {
                "zh-TW": "恕我直言，每週五天進辦公室的規定已經完全過時了，團隊裡根本沒人想要。",
                en: "Confrontational trap! 'With all due respect' often sounds passive-aggressive, and 'outdated' / 'nobody wants it' shuts down dialogue.",
                es: "Con todo respeto, una obligación de cinco días en oficina está totalmente desfasada y nadie en el equipo la quiere.",
                nl: "Met alle respect, een vijfdaagse kantoorplicht is volledig achterhaald en niemand in het team wil dat."
              },
              tier: "trap",
              feedback: {
                "zh-TW": "高階職場陷阱！With all due respect 在實戰中常聽起來像「接下來我要嗆你了」，加上 outdated 和 nobody wants it 會瞬間激怒主管。",
                en: "Executive-room trap! 'With all due respect' often signals hostility, and calling a leader's idea 'outdated' puts them on the defensive instantly.",
                es: "¡Trampa ejecutiva! «With all due respect» suele sonar pasivo-agresivo, y llamar «outdated» a la propuesta del jefe cierra el diálogo al instante.",
                nl: "Directiekamervalkuil! 'With all due respect' klinkt vaak passief-agressief, en het voorstel 'outdated' noemen roept direct weerstand op."
              },
              npcReact: "Let's keep this constructive—calling it outdated doesn't solve the collaboration gap I'm seeing."
            },
            {
              text: "I completely agree that stronger cross-team collaboration matters, Marcus. That said, I'd love to share a bit of nuance from the engineering and design teams before we lock in a five-day mandate.",
              trans: {
                "zh-TW": "我完全同意強化跨團隊協作很重要，Marcus。不過，在我們拍板定案五天進辦公室前，我想分享一下工程與設計團隊這邊的一些細節觀察。",
                en: "Masterful diplomatic pushback: aligns on shared goal first, pivots smoothly with 'That said', and avoids shutting down his idea.",
                es: "Estoy totalmente de acuerdo en que reforzar la colaboración entre equipos importa, Marcus. Dicho esto, me encantaría compartir algunos matices de ingeniería y diseño antes de fijar una política de cinco días.",
                nl: "Ik ben het er helemaal mee eens dat sterkere samenwerking tussen teams belangrijk is, Marcus. Dat gezegd hebbende, deel ik graag wat nuance vanuit engineering en design voordat we een vijfdaagse plicht vastleggen."
              },
              tier: "best",
              feedback: {
                "zh-TW": "極具說服力的外交手腕！先對齊共同目標（cross-team collaboration），再用 That said（話雖如此）和 share a bit of nuance 柔順切入，高層絕對願意聽下去。",
                en: "Superb diplomacy! Aligning on the shared goal first, then pivoting with 'That said' and 'before we lock in' keeps Marcus genuinely receptive.",
                es: "¡Diplomacia impecable! Alinearse primero con el objetivo común y girar con «That said» y «before we lock in» mantiene a Marcus receptivo.",
                nl: "Uitstekende diplomatie! Eerst het gedeelde doel erkennen en dan soepel schakelen met 'That said' en 'before we lock in' houdt Marcus open voor je verhaal."
              },
              npcReact: "Of course—I want the full picture before we decide anything. Go ahead."
            }
          ]
        },
        {
          npc: "I'm listening. My main worry is that remote days slow down quick decisions and make onboarding new hires much harder.",
          npcTrans: {
            "zh-TW": "我洗耳恭聽。我最擔心的是遠距工作日會拖慢快速決策，而且讓新人融入變得困難許多。",
            en: "Go ahead. My biggest concerns are slower ad-hoc decisions and tougher onboarding on remote days.",
            es: "Te escucho. Mi principal preocupación es que los días remotos frenan las decisiones rápidas y complican mucho la incorporación de nuevos ingresos.",
            nl: "Ik luister. Mijn grootste zorg is dat thuiswerkdagen snelle beslissingen vertragen en het inwerken van nieuwe collega's veel lastiger maken."
          },
          goal: {
            "zh-TW": "承認新人培訓的痛點，同時拿出 Q1 數據證明深度工作產出提升，並點出真正問題是進辦公室日期沒對齊。",
            en: "Acknowledge the onboarding point, cite concrete Q1 data on deep work, and pinpoint the real root cause (unaligned office days).",
            es: "Reconoce el punto de la incorporación, cita datos del Q1 sobre trabajo profundo y señala la causa real (días presenciales descoordinados).",
            nl: "Erken het inwerkpunt, noem concrete Q1-cijfers over gefocust werk en wijs de echte oorzaak aan (niet-afgestemde kantoordagen)."
          },
          options: [
            {
              text: "Actually, our productivity is much better at home, so your feeling about slow decisions is not accurate.",
              trans: {
                "zh-TW": "其實我們在家生產力好得多，所以你對決策變慢的感覺並不準確。",
                en: "Dismissive trap! Telling a VP their observation is 'not accurate' without evidence sparks defensiveness.",
                es: "En realidad, nuestra productividad es mucho mejor en casa, así que tu percepción sobre decisiones lentas no es precisa.",
                nl: "Eigenlijk is onze productiviteit thuis veel beter, dus jouw gevoel over trage beslissingen klopt niet."
              },
              tier: "trap",
              feedback: {
                "zh-TW": "反駁陷阱！開頭說 Actually... 又直接否定主管感受（your feeling... is not accurate），還漏掉具體數據，只會演變成各說各話。",
                en: "Pushback trap! Starting with 'Actually' and calling a leader's observation 'not accurate' without backing data turns a discussion into an argument.",
                es: "¡Trampa de réplica! Empezar con «Actually» y decir que la percepción de un directivo «is not accurate» sin datos concretos genera choque.",
                nl: "Tegengasvalkuil! Beginnen met 'Actually' en zeggen dat het gevoel van een leidinggevende niet klopt zonder cijfers, maakt er een welles-nietesdiscussie van."
              },
              npcReact: "Well, I'm looking at missed handoffs across two teams last month, so I wouldn't dismiss it that easily."
            },
            {
              text: "Fair point on onboarding—we've noticed that too. At the same time, our Q1 sprint metrics show deep-work velocity actually rose 18% on remote days, whereas the real bottleneck has been mismatched in-office schedules.",
              trans: {
                "zh-TW": "關於新人培訓你說得很對——我們也有注意到。但同時，我們的 Q1 衝刺數據顯示遠距日的深度工作產出其實提升了 18%，真正的瓶頸反而是大家進辦公室的日期錯開了。",
                en: "Balanced, evidence-based, and insightful: validates onboarding, presents concrete Q1 data, and reframes the root cause cleanly.",
                es: "Buen punto lo de la incorporación; nosotros también lo notamos. Al mismo tiempo, nuestras métricas de sprint del Q1 muestran que la velocidad de trabajo profundo subió un 18 % en días remotos, mientras que el verdadero cuello de botella han sido los horarios presenciales descoordinados.",
                nl: "Terecht punt over het inwerken—dat merken wij ook. Tegelijkertijd laten onze Q1-sprintcijfers zien dat de snelheid van gefocust werk op thuiswerkdagen juist met 18% steeg, terwijl het echte knelpunt de niet-op elkaar aansluitende kantoordagen zijn."
              },
              tier: "best",
              feedback: {
                "zh-TW": "高階說服黃金結構！Fair point 先認同部分事實，At the same time 帶出 18% 硬數據，最後精準重新定義問題（mismatched in-office schedules），無懈可擊。",
                en: "Gold-standard persuasion! 'Fair point' validates him, 'At the same time' introduces hard Q1 data (+18%), and reframing the root cause unlocks a smarter solution.",
                es: "¡Estructura de persuasión de oro! «Fair point» valida su postura, «At the same time» aporta datos sólidos (+18 %) y reencuadrar la causa raíz abre la puerta a una mejor solución.",
                nl: "Gouden overtuigingsstructuur! 'Fair point' erkent zijn zorg, 'At the same time' brengt harde Q1-data (+18%) in en het herformuleren van de oorzaak opent ruimte voor een oplossing."
              },
              npcReact: "Interesting—18% is hard to ignore. And yeah, half the floor was empty when product came in on Wednesday."
            },
            {
              text: "You're right about onboarding, but our Q1 data shows people get 18% more deep work done at home. The main problem is that people come in on different days.",
              trans: {
                "zh-TW": "你說新人培訓是對的，但我們的 Q1 數據顯示大家在家多完成了 18% 的深度工作。主要問題是大家在不同天進公司。",
                en: "Clear and evidence-based! Slightly simpler phrasing than 'Fair point' / 'At the same time' / 'mismatched schedules'.",
                es: "Tienes razón con la incorporación, pero nuestros datos del Q1 muestran que la gente hace un 18 % más de trabajo profundo en casa. El problema principal es que vienen en días distintos.",
                nl: "Je hebt gelijk over het inwerken, maar onze Q1-data laten zien dat mensen thuis 18% meer gefocust werk verzetten. Het grootste probleem is dat iedereen op verschillende dagen komt."
              },
              tier: "ok",
              feedback: {
                "zh-TW": "論點紮實、有理有據！若把 but 換成 At the same time，並用 sprint metrics 和 mismatched schedules，在跨部門高層會議裡會更有份量。",
                en: "Strong logic and data! Swapping 'but' for 'At the same time' and using crisp terms like 'mismatched in-office schedules' gives it an executive edge.",
                es: "Muy buenos argumentos y datos. Cambiar «but» por «At the same time» y usar «mismatched in-office schedules» le da un toque más ejecutivo.",
                nl: "Sterke logica en cijfers! 'At the same time' in plaats van 'but' en 'mismatched in-office schedules' klinken nog zakelijker."
              },
              npcReact: "Hmm, that's a good catch—I did notice teams missing each other in the building."
            }
          ]
        },
        {
          npc: "Okay, you've got my attention on the schedule mismatch. So what kind of concrete setup would actually fix collaboration without sacrificing deep work?",
          npcTrans: {
            "zh-TW": "好，進公司時間錯開這點確實引起我的注意了。那具體來說，怎樣的安排才能真正改善協作，又不犧牲深度工作？",
            en: "The mismatched-schedule point makes sense. What concrete arrangement would improve collaboration while protecting focus time?",
            es: "Bien, lo de los horarios descoordinados me llamó la atención. ¿Qué esquema concreto arreglaría la colaboración sin sacrificar el trabajo profundo?",
            nl: "Oké, dat punt over die niet-afgestemde dagen heeft mijn aandacht. Wat voor concrete opzet zou de samenwerking echt verbeteren zonder gefocust werk op te offeren?"
          },
          goal: {
            "zh-TW": "提出具體折衷方案：週二至週四設定為「全體同步錨定日」做協作與培訓，週一與週五保留遠距專注工作。",
            en: "Propose a clear compromise: three synchronized anchor days (Tue–Thu) for collaboration, Mon & Fri for focused remote work.",
            es: "Propón un compromiso claro: tres días ancla sincronizados (mar–jue) para colaborar, y lunes y viernes remotos para concentración.",
            nl: "Stel een helder compromis voor: drie gezamenlijke ankerdagen (di–do) voor samenwerking, ma en vr thuis voor focuswerk."
          },
          options: [
            {
              text: "What if we piloted three synchronized anchor days—say Tuesday through Thursday—for workshops and onboarding, while keeping Monday and Friday protected for focused remote work?",
              trans: {
                "zh-TW": "不如我們試辦三天全體同步的「錨定日」——例如週二到週四——專門安排工作坊和新人培訓，同時保留週一和週五作為遠距專注工作日？",
                en: "Collaborative, structured, and executive-ready: 'What if we piloted...', 'synchronized anchor days', and 'protected for focused remote work'.",
                es: "¿Qué tal si hacemos un piloto de tres días ancla sincronizados —digamos de martes a jueves— para talleres e incorporación, y mantenemos lunes y viernes protegidos para trabajo remoto enfocado?",
                nl: "Wat als we een proef doen met drie gezamenlijke ankerdagen—zeg dinsdag tot en met donderdag—voor workshops en inwerken, terwijl maandag en vrijdag gereserveerd blijven voor gefocust thuiswerken?"
              },
              tier: "best",
              feedback: {
                "zh-TW": "神來一筆！用 What if we piloted...（試辦）降低高層的決策壓力，anchor days（錨定日）精準專業，同時兼顧雙方最在乎的價值。",
                en: "Brilliant framing! 'What if we piloted...' lowers commitment risk, 'synchronized anchor days' sounds crisp and strategic, and both goals are clearly served.",
                es: "¡Enfoque brillante! «What if we piloted...» reduce la resistencia al cambio, «synchronized anchor days» suena estratégico y atiende ambos objetivos.",
                nl: "Slim verpakt! 'What if we piloted...' verlaagt de drempel, 'synchronized anchor days' klinkt strategisch en beide belangen worden duidelijk gediend."
              },
              npcReact: "Synchronized Tuesday through Thursday—that actually solves the empty-floor problem right away."
            },
            {
              text: "We could try having everyone come in on Tuesday, Wednesday, and Thursday for meetings, and work from home on Monday and Friday.",
              trans: {
                "zh-TW": "我們可以試著讓大家週二、週三、週四進公司開會，然後週一跟週五在家工作。",
                en: "Clear, practical compromise, though 'for meetings' sounds slightly narrower than 'workshops and onboarding'.",
                es: "Podríamos probar que todos vengan martes, miércoles y jueves para reuniones, y trabajen desde casa lunes y viernes.",
                nl: "We kunnen proberen iedereen op dinsdag, woensdag en donderdag naar kantoor te laten komen voor vergaderingen, en maandag en vrijdag thuis te werken."
              },
              tier: "ok",
              feedback: {
                "zh-TW": "方案清楚可行！不過把進辦公室的目的說成 workshops and onboarding（呼應 Marcus 的痛點）比只說 meetings 更有說服力。",
                en: "Solid, clear compromise! Tying office days explicitly to 'workshops and onboarding' (Marcus's exact pain points) rather than just 'meetings' makes it even stronger.",
                es: "Buen compromiso claro. Vincular los días presenciales a «workshops and onboarding» en vez de solo «meetings» conecta mejor con lo que preocupa a Marcus.",
                nl: "Duidelijk compromis! Kantoordagen direct koppelen aan 'workshops and onboarding' in plaats van alleen 'meetings' sluit beter aan op Marcus' zorg."
              },
              npcReact: "Three aligned days makes sense on paper—especially if we cluster team sessions there."
            },
            {
              text: "Why don't we just let every employee decide whenever they feel like coming in? That's more sensible for everyone.",
              trans: {
                "zh-TW": "我們幹嘛不直接讓每位員工想什麼時候進來就什麼時候進來？這樣對大家來說比較合理。",
                en: "Completely ignores Marcus's collaboration problem—total flexibility is what caused the schedule mismatch!",
                es: "¿Por qué no dejamos que cada empleado decida cuándo le apetece venir? Eso es más sensato para todos.",
                nl: "Waarom laten we niet gewoon elke werknemer zelf kiezen wanneer hij of zij zin heeft om te komen? Dat is verstandiger voor iedereen."
              },
              tier: "trap",
              feedback: {
                "zh-TW": "邏輯陷阱！「想來再來（whenever they feel like）」正是原本時間錯開的元兇，完全沒解決 Marcus 擔心的協作與新人培訓問題。",
                en: "Logic trap! 'Whenever they feel like coming in' is the exact free-for-all that caused mismatched schedules—it ignores leadership's core concern.",
                es: "¡Trampa lógica! «Whenever they feel like» es justo lo que causó el desorden de horarios y desatiende por completo la preocupación de Marcus.",
                nl: "Logische valkuil! 'Whenever they feel like' is precies de oorzaak van het huidige probleem en negeert Marcus' kernzorg volledig."
              },
              npcReact: "Wait—that's basically what we have now, and you just said mismatched schedules are the bottleneck!"
            }
          ]
        },
        {
          npc: "I see the appeal, honestly. Still, I worry some department heads will feel three days is too loose to protect team culture and accountability.",
          npcTrans: {
            "zh-TW": "老實說，我能看出這方案的吸引力。不過我還是擔心，有些部門主管會覺得三天太寬鬆，不利於維護團隊文化和當責精神。",
            en: "I see why that's appealing, though I'm concerned some managers may think three days is too loose for culture and accountability.",
            es: "Le veo el atractivo, la verdad. Aun así, me preocupa que algunos jefes de área sientan que tres días es demasiado flexible para cuidar la cultura y la responsabilidad.",
            nl: "Ik zie eerlijk gezegd wel wat erin zit. Toch ben ik bang dat sommige afdelingshoofden drie dagen te vrijblijvend vinden voor de cultuur en verantwoordelijkheid."
          },
          goal: {
            "zh-TW": "同理高層顧慮，提出 90 天試辦期與具體可量化的評估指標（如新人上手速度、交付率、留任率）來化解疑慮。",
            en: "Validate the concern and propose a 90-day pilot with concrete, measurable benchmarks.",
            es: "Valida esa inquietud y propón un piloto de 90 días con indicadores claros y medibles.",
            nl: "Erken de zorg en stel een proef van 90 dagen voor met duidelijke, meetbare criteria."
          },
          options: [
            {
              text: "That's a totally valid concern. To take the guesswork out of it, we could run a 90-day pilot with clear benchmarks—like onboarding ramp time, sprint delivery, and retention—and revisit the data together.",
              trans: {
                "zh-TW": "這完全是合理的顧慮。為了避免憑感覺猜測，我們可以跑一個 90 天試辦期，訂出明確指標——例如新人上手時間、衝刺交付率和留任率——到期再一起檢視數據。",
                en: "Strategic, reassuring, and data-driven: 'valid concern', 'take the guesswork out of it', '90-day pilot', and 'clear benchmarks'.",
                es: "Es una preocupación totalmente válida. Para eliminar conjeturas, podríamos hacer un piloto de 90 días con indicadores claros —como tiempo de adaptación, entrega de sprints y retención— y revisar los datos juntos.",
                nl: "Dat is een heel terechte zorg. Om het giswerk eruit te halen, kunnen we een proef van 90 dagen draaien met duidelijke ijkpunten—zoals inwerktijd, sprintoplevering en retentie—en samen de data evalueren."
              },
              tier: "best",
              feedback: {
                "zh-TW": "高層最愛聽的語言！take the guesswork out of it（消除猜測）搭配 90-day pilot 與三項具體指標，把主觀爭論轉成客觀實驗，極具說服力。",
                en: "Executive-level persuasion! 'Take the guesswork out of it' plus concrete pilot metrics turns an emotional policy debate into a low-risk, measurable test.",
                es: "¡Persuasión de nivel directivo! «Take the guesswork out of it» junto con métricas concretas transforma el debate en una prueba medible y de bajo riesgo.",
                nl: "Overtuigingskracht op directieniveau! 'Take the guesswork out of it' plus concrete meetpunten maken van een meningsverschil een meetbaar experiment."
              },
              npcReact: "Now you're speaking my language—if it's measurable and time-boxed, I can actually sell that to the exec team."
            },
            {
              text: "If managers can't manage hybrid teams, that's a leadership training problem, not a policy problem.",
              trans: {
                "zh-TW": "如果主管管不好混合團隊，那是領導培訓的問題，不是辦公政策的問題。",
                en: "Combative trap! Criticizing department heads in front of a VP alienates allies instead of solving the concern.",
                es: "Si los gerentes no saben dirigir equipos híbridos, es un problema de capacitación, no de política.",
                nl: "Als managers geen hybride teams kunnen aansturen, is dat een trainingsprobleem, geen beleidsprobleem."
              },
              tier: "trap",
              feedback: {
                "zh-TW": "樹敵陷阱！就算你心裡這樣想，在副總面前把矛頭指向其他部門主管，只會讓對方替同僚護航，導致提案破局。",
                en: "Political trap! Even if partly true, blaming other managers in front of the VP creates instant resistance instead of winning buy-in.",
                es: "¡Trampa política! Aunque tenga algo de cierto, atacar a otros gerentes ante el vicepresidente genera rechazo en vez de consenso.",
                nl: "Politieke valkuil! Ook al zit er een kern van waarheid in, andere managers aanvallen bij de VP roept weerstand op in plaats van draagvlak."
              },
              npcReact: "Easy—our managers are juggling a lot already. We need a policy they feel confident enforcing, not criticism."
            },
            {
              text: "I understand that worry. We could test this for 90 days, measure onboarding speed and team results, and then review whether it works.",
              trans: {
                "zh-TW": "我理解那個擔憂。我們可以先測試 90 天，衡量新人上手速度和團隊成果，再檢討有沒有用。",
                en: "Sensible and clear—proposes a solid trial, just slightly simpler in phrasing.",
                es: "Entiendo esa preocupación. Podríamos probarlo durante 90 días, medir la rapidez de incorporación y los resultados del equipo, y luego revisar si funciona.",
                nl: "Ik begrijp die zorg. We kunnen dit 90 dagen testen, de inwerksnelheid en teamresultaten meten en daarna beoordelen of het werkt."
              },
              tier: "ok",
              feedback: {
                "zh-TW": "很穩健的提議！把 test this 和 team results 升級成 run a 90-day pilot、clear benchmarks 與 revisit the data together，專業氣場會更強。",
                en: "Very sensible! Upgrading 'test this' and 'team results' to 'run a 90-day pilot with clear benchmarks' makes it sound even more executive-ready.",
                es: "Propuesta muy sensata; usar «run a 90-day pilot» y «clear benchmarks» en vez de «test this» eleva mucho el tono ejecutivo.",
                nl: "Heel verstandig voorstel! 'Run a 90-day pilot' en 'clear benchmarks' klinken net wat krachtiger op directieniveau."
              },
              npcReact: "A 90-day trial with real numbers would definitely make it easier to pitch to the other leads."
            }
          ]
        },
        {
          npc: "One honest question before we wrap up—you mentioned retention. Do you really think a strict five-day mandate would put key talent at risk?",
          npcTrans: {
            "zh-TW": "結束前我坦白問一個問題——你剛剛提到留任率。你真的覺得嚴格的五天進辦公室規定會讓我們流失關鍵人才嗎？",
            en: "One candid question—you brought up retention. Would a strict five-day policy genuinely risk losing key employees?",
            es: "Una pregunta sincera antes de cerrar: mencionaste la retención. ¿De verdad crees que una política estricta de cinco días pondría en riesgo a talento clave?",
            nl: "Nog één eerlijke vraag voordat we afronden—je noemde retentie. Denk je echt dat een strikte vijfdaagse plicht ons belangrijk talent zou kosten?"
          },
          goal: {
            "zh-TW": "坦誠且客觀地反映資深員工的通勤與留任風險，切忌聽起來像威脅要離職。",
            en: "Share honest, diplomatic feedback on retention risk without sounding like an ultimatum.",
            es: "Comparte con sinceridad y tacto el riesgo de rotación sin sonar como una amenaza.",
            nl: "Deel eerlijk en diplomatiek het verlooprisico zonder te klinken alsof je dreigt met ontslag."
          },
          options: [
            {
              text: "Yes, honestly, some senior staff live far away and might look for other jobs if we require five days. Three days would help us keep them.",
              trans: {
                "zh-TW": "是的，老實說，有些資深員工住得很遠，如果要求五天他們可能會開始找別的工作。三天能幫我們留住他們。",
                en: "Honest and respectful—communicates the risk clearly without sounding threatening.",
                es: "Sí, honestamente, algunos empleados sénior viven lejos y podrían buscar otros trabajos si exigimos cinco días. Tres días nos ayudarían a retenerlos.",
                nl: "Ja, eerlijk gezegd wonen sommige senior medewerkers ver weg en zouden ze misschien ander werk zoeken bij vijf dagen. Drie dagen helpt om hen te behouden."
              },
              tier: "ok",
              feedback: {
                "zh-TW": "坦誠又有分寸，沒帶威脅感！若用 Candidly、senior contributors、avoidable turnover 等商務詞彙，整體說服力會更加分。",
                en: "Honest and tactful! Using sharper leadership phrasing like 'Candidly', 'senior contributors', and 'avoidable turnover' elevates it to full B2+ polish.",
                es: "Sincero y respetuoso; incorporar vocabulario ejecutivo como «Candidly» y «avoidable turnover» pule aún más el mensaje.",
                nl: "Eerlijk en tactvol! Termen als 'Candidly', 'senior contributors' en 'avoidable turnover' tillen het naar een nog hoger niveau."
              },
              npcReact: "Good to know—replacing senior engineers right now would cost us way more than two remote days."
            },
            {
              text: "Candidly, yes—several senior contributors commute over an hour each way and cited hybrid flexibility as a key reason they joined. A structured three-day model lets us strengthen culture without risking avoidable turnover.",
              trans: {
                "zh-TW": "坦白說，會——好幾位資深骨幹單程通勤超過一小時，當初加入的關鍵原因之一就是混合辦公彈性。結構化的三天模式讓我們既能強化文化，又不必冒著原本可以避免的人員流失風險。",
                en: "Candid, grounded in concrete facts (one-hour commute, hiring reason), and frames the solution as a win-win ('without risking avoidable turnover').",
                es: "Con franqueza, sí: varios colaboradores sénior tienen más de una hora de traslado por trayecto y señalaron la flexibilidad híbrida como un motivo clave al sumarse. Un modelo estructurado de tres días fortalece la cultura sin arriesgar una rotación evitable.",
                nl: "Eerlijk gezegd wel—verschillende senior medewerkers reizen meer dan een uur enkele reis en noemden hybride flexibiliteit als een belangrijke reden om hier te komen. Een gestructureerd driedaags model versterkt de cultuur zonder vermijdbaar verloop te riskeren."
              },
              tier: "best",
              feedback: {
                "zh-TW": "無可挑剔的高階溝通！Candidly 展現坦誠專業，用具體通勤時間和招募動機佐證，最後收在 strengthen culture without risking avoidable turnover，直接打中商業核心。",
                en: "Spot-on executive communication! 'Candidly' signals respectful honesty, concrete commute facts replace speculation, and 'avoidable turnover' speaks directly to business impact.",
                es: "¡Comunicación ejecutiva impecable! «Candidly» transmite franqueza respetuosa, los hechos concretos evitan especular y «avoidable turnover» apunta directo al impacto de negocio.",
                nl: "Uitstekende directiecommunicatie! 'Candidly' toont respectvolle eerlijkheid, concrete reistijd onderbouwt het risico en 'avoidable turnover' raakt de zakelijke kern."
              },
              npcReact: "That's a really compelling point—losing seasoned folks right before Q3 would set us back months."
            },
            {
              text: "If you force five days, half the department will probably quit immediately, including me.",
              trans: {
                "zh-TW": "如果你強推五天，半個部門大概會立刻離職，包括我在內。",
                en: "Ultimatum trap! Threatening to quit ('including me') turns a constructive debate into a personal standoff.",
                es: "Si impones cinco días, la mitad del departamento probablemente renuncie de inmediato, incluido yo.",
                nl: "Als je vijf dagen afdwingt, neemt de helft van de afdeling waarschijnlijk meteen ontslag, inclusief ikzelf."
              },
              tier: "trap",
              feedback: {
                "zh-TW": "最後通牒陷阱！誇大其詞（half the department）加上拿自己離職當威脅（including me），只會破壞互信，讓專業建言變成意氣之爭。",
                en: "Ultimatum trap! Exaggerating ('half the department') and threatening to quit destroys trust and derails an otherwise strong business case.",
                es: "¡Trampa de ultimátum! Exagerar y amenazar con renunciar («including me») rompe la confianza y arruina un buen argumento de negocio.",
                nl: "Ultimatumvalkuil! Overdrijven en dreigen zelf op te stappen ('including me') schaadt het vertrouwen en verpest een sterk zakelijk argument."
              },
              npcReact: "Whoa—let's not turn this into ultimatums. I asked for honest risk feedback, not threats."
            }
          ]
        },
        {
          npc: "Alright, you've made a really strong case. Could you draft a one-page proposal for the 90-day anchor-day pilot ahead of Friday's executive review?",
          npcTrans: {
            "zh-TW": "好，你提出的論點真的很有說服力。方便在週五高層檢討會之前，起草一份一頁的 90 天錨定日試辦提案嗎？",
            en: "You've made a very persuasive argument. Could you write up a one-page proposal for the 90-day pilot before Friday's leadership review?",
            es: "Bien, has presentado un caso muy convincente. ¿Podrías redactar una propuesta de una página para el piloto de 90 días con días ancla antes de la revisión ejecutiva del viernes?",
            nl: "Goed, je hebt een heel sterk punt gemaakt. Zou je vóór het directieoverleg van vrijdag een voorstel van één pagina kunnen opstellen voor die 90-dagenproef met ankerdagen?"
          },
          goal: {
            "zh-TW": "積極承接起草任務，承諾在週四早上前交稿讓 Marcus 有時間審閱調整。",
            en: "Accept ownership enthusiastically and commit to sending the draft Thursday morning so Marcus has time to review and tweak it.",
            es: "Asume la tarea con entusiasmo y comprométete a entregar el borrador el jueves por la mañana para que Marcus pueda revisarlo.",
            nl: "Pak de taak enthousiast op en zeg toe het concept donderdagochtend te sturen zodat Marcus tijd heeft om het na te kijken."
          },
          options: [
            {
              text: "Great, I'm glad you finally see it my way. I'll send the document when it's ready.",
              trans: {
                "zh-TW": "太好了，很高興你終於認同我的看法了。文件準備好我再寄給你。",
                en: "Condescending ('finally see it my way') plus a vague timeline ('when it's ready') spoils a hard-won win.",
                es: "Genial, me alegro de que por fin lo veas a mi manera. Te enviaré el documento cuando esté listo.",
                nl: "Geweldig, blij dat je het eindelijk op mijn manier ziet. Ik stuur het document wel als het klaar is."
              },
              tier: "trap",
              feedback: {
                "zh-TW": "得意忘形陷阱！finally see it my way 聽起來高傲刺耳，when it's ready 也沒給具體截止時間，差點把好不容易贏來的支持搞砸。",
                en: "Gloating trap! 'Finally see it my way' sounds smug, and 'when it's ready' is too vague for an executive deadline.",
                es: "¡Trampa de arrogancia! «Finally see it my way» suena soberbio y «when it's ready» es demasiado vago para un plazo ejecutivo.",
                nl: "Hoogmoedvalkuil! 'Finally see it my way' klinkt arrogant en 'when it's ready' is veel te vaag voor een directiedeadline."
              },
              npcReact: "Let's call it finding common ground—and I'll need it by Thursday midday at the latest, please."
            },
            {
              text: "Sure, I will write the one-page proposal with the Q1 numbers and send it to you before Friday.",
              trans: {
                "zh-TW": "好，我會把包含 Q1 數據的一頁提案寫好，週五前寄給你。",
                en: "Clear and dependable, though 'before Friday' is slightly less thoughtful than leaving him buffer time on Thursday.",
                es: "Claro, escribiré la propuesta de una página con los números del Q1 y te la enviaré antes del viernes.",
                nl: "Zeker, ik schrijf het voorstel van één pagina met de Q1-cijfers en stuur het je voor vrijdag."
              },
              tier: "ok",
              feedback: {
                "zh-TW": "清楚可靠！不過週五要開高層會，若主動提前到週四早上交稿讓對方有時間 review and tweak，會顯得更貼心成熟。",
                en: "Dependable and clear! Offering to send it Thursday morning so Marcus has time to review and tweak before Friday's meeting shows extra foresight.",
                es: "Claro y confiable; ofrecer enviarlo el jueves por la mañana para que Marcus pueda revisarlo antes del viernes demuestra gran previsión.",
                nl: "Betrouwbaar en duidelijk; het al donderdagochtend aanbieden zodat Marcus tijd heeft om bij te schaven, toont extra vooruitziendheid."
              },
              npcReact: "Great—try to get it to me by Thursday afternoon if you can, so I can skim it beforehand."
            },
            {
              text: "I'd be glad to—I'll pull together the Q1 metrics and pilot framework by Thursday morning so you have time to review and tweak it before Friday's meeting.",
              trans: {
                "zh-TW": "我很樂意——我會在週四早上前把 Q1 數據和試辦架構整理出來，讓你週五開會前有時間審閱和微調。",
                en: "Proactive, collaborative, and polished: 'pull together', concrete deadline (Thursday morning), and invites Marcus's input ('review and tweak').",
                es: "Con mucho gusto: reuniré las métricas del Q1 y el marco del piloto para el jueves por la mañana, así tendrás tiempo de revisarlo y ajustarlo antes de la reunión del viernes.",
                nl: "Doe ik graag—ik zet de Q1-cijfers en de proefopzet vóór donderdagochtend op een rij, zodat je tijd hebt om het voor het overleg van vrijdag na te kijken en bij te schaven."
              },
              tier: "best",
              feedback: {
                "zh-TW": "滿分收尾！pull together 展現行動力，主動預留週四早上的緩衝時間並邀請他 review and tweak，把對立提案成功轉化為兩人共同打造的方案。",
                en: "Flawless close! 'Pull together', setting a Thursday morning buffer, and inviting Marcus to 'review and tweak' turns your pitch into a shared win.",
                es: "¡Cierre perfecto! «Pull together», dar margen el jueves por la mañana e invitarlo a «review and tweak» convierte tu idea en un proyecto conjunto.",
                nl: "Foutloze afronding! 'Pull together', ruimte inbouwen op donderdagochtend en Marcus uitnodigen om te 'review and tweak' maken er een gezamenlijk voorstel van."
              },
              npcReact: "Appreciate you building in that buffer—thanks for pushing for a smarter solution today!"
            }
          ]
        }
      ],
      keyPhrases: [
        {
          target: "that said",
          pron: "/ðæt sɛd/",
          meaning: {
            "zh-TW": "話雖如此、不過（委婉轉折並引出另一角度）",
            en: "Even so; however (a diplomatic way to pivot after acknowledging a point)",
            es: "Dicho esto; sin embargo (giro diplomático tras reconocer un punto)",
            nl: "Dat gezegd hebbende; echter (diplomatieke overgang naar een ander punt)"
          },
          exampleTarget: "The design looks sleek. That said, we should test it on smaller screens.",
          exampleTrans: {
            "zh-TW": "這設計看起來很俐落。話雖如此，我們還是應該在小螢幕上測試一下。",
            en: "The design looks great; however, we still need to check it on smaller screens.",
            es: "El diseño se ve impecable. Dicho esto, deberíamos probarlo en pantallas más pequeñas.",
            nl: "Het ontwerp ziet er strak uit. Dat gezegd hebbende, moeten we het wel op kleinere schermen testen."
          }
        },
        {
          target: "lock in",
          pron: "/lɒk ɪn/",
          meaning: {
            "zh-TW": "敲定、拍板定案（政策、時間或價格）",
            en: "To finalize and commit firmly to a plan, date, or policy",
            es: "Fijar, cerrar o dejar definitivo un plan, fecha o política",
            nl: "Vastleggen of definitief maken (van een plan, datum of beleid)"
          },
          exampleTarget: "Let's gather team feedback before we lock in the Q3 roadmap.",
          exampleTrans: {
            "zh-TW": "敲定 Q3 產品路線圖之前，我們先蒐集一下團隊意見吧。",
            en: "Let's collect feedback from the team before finalizing the Q3 plan.",
            es: "Recojamos comentarios del equipo antes de cerrar la hoja de ruta del Q3.",
            nl: "Laten we eerst feedback van het team verzamelen voordat we de Q3-roadmap vastleggen."
          }
        },
        {
          target: "anchor days",
          pron: "/ˈæŋkər deɪz/",
          meaning: {
            "zh-TW": "錨定日（混合辦公中全體固定進辦公室協作的日子）",
            en: "Designated days in a hybrid schedule when the whole team works in the office together",
            es: "Días ancla (días fijos en trabajo híbrido en los que todo el equipo coincide en la oficina)",
            nl: "Ankerdagen (vaste dagen bij hybride werken waarop het hele team samen op kantoor is)"
          },
          exampleTarget: "Setting Tuesday and Wednesday as anchor days boosted cross-team collaboration.",
          exampleTrans: {
            "zh-TW": "把週二和週三設為全體進辦錨定日後，跨團隊協作明顯提升了。",
            en: "Making Tuesday and Wednesday shared office days improved teamwork across departments.",
            es: "Fijar martes y miércoles como días ancla impulsó la colaboración entre equipos.",
            nl: "Dinsdag en woensdag als vaste ankerdagen instellen versterkte de samenwerking tussen teams."
          }
        },
        {
          target: "take the guesswork out of",
          pron: "/teɪk ðə ˈɡɛswɜːrk aʊt əv/",
          meaning: {
            "zh-TW": "消除猜測成分、用客觀依據取代憑感覺",
            en: "To remove uncertainty by relying on clear data, rules, or criteria",
            es: "Eliminar las conjeturas basándose en datos o criterios claros",
            nl: "Het giswerk wegnemen door te werken met duidelijke data of criteria"
          },
          exampleTarget: "Clear quarterly metrics take the guesswork out of performance reviews.",
          exampleTrans: {
            "zh-TW": "明確的季度指標能讓績效評估不再靠主觀猜測。",
            en: "Well-defined quarterly metrics remove uncertainty from performance evaluations.",
            es: "Las métricas trimestrales claras eliminan las conjeturas en las evaluaciones de desempeño.",
            nl: "Duidelijke kwartaalcijfers nemen het giswerk weg bij functioneringsgesprekken."
          }
        },
        {
          target: "candidly",
          pron: "/ˈkændɪdli/",
          meaning: {
            "zh-TW": "坦白地、直率而誠懇地",
            en: "Honestly and directly, yet respectfully",
            es: "Con franqueza; de manera sincera y directa",
            nl: "Eerlijk gezegd; openhartig maar respectvol"
          },
          exampleTarget: "Candidly, our current timeline leaves very little room for unexpected delays.",
          exampleTrans: {
            "zh-TW": "坦白說，我們目前的時程幾乎沒有留給突發延誤的緩衝空間。",
            en: "Honestly, our current schedule has almost no buffer for surprises.",
            es: "Con franqueza, nuestro calendario actual deja muy poco margen para imprevistos.",
            nl: "Eerlijk gezegd laat onze huidige planning nauwelijks ruimte voor onverwachte vertragingen."
          }
        },
        {
          target: "pull together",
          pron: "/pʊl təˈɡɛðər/",
          meaning: {
            "zh-TW": "彙整、整理出（簡報、數據或提案）",
            en: "To assemble or compile materials, data, or a document quickly and neatly",
            es: "Reunir y armar datos, materiales o una propuesta",
            nl: "Samenstellen of op een rij zetten (van data, een voorstel of presentatie)"
          },
          exampleTarget: "I'll pull together a short deck summarizing the pilot results before Friday.",
          exampleTrans: {
            "zh-TW": "我會在週五前整理一份簡短簡報，總結試辦結果。",
            en: "I'll assemble a brief slide deck covering the pilot findings before Friday.",
            es: "Reuniré una presentación breve resumiendo los resultados del piloto antes del viernes.",
            nl: "Ik stel voor vrijdag een korte presentatie samen met de resultaten van de proef."
          }
        }
      ]
    }
  ];
})();
