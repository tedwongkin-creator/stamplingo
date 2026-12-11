(function () {
  window.CourseRoleplays = window.CourseRoleplays || {};
  window.CourseRoleplays["es"] = [
    {
      id: "rp_es_a1_tapas",
      level: "A1",
      icon: "🥘",
      nativeTitle: "En el bar de tapas",
      title: {
        "zh-TW": "馬德里小酒館點餐",
        en: "Ordering at a Madrid Tapas Bar",
        es: "En un bar de tapas en Madrid",
        nl: "Bestellen in een tapasbar in Madrid"
      },
      setting: {
        "zh-TW": "一個陽光明媚的午後，你走進馬德里拉丁區熱鬧的小酒館。你要找座位、點飲料與下酒小菜、說明飲食偏好，最後結帳。",
        en: "On a sunny afternoon, you step into a lively tapas bar in Madrid's La Latina neighborhood. Ask for a table, order drinks and tapas, mention a dietary preference, and pay the bill.",
        es: "En una tarde soleada, entras en un animado bar de tapas del barrio de La Latina, en Madrid. Pides mesa, bebidas y tapas, explicas tu preferencia alimentaria y pagas la cuenta.",
        nl: "Op een zonnige middag stap je een gezellige tapasbar binnen in de wijk La Latina in Madrid. Je vraagt om een tafel, bestelt drankjes en tapas, geeft een dieetwens aan en rekent af."
      },
      npcName: "Carlos",
      npcAvatar: "👨‍🍳",
      npcRole: {
        "zh-TW": "服務生",
        en: "Waiter",
        es: "Camarero",
        nl: "Ober"
      },
      turns: [
        {
          npc: "¡Hola, buenas tardes! Bienvenidos. ¿Sois dos personas? ¿Preferís sentaros dentro o en la terraza?",
          npcTrans: {
            "zh-TW": "你好，午安！歡迎光臨。請問是兩位嗎？你們比較想坐室內還是露天座位？",
            en: "Hello, good afternoon! Welcome. Are there two of you? Would you prefer to sit inside or on the terrace?",
            es: "Saludo cordial: te pregunta si sois dos y si preferís mesa en el interior o fuera en la terraza.",
            nl: "Hallo, goedemiddag! Welkom. Zijn jullie met z'n tweeën? Zitten jullie liever binnen of op het terras?"
          },
          goal: {
            "zh-TW": "禮貌地回應你們是兩位，並表示想坐露天座位。",
            en: "Politely confirm there are two of you and ask for a table on the terrace.",
            es: "Confirma con educación que sois dos y pide una mesa en la terraza.",
            nl: "Bevestig beleefd dat jullie met z'n tweeën zijn en vraag om een tafel op het terras."
          },
          options: [
            {
              text: "Hola. Dos personas, terraza por favor.",
              trans: {
                "zh-TW": "你好。兩位，露天座位，謝謝。",
                en: "Hello. Two people, terrace please.",
                es: "Saludo breve pidiendo sitio para dos en la terraza.",
                nl: "Hallo. Twee personen, terras alstublieft."
              },
              tier: "ok",
              feedback: {
                "zh-TW": "表達很清楚且有禮貌！如果能補上完整的動詞（例如「¿Tiene una mesa libre...?」），聽起來會更自然道地。",
                en: "Clear and polite! Adding a full verb phrase like «¿Tiene una mesa libre...?» makes it sound even more natural.",
                es: "Se entiende perfectamente y es educado. Con un verbo completo como «¿Tiene una mesa libre...?» sonará aún más natural.",
                nl: "Duidelijk en beleefd! Met een volledige zin zoals «¿Tiene una mesa libre...?» klinkt het nog natuurlijker."
              },
              npcReact: "¡Claro! Pasad por aquí, tengo una mesita muy buena fuera."
            },
            {
              text: "¡Buenas tardes! Sí, somos dos. ¿Tiene una mesa libre en la terraza, por favor?",
              trans: {
                "zh-TW": "午安！對，我們兩位。請問露天座位有空桌嗎？謝謝。",
                en: "Good afternoon! Yes, there are two of us. Do you have a free table on the terrace, please?",
                es: "Respuesta completa, amable y muy natural para pedir mesa en un bar.",
                nl: "Goedemiddag! Ja, we zijn met z'n tweeën. Heeft u een vrije tafel op het terras, alstublieft?"
              },
              tier: "best",
              feedback: {
                "zh-TW": "太棒了！你使用了正確的「somos dos」與禮貌問句「¿Tiene una mesa libre...?」，非常道地。",
                en: "Excellent! Using «somos dos» and the polite question «¿Tiene una mesa libre...?» sounds completely natural.",
                es: "¡Genial! Usar «somos dos» y «¿Tiene una mesa libre...?» es educado y totalmente natural.",
                nl: "Uitstekend! «Somos dos» en de beleefde vraag «¿Tiene una mesa libre...?» klinken heel natuurlijk."
              },
              npcReact: "¡Perfecto! Justo se acaba de quedar libre una mesa al sol. Seguidme."
            },
            {
              text: "Dame una mesa fuera. Rápido.",
              trans: {
                "zh-TW": "給我一張外面的桌子。快一點。",
                en: "Give me a table outside. Quickly.",
                es: "Orden demasiado brusca y sin cortesía.",
                nl: "Geef me een tafel buiten. Snel."
              },
              tier: "trap",
              feedback: {
                "zh-TW": "直接用命令式「Dame」加上「Rápido」在西班牙語中顯得非常無禮！點餐或找座位時，記得用「¿Tiene...?」或加上「por favor」。",
                en: "Using a blunt imperative like «Dame» with «Rápido» sounds rude in Spanish. Use «¿Tiene...?» and «por favor» instead.",
                es: "Usar el imperativo seco «Dame» con «Rápido» resulta muy descortés. Mejor preguntar con «¿Tiene...?» y «por favor».",
                nl: "De directe gebiedende wijs «Dame» met «Rápido» klinkt erg onbeleefd. Gebruik liever «¿Tiene...?» en «por favor»."
              },
              npcReact: "Uf, tranquilo... A ver si nos queda alguna mesa libre por allí."
            }
          ]
        },
        {
          npc: "Aquí tenéis la carta. ¿Qué queréis tomar para beber mientras miráis las tapas?",
          npcTrans: {
            "zh-TW": "這是菜單。你們看小菜的同時，想先點什麼飲料呢？",
            en: "Here is the menu. What would you like to drink while you look at the tapas?",
            es: "Os entrega la carta y os pregunta qué bebidas queréis pedir primero.",
            nl: "Hier is de menukaart. Wat willen jullie drinken terwijl jullie naar de tapas kijken?"
          },
          goal: {
            "zh-TW": "禮貌地點兩杯飲料（例如無氣泡礦泉水和夏日紅酒）。",
            en: "Politely order drinks (for example, still water and a tinto de verano).",
            es: "Pide bebidas con educación (por ejemplo, agua sin gas y un tinto de verano).",
            nl: "Bestel beleefd drankjes (bijvoorbeeld plat water en een tinto de verano)."
          },
          options: [
            {
              text: "Para beber, quiero un tinto de verano y un agua sin gas, por favor.",
              trans: {
                "zh-TW": "飲料的話，我要一杯夏日紅酒和一瓶無氣泡水，謝謝。",
                en: "To drink, I'd like a tinto de verano and a still water, please.",
                es: "Forma muy natural de pedir bebidas especificando si el agua es sin gas.",
                nl: "Om te drinken wil ik graag een tinto de verano en een plat water, alstublieft."
              },
              tier: "best",
              feedback: {
                "zh-TW": "非常道地！「Para beber, quiero...」搭配「agua sin gas」（無氣泡水）是西班牙酒吧最常聽到的點法。",
                en: "Spot on! «Para beber, quiero...» and «agua sin gas» (still water) are exactly how locals order in Spain.",
                es: "¡Perfecto! «Para beber, quiero...» y especificar «agua sin gas» es exactamente como se pide en España.",
                nl: "Helemaal goed! «Para beber, quiero...» en «agua sin gas» (plat water) zijn precies hoe men in Spanje bestelt."
              },
              npcReact: "¡Marchando! Un tinto de verano bien frío y un agua sin gas."
            },
            {
              text: "Soy mucha sed. Necesito agua.",
              trans: {
                "zh-TW": "我是很口渴。我需要水。",
                en: "I am a lot of thirst. I need water.",
                es: "Error clásico: en español se dice «tengo sed», no «soy sed».",
                nl: "Ik ben veel dorst. Ik heb water nodig."
              },
              tier: "trap",
              feedback: {
                "zh-TW": "小心常見陷阱！西班牙語表示口渴要用「tener sed」（Tengo mucha sed），不能用「ser」。",
                en: "Watch out for a classic trap! In Spanish, you say «tengo mucha sed» (using «tener»), never «soy sed».",
                es: "¡Cuidado con este error típico! Para expresar sed siempre se usa el verbo «tener» («tengo mucha sed»), nunca «ser».",
                nl: "Pas op voor deze klassieke valkuil! In het Spaans zeg je «tengo mucha sed» (met «tener»), nooit «soy sed»."
              },
              npcReact: "Jeje, querrás decir «tengo mucha sed». Ahora mismo te traigo agua fresca."
            },
            {
              text: "Un agua y una cerveza, por favor.",
              trans: {
                "zh-TW": "一瓶水和一杯啤酒，謝謝。",
                en: "A water and a beer, please.",
                es: "Pedido corto y correcto para dos bebidas.",
                nl: "Een water en een biertje, alstublieft."
              },
              tier: "ok",
              feedback: {
                "zh-TW": "簡潔而且有禮貌！在西班牙點生啤時，還可以學說道地的「una caña」喔。",
                en: "Short and polite! In Spain, you can also order a small draft beer by asking for «una caña».",
                es: "Sencillo y educado. En España también puedes pedir una cerveza de barril diciendo «una caña».",
                nl: "Kort en beleefd! In Spanje kun je een klein tapbiertje ook bestellen met «una caña»."
              },
              npcReact: "Estupendo, enseguida os traigo el agua y la cerveza."
            }
          ]
        },
        {
          npc: "Aquí tenéis las bebidas. ¿Ya sabéis qué tapas queréis pedir?",
          npcTrans: {
            "zh-TW": "你們的飲料來了。決定好要點什麼小菜了嗎？",
            en: "Here are your drinks. Do you know which tapas you'd like to order yet?",
            es: "Os sirve las bebidas y os pregunta si ya habéis elegido las tapas.",
            nl: "Hier zijn jullie drankjes. Weten jullie al welke tapas jullie willen bestellen?"
          },
          goal: {
            "zh-TW": "詢問服務生的招牌推薦，並點一份經典馬鈴薯烘蛋或辣味馬鈴薯。",
            en: "Ask the waiter for a recommendation and order a classic tapa.",
            es: "Pide una recomendación al camarero y ordena una tapa clásica.",
            nl: "Vraag de ober om een aanbeveling en bestel een klassieke tapa."
          },
          options: [
            {
              text: "Quiero tapas, pero no sé comer.",
              trans: {
                "zh-TW": "我想要小菜，但我不會吃飯。",
                en: "I want tapas, but I don't know how to eat.",
                es: "Confusión de verbo: «no sé qué pedir» es distinto de «no sé comer».",
                nl: "Ik wil tapas, maar ik weet niet hoe ik moet eten."
              },
              tier: "trap",
              feedback: {
                "zh-TW": "這句話的意思變成「我不會吃東西」啦！想說「不知道要點什麼」，應該用「No sé qué pedir」。",
                en: "That actually means «I don't know how to eat»! To say you don't know what to order, say «No sé qué pedir».",
                es: "Eso significa literalmente que no sabes cómo comer. Para expresar duda al elegir, di «No sé qué pedir».",
                nl: "Dat betekent letterlijk «ik weet niet hoe ik moet eten»! Zeg liever «No sé qué pedir» (ik weet niet wat ik moet bestellen)."
              },
              npcReact: "¡Ja, ja! Seguro que sabes comer muy bien. Si quieres, te digo lo mejor de la casa."
            },
            {
              text: "Queremos patatas bravas y tortilla española, por favor.",
              trans: {
                "zh-TW": "我們要辣味馬鈴薯和西班牙烘蛋，謝謝。",
                en: "We would like patatas bravas and Spanish omelet, please.",
                es: "Pedido directo y correcto de dos tapas clásicas.",
                nl: "We willen graag patatas bravas en Spaanse tortilla, alstublieft."
              },
              tier: "ok",
              feedback: {
                "zh-TW": "點餐非常正確又經典！如果順口問一句「¿Qué nos recomienda?」，還能多練習互動喔。",
                en: "Clear and classic order! Asking «¿Qué nos recomienda?» is a great way to discover house specialties too.",
                es: "Pedido muy correcto y clásico. Preguntar «¿Qué nos recomienda?» también te ayuda a descubrir especialidades.",
                nl: "Duidelijke en klassieke bestelling! Met «¿Qué nos recomienda?» ontdek je ook de specialiteiten van het huis."
              },
              npcReact: "¡Muy buena elección! Las bravas aquí salen con salsa casera."
            },
            {
              text: "Nos gustan las patatas bravas, pero ¿qué nos recomienda de la casa?",
              trans: {
                "zh-TW": "我們喜歡辣味馬鈴薯，但請問這家店有什麼招牌推薦嗎？",
                en: "We like patatas bravas, but what house specialty do you recommend?",
                es: "Excelente frase para pedir una tapa y además preguntar por la especialidad.",
                nl: "We houden van patatas bravas, maar wat raadt u aan als specialiteit van het huis?"
              },
              tier: "best",
              feedback: {
                "zh-TW": "太出色了！「Nos gustan」（我們喜歡）配合複數名詞正確無誤，而且「¿qué nos recomienda?」非常自然道地。",
                en: "Fantastic! «Nos gustan» agrees properly with plural «patatas bravas», and «¿qué nos recomienda?» is wonderfully natural.",
                es: "¡Excelente! «Nos gustan» concuerda bien en plural y «¿qué nos recomienda?» suena muy natural.",
                nl: "Fantastisch! «Nos gustan» klopt grammaticaal bij het meervoud en «¿qué nos recomienda?» klinkt heel natuurlijk."
              },
              npcReact: "Hoy las croquetas y la tortilla recién hecha están espectaculares."
            }
          ]
        },
        {
          npc: "Las croquetas de hoy son de jamón ibérico, ¡vuelan! ¿Os pongo una ración también?",
          npcTrans: {
            "zh-TW": "今天的可樂餅是伊比利火腿口味，賣得超快！要不要也幫你們上一份？",
            en: "Today's croquettes are Iberian ham—they fly off the shelves! Shall I bring you a portion too?",
            es: "Te comenta que las croquetas llevan jamón ibérico y te pregunta si quieres una ración.",
            nl: "De kroketjes van vandaag zijn met Iberische ham, ze vliegen de deur uit! Zal ik daar ook een portie van brengen?"
          },
          goal: {
            "zh-TW": "禮貌說明你不吃肉（或同行朋友吃素），並詢問有哪些不含肉的菜色。",
            en: "Politely explain that you don't eat meat and ask if another dish contains meat.",
            es: "Explica con amabilidad que no comes carne y pregunta por opciones sin carne.",
            nl: "Leg beleefd uit dat je geen vlees eet en vraag of een ander gerecht vlees bevat."
          },
          options: [
            {
              text: "No como carne. Mejor solo la tortilla, por favor.",
              trans: {
                "zh-TW": "我不吃肉。還是只點烘蛋就好，謝謝。",
                en: "I don't eat meat. Better just the omelet, please.",
                es: "Respuesta clara y educada para rechazar las croquetas de jamón.",
                nl: "Ik eet geen vlees. Liever alleen de tortilla, alstublieft."
              },
              tier: "ok",
              feedback: {
                "zh-TW": "簡單明確又有禮貌！你也可以用「¿Lleva carne...?」主動確認其他料理的食材。",
                en: "Clear and polite! You can also ask «¿Lleva carne...?» to double-check ingredients in other tapas.",
                es: "Claro y educado. También puedes preguntar «¿Lleva carne...?» para confirmar los ingredientes de otros platos.",
                nl: "Duidelijk en beleefd! Je kunt ook «¿Lleva carne...?» vragen om ingrediënten van andere gerechten te checken."
              },
              npcReact: "¡Sin problema! Entonces nada de jamón, os traigo la tortilla y las bravas."
            },
            {
              text: "No gusto la carne, soy muy aburrido.",
              trans: {
                "zh-TW": "我不喜歡（誤用）肉，我很無聊。",
                en: "I don't please meat, I am very boring.",
                es: "Error doble: «no me gusta» (no «no gusto») y «aburrido» no tiene relación con la dieta.",
                nl: "Ik beval geen vlees, ik ben erg saai."
              },
              tier: "trap",
              feedback: {
                "zh-TW": "注意兩處錯誤：「不喜歡」要用「No me gusta la carne」，另外「soy aburrido」是「我很無聊」，和吃素（soy vegetariano/a）完全不同喔！",
                en: "Two traps here: «I don't like meat» is «No me gusta la carne», and «soy aburrido» means «I'm boring»—not vegetarian!",
                es: "Dos errores: se dice «No me gusta la carne», y «soy aburrido» no significa vegetariano.",
                nl: "Twee valkuilen: «ik houd niet van vlees» is «No me gusta la carne», en «soy aburrido» betekent «ik ben saai»!"
              },
              npcReact: "¡Qué va, no eres aburrido! No pasa nada, tenemos muchas opciones sin carne."
            },
            {
              text: "Gracias, pero soy vegetariano y no como carne. ¿Los pimientos de Padrón llevan carne?",
              trans: {
                "zh-TW": "謝謝，不過我吃素、不吃肉。請問帕德隆青椒裡面有加肉嗎？",
                en: "Thank you, but I'm vegetarian and I don't eat meat. Do the Padrón peppers contain meat?",
                es: "Explicación muy clara y educada; además usas «¿llevan carne?» para comprobar otro plato.",
                nl: "Dank u, maar ik ben vegetariër en eet geen vlees. Zit er vlees in de pimientos de Padrón?"
              },
              tier: "best",
              feedback: {
                "zh-TW": "超讚！「¿Lleva(n) carne?」是在西班牙餐廳確認食材最實用的萬用句型。",
                en: "Awesome! «¿Lleva(n) carne?» is the single most useful phrase in Spanish restaurants for checking ingredients.",
                es: "¡Excelente! «¿Llevan carne?» es la frase clave para preguntar por los ingredientes en cualquier restaurante.",
                nl: "Geweldig! «¿Llevan carne?» is de handigste zin in Spaanse restaurants om naar ingrediënten te vragen."
              },
              npcReact: "¡Para nada! Solo aceite de oliva y sal gorda. Te apunto unos pimientos y la tortilla."
            }
          ]
        },
        {
          npc: "Aquí tenéis todo. ¿Qué tal está la comida? ¿Necesitáis algo más?",
          npcTrans: {
            "zh-TW": "菜都上齊囉。餐點還合胃口嗎？還需要什麼嗎？",
            en: "Here is everything. How is the food? Do you need anything else?",
            es: "Os pregunta si os gusta la comida y si os falta algo en la mesa.",
            nl: "Hier is alles. Hoe smaakt het eten? Hebben jullie nog iets nodig?"
          },
          goal: {
            "zh-TW": "稱讚食物非常好吃，並禮貌地多要一些麵包或餐巾紙。",
            en: "Compliment the food and politely ask for some bread or napkins.",
            es: "Elogia la comida y pide con educación un poco de pan o servilletas.",
            nl: "Geef een compliment over het eten en vraag beleefd om brood of servetten."
          },
          options: [
            {
              text: "Todo está riquísimo, gracias. ¿Nos puede traer un poco de pan, por favor?",
              trans: {
                "zh-TW": "每道菜都超級好吃，謝謝。請問可以幫我們拿一點麵包嗎？",
                en: "Everything is delicious, thank you. Could you bring us a little bread, please?",
                es: "Elogio muy natural («riquísimo») seguido de una petición muy educada.",
                nl: "Alles is heerlijk, dank u. Kunt u ons nog een beetje brood brengen, alstublieft?"
              },
              tier: "best",
              feedback: {
                "zh-TW": "完美！誇食物好吃用「está riquísimo」（搭配 estar），再用「¿Nos puede traer...?」請服務生拿東西，滿分禮貌。",
                en: "Perfect! Using «está riquísimo» (with «estar» for taste) and «¿Nos puede traer...?» sounds effortlessly polite.",
                es: "¡Perfecto! «Está riquísimo» (con «estar») y «¿Nos puede traer...?» suenan súper naturales y amables.",
                nl: "Perfect! «Está riquísimo» (met «estar» voor smaak) en «¿Nos puede traer...?» klinken heel natuurlijk en beleefd."
              },
              npcReact: "¡Me alegro mucho! Ahora mismo os traigo una cesta de pan recién cortado."
            },
            {
              text: "Muy bien, gracias. Un poco de pan, por favor.",
              trans: {
                "zh-TW": "很好，謝謝。請給我們一點麵包。",
                en: "Very good, thank you. A little bread, please.",
                es: "Respuesta correcta y amable, aunque bastante breve.",
                nl: "Heel goed, bedankt. Een beetje brood, alstublieft."
              },
              tier: "ok",
              feedback: {
                "zh-TW": "回應自然而且有禮貌！想讓讚美更有感染力，可以試著說「¡Está riquísimo!」或「¡Está buenísimo!」。",
                en: "Natural and polite! To sound even more enthusiastic about food, try «¡Está riquísimo!».",
                es: "Correcto y educado. Para sonar más expresivo con la comida, prueba decir «¡Está riquísimo!».",
                nl: "Natuurlijk en beleefd! Om nog enthousiaster te klinken over eten, probeer «¡Está riquísimo!»."
              },
              npcReact: "¡Claro que sí! En un segundo os traigo el pan."
            },
            {
              text: "La comida está muy mala, gracias.",
              trans: {
                "zh-TW": "這食物非常難吃，謝謝。",
                en: "The food is very bad, thank you.",
                es: "Decir «muy mala» significa que no te gusta nada; contradice el «gracias».",
                nl: "Het eten is heel slecht, bedankt."
              },
              tier: "trap",
              feedback: {
                "zh-TW": "哎呀！「está mala」意思是「很難吃」或「壞掉了」。要稱讚食物好吃應該用「está buena / rica / riquísima」！",
                en: "Oops! «Está mala» means the food tastes bad or is spoiled. To compliment food, use «está buena» or «está riquísima».",
                es: "¡Ups! «Está mala» significa que sabe fatal o está en mal estado. Para elogiarla di «está muy rica».",
                nl: "Oeps! «Está mala» betekent dat het eten vies of bedorven is. Zeg «está muy rica» om een compliment te geven."
              },
              npcReact: "¡Vaya, cuánto lo siento! ¿Ha pasado algo con la tortilla o los pimientos?"
            }
          ]
        },
        {
          npc: "Estupendo. ¿Os apetece un café o un postre, o preferís la cuenta?",
          npcTrans: {
            "zh-TW": "太好了。你們想來杯咖啡或甜點，還是要結帳呢？",
            en: "Great. Would you like a coffee or dessert, or would you prefer the bill?",
            es: "Os pregunta si queréis café o postre, o si ya queréis pagar.",
            nl: "Prima. Hebben jullie zin in koffie of een dessert, of willen jullie liever de rekening?"
          },
          goal: {
            "zh-TW": "禮貌婉拒甜點，請服務生拿帳單，並詢問能不能刷卡。",
            en: "Politely decline dessert, ask for the bill, and ask if you can pay by card.",
            es: "Rechaza el postre con amabilidad, pide la cuenta y pregunta si aceptan tarjeta.",
            nl: "Sla het dessert beleefd af, vraag om de rekening en vraag of je met kaart kunt betalen."
          },
          options: [
            {
              text: "No, gracias. ¿Puedo comprar la carta, por favor?",
              trans: {
                "zh-TW": "不用了，謝謝。請問我可以買菜單嗎？",
                en: "No, thank you. Can I buy the menu, please?",
                es: "Falso amigo habitual: «la carta» es el menú; para pagar se pide «la cuenta».",
                nl: "Nee, bedankt. Mag ik de menukaart kopen, alstublieft?"
              },
              tier: "trap",
              feedback: {
                "zh-TW": "經典單字混淆！「la carta」是「菜單」，「la cuenta」才是「帳單」，而「付款」要用「pagar」而不是「comprar」（購買）。",
                en: "Classic vocabulary mix-up! «La carta» is the menu—the bill is «la cuenta», and you «pagar» (pay), not «comprar» (buy).",
                es: "Confusión clásica: «la carta» es el menú, no «la cuenta», y la cuenta se «paga», no se «compra».",
                nl: "Klassieke verwarring! «La carta» is de menukaart, «la cuenta» is de rekening, en je gebruikt «pagar» (betalen), niet «comprar»."
              },
              npcReact: "¡Ja, ja! La carta no está en venta, pero te traigo la cuenta ahora mismo."
            },
            {
              text: "Nada más, gracias. La cuenta, por favor. ¿Se puede pagar con tarjeta?",
              trans: {
                "zh-TW": "不用別的了，謝謝。麻煩結帳。請問可以刷卡嗎？",
                en: "Nothing else, thank you. The bill, please. Can we pay by card?",
                es: "Cierre impecable: rechazas amablemente, pides la cuenta y preguntas por el pago con tarjeta.",
                nl: "Niets meer, dank u. De rekening alstublieft. Kunnen we met kaart betalen?"
              },
              tier: "best",
              feedback: {
                "zh-TW": "滿分收尾！「Nada más, gracias」、「La cuenta, por favor」與「¿Se puede pagar con tarjeta?」是西班牙旅遊必備黃金三句。",
                en: "Flawless finish! «Nada más, gracias», «La cuenta, por favor», and «¿Se puede pagar con tarjeta?» are essential travel Spanish.",
                es: "¡Cierre perfecto! «Nada más, gracias», «La cuenta, por favor» y «¿Se puede pagar con tarjeta?» son frases de oro.",
                nl: "Foutloze afsluiting! «Nada más, gracias», «La cuenta, por favor» en «¿Se puede pagar con tarjeta?» zijn onmisbaar."
              },
              npcReact: "¡Por supuesto! Ahora mismo os traigo la cuenta y el datáfono. ¡Gracias por venir!"
            },
            {
              text: "No postre, gracias. La cuenta, por favor.",
              trans: {
                "zh-TW": "不要甜點，謝謝。請給我帳單。",
                en: "No dessert, thank you. The bill, please.",
                es: "Se entiende bien, aunque «Sin postre» o «Nada más» suena más natural que «No postre».",
                nl: "Geen dessert, bedankt. De rekening alstublieft."
              },
              tier: "ok",
              feedback: {
                "zh-TW": "溝通完全沒問題！小提醒：西班牙語不會直接說「No + 名詞」，改成「Sin postre」或「Nada más, gracias」會更道地。",
                en: "Completely understandable! Quick tip: Spanish avoids «No + noun»—say «Sin postre» or «Nada más, gracias» instead.",
                es: "Se entiende perfectamente. Un detalle: en español no se dice «No postre», sino «Sin postre» o «Nada más».",
                nl: "Helemaal begrijpelijk! Kleine tip: zeg liever «Sin postre» of «Nada más, gracias» in plaats van «No postre»."
              },
              npcReact: "Muy bien, enseguida os traigo la cuenta. ¡Un momento!"
            }
          ]
        }
      ],
      keyPhrases: [
        {
          target: "¿Tiene una mesa libre?",
          pron: "",
          meaning: {
            "zh-TW": "請問有空桌嗎？",
            en: "Do you have a free table?",
            es: "Pregunta educada para saber si hay sitio disponible.",
            nl: "Heeft u een vrije tafel?"
          },
          exampleTarget: "Buenas tardes, ¿tiene una mesa libre en la terraza?",
          exampleTrans: {
            "zh-TW": "午安，請問露天座位有空桌嗎？",
            en: "Good afternoon, do you have a free table on the terrace?",
            es: "Saludo y solicitud de mesa en el exterior del bar.",
            nl: "Goedemiddag, heeft u een vrije tafel op het terras?"
          }
        },
        {
          target: "Para beber, quiero...",
          pron: "",
          meaning: {
            "zh-TW": "飲料方面，我想要……",
            en: "To drink, I'd like...",
            es: "Expresión habitual para pedir tu bebida en un bar o restaurante.",
            nl: "Om te drinken wil ik graag..."
          },
          exampleTarget: "Para beber, quiero un agua sin gas, por favor.",
          exampleTrans: {
            "zh-TW": "飲料方面，我要一瓶無氣泡水，謝謝。",
            en: "To drink, I'd like a still water, please.",
            es: "Ejemplo de pedido claro de una bebida.",
            nl: "Om te drinken wil ik graag een plat water, alstublieft."
          }
        },
        {
          target: "¿Qué nos recomienda?",
          pron: "",
          meaning: {
            "zh-TW": "請問您推薦什麼？",
            en: "What do you recommend to us?",
            es: "Pregunta cortés para pedir sugerencias al camarero.",
            nl: "Wat raadt u ons aan?"
          },
          exampleTarget: "Es nuestra primera vez aquí, ¿qué nos recomienda?",
          exampleTrans: {
            "zh-TW": "這是我們第一次來這裡，請問您推薦什麼？",
            en: "It's our first time here, what do you recommend?",
            es: "Frase útil cuando no conoces la carta de un lugar.",
            nl: "Het is onze eerste keer hier, wat raadt u ons aan?"
          }
        },
        {
          target: "¿Lleva carne?",
          pron: "",
          meaning: {
            "zh-TW": "這道菜裡面有加肉嗎？",
            en: "Does it contain meat?",
            es: "Forma natural de preguntar por los ingredientes de un plato.",
            nl: "Zit er vlees in?"
          },
          exampleTarget: "Disculpe, ¿esta sopa lleva carne o marisco?",
          exampleTrans: {
            "zh-TW": "不好意思，請問這道湯裡有加肉或海鮮嗎？",
            en: "Excuse me, does this soup contain meat or seafood?",
            es: "Pregunta práctica para personas con alergias o preferencias alimentarias.",
            nl: "Pardon, zit er vlees of zeevruchten in deze soep?"
          }
        },
        {
          target: "Está riquísimo",
          pron: "",
          meaning: {
            "zh-TW": "超級好吃！",
            en: "It's delicious!",
            es: "Elogio muy común y entusiasta para la comida.",
            nl: "Het is overheerlijk!"
          },
          exampleTarget: "¡Mmm, esta tortilla española está riquísima!",
          exampleTrans: {
            "zh-TW": "嗯，這份西班牙烘蛋超級好吃！",
            en: "Mmm, this Spanish omelet is delicious!",
            es: "Comentario positivo sobre el sabor de un plato.",
            nl: "Mmm, deze Spaanse tortilla is overheerlijk!"
          }
        },
        {
          target: "la cuenta, por favor",
          pron: "",
          meaning: {
            "zh-TW": "麻煩結帳／請給我帳單",
            en: "the bill, please",
            es: "Frase esencial para pedir el recibo al terminar de comer.",
            nl: "de rekening, alstublieft"
          },
          exampleTarget: "Disculpe, ¿nos trae la cuenta, por favor? Pagamos con tarjeta.",
          exampleTrans: {
            "zh-TW": "不好意思，請問可以幫我們拿帳單嗎？我們刷卡。",
            en: "Excuse me, could you bring us the bill, please? We're paying by card.",
            es: "Forma amable de solicitar la cuenta e indicar el método de pago.",
            nl: "Pardon, kunt u de rekening brengen alstublieft? We betalen met kaart."
          }
        }
      ]
    },
    {
      id: "rp_es_a2_hotel",
      level: "A2",
      icon: "🏨",
      nativeTitle: "Llegada al hotel en Sevilla",
      title: {
        "zh-TW": "塞維亞飯店辦理入住",
        en: "Hotel Check-in in Seville",
        es: "Registro en un hotel de Sevilla",
        nl: "Inchecken in een hotel in Sevilla"
      },
      setting: {
        "zh-TW": "搭完長途高鐵後，你抵達塞維亞大教堂旁的精品飯店。你要辦理入住、詢問早餐與 Wi-Fi、反映房間冷氣問題，並請櫃檯推薦在地好去處。",
        en: "After a long train ride, you arrive at a boutique hotel near Seville Cathedral. Check in, ask about breakfast and Wi-Fi, report a room issue, and ask for local recommendations.",
        es: "Tras un largo viaje en tren, llegas a un hotel con encanto cerca de la Catedral de Sevilla. Haces el registro, preguntas por el desayuno y el wifi, informas de un problema en la habitación y pides recomendaciones locales.",
        nl: "Na een lange treinreis kom je aan bij een boetiekhotel vlak bij de kathedraal van Sevilla. Je checkt in, vraagt naar het ontbijt en de wifi, meldt een probleem in de kamer en vraagt om lokale tips."
      },
      npcName: "Lucía",
      npcAvatar: "👩‍💼",
      npcRole: {
        "zh-TW": "飯店櫃檯人員",
        en: "Hotel Receptionist",
        es: "Recepcionista",
        nl: "Receptioniste"
      },
      turns: [
        {
          npc: "¡Buenas tardes! Bienvenido al Hotel Azahar. ¿En qué puedo ayudarle?",
          npcTrans: {
            "zh-TW": "午安！歡迎來到橙花飯店。請問有什麼我可以幫您的嗎？",
            en: "Good afternoon! Welcome to Hotel Azahar. How can I help you?",
            es: "Te da la bienvenida al hotel y te pregunta qué necesitas.",
            nl: "Goedemiddag! Welkom bij Hotel Azahar. Waarmee kan ik u helpen?"
          },
          goal: {
            "zh-TW": "告知你有訂房、說明訂房人姓氏與入住晚數，並主動出示護照。",
            en: "Say you have a reservation under your name for three nights and offer your passport.",
            es: "Indica que tienes una reserva a tu nombre para tres noches y ofrece tu pasaporte.",
            nl: "Zeg dat je een reservering op jouw naam hebt voor drie nachten en geef je paspoort."
          },
          options: [
            {
              text: "Buenas tardes. Tengo una reserva a nombre de Martín para tres noches. Aquí tiene mi pasaporte.",
              trans: {
                "zh-TW": "午安。我有訂房，訂房大名是 Martín，住三晚。這是我的護照。",
                en: "Good afternoon. I have a reservation under the name Martín for three nights. Here is my passport.",
                es: "Presentación completa, cortés y muy práctica al llegar a recepción.",
                nl: "Goedemiddag. Ik heb een reservering op naam van Martín voor drie nachten. Hier is mijn paspoort."
              },
              tier: "best",
              feedback: {
                "zh-TW": "太專業了！「a nombre de...」（以某人的名義預訂）與禮貌用語「Aquí tiene...」都非常道地。",
                en: "Very smooth! «A nombre de...» (under the name of) and the polite «Aquí tiene...» are spot-on.",
                es: "¡Impecable! «A nombre de...» y el cortés «Aquí tiene...» son perfectos para el registro.",
                nl: "Heel vloeiend! «A nombre de...» en het beleefde «Aquí tiene...» zijn helemaal raak."
              },
              npcReact: "Muchas gracias, enseguida lo compruebo... Sí, aquí está su reserva, habitación 304."
            },
            {
              text: "Hola, tengo una reserva para tres noches. Mi apellido es Martín.",
              trans: {
                "zh-TW": "你好，我訂了三晚的房間。我姓 Martín。",
                en: "Hello, I have a reservation for three nights. My last name is Martín.",
                es: "Respuesta correcta y clara para iniciar el registro.",
                nl: "Hallo, ik heb een reservering voor drie nachten. Mijn achternaam is Martín."
              },
              tier: "ok",
              feedback: {
                "zh-TW": "表達很清楚！下次可以試試更道地的「Tengo una reserva a nombre de...」。",
                en: "Clear and helpful! Next time, try the idiomatic phrase «Tengo una reserva a nombre de...».",
                es: "Muy claro. La próxima vez puedes probar la expresión «Tengo una reserva a nombre de...».",
                nl: "Duidelijk en correct! Probeer de volgende keer ook de vaste uitdrukking «Tengo una reserva a nombre de...»."
              },
              npcReact: "Perfecto, señor Martín. ¿Me permite su pasaporte o documento de identidad, por favor?"
            },
            {
              text: "Quiero mi llave ya. No voy a dar mi pasaporte a nadie.",
              trans: {
                "zh-TW": "我現在就要鑰匙。我不會把護照交給任何人。",
                en: "I want my key now. I'm not giving my passport to anyone.",
                es: "Actitud brusca; además, en España los hoteles están obligados por ley a registrar el documento.",
                nl: "Ik wil mijn sleutel nu. Ik geef mijn paspoort aan niemand."
              },
              tier: "trap",
              feedback: {
                "zh-TW": "語氣太生硬了！而且西班牙法律規定飯店辦理入住時必須登記旅客證件，禮貌配合才能順利入住。",
                en: "Too confrontational! In Spain, hotels are legally required to register guests' ID or passport at check-in.",
                es: "Suena demasiado brusco. En España es obligatorio presentar el pasaporte o DNI para alojarse en un hotel.",
                nl: "Te bot! In Spanje zijn hotels wettelijk verplicht om je paspoort of identiteitsbewijs bij het inchecken te registreren."
              },
              npcReact: "Lo siento mucho, pero por ley debemos registrar el documento antes de entregar la llave."
            }
          ]
        },
        {
          npc: "Todo listo con el registro. Su habitación es la 304, en la tercera planta. ¿Tiene alguna duda sobre los servicios del hotel?",
          npcTrans: {
            "zh-TW": "入住手續辦好了。您的房間在三樓 304 號房。關於飯店設施與服務，還有什麼問題嗎？",
            en: "Check-in is all set. Your room is 304, on the third floor. Do you have any questions about the hotel services?",
            es: "Confirma el número de habitación y te pregunta si quieres saber algo más sobre el hotel.",
            nl: "Het inchecken is klaar. Uw kamer is 304, op de derde verdieping. Heeft u nog vragen over de hotelfaciliteiten?"
          },
          goal: {
            "zh-TW": "詢問早餐是否包含在房費內，以及早餐的供應時間。",
            en: "Ask whether breakfast is included in the rate and what time it is served.",
            es: "Pregunta si el desayuno está incluido y cuál es su horario.",
            nl: "Vraag of het ontbijt bij de prijs is inbegrepen en hoe laat het wordt geserveerd."
          },
          options: [
            {
              text: "Sí, ¿a qué hora sirven la cena por la mañana?",
              trans: {
                "zh-TW": "有，請問早上幾點供應晚餐？",
                en: "Yes, what time do they serve dinner in the morning?",
                es: "Confusión de vocabulario: la primera comida del día es «el desayuno», no «la cena».",
                nl: "Ja, hoe laat serveren ze 's ochtends het avondeten?"
              },
              tier: "trap",
              feedback: {
                "zh-TW": "用錯餐名囉！「la cena」是晚餐，「el desayuno」才是早餐。",
                en: "Wrong meal! «La cena» means dinner—morning breakfast is «el desayuno».",
                es: "Confundiste las comidas: «la cena» es por la noche; por la mañana es «el desayuno».",
                nl: "Verkeerde maaltijd! «La cena» is het avondeten; ontbijt is «el desayuno»."
              },
              npcReact: "Jeje, se refiere al desayuno, ¿verdad? Se sirve de siete y media a diez y media."
            },
            {
              text: "Sí, ¿el desayuno está incluido en el precio? ¿Y a qué hora se sirve?",
              trans: {
                "zh-TW": "有，請問早餐包含在房費裡面嗎？幾點開始供應呢？",
                en: "Yes, is breakfast included in the price? And what time is it served?",
                es: "Dos preguntas muy bien construidas, claras y naturales.",
                nl: "Ja, is het ontbijt bij de prijs inbegrepen? En hoe laat wordt het geserveerd?"
              },
              tier: "best",
              feedback: {
                "zh-TW": "非常流暢！你精準運用了「está incluido」與無人稱句「se sirve」（供應），是道地的 A2+ 進階表達。",
                en: "Super smooth! «Está incluido» and the impersonal «se sirve» (is served) are natural, idiomatic Spanish.",
                es: "¡Excelente! Usar «está incluido» y la forma impersonal «se sirve» suena muy natural.",
                nl: "Heel vloeiend! «Está incluido» en het onpersoonlijke «se sirve» (wordt geserveerd) klinken heel natuurlijk."
              },
              npcReact: "Sí, está incluido. Lo servimos en el patio interior de 7:30 a 10:30."
            },
            {
              text: "¿Hay desayuno mañana? ¿Cuánto cuesta?",
              trans: {
                "zh-TW": "明天有早餐嗎？要多少錢？",
                en: "Is there breakfast tomorrow? How much does it cost?",
                es: "Pregunta sencilla y correcta, aunque también conviene preguntar el horario.",
                nl: "Is er morgen ontbijt? Hoeveel kost het?"
              },
              tier: "ok",
              feedback: {
                "zh-TW": "表達很清楚！若順便問「¿a qué hora se sirve?」（幾點供應），一次就能拿到所有資訊。",
                en: "Clear and practical! Adding «¿a qué hora se sirve?» lets you get the hours in one go.",
                es: "Se entiende muy bien. Añadir «¿a qué hora se sirve?» te da toda la información de una vez.",
                nl: "Duidelijk en praktisch! Met «¿a qué hora se sirve?» krijg je meteen ook de tijden te horen."
              },
              npcReact: "Sí, y buenas noticias: ya está incluido en su reserva, de 7:30 a 10:30."
            }
          ]
        },
        {
          npc: "Aquí tiene la tarjeta de la habitación. El ascensor está al fondo a la derecha.",
          npcTrans: {
            "zh-TW": "這是您的房卡。電梯在最裡面右手邊。",
            en: "Here is your room keycard. The elevator is at the back on the right.",
            es: "Te entrega la tarjeta llave y te indica dónde está el ascensor.",
            nl: "Hier is uw kamersleutelkaart. De lift is achteraan rechts."
          },
          goal: {
            "zh-TW": "禮貌詢問飯店的 Wi-Fi 密碼。",
            en: "Politely ask for the hotel Wi-Fi password.",
            es: "Pregunta con cortesía cuál es la contraseña del wifi.",
            nl: "Vraag beleefd naar het wifi-wachtwoord van het hotel."
          },
          options: [
            {
              text: "Gracias. ¿Tiene wifi el hotel? ¿Cuál es la clave?",
              trans: {
                "zh-TW": "謝謝。請問飯店有 Wi-Fi 嗎？密碼是什麼？",
                en: "Thank you. Does the hotel have Wi-Fi? What is the code?",
                es: "Pregunta correcta; «clave» también se usa mucho como sinónimo de «contraseña».",
                nl: "Bedankt. Heeft het hotel wifi? Wat is de code?"
              },
              tier: "ok",
              feedback: {
                "zh-TW": "很好！「la clave」在西班牙語裡也常指密碼，搭配「la contraseña」一起記會更全面。",
                en: "Good job! «La clave» is also commonly used for password alongside «la contraseña».",
                es: "¡Bien! «La clave» también es habitual, junto con «la contraseña».",
                nl: "Goed gedaan! «La clave» wordt naast «la contraseña» ook vaak gebruikt voor wachtwoord."
              },
              npcReact: "Sí, es gratis en todo el hotel. La clave está apuntada aquí detrás: Azahar2026."
            },
            {
              text: "¿Dónde está la llave de internet para entrar en la biblioteca?",
              trans: {
                "zh-TW": "請問進入圖書館的網路鑰匙在哪裡？",
                en: "Where is the internet key to enter the library?",
                es: "Expresión confusa: no se dice «llave de internet», sino «contraseña del wifi».",
                nl: "Waar is de internetsleutel om de bibliotheek binnen te gaan?"
              },
              tier: "trap",
              feedback: {
                "zh-TW": "直譯陷阱！Wi-Fi 密碼不能說「la llave de internet」（網路鑰匙），應該用「la contraseña del wifi」。",
                en: "Literal translation trap! Don't say «la llave de internet»—a Wi-Fi password is «la contraseña del wifi».",
                es: "Traducción literal incorrecta: no existe «llave de internet»; di «la contraseña del wifi».",
                nl: "Letterlijke vertaling! Zeg geen «llave de internet», maar «la contraseña del wifi»."
              },
              npcReact: "¿Se refiere a la contraseña del wifi? No se preocupe, se la anoto en el sobre."
            },
            {
              text: "Muchas gracias. Disculpe, ¿cuál es la contraseña del wifi?",
              trans: {
                "zh-TW": "非常感謝。不好意思，請問 Wi-Fi 密碼是多少？",
                en: "Thank you very much. Excuse me, what is the Wi-Fi password?",
                es: "Pregunta breve, natural y muy educada con «Disculpe».",
                nl: "Hartelijk dank. Pardon, wat is het wachtwoord van de wifi?"
              },
              tier: "best",
              feedback: {
                "zh-TW": "滿分！「Disculpe, ¿cuál es la contraseña del wifi?」語氣禮貌又精準，旅行必背！",
                en: "Spot-on! «Disculpe, ¿cuál es la contraseña del wifi?» is polite, clear, and essential for travel.",
                es: "¡Perfecto! «Disculpe, ¿cuál es la contraseña del wifi?» es claro, educado y muy natural.",
                nl: "Helemaal goed! «Disculpe, ¿cuál es la contraseña del wifi?» is beleefd, helder en onmisbaar op reis."
              },
              npcReact: "La red se llama HotelAzahar y la contraseña es «sevilla24», todo en minúsculas."
            }
          ]
        },
        {
          npc: "Media hora después vuelves a recepción. «Hola de nuevo, señor Martín. ¿Va todo bien en la habitación 304?»",
          npcTrans: {
            "zh-TW": "半小時後你回到櫃檯。Lucía 問：「Martín 先生，您回來啦。請問 304 號房一切都還好嗎？」",
            en: "Half an hour later you return to reception. «Hello again, Mr. Martín. Is everything alright in room 304?»",
            es: "Al volver a recepción, Lucía te pregunta si la habitación está bien.",
            nl: "Een half uur later kom je terug bij de receptie. «Hallo weer, meneer Martín. Is alles naar wens in kamer 304?»"
          },
          goal: {
            "zh-TW": "禮貌反映房間冷氣沒有製冷（塞維亞天氣很熱），並請飯店派人查看或協助處理。",
            en: "Politely report that the air conditioning isn't cooling properly and ask if someone can take a look.",
            es: "Informa con educación de que el aire acondicionado no enfría bien y pide ayuda.",
            nl: "Meld beleefd dat de airconditioning niet goed koelt en vraag of iemand er even naar kan kijken."
          },
          options: [
            {
              text: "Perdone, pero el aire acondicionado no funciona bien y hace bastante calor. ¿Podría revisarlo alguien?",
              trans: {
                "zh-TW": "不好意思，房間的冷氣好像不太正常，而且滿熱的。請問能請人去檢查一下嗎？",
                en: "Excuse me, the air conditioning isn't working properly and it's quite hot. Could someone check it?",
                es: "Queja educada y constructiva: explicas el problema y pides solución con «¿Podría...?».",
                nl: "Pardon, maar de airconditioning werkt niet goed en het is behoorlijk warm. Zou iemand ernaar kunnen kijken?"
              },
              tier: "best",
              feedback: {
                "zh-TW": "極具禮貌又有解決問題的態度！用「no funciona bien」加上委婉請求「¿Podría revisarlo alguien?」，最容易獲得快速協助。",
                en: "Polite and constructive! Pairing «no funciona bien» with «¿Podría revisarlo alguien?» gets fast, friendly help.",
                es: "¡Muy bien planteado! Combinar «no funciona bien» con «¿Podría revisarlo alguien?» es amable y eficaz.",
                nl: "Beleefd en constructief! «No funciona bien» samen met «¿Podría revisarlo alguien?» levert snel hulp op."
              },
              npcReact: "¡Cuánto lo siento! Aviso ahora mismo a mantenimiento y, si no se arregla rápido, le cambiamos de habitación."
            },
            {
              text: "El aire está roto, este hotel es horrible y quiero irme ya.",
              trans: {
                "zh-TW": "冷氣壞了，這家飯店糟透了，我現在就要走。",
                en: "The AC is broken, this hotel is horrible and I want to leave right now.",
                es: "Reacción exagerada y agresiva que dificulta resolver el problema con calma.",
                nl: "De airco is kapot, dit hotel is verschrikkelijk en ik wil meteen weg."
              },
              tier: "trap",
              feedback: {
                "zh-TW": "還沒給對方處理機會就情緒失控，會讓溝通陷入僵局！反映問題時，先具體說明狀況並提出請求效果最好。",
                en: "Losing your temper right away makes problem-solving harder. State the issue calmly and ask for help first.",
                es: "Enfadarse así de golpe complica la solución. Es mucho mejor explicar el fallo con calma y pedir ayuda.",
                nl: "Meteen boos worden maakt het oplossen lastiger. Leg het probleem rustig uit en vraag eerst om hulp."
              },
              npcReact: "Lamento mucho las molestias, señor Martín. Voy a enviar a un técnico de inmediato para solucionarlo."
            },
            {
              text: "Hola, el aire acondicionado no enfría. Hace calor en mi habitación.",
              trans: {
                "zh-TW": "你好，冷氣不會冷。我房間裡很熱。",
                en: "Hello, the air conditioning isn't cooling. It's hot in my room.",
                es: "Mensaje claro y correcto; podrías añadir una petición amable al final.",
                nl: "Hallo, de airco koelt niet. Het is warm op mijn kamer."
              },
              tier: "ok",
              feedback: {
                "zh-TW": "狀況說明得很清楚！「enfriar」（變冷／製冷）用得很準確。若補上一句「¿Podría revisarlo alguien?」會更完整。",
                en: "Very clear description! «No enfría» is a great verb choice. Adding a polite request like «¿Podría revisarlo alguien?» makes it complete.",
                es: "Muy claro y preciso usar «no enfría». Si añades «¿Podría revisarlo alguien?», queda redondo.",
                nl: "Heel duidelijk! «No enfría» is een goede werkwoordkeuze. Met «¿Podría revisarlo alguien?» maak je het compleet."
              },
              npcReact: "¡Qué faena con este calor! Mando a mantenimiento ahora mismo."
            }
          ]
        },
        {
          npc: "Ya está solucionado, el técnico reinició el termostato y ya enfría perfectamente. ¿Va a salir a dar una vuelta por Sevilla?",
          npcTrans: {
            "zh-TW": "已經修好了，技師重啟了溫控器，現在冷氣很涼了。您打算出去塞維亞逛逛嗎？",
            en: "All fixed—the technician reset the thermostat and it's cooling nicely now. Are you heading out to explore Seville?",
            es: "Te confirma que el aire ya funciona y te pregunta si vas a salir a pasear por la ciudad.",
            nl: "Het is opgelost, de monteur heeft de thermostaat gereset en hij koelt nu prima. Gaat u Sevilla verkennen?"
          },
          goal: {
            "zh-TW": "感謝她的協助，並請她推薦附近道地又不貴的安達盧西亞餐館或散步路線。",
            en: "Thank her and ask for a recommendation for an authentic local spot to eat nearby.",
            es: "Agradece su ayuda y pídele una recomendación de un sitio típico y auténtico para cenar.",
            nl: "Bedank haar en vraag om een tip voor een authentieke lokale eetgelegenheid in de buurt."
          },
          options: [
            {
              text: "Sí, gracias. ¿Dónde hay un buen sitio para cenar cerca?",
              trans: {
                "zh-TW": "是的，謝謝。請問附近哪裡有好吃的晚餐地點？",
                en: "Yes, thank you. Where is a good place to have dinner nearby?",
                es: "Pregunta directa y natural para pedir una sugerencia.",
                nl: "Ja, bedankt. Waar is een goede plek om in de buurt te dineren?"
              },
              tier: "ok",
              feedback: {
                "zh-TW": "自然又實用！用條件式「¿Me podría recomendar...?」會更有禮貌，也能讓對方推薦更符合你喜好的在地小店。",
                en: "Natural and practical! Using «¿Me podría recomendar...?» adds extra politeness and invites better local tips.",
                es: "Muy natural. Si usas «¿Me podría recomendar...?», suena aún más cortés.",
                nl: "Natuurlijk en praktisch! Met «¿Me podría recomendar...?» klink je extra beleefd."
              },
              npcReact: "En el barrio de Santa Cruz hay varios bares estupendos, a cinco minutos a pie."
            },
            {
              text: "¡Genial, muchas gracias! ¿Me podría recomendar un sitio típico y no muy turístico para cenar cerca?",
              trans: {
                "zh-TW": "太棒了，非常感謝！請問您能推薦附近一家道地、不會太觀光客的餐館吃晚餐嗎？",
                en: "Great, thank you so much! Could you recommend an authentic, not-too-touristy place for dinner nearby?",
                es: "Petición muy educada y específica para conseguir una buena recomendación local.",
                nl: "Geweldig, heel erg bedankt! Kunt u een typische, niet al te toeristische plek aanraden om hier in de buurt te dineren?"
              },
              tier: "best",
              feedback: {
                "zh-TW": "超會問！具體說出「típico y no muy turístico」（道地且不過度觀光化），當地人一定會掏出私房名單。",
                en: "Brilliant! Asking for somewhere «típico y no muy turístico» is the best way to unlock real local favorites.",
                es: "¡Excelente pregunta! Pedir un lugar «típico y no muy turístico» siempre saca las mejores recomendaciones locales.",
                nl: "Slim gevraagd! Vragen om een plek die «típico y no muy turístico» is levert de beste lokale tips op."
              },
              npcReact: "¡Claro! Cruce el puente hacia Triana y pruebe la taberna El Patio: el salmorejo y el pescaíto frito son increíbles."
            },
            {
              text: "Sí, busco un restaurante turístico muy caro y malo.",
              trans: {
                "zh-TW": "是的，我在找一家非常貴又難吃的觀光客餐廳。",
                en: "Yes, I'm looking for a very expensive and bad tourist restaurant.",
                es: "Cuidado con los adjetivos: acabas de pedir exactamente lo contrario de lo que quieres.",
                nl: "Ja, ik zoek een heel duur en slecht toeristenrestaurant."
              },
              tier: "trap",
              feedback: {
                "zh-TW": "形容詞全反啦！「muy caro y malo」是「又貴又差」，如果想找實惠又道地的，可以說「típico y a buen precio」。",
                en: "Oops, opposite adjectives! «Muy caro y malo» means expensive and bad—try «típico y a buen precio» instead.",
                es: "¡Justo al revés! «Caro y malo» es lo que nadie quiere; mejor pedir algo «típico y a buen precio».",
                nl: "Oeps, precies het tegenovergestelde! Zeg liever «típico y a buen precio» (authentiek en goed geprijsd)."
              },
              npcReact: "¡Ja, ja! Imagino que busca justo lo contrario. Le recomiendo cruzar a Triana, donde se come de maravilla."
            }
          ]
        },
        {
          npc: "Por cierto, el domingo la salida es antes de las doce. ¿Necesitará algo especial ese día?",
          npcTrans: {
            "zh-TW": "對了，週日退房時間是中午十二點前。那天您需要任何特別協助嗎？",
            en: "By the way, check-out on Sunday is before twelve. Will you need anything special that day?",
            es: "Te recuerda la hora de salida del domingo y te ofrece ayuda si la necesitas.",
            nl: "Trouwens, uitchecken op zondag is voor twaalf uur. Heeft u die dag nog iets speciaals nodig?"
          },
          goal: {
            "zh-TW": "說明你的火車在下午才開，禮貌詢問退房後是否能寄放行李。",
            en: "Explain that your train leaves in the afternoon and ask if you can leave your luggage at reception.",
            es: "Explica que tu tren sale por la tarde y pregunta si puedes dejar el equipaje en consigna.",
            nl: "Leg uit dat je trein pas in de middag vertrekt en vraag of je je bagage kunt achterlaten."
          },
          options: [
            {
              text: "No pasa nada, voy a dejar mis maletas en la calle hasta la tarde.",
              trans: {
                "zh-TW": "沒關係，我把行李箱丟在街上放到下午就好。",
                en: "No worries, I'll leave my suitcases on the street until the afternoon.",
                es: "Respuesta poco realista y peligrosa; los hoteles tienen consigna para el equipaje.",
                nl: "Geen probleem, ik laat mijn koffers tot de middag op straat staan."
              },
              tier: "trap",
              feedback: {
                "zh-TW": "千萬別把行李放街上啊！在西班牙飯店想寄放行李，可以問「¿Puedo dejar el equipaje en consigna?」。",
                en: "Never leave bags on the street! In Spanish hotels, ask for «consigna» (luggage storage).",
                es: "¡Ni se te ocurra dejar las maletas en la calle! Pregunta por el servicio de «consigna».",
                nl: "Laat je koffers natuurlijk niet op straat staan! Vraag in Spaanse hotels naar «consigna» (bagageopslag)."
              },
              npcReact: "¡Por favor, no haga eso! Tenemos una consigna gratuita aquí mismo en recepción."
            },
            {
              text: "Mi tren sale a las cinco. ¿Puedo dejar mis maletas aquí después de las doce?",
              trans: {
                "zh-TW": "我的火車五點才開。請問十二點過後我可以把行李寄放在這裡嗎？",
                en: "My train leaves at five. Can I leave my suitcases here after twelve?",
                es: "Pregunta clara, natural y totalmente adecuada para la situación.",
                nl: "Mijn trein vertrekt om vijf uur. Mag ik mijn koffers na twaalf uur hier achterlaten?"
              },
              tier: "ok",
              feedback: {
                "zh-TW": "非常清楚實用！如果你學起來「en consigna」（行李寄放處），聽起來會更像旅遊達人。",
                en: "Very clear and practical! Adding «en consigna» (in luggage storage) makes it sound even more natural.",
                es: "Muy claro y correcto. Si añades «en consigna», sonará todavía más natural.",
                nl: "Heel duidelijk en praktisch! Met «en consigna» (in de bagageopslag) klinkt het nog natuurlijker."
              },
              npcReact: "¡Claro que sí! Puede dejarlas en recepción sin ningún coste hasta que salga su tren."
            },
            {
              text: "Sí, mi tren sale por la tarde. ¿Puedo dejar el equipaje en consigna después de hacer el check-out?",
              trans: {
                "zh-TW": "是的，我的火車下午才開。請問退房後我可以把行李寄放在行李室嗎？",
                en: "Yes, my train leaves in the afternoon. Can I leave my luggage in storage after checking out?",
                es: "Frase excelente con vocabulario hotelero preciso («equipaje en consigna»).",
                nl: "Ja, mijn trein vertrekt in de middag. Kan ik mijn bagage na het uitchecken in de bagageopslag achterlaten?"
              },
              tier: "best",
              feedback: {
                "zh-TW": "太道地了！「dejar el equipaje en consigna」是西班牙飯店與車站寄放行李最精準的說法。",
                en: "Spot-on! «Dejar el equipaje en consigna» is the exact expression used in Spanish hotels and train stations.",
                es: "¡Magnífico! «Dejar el equipaje en consigna» es la expresión exacta en hoteles y estaciones.",
                nl: "Helemaal raak! «Dejar el equipaje en consigna» is precies de uitdrukking die in Spanje gebruikt wordt."
              },
              npcReact: "¡Por supuesto, sin problema y gratis! Que disfrute muchísimo de su estancia en Sevilla."
            }
          ]
        }
      ],
      keyPhrases: [
        {
          target: "Tengo una reserva a nombre de...",
          pron: "",
          meaning: {
            "zh-TW": "我有預訂房間，名字是……",
            en: "I have a reservation under the name...",
            es: "Frase estándar para identificarte al llegar a un hotel o restaurante.",
            nl: "Ik heb een reservering op naam van..."
          },
          exampleTarget: "Buenas tardes, tengo una reserva a nombre de Ana López.",
          exampleTrans: {
            "zh-TW": "午安，我有訂房，訂房名字是 Ana López。",
            en: "Good afternoon, I have a reservation under the name Ana López.",
            es: "Presentación habitual en la recepción de un hotel.",
            nl: "Goedemiddag, ik heb een reservering op naam van Ana López."
          }
        },
        {
          target: "¿El desayuno está incluido?",
          pron: "",
          meaning: {
            "zh-TW": "早餐包含在內嗎？",
            en: "Is breakfast included?",
            es: "Pregunta frecuente para confirmar si el desayuno entra en la tarifa.",
            nl: "Is het ontbijt inbegrepen?"
          },
          exampleTarget: "Disculpe, ¿el desayuno está incluido en el precio de la habitación?",
          exampleTrans: {
            "zh-TW": "不好意思，請問早餐包含在房價內嗎？",
            en: "Excuse me, is breakfast included in the room price?",
            es: "Forma cortés de confirmar los servicios incluidos.",
            nl: "Pardon, is het ontbijt bij de kamerprijs inbegrepen?"
          }
        },
        {
          target: "¿Cuál es la contraseña del wifi?",
          pron: "",
          meaning: {
            "zh-TW": "請問 Wi-Fi 密碼是多少？",
            en: "What is the Wi-Fi password?",
            es: "Pregunta indispensable al llegar a un alojamiento o cafetería.",
            nl: "Wat is het wifi-wachtwoord?"
          },
          exampleTarget: "Perdone, ¿me puede decir cuál es la contraseña del wifi?",
          exampleTrans: {
            "zh-TW": "不好意思，請問可以告訴我 Wi-Fi 密碼嗎？",
            en: "Excuse me, could you tell me what the Wi-Fi password is?",
            es: "Petición amable de la clave de conexión.",
            nl: "Pardon, kunt u me vertellen wat het wifi-wachtwoord is?"
          }
        },
        {
          target: "El aire acondicionado no funciona bien",
          pron: "",
          meaning: {
            "zh-TW": "冷氣運作不太正常",
            en: "The air conditioning isn't working properly",
            es: "Forma educada y clara de informar sobre una avería en la habitación.",
            nl: "De airconditioning werkt niet goed"
          },
          exampleTarget: "Hola, llamo desde la 304: el aire acondicionado no funciona bien.",
          exampleTrans: {
            "zh-TW": "你好，我從 304 號房打來：冷氣運作不太正常。",
            en: "Hello, I'm calling from room 304: the air conditioning isn't working properly.",
            es: "Aviso cortés a recepción para solicitar mantenimiento.",
            nl: "Hallo, ik bel vanuit kamer 304: de airconditioning werkt niet goed."
          }
        },
        {
          target: "¿Me podría recomendar un sitio típico?",
          pron: "",
          meaning: {
            "zh-TW": "請問您能推薦一家道地的地方嗎？",
            en: "Could you recommend an authentic local spot?",
            es: "Pregunta cortés con condicional para pedir recomendaciones auténticas.",
            nl: "Zou u een typische lokale plek kunnen aanraden?"
          },
          exampleTarget: "¿Me podría recomendar un sitio típico para cenar por aquí cerca?",
          exampleTrans: {
            "zh-TW": "請問您能推薦附近一家道地吃晚餐的地方嗎？",
            en: "Could you recommend an authentic place for dinner nearby?",
            es: "Ideal para descubrir gastronomía local lejos de las trampas turísticas.",
            nl: "Zou u een typische plek hier in de buurt kunnen aanraden om te dineren?"
          }
        },
        {
          target: "dejar el equipaje en consigna",
          pron: "",
          meaning: {
            "zh-TW": "把行李寄放在行李室",
            en: "to leave luggage in storage",
            es: "Expresión habitual para guardar maletas temporalmente en hoteles o estaciones.",
            nl: "bagage in de bagageopslag achterlaten"
          },
          exampleTarget: "¿Podemos dejar el equipaje en consigna hasta las seis de la tarde?",
          exampleTrans: {
            "zh-TW": "請問我們可以把行李寄放在行李室到傍晚六點嗎？",
            en: "Can we leave our luggage in storage until six in the evening?",
            es: "Pregunta útil el día de llegada o salida de un hotel.",
            nl: "Kunnen we onze bagage tot zes uur 's avonds in de bagageopslag achterlaten?"
          }
        }
      ]
    },
    {
      id: "rp_es_b1_entrevista",
      level: "B1",
      icon: "💼",
      nativeTitle: "Entrevista de trabajo en Barcelona",
      title: {
        "zh-TW": "巴塞隆納職場求職面試",
        en: "Job Interview in Barcelona",
        es: "Entrevista de trabajo en Barcelona",
        nl: "Sollicitatiegesprek in Barcelona"
      },
      setting: {
        "zh-TW": "你正在巴塞隆納波布雷諾科技園區的一家新創公司面試專案協調員職位。你要介紹個人經歷、展現優勢、談團隊合作與上班模式，並在最後提出有深度的問題。",
        en: "You're interviewing for a Project Coordinator role at a growing tech company in Barcelona's Poblenou district. Present your background, highlight your strengths, discuss teamwork and work schedule, and ask a strong closing question.",
        es: "Estás en una entrevista para el puesto de coordinador de proyectos en una empresa tecnológica de Poblenou, Barcelona. Hablas de tu trayectoria, puntos fuertes, trabajo en equipo, horario y haces una pregunta final.",
        nl: "Je solliciteert naar de functie van projectcoördinator bij een groeiend techbedrijf in de wijk Poblenou in Barcelona. Je bespreekt je achtergrond, sterke punten, samenwerking, werktijden en stelt een sterke slotvraag."
      },
      npcName: "Marc",
      npcAvatar: "🧑‍💼",
      npcRole: {
        "zh-TW": "人資主管",
        en: "HR Manager",
        es: "Responsable de RR. HH.",
        nl: "HR-manager"
      },
      turns: [
        {
          npc: "Hola, gracias por venir hoy. Para empezar, ¿podrías hablarme un poco sobre ti y tu experiencia profesional?",
          npcTrans: {
            "zh-TW": "你好，謝謝你今天過來。首先，可以稍微介紹一下你自己和你的工作經歷嗎？",
            en: "Hello, thanks for coming in today. To start, could you tell me a bit about yourself and your professional background?",
            es: "Te da la bienvenida y te pide un resumen breve de tu perfil y experiencia.",
            nl: "Hallo, bedankt dat je vandaag bent gekomen. Kun je om te beginnen iets over jezelf en je werkervaring vertellen?"
          },
          goal: {
            "zh-TW": "簡明扼要地介紹你的學經歷，並點出與專案管理或跨部門協作相關的經驗。",
            en: "Briefly summarize your background, highlighting experience relevant to project coordination.",
            es: "Resume tu trayectoria destacando experiencia útil para coordinar proyectos.",
            nl: "Vat je achtergrond kort samen en benadruk ervaring die relevant is voor projectcoördinatie."
          },
          options: [
            {
              text: "He trabajado tres años en una empresa y he hecho varios proyectos con clientes.",
              trans: {
                "zh-TW": "我在一家公司工作過三年，也和客戶做過幾個專案。",
                en: "I've worked for three years at a company and done several projects with clients.",
                es: "Respuesta correcta, aunque algo genérica; conviene concretar tus responsabilidades.",
                nl: "Ik heb drie jaar bij een bedrijf gewerkt en verschillende projecten met klanten gedaan."
              },
              tier: "ok",
              feedback: {
                "zh-TW": "語法正確且切題！如果加上具體職責（例如協調團隊、掌控進度），說服力會立刻倍增。",
                en: "Grammatically solid and relevant! Adding concrete responsibilities (coordinating teams, managing deadlines) makes a much stronger impression.",
                es: "Correcto y pertinente. Concretar tus funciones y logros hará tu perfil mucho más convincente.",
                nl: "Grammaticaal goed en relevant! Door concrete taken te noemen maak je een veel sterkere indruk."
              },
              npcReact: "Interesante. Me gustaría saber un poco más sobre cómo gestionabas esos proyectos."
            },
            {
              text: "Claro. Cuento con cuatro años de experiencia coordinando proyectos digitales, gestionando plazos y sirviendo de puente entre diseño y desarrollo.",
              trans: {
                "zh-TW": "當然。我有四年協調數位專案的經驗，負責控管時程，並擔任設計與開發團隊之間的溝通橋樑。",
                en: "Of course. I have four years of experience coordinating digital projects, managing timelines, and bridging design and engineering.",
                es: "Presentación estructurada, profesional y enfocada en el valor que aportas.",
                nl: "Natuurlijk. Ik heb vier jaar ervaring met het coördineren van digitale projecten, het bewaken van deadlines en het verbinden van design en ontwikkeling."
              },
              tier: "best",
              feedback: {
                "zh-TW": "漂亮極了！「Cuento con experiencia en...」與「servir de puente entre...」是西班牙職場非常高水準的專業表達。",
                en: "Impressive! «Cuento con experiencia en...» and «servir de puente entre...» sound polished and professional.",
                es: "¡Excelente! «Cuento con experiencia» y «servir de puente» transmiten mucha soltura profesional.",
                nl: "Indrukwekkend! «Cuento con experiencia» en «servir de puente» klinken professioneel en overtuigend."
              },
              npcReact: "Muy buen perfil, justo necesitamos a alguien que conecte bien ambos equipos."
            },
            {
              text: "Bueno, todo está escrito en mi currículum, puede leerlo usted ahí.",
              trans: {
                "zh-TW": "嗯，全部都寫在我的履歷裡了，您自己看就好。",
                en: "Well, it's all written in my resume, you can just read it there.",
                es: "Respuesta cortante y poco profesional que da muy mala primera impresión.",
                nl: "Nou, alles staat in mijn cv, u kunt het daar zelf lezen."
              },
              tier: "trap",
              feedback: {
                "zh-TW": "面試大忌！面試官問這題是想觀察你的口語表達與重點整理能力，絕不能叫對方自己看履歷。",
                en: "Major interview red flag! Interviewers ask this to see how you communicate and prioritize—never tell them to just read your CV.",
                es: "Grave error en una entrevista: esta pregunta evalúa cómo te comunicas y sintetizas tu trayectoria.",
                nl: "Grote sollicitatiefout! Deze vraag toetst hoe je communiceert en je verhaal samenvat; verwijs nooit botweg naar je cv."
              },
              npcReact: "Sí, lo he leído, pero me interesaba escucharlo con tus propias palabras."
            }
          ]
        },
        {
          npc: "¿Y qué te llamó la atención de nuestra empresa para postularte a este puesto?",
          npcTrans: {
            "zh-TW": "我們公司有哪一點吸引你來應徵這個職位呢？",
            en: "And what caught your eye about our company that made you apply for this role?",
            es: "Te pregunta por tu motivación concreta hacia la empresa y el puesto.",
            nl: "En wat sprak je aan in ons bedrijf waardoor je op deze functie hebt gesolliciteerd?"
          },
          goal: {
            "zh-TW": "展現你對公司產品或國際化團隊的了解，說明這個職位如何契合你的職涯目標。",
            en: "Show knowledge of the company's products or culture and connect it to your motivation.",
            es: "Demuestra que conoces la empresa y explica por qué el puesto encaja contigo.",
            nl: "Laat zien dat je het bedrijf kent en leg uit waarom de functie bij je past."
          },
          options: [
            {
              text: "La verdad es que solo necesito dinero rápido y me da igual qué haga la empresa.",
              trans: {
                "zh-TW": "老實說我只是急著賺錢，公司做什麼我根本無所謂。",
                en: "Honestly I just need quick money and I don't care what the company does.",
                es: "Muestra falta total de interés en el proyecto y en el equipo.",
                nl: "Eerlijk gezegd heb ik gewoon snel geld nodig en maakt het me niet uit wat het bedrijf doet."
              },
              tier: "trap",
              feedback: {
                "zh-TW": "太誠實反而成了致命傷！即使薪資很重要，面試時仍必須展現你對公司業務與職位內容的熱忱。",
                en: "That kills your chances immediately! Even though pay matters, always show genuine interest in the role and company.",
                es: "Esta respuesta descarta a casi cualquier candidato. Siempre hay que mostrar interés real por el puesto.",
                nl: "Zo vergooi je meteen je kansen! Toon altijd oprechte interesse in de functie en het bedrijf."
              },
              npcReact: "Entiendo... Para nosotros es muy importante que el equipo crea en el producto."
            },
            {
              text: "Me parece una empresa moderna en Barcelona y el puesto suena interesante.",
              trans: {
                "zh-TW": "我覺得這是家在巴塞隆納很現代化的公司，而且職位聽起來很有趣。",
                en: "It seems like a modern company in Barcelona and the role sounds interesting.",
                es: "Respuesta amable, pero un poco vaga; faltan detalles específicos.",
                nl: "Het lijkt me een modern bedrijf in Barcelona en de functie klinkt interessant."
              },
              tier: "ok",
              feedback: {
                "zh-TW": "態度正面，但稍微籠統。如果能提到一個具體的產品亮點或團隊特色，會讓面試官覺得你真的做過功課。",
                en: "Positive, though a bit generic. Mentioning one specific product or team quality proves you did your homework.",
                es: "Positivo, pero algo general. Mencionar un dato concreto del proyecto demuestra que te has preparado.",
                nl: "Positief, maar wat algemeen. Een concreet detail over het product of team laat zien dat je je hebt voorbereid."
              },
              npcReact: "Gracias. Nos gusta mucho cuidar el ambiente de trabajo y la innovación."
            },
            {
              text: "Sigo vuestra plataforma desde el año pasado y me motiva formar parte de un equipo internacional con foco en sostenibilidad.",
              trans: {
                "zh-TW": "我從去年就一直在關注你們的平台，而且很期待加入一個重視永續發展的國際化團隊。",
                en: "I've been following your platform since last year, and I'm excited to join an international team focused on sustainability.",
                es: "Demuestra investigación previa, entusiasmo auténtico y alineación con los valores de la empresa.",
                nl: "Ik volg jullie platform sinds vorig jaar en het motiveert me om deel uit te maken van een internationaal team met focus op duurzaamheid."
              },
              tier: "best",
              feedback: {
                "zh-TW": "滿分回答！「me motiva formar parte de...」（讓我很有動力成為……的一員）既專業又有熱忱，充分展現你的準備與誠意。",
                en: "Top-tier answer! «Me motiva formar parte de...» combines professionalism with genuine enthusiasm and preparation.",
                es: "¡Respuesta de diez! «Me motiva formar parte de...» suena profesional, cercano y demuestra preparación.",
                nl: "Topantwoord! «Me motiva formar parte de...» combineert professionaliteit met oprechte motivatie en voorbereiding."
              },
              npcReact: "¡Qué bien escuchar eso! Precisamente estamos expandiendo esa línea en Europa."
            }
          ]
        },
        {
          npc: "Si tuvieras que destacar uno de tus puntos fuertes y un aspecto que estás mejorando, ¿cuáles serían?",
          npcTrans: {
            "zh-TW": "如果要請你舉出自己的一項優勢，以及一個正在精進的地方，會是什麼呢？",
            en: "If you had to highlight one of your strengths and one area you're working to improve, what would they be?",
            es: "Te pide identificar una fortaleza clave y un punto de mejora con honestidad.",
            nl: "Als je een van je sterke punten en een verbeterpunt zou moeten noemen, welke zouden dat zijn?"
          },
          goal: {
            "zh-TW": "自信地說出你的核心優勢，並用建設性的方式談一個你正在改善的小缺點。",
            en: "Confidently share a core strength and frame a real area for growth constructively.",
            es: "Presenta una fortaleza concreta y explica un aspecto de mejora de forma constructiva.",
            nl: "Deel vol vertrouwen een sterk punt en bespreek een verbeterpunt op een constructieve manier."
          },
          options: [
            {
              text: "Uno de mis puntos fuertes es la organización bajo presión. Como área de mejora, a veces soy muy detallista, así que ahora priorizo mejor los objetivos clave.",
              trans: {
                "zh-TW": "我的優勢之一是在壓力下依然能井然有序。至於改進空間，我有時太注重細節，所以我現在會更刻意先聚焦核心目標。",
                en: "One of my strengths is staying organized under pressure. As an area to improve, I can be overly detail-oriented, so I now focus more consciously on key priorities.",
                es: "Equilibrio excelente entre confianza, autocrítica realista y acción concreta de mejora.",
                nl: "Een van mijn sterke punten is georganiseerd blijven onder druk. Als verbeterpunt ben ik soms te gedetailleerd, dus ik stel nu bewuster prioriteiten."
              },
              tier: "best",
              feedback: {
                "zh-TW": "教科書等級的回答！不只說出優缺點，還用「así que ahora...」（所以我現在……）展現你持續成長的行動力。",
                en: "Textbook great answer! You don't just name a weakness—you show self-awareness and concrete action with «así que ahora...».",
                es: "¡Respuesta modélica! No solo mencionas un área de mejora, sino que explicas cómo la trabajas activamente.",
                nl: "Schoolvoorbeeld van een goed antwoord! Je laat zelfreflectie zien én hoe je er concreet aan werkt."
              },
              npcReact: "Me gusta mucho ese enfoque práctico. Saber priorizar es clave aquí."
            },
            {
              text: "Sinceramente, no tengo ningún defecto; siempre hago todo perfecto y nunca me equivoco.",
              trans: {
                "zh-TW": "老實說，我沒有任何缺點；我做每件事都很完美，從不犯錯。",
                en: "Honestly, I have no flaws; I always do everything perfectly and never make mistakes.",
                es: "Suena arrogante y poco creíble; muestra falta de autocrítica.",
                nl: "Eerlijk gezegd heb ik geen minpunten; ik doe altijd alles perfect en maak nooit fouten."
              },
              tier: "trap",
              feedback: {
                "zh-TW": "這會讓面試官覺得你缺乏自我覺察甚至難以合作！誠懇談論一個小缺點並說明改進方法，反而更受肯定。",
                en: "This comes across as arrogant and uncoachable! Honestly naming a growth area and how you handle it builds far more trust.",
                es: "Suena prepotente y poco realista. Mostrar capacidad de autocrítica genera mucha más confianza.",
                nl: "Dit komt arrogant en weinig zelfkritisch over. Eerlijk zijn over een leerpunt wekt juist vertrouwen."
              },
              npcReact: "Vaya, todos tenemos algo que aprender cada día, incluso los perfiles más sénior."
            },
            {
              text: "Soy muy trabajador y puntual, aunque a veces me pongo un poco nervioso hablando en público.",
              trans: {
                "zh-TW": "我工作很認真也很準時，不過有時候在公開場合講話會有點緊張。",
                en: "I'm very hardworking and punctual, though sometimes I get a bit nervous speaking in public.",
                es: "Respuesta honesta y cercana; podrías añadir cómo estás practicando para superarlo.",
                nl: "Ik werk hard en ben stipt, al word ik soms wat nerveus bij spreken in het openbaar."
              },
              tier: "ok",
              feedback: {
                "zh-TW": "非常誠懇自然！若再補上一句「estoy practicando para mejorar eso」（我正在練習改善這點），就會升級成滿分答案。",
                en: "Honest and relatable! Adding one sentence about how you're practicing to improve it would elevate it to a top answer.",
                es: "Honesto y natural. Si añades qué haces para mejorarlo, la respuesta gana muchos puntos.",
                nl: "Eerlijk en sympathiek! Als je eraan toevoegt hoe je hieraan werkt, wordt het een topantwoord."
              },
              npcReact: "Es totalmente normal, aquí hacemos presentaciones en grupos pequeños y enseguida te sueltas."
            }
          ]
        },
        {
          npc: "En este puesto trabajarías con perfiles muy distintos. ¿Cómo manejas un desacuerdo dentro del equipo?",
          npcTrans: {
            "zh-TW": "在這個職位上，你會和背景迥異的夥伴合作。如果在團隊裡出現意見分歧，你通常怎麼處理？",
            en: "In this role you'd work with very different profiles. How do you handle a disagreement within the team?",
            es: "Evalúa tu capacidad de colaboración y resolución de conflictos.",
            nl: "In deze functie werk je met heel verschillende profielen. Hoe ga je om met een meningsverschil binnen het team?"
          },
          goal: {
            "zh-TW": "展現傾聽、尊重與以事實及共同目標為導向的溝通方式。",
            en: "Demonstrate active listening, empathy, and a goal-oriented approach to resolving conflict.",
            es: "Muestra escucha activa, respeto y orientación a buscar soluciones conjuntas.",
            nl: "Toon actief luisteren, respect en een oplossingsgerichte houding."
          },
          options: [
            {
              text: "Intento hablar con la persona tranquilamente y llegar a un acuerdo entre los dos.",
              trans: {
                "zh-TW": "我會試著平靜地跟對方談，讓兩個人達成共識。",
                en: "I try to talk calmly with the person and reach an agreement between the two of us.",
                es: "Enfoque correcto y maduro; puedes enriquecerlo mencionando datos u objetivos comunes.",
                nl: "Ik probeer rustig met die persoon te praten en samen tot een akkoord te komen."
              },
              tier: "ok",
              feedback: {
                "zh-TW": "很成熟的處理態度！如果進一步提到「先傾聽對方觀點，再依共同目標找解方」，會更具專業說服力。",
                en: "Mature and calm approach! Mentioning listening first and focusing on shared goals makes it even stronger.",
                es: "Buena actitud y muy sensata. Mencionar la escucha activa y el objetivo común lo haría aún más sólido.",
                nl: "Volwassen en rustige aanpak! Verwijzen naar goed luisteren en gezamenlijke doelen maakt het nog sterker."
              },
              npcReact: "Sí, hablarlo directamente y sin dramatizar suele ser la mejor vía."
            },
            {
              text: "La verdad es que prefiero trabajar solo porque mis compañeros casi siempre se equivocan.",
              trans: {
                "zh-TW": "老實說我比較喜歡自己做事，因為同事幾乎每次都會出錯。",
                en: "Honestly I prefer working alone because my colleagues almost always make mistakes.",
                es: "Señal clara de dificultad para trabajar en equipo y falta de respeto hacia otros.",
                nl: "Eerlijk gezegd werk ik liever alleen, want mijn collega's maken bijna altijd fouten."
              },
              tier: "trap",
              feedback: {
                "zh-TW": "專案協調員的核心就是團隊合作！批評前同事或排斥協作在任何面試都是大扣分項目。",
                en: "Teamwork is the heart of a coordinator role! Criticizing colleagues or rejecting collaboration is a huge red flag.",
                es: "En un puesto de coordinación, criticar a compañeros y rechazar el trabajo en equipo es una alerta roja.",
                nl: "Samenwerken is de kern van deze functie! Collega's afkraken is een enorme rode vlag in elk sollicitatiegesprek."
              },
              npcReact: "Mmm, aquí casi todo se hace de forma colaborativa; eso sería complicado."
            },
            {
              text: "Primero escucho el punto de vista de la otra persona y luego buscamos soluciones mediante el diálogo, centrándonos en el objetivo común del proyecto.",
              trans: {
                "zh-TW": "我會先傾聽對方的觀點，接著透過對話一起尋找解決方案，把焦點放在專案的共同目標上。",
                en: "First I listen to the other person's point of view, and then we look for solutions through dialogue, focusing on the shared project goal.",
                es: "Respuesta excelente que combina empatía, comunicación constructiva y enfoque en resultados.",
                nl: "Eerst luister ik naar het standpunt van de ander, en daarna zoeken we via dialoog naar oplossingen gericht op het gezamenlijke projectdoel."
              },
              tier: "best",
              feedback: {
                "zh-TW": "太有領導風範了！「escuchar el punto de vista」、「mediante el diálogo」與「objetivo común」都是 B1 職場西班牙語的亮眼詞彙。",
                en: "Leadership-level answer! «El punto de vista», «mediante el diálogo», and «objetivo común» are sharp B1 workplace Spanish.",
                es: "¡Brillante! Expresiones como «mediante el diálogo» y «objetivo común» suenan muy maduras y profesionales.",
                nl: "Sterk en professioneel! «El punto de vista», «mediante el diálogo» en «objetivo común» zijn prachtig zakelijk Spaans."
              },
              npcReact: "Exacto, esa es precisamente la cultura que queremos mantener en el equipo."
            }
          ]
        },
        {
          npc: "Nosotros trabajamos en modelo híbrido: tres días en oficina y dos en remoto, con horario flexible. ¿Qué tal encaja esto contigo y cuándo podrías incorporarte?",
          npcTrans: {
            "zh-TW": "我們採混合辦公模式：三天進辦公室、兩天遠距，並有彈性工時。這跟你的期待符合嗎？你最快何時能報到？",
            en: "We work a hybrid model: three days in the office and two remote, with flexible hours. How does that fit you, and when could you start?",
            es: "Explica las condiciones de horario híbrido y pregunta por tu disponibilidad de incorporación.",
            nl: "Wij werken hybride: drie dagen op kantoor en twee dagen thuis, met flexibele uren. Past dat bij jou en wanneer zou je kunnen beginnen?"
          },
          goal: {
            "zh-TW": "正面回應混合辦公安排，並清楚說明你能報到的時間（立即或需兩週交接期）。",
            en: "Respond positively to the hybrid schedule and clearly state your start-date availability.",
            es: "Valora positivamente el modelo híbrido e indica claramente cuándo podrías empezar.",
            nl: "Reageer positief op het hybride rooster en geef duidelijk aan wanneer je kunt starten."
          },
          options: [
            {
              text: "El modelo híbrido me parece ideal y tengo disponibilidad inmediata, aunque si necesitáis otra fecha también puedo adaptarme.",
              trans: {
                "zh-TW": "混合辦公對我來說非常理想，我目前可以隨時報到，如果您們需要其他時間我也能配合。",
                en: "The hybrid model sounds ideal to me and I'm available immediately, though I can also adapt if you prefer another date.",
                es: "Respuesta muy clara, flexible y con vocabulario laboral preciso («disponibilidad inmediata»).",
                nl: "Het hybride model lijkt me ideaal en ik ben per direct beschikbaar, al kan ik me ook aanpassen als jullie een andere datum verkiezen."
              },
              tier: "best",
              feedback: {
                "zh-TW": "非常專業！「tengo disponibilidad inmediata」（可立即報到）與「puedo adaptarme」（能配合調整）展現高配合度。",
                en: "Very professional! «Tengo disponibilidad inmediata» and «puedo adaptarme» show clarity and flexibility.",
                es: "¡Muy profesional! «Disponibilidad inmediata» y «puedo adaptarme» transmiten claridad y buena disposición.",
                nl: "Heel professioneel! «Disponibilidad inmediata» en «puedo adaptarme» stralen duidelijkheid en flexibiliteit uit."
              },
              npcReact: "Estupendo, justo queríamos cubrir la plaza a principios del mes que viene."
            },
            {
              text: "Me viene bien el horario. Podría empezar en dos semanas después de avisar en mi trabajo actual.",
              trans: {
                "zh-TW": "這個工時我很可以。我在通知目前公司後，兩週後就能報到。",
                en: "The schedule works well for me. I could start in two weeks after giving notice at my current job.",
                es: "Respuesta clara, responsable y completamente realista.",
                nl: "Het rooster past goed bij mij. Ik zou over twee weken kunnen beginnen nadat ik bij mijn huidige baan heb opgezegd."
              },
              tier: "ok",
              feedback: {
                "zh-TW": "清楚又負責任！在西班牙職場，尊重前東家的離職預告期（preaviso de quince días）也是加分表現。",
                en: "Clear and responsible! Respecting a two-week notice period («preaviso de quince días») is viewed positively in Spain.",
                es: "Claro y muy responsable. Respetar el preaviso de quince días está muy bien visto.",
                nl: "Duidelijk en verantwoordelijk! De opzegtermijn respecteren wordt in Spanje positief gewaardeerd."
              },
              npcReact: "Perfecto, los quince días de preaviso son completamente normales."
            },
            {
              text: "Uf, tres días en oficina son demasiados; solo quiero trabajar dos días y empezar cuando me apetezca.",
              trans: {
                "zh-TW": "喔，進辦公室三天太多了；我只想一週上兩天班，而且想什麼時候開始就什麼時候開始。",
                en: "Ugh, three days in the office is too much; I only want to work two days and start whenever I feel like it.",
                es: "Tono informal y poco comprometido («cuando me apetezca» no encaja en una entrevista).",
                nl: "Pff, drie dagen op kantoor is te veel; ik wil maar twee dagen werken en beginnen wanneer ik zin heb."
              },
              tier: "trap",
              feedback: {
                "zh-TW": "「cuando me apetezca」（看我心情）在面試場合非常不專業！若想協調彈性工時，應以尊重的語氣詢問可行性。",
                en: "«Cuando me apetezca» (whenever I feel like it) is way too casual and dismissive for an interview. Always negotiate respectfully.",
                es: "«Cuando me apetezca» resulta muy poco profesional en una entrevista. Si necesitas flexibilidad, negociala con tacto.",
                nl: "«Cuando me apetezca» (wanneer ik zin heb) is veel te informeel en onprofessioneel. Onderhandel altijd met tact."
              },
              npcReact: "Entiendo tus preferencias, aunque para este puesto necesitamos un compromiso más estable."
            }
          ]
        },
        {
          npc: "Por mi parte eso sería todo. Antes de terminar, ¿tienes alguna pregunta sobre el puesto, el equipo o la empresa?",
          npcTrans: {
            "zh-TW": "我這邊的問題都問完了。在結束之前，你對這個職位、團隊或公司還有什麼想問的嗎？",
            en: "That's everything from my side. Before we wrap up, do you have any questions about the role, the team, or the company?",
            es: "Te cede la palabra al final de la entrevista para que plantees tus dudas.",
            nl: "Dat was alles van mijn kant. Heb je voordat we afronden nog vragen over de functie, het team of het bedrijf?"
          },
          goal: {
            "zh-TW": "提出一個展現企圖心與專業度的結尾問題（例如團隊近期目標、入職期待或後續面試流程）。",
            en: "Ask a thoughtful closing question about team priorities or the next steps in the hiring process.",
            es: "Haz una pregunta final inteligente sobre los retos del equipo o los próximos pasos del proceso.",
            nl: "Stel een doordachte slotvraag over de doelen van het team of de vervolgstappen in de procedure."
          },
          options: [
            {
              text: "No tengo ninguna pregunta. Solo dime cuántos días de vacaciones me dais el primer mes.",
              trans: {
                "zh-TW": "我沒什麼問題。只要告訴我第一個月給我幾天假就好。",
                en: "I don't have any questions. Just tell me how many vacation days you give me the first month.",
                es: "Centrarse solo en vacaciones al final de la primera entrevista da sensación de poco interés.",
                nl: "Ik heb geen vragen. Zeg me alleen hoeveel vakantiedagen ik de eerste maand krijg."
              },
              tier: "trap",
              feedback: {
                "zh-TW": "第一輪面試就把唯一問題留給「第一個月有幾天假」，容易讓面試官覺得你對工作本身不感興趣。",
                en: "Making vacation days your only question in a first interview signals low enthusiasm for the actual work.",
                es: "Preguntar solo por vacaciones en el cierre transmite poco interés por el proyecto.",
                nl: "Alleen naar vakantiedagen vragen aan het eind wekt de indruk dat de functie zelf je weinig interesseert."
              },
              npcReact: "Las vacaciones siguen el convenio estándar, pero me habría gustado saber si tienes dudas sobre el puesto."
            },
            {
              text: "Sí, ¿cuáles serían las prioridades del equipo en los próximos meses y cuáles son los siguientes pasos del proceso?",
              trans: {
                "zh-TW": "有的，請問團隊接下來幾個月的首要目標是什麼？另外，這次甄選流程的下一步會是什麼呢？",
                en: "Yes, what would the team's top priorities be over the coming months, and what are the next steps in the process?",
                es: "Cierre sobresaliente: demuestra visión estratégica e interés real por avanzar.",
                nl: "Ja, wat zouden de belangrijkste prioriteiten van het team zijn de komende maanden, en wat zijn de vervolgstappen in de procedure?"
              },
              tier: "best",
              feedback: {
                "zh-TW": "絕佳收尾！同時詢問「未來幾個月的團隊重點」與「後續甄選流程」（siguientes pasos del proceso），既積極又專業。",
                en: "Outstanding finish! Asking about upcoming team priorities and «los siguientes pasos del proceso» leaves a memorable impression.",
                es: "¡Cierre sobresaliente! Preguntar por prioridades y «los siguientes pasos del proceso» deja una gran impresión.",
                nl: "Uitstekende afsluiting! Vragen naar prioriteiten en «los siguientes pasos del proceso» maakt een sterke indruk."
              },
              npcReact: "Muy buena pregunta. Este trimestre lanzamos la nueva app, y la semana que viene te confirmamos si pasas a la charla técnica. ¡Muchas gracias por venir!"
            },
            {
              text: "Sí, ¿cómo es el equipo con el que trabajaría?",
              trans: {
                "zh-TW": "有的，請問我未來會共事的團隊大概是什麼樣子？",
                en: "Yes, what is the team like that I would be working with?",
                es: "Buena pregunta, cercana y útil para conocer el ambiente diario.",
                nl: "Ja, hoe ziet het team eruit waarmee ik zou samenwerken?"
              },
              tier: "ok",
              feedback: {
                "zh-TW": "很不錯的問題，能展現你重視團隊合作！如果再補問一句「¿cuáles son los siguientes pasos?」，收尾會更完整。",
                en: "Good question that shows you care about team dynamics! Asking about next steps too rounds out the close nicely.",
                es: "Buena pregunta sobre el día a día del equipo. Añadir una consulta sobre los siguientes pasos la completa muy bien.",
                nl: "Goede vraag die laat zien dat je waarde hecht aan het team! Vragen naar de vervolgstappen maakt het helemaal af."
              },
              npcReact: "Somos un equipo joven de doce personas, muy cercano y colaborativo. Te contactamos la semana que viene."
            }
          ]
        }
      ],
      keyPhrases: [
        {
          target: "Cuento con experiencia en...",
          pron: "",
          meaning: {
            "zh-TW": "我具備……方面的經驗",
            en: "I have experience in...",
            es: "Forma profesional y elegante de presentar tu trayectoria laboral.",
            nl: "Ik beschik over ervaring in..."
          },
          exampleTarget: "Cuento con cinco años de experiencia en gestión de proyectos internacionales.",
          exampleTrans: {
            "zh-TW": "我具備五年國際專案管理的經驗。",
            en: "I have five years of experience in international project management.",
            es: "Frase formal muy utilizada en currículums y entrevistas.",
            nl: "Ik beschik over vijf jaar ervaring in internationaal projectmanagement."
          }
        },
        {
          target: "Me motiva formar parte de...",
          pron: "",
          meaning: {
            "zh-TW": "成為……的一員讓我很有動力",
            en: "I'm motivated to be part of...",
            es: "Expresión positiva para mostrar entusiasmo real por una empresa o equipo.",
            nl: "Het motiveert mij om deel uit te maken van..."
          },
          exampleTarget: "Me motiva formar parte de un proyecto con impacto social.",
          exampleTrans: {
            "zh-TW": "成為具有社會影響力的專案一員讓我很有動力。",
            en: "I'm motivated to be part of a project with social impact.",
            es: "Manera convincente de explicar por qué te interesa una vacante.",
            nl: "Het motiveert mij om deel uit te maken van een project met maatschappelijke impact."
          }
        },
        {
          target: "Uno de mis puntos fuertes es...",
          pron: "",
          meaning: {
            "zh-TW": "我的優勢之一是……",
            en: "One of my strengths is...",
            es: "Estructura clásica para destacar una habilidad personal o profesional.",
            nl: "Een van mijn sterke punten is..."
          },
          exampleTarget: "Uno de mis puntos fuertes es la capacidad de adaptación al cambio.",
          exampleTrans: {
            "zh-TW": "我的優勢之一是適應變化的能力。",
            en: "One of my strengths is the ability to adapt to change.",
            es: "Ejemplo habitual al responder preguntas sobre fortalezas.",
            nl: "Een van mijn sterke punten is het aanpassingsvermogen bij veranderingen."
          }
        },
        {
          target: "buscar soluciones mediante el diálogo",
          pron: "",
          meaning: {
            "zh-TW": "透過對話尋找解決方案",
            en: "to look for solutions through dialogue",
            es: "Expresión constructiva para explicar cómo resuelves conflictos laborales.",
            nl: "via dialoog naar oplossingen zoeken"
          },
          exampleTarget: "Ante cualquier desacuerdo, prefiero buscar soluciones mediante el diálogo.",
          exampleTrans: {
            "zh-TW": "面對任何分歧時，我傾向透過對話尋找解決方案。",
            en: "When facing any disagreement, I prefer to look for solutions through dialogue.",
            es: "Demuestra madurez y buena comunicación en equipo.",
            nl: "Bij elk meningsverschil zoek ik liever via dialoog naar oplossingen."
          }
        },
        {
          target: "tener disponibilidad inmediata",
          pron: "",
          meaning: {
            "zh-TW": "可立即報到／隨時可以上班",
            en: "to be available immediately",
            es: "Frase estándar para indicar que puedes incorporarte sin demora.",
            nl: "per direct beschikbaar zijn"
          },
          exampleTarget: "Actualmente tengo disponibilidad inmediata para incorporarme al puesto.",
          exampleTrans: {
            "zh-TW": "我目前可以立即報到就職。",
            en: "I'm currently available immediately to start the role.",
            es: "Respuesta clara ante preguntas sobre la fecha de inicio.",
            nl: "Ik ben momenteel per direct beschikbaar om in deze functie te starten."
          }
        },
        {
          target: "¿Cuáles son los siguientes pasos del proceso?",
          pron: "",
          meaning: {
            "zh-TW": "請問甄選流程的下一步是什麼？",
            en: "What are the next steps in the process?",
            es: "Pregunta ideal para cerrar una entrevista mostrando interés y organización.",
            nl: "Wat zijn de vervolgstappen in de procedure?"
          },
          exampleTarget: "Muchas gracias por su tiempo; ¿cuáles son los siguientes pasos del proceso?",
          exampleTrans: {
            "zh-TW": "非常感謝您的時間；請問甄選流程的下一步是什麼？",
            en: "Thank you very much for your time; what are the next steps in the process?",
            es: "Cierre educado y profesional al despedirse del entrevistador.",
            nl: "Hartelijk dank voor uw tijd; wat zijn de vervolgstappen in de procedure?"
          }
        }
      ]
    },
    {
      id: "rp_es_b2_piso",
      level: "B2",
      icon: "🏠",
      nativeTitle: "Negociando el contrato del piso",
      title: {
        "zh-TW": "瓦倫西亞租屋合約談判",
        en: "Negotiating an Apartment Lease in Valencia",
        es: "Negociando un contrato de alquiler en Valencia",
        nl: "Onderhandelen over een huurcontract in Valencia"
      },
      setting: {
        "zh-TW": "你在瓦倫西亞熱門的魯薩法區看中一間公寓，正與房東 Elena 商討長期租約細節：押金、入住前修繕、水電雜費、轉租與解約條款、家具清點清單以及簽約交屋。",
        en: "You've found an apartment in Valencia's lively Ruzafa neighborhood and are meeting the landlady, Elena, to negotiate the lease terms: deposit, pre-move-in repairs, utilities, subletting and notice rules, inventory, and final agreement.",
        es: "Has encontrado un piso en el barrio de Ruzafa, en Valencia, y te reúnes con la propietaria, Elena, para negociar las condiciones del alquiler: fianza, reparaciones, suministros, subarriendo, inventario y firma final.",
        nl: "Je hebt een appartement gevonden in de wijk Ruzafa in Valencia en bespreekt het huurcontract met verhuurster Elena: borg, reparaties, nutsvoorzieningen, onderverhuur, inventarislijst en de definitieve overeenkomst."
      },
      npcName: "Elena",
      npcAvatar: "👩🏻‍💼",
      npcRole: {
        "zh-TW": "房東",
        en: "Landlady",
        es: "Propietaria",
        nl: "Verhuurster"
      },
      turns: [
        {
          npc: "Me alegra mucho que te haya gustado el piso. El alquiler son 1.150 euros al mes y pediría un mes de fianza legal más otro mes de garantía adicional. ¿Cómo lo ves?",
          npcTrans: {
            "zh-TW": "很高興你喜歡這間公寓。月租是 1,150 歐元，押金方面會收一個月法定押金，再加一個月額外擔保金。你覺得怎麼樣？",
            en: "I'm glad you liked the apartment. The rent is 1,150 euros per month, and I'd ask for one month's legal deposit plus one additional month as a guarantee. How does that sound?",
            es: "Te plantea la renta mensual y las condiciones de fianza y garantía adicional.",
            nl: "Fijn dat het appartement je bevalt. De huur is 1.150 euro per maand, en ik vraag een maand wettelijke borg plus een extra maand waarborg. Hoe zie jij dat?"
          },
          goal: {
            "zh-TW": "以圓融的 B2 協商語氣表達租屋意願，並試著爭取調降額外擔保金或微調月租。",
            en: "Express genuine interest while diplomatically negotiating either the extra guarantee or the monthly rent.",
            es: "Muestra interés real y negocia con tacto la garantía adicional o la renta mensual.",
            nl: "Toon oprechte interesse terwijl je tactvol onderhandelt over de extra waarborg of de maandelijkse huur."
          },
          options: [
            {
              text: "El piso me encanta y busco estabilidad a largo plazo. Si firmo por dos años, ¿habría margen para ajustar la renta a 1.100 euros o limitar la garantía a un mes de fianza?",
              trans: {
                "zh-TW": "我很喜歡這間房子，也希望能長期穩定承租。如果我簽兩年約，請問月租有沒有空間調降到 1,100 歐元，或只收一個月法定押金呢？",
                en: "I love the apartment and I'm looking for long-term stability. If I commit to two years, would there be room to adjust the rent to 1,100 euros or stick to just one month's deposit?",
                es: "Negociación elegante de nivel B2: ofreces valor a cambio (estabilidad) y usas condicional para proponer alternativas.",
                nl: "Ik vind het appartement geweldig en zoek stabiliteit op lange termijn. Als ik voor twee jaar teken, is er dan ruimte om de huur aan te passen naar 1.100 euro of het bij één maand borg te houden?"
              },
              tier: "best",
              feedback: {
                "zh-TW": "高段位協商！先給房東最看重的「長期穩定性」，再用條件式「¿habría margen para...?」（是否有空間……）提出雙贏方案，完全符合 B2 水準。",
                en: "Masterful negotiation! You offer what landlords value most (long-term stability) and use the polite conditional «¿habría margen para...?» to propose win-win terms.",
                es: "¡Negociación brillante! Ofreces estabilidad a cambio y usas el condicional «¿habría margen para...?» con mucho tacto.",
                nl: "Sterk onderhandeld! Je biedt zekerheid op lange termijn en gebruikt de beleefde voorwaardelijke wijs «¿habría margen para...?»."
              },
              npcReact: "Valoro mucho a un inquilino estable. Podemos dejarlo en 1.100 euros si entras el día uno, manteniendo la fianza legal y medio mes de garantía."
            },
            {
              text: "El piso está bien, pero 1.150 euros me parece un poco alto. ¿Podrías bajarlo un poco?",
              trans: {
                "zh-TW": "房子不錯，但 1,150 歐元我覺得有點高。妳能降一點嗎？",
                en: "The apartment is nice, but 1,150 euros seems a bit high to me. Could you lower it a little?",
                es: "Propuesta educada y comprensible, aunque más efectiva si ofreces algo a cambio.",
                nl: "Het appartement is mooi, maar 1.150 euro vind ik wat hoog. Zou je het iets kunnen verlagen?"
              },
              tier: "ok",
              feedback: {
                "zh-TW": "語氣禮貌也切中重點！如果能提出具體數字或換取條件（如長約、準時匯款），成功率會高出許多。",
                en: "Polite and clear! Adding a specific figure or offering something in return (like a longer stay) makes your pitch far more persuasive.",
                es: "Educado y claro. Proponer una cifra concreta o una contrapartida aumenta mucho tus posibilidades.",
                nl: "Beleefd en duidelijk! Een concreet bedrag noemen of iets terugbieden maakt je voorstel veel overtuigender."
              },
              npcReact: "Bueno, si piensas quedarte al menos un año completo, podríamos mirar de dejarlo en 1.120."
            },
            {
              text: "Ese precio es un robo total; o lo bajas trescientos euros ahora mismo o no firmo nada.",
              trans: {
                "zh-TW": "這價錢根本是搶劫；要嘛妳現在降三百歐元，不然我什麼都不簽。",
                en: "That price is total robbery; either you drop it by 300 euros right now or I'm not signing anything.",
                es: "Ultimátum agresivo que rompe cualquier posibilidad de negociación.",
                nl: "Die prijs is pure diefstal; óf je verlaagt het nu meteen met driehonderd euro, óf ik teken niets."
              },
              tier: "trap",
              feedback: {
                "zh-TW": "過度強硬的最後通牒會立刻讓談判破局！租屋協商講求有理有據，避免使用「es un robo」這類攻擊性字眼。",
                en: "An aggressive ultimatum kills the deal immediately! Keep negotiations diplomatic and avoid accusatory phrases like «es un robo».",
                es: "Un ultimátum así rompe el diálogo de inmediato. Evita expresiones agresivas como «es un robo» al negociar.",
                nl: "Een agressief ultimatum blaast de onderhandeling meteen op. Blijf diplomatiek en vermijd verwijten zoals «es un robo»."
              },
              npcReact: "Lo siento, pero el precio está en línea con la zona de Ruzafa. Así va a ser difícil llegar a un acuerdo."
            }
          ]
        },
        {
          npc: "Durante la visita comentaste que la persiana del dormitorio se atascaba un poco y que la lavadora goteaba. ¿Qué te preocupa de eso?",
          npcTrans: {
            "zh-TW": "看房的時候你有提到臥室百葉窗有點卡住，而且洗衣機有點漏水。你對這部分有什麼顧慮嗎？",
            en: "During the viewing you mentioned that the bedroom shutter sticks a little and the washing machine drips. What are your concerns about that?",
            es: "Saca el tema de los pequeños desperfectos detectados durante la visita.",
            nl: "Tijdens de bezichtiging zei je dat het rolluik in de slaapkamer wat klemt en de wasmachine lekt. Waar maak je je zorgen over?"
          },
          goal: {
            "zh-TW": "要求房東在交屋前修妥這兩項設施，並禮貌建議將修繕承諾寫入合約中。",
            en: "Ask that both issues be repaired before move-in and politely suggest putting this commitment in writing.",
            es: "Pide que se arreglen antes de entrar a vivir y sugiere dejarlo por escrito en el contrato.",
            nl: "Vraag of beide gebreken vóór de verhuizing worden gerepareerd en stel beleefd voor dit schriftelijk vast te leggen."
          },
          options: [
            {
              text: "Da igual que la lavadora pierda agua, ya la arreglaré yo de mi bolsillo sin decirte nada.",
              trans: {
                "zh-TW": "洗衣機漏水沒關係，我自己掏錢修就好，不用跟妳說。",
                en: "It doesn't matter that the washing machine leaks, I'll fix it out of my own pocket without telling you.",
                es: "Error práctico y legal: cedes tus derechos y te arriesgas a daños mayores sin autorización.",
                nl: "Het maakt niet uit dat de wasmachine lekt, ik betaal de reparatie zelf wel zonder iets te zeggen."
              },
              tier: "trap",
              feedback: {
                "zh-TW": "千萬別輕易放棄承租人權益！入住前既有的設備故障本就應由房東負責修繕，擅自維修萬一損壞還可能產生糾紛。",
                en: "Don't waive your tenant rights! Pre-existing appliance defects are the landlord's responsibility, and unauthorized repairs can create liability.",
                es: "No renuncies a tus derechos: las averías previas corresponden al propietario y repararlas sin acuerdo puede traerte problemas.",
                nl: "Geef je huurdersrechten niet zomaar op! Bestaande gebreken zijn voor de verhuurder en zelf repareren zonder overleg kan gedoe geven."
              },
              npcReact: "Agradezco la buena voluntad, pero prefiero que lo revise mi técnico para evitar problemas con el seguro."
            },
            {
              text: "Me gustaría que ambos quedaran reparados antes de la entrega de llaves, y conviene dejarlo por escrito en el contrato para tranquilidad de las dos partes.",
              trans: {
                "zh-TW": "我希望這兩項能在交鑰匙前修復完畢，而且為了雙方安心，最好把這點寫進合約裡。",
                en: "I'd like both to be repaired before key handover, and it's best to put it in writing in the contract for both parties' peace of mind.",
                es: "Expresión muy sólida con subjuntivo («quedaran reparados») y tono colaborativo («para tranquilidad de las dos partes»).",
                nl: "Ik zou graag willen dat beide vóór de sleuteloverdracht gerepareerd zijn, en het is verstandig dit voor beider gemoedsrust in het contract op te nemen."
              },
              tier: "best",
              feedback: {
                "zh-TW": "無懈可擊的 B2 西班牙語！運用未完成過去虛擬式「Me gustaría que quedaran reparados」，再加上「para tranquilidad de las dos partes」（為了雙方安心），堅定又不失和氣。",
                en: "Impeccable B2 Spanish! The imperfect subjunctive «Me gustaría que quedaran reparados» plus «para tranquilidad de las dos partes» is firm yet collaborative.",
                es: "¡Impecable nivel B2! El subjuntivo «quedaran reparados» y «para tranquilidad de las dos partes» suenan firmes y conciliadores.",
                nl: "Foutloos B2-Spaans! De aanvoegende wijs «quedaran reparados» en «para tranquilidad de las dos partes» klinken stevig én constructief."
              },
              npcReact: "Me parece totalmente justo. Llamo mañana al técnico y añadimos una cláusula en el contrato."
            },
            {
              text: "¿Puedes arreglar la lavadora y la persiana antes de que yo entre a vivir?",
              trans: {
                "zh-TW": "妳可以在我搬進去之前把洗衣機和百葉窗修好嗎？",
                en: "Can you fix the washing machine and the shutter before I move in?",
                es: "Petición clara con buen uso de «antes de que + subjuntivo», aunque conviene pedirlo por escrito.",
                nl: "Kun je de wasmachine en het rolluik repareren voordat ik erin trek?"
              },
              tier: "ok",
              feedback: {
                "zh-TW": "「antes de que + 虛擬式（entre）」文法超正確！如果能補上「寫進合約」（dejarlo por escrito），保障會更周全。",
                en: "Great use of «antes de que + subjunctive» («entre»)! Mentioning putting it in writing («dejarlo por escrito») adds extra protection.",
                es: "Muy buen uso de «antes de que + subjuntivo». Añadir que quede por escrito le da aún más seguridad.",
                nl: "Goed gebruik van «antes de que + subjuntivo»! Toevoegen dat het op papier komt geeft nog meer zekerheid."
              },
              npcReact: "Sí, sin problema, esta misma semana viene el técnico a dejarlo todo a punto."
            }
          ]
        },
        {
          npc: "Pasemos a los gastos. Yo me hago cargo del IBI y de los gastos de comunidad, mientras que los suministros irían aparte. ¿Te queda claro cómo funciona?",
          npcTrans: {
            "zh-TW": "接著談費用。房屋稅（IBI）和管理費（gastos de comunidad）由我負擔，水電網路等民生費用則另計。這樣你清楚運作方式嗎？",
            en: "Let's move on to expenses. I cover property tax (IBI) and building maintenance fees, while utilities would be separate. Is it clear how that works?",
            es: "Detalla qué impuestos y cuotas asume ella y cuáles corresponden al inquilino.",
            nl: "Dan de kosten. Ik betaal de onroerendgoedbelasting (IBI) en de servicekosten van de VvE, terwijl gas, water en licht apart gaan. Is het duidelijk hoe dat werkt?"
          },
          goal: {
            "zh-TW": "確認水、電、瓦斯與網路是否需過戶到承租人名下，並詢問每月平均費用大約多少。",
            en: "Confirm whether utilities and internet are put in your name and ask about the average monthly cost.",
            es: "Confirma la titularidad de los suministros (agua, luz, internet) y pregunta por el gasto medio mensual.",
            nl: "Vraag of de nutsvoorzieningen en internet op jouw naam komen en wat de gemiddelde maandkosten zijn."
          },
          options: [
            {
              text: "Sí, gracias. ¿Cuánto se paga más o menos de luz y agua al mes?",
              trans: {
                "zh-TW": "清楚了，謝謝。請問水電費每個月大概是多少錢？",
                en: "Yes, thanks. Roughly how much are electricity and water per month?",
                es: "Pregunta práctica y directa, aunque también conviene aclarar el cambio de titularidad e internet.",
                nl: "Ja, bedankt. Hoeveel betaal je ongeveer per maand aan stroom en water?"
              },
              tier: "ok",
              feedback: {
                "zh-TW": "很實用的問題！在西班牙租屋時，順便確認「是否要辦理水電帳戶過戶」（cambiar la titularidad）與網路是否已安裝，能省下很多麻煩。",
                en: "Very practical question! In Spain, it's also smart to check whether you need to transfer utility accounts («cambiar la titularidad») and whether fiber internet is installed.",
                es: "Muy práctico. En España también conviene preguntar por el cambio de titularidad y la fibra óptica.",
                nl: "Praktische vraag! In Spanje is het ook slim om na te vragen of contracten op jouw naam komen en of er al glasvezel ligt."
              },
              npcReact: "Entre luz, agua y gas suelen ser unos 90 o 110 euros al mes, según la época."
            },
            {
              text: "Claro, supongo que la luz, el agua y la fibra son gratis y tienen tarifa fija para siempre.",
              trans: {
                "zh-TW": "當然，我想水、電和光纖網路應該都是免費的，而且永遠固定費率吧。",
                en: "Sure, I suppose electricity, water, and fiber are free and have a fixed rate forever.",
                es: "Malentendido total: «ir aparte» significa que los paga el inquilino según su consumo.",
                nl: "Natuurlijk, ik neem aan dat stroom, water en glasvezel gratis zijn en voor altijd een vast tarief hebben."
              },
              tier: "trap",
              feedback: {
                "zh-TW": "理解錯囉！「los suministros irían aparte」意思是水電瓦斯等費用「不包含在房租內、需另行自付」，而且通常依實際用量計費。",
                en: "Misunderstanding! «Ir aparte» means utilities are NOT included—the tenant pays them separately based on consumption.",
                es: "Error de comprensión: «ir aparte» significa que no están incluidos y los paga el inquilino según consumo.",
                nl: "Misverstand! «Ir aparte» betekent dat nutsvoorzieningen apart zijn en door de huurder naar verbruik worden betaald."
              },
              npcReact: "No, no, «aparte» significa que no están incluidos en la renta y los abonas tú según tu consumo."
            },
            {
              text: "Perfecto, gracias por aclararlo. ¿La luz, el agua y la fibra corren por cuenta del inquilino cambiando la titularidad? ¿A cuánto suelen ascender al mes?",
              trans: {
                "zh-TW": "太好了，謝謝妳說明清楚。請問電費、水費和光纖網路是由承租人負擔並辦理過戶嗎？每個月大約落在多少金額呢？",
                en: "Perfect, thanks for clarifying. Do electricity, water, and fiber fall to the tenant with an account transfer? How much do they usually come to per month?",
                es: "Vocabulario contractual impecable («corren por cuenta de», «titularidad», «ascender a»).",
                nl: "Prima, bedankt voor de verduidelijking. Komen stroom, water en glasvezel voor rekening van de huurder met naamswijziging? Op hoeveel komen ze gemiddeld per maand uit?"
              },
              tier: "best",
              feedback: {
                "zh-TW": "太道地的進階表達！「correr por cuenta de...」（由某方負擔）、「cambiar la titularidad」（過戶）與「ascender a」（總計達）都是西班牙租屋與商務談判的高階用語。",
                en: "Authentic B2 mastery! «Correr por cuenta de», «cambiar la titularidad», and «ascender a» are exact Spanish contract vocabulary.",
                es: "¡Dominio excelente! «Correr por cuenta del inquilino», «titularidad» y «ascender a» son términos exactos de alquiler.",
                nl: "Echt B2-niveau! «Correr por cuenta de», «titularidad» en «ascender a» zijn precies de juiste juridisch-zakelijke termen."
              },
              npcReact: "Exacto, ponemos los suministros a tu nombre al firmar. Suelen rondar los 100 euros al mes más unos 30 de fibra."
            }
          ]
        },
        {
          npc: "Otro punto importante del contrato es el uso de la vivienda y la duración. ¿Tienes alguna consulta sobre visitas, subarriendo o salida anticipada?",
          npcTrans: {
            "zh-TW": "合約另一個重點是房屋使用規定與租期。關於訪客、轉租或提前退租，你有什麼疑問嗎？",
            en: "Another important point in the contract is property use and duration. Do you have any questions about guests, subletting, or early termination?",
            es: "Abre el turno para revisar cláusulas de uso, subarriendo y preaviso de salida.",
            nl: "Een ander belangrijk punt in het contract is het gebruik van de woning en de duur. Heb je vragen over logees, onderverhuur of voortijdig opzeggen?"
          },
          goal: {
            "zh-TW": "確認不得轉租但允許親友偶爾短住，並詢問提前解約需要多久的事前通知期（preaviso）。",
            en: "Confirm that occasional family visits are fine (no subletting) and ask what the early termination notice period is.",
            es: "Confirma que no subarrendarás, pregunta por visitas puntuales y aclara el plazo de preaviso.",
            nl: "Bevestig dat je niet gaat onderverhuren, vraag naar incidenteel bezoek en verduidelijk de opzegtermijn."
          },
          options: [
            {
              text: "No tengo intención de subarrendar, aunque mi familia podría visitarme algún fin de semana. Por otro lado, ¿cuál sería el plazo de preaviso si tuviera que marcharme antes?",
              trans: {
                "zh-TW": "我沒有轉租的打算，不過家人偶爾週末可能會來拜訪。另一方面，如果我之後必須提前搬離，提前通知期（preaviso）是多久呢？",
                en: "I have no intention of subletting, though my family might visit some weekends. On the other hand, what would the notice period be if I had to leave early?",
                es: "Uso impecable de «si tuviera que...» (condicional de tipo 2) y terminología precisa («plazo de preaviso»).",
                nl: "Ik ben niet van plan onder te verhuren, al kan mijn familie soms een weekend langskomen. Wat is verder de opzegtermijn als ik eerder zou moeten vertrekken?"
              },
              tier: "best",
              feedback: {
                "zh-TW": "B2 滿分典範！你精準駕馭了假設句「¿cuál sería... si tuviera que...?」以及租約關鍵詞「plazo de preaviso」（預告期），透明又專業。",
                en: "B2 perfection! You nailed the hypothetical «¿cuál sería... si tuviera que...?» and the key legal term «plazo de preaviso» (notice period).",
                es: "¡Nivel B2 sobresaliente! Dominas la condicional hipotética («si tuviera que») y el término legal «plazo de preaviso».",
                nl: "B2-perfectie! Je beheerst de hypothetische bijzin «si tuviera que» en de kernterm «plazo de preaviso» (opzegtermijn)."
              },
              npcReact: "Las visitas familiares están más que bienvenidas. En cuanto a la salida, tras los seis primeros meses bastaría con treinta días de preaviso."
            },
            {
              text: "Bueno, en realidad pienso subarrendar la segunda habitación por internet sin pedir permiso.",
              trans: {
                "zh-TW": "嗯，其實我打算不經同意就把第二間房間放到網路上轉租。",
                en: "Well, actually I plan to sublet the second bedroom online without asking permission.",
                es: "Incumplimiento grave de la Ley de Arrendamientos Urbanos; el propietario nunca lo aceptará.",
                nl: "Nou, eigenlijk ben ik van plan de tweede slaapkamer zonder toestemming online onder te verhuren."
              },
              tier: "trap",
              feedback: {
                "zh-TW": "重大違約風險！依西班牙《城市租賃法》（LAU），未經房東書面同意擅自轉租是法定解約事由，千萬別這樣說或這樣做。",
                en: "Major legal breach! Under Spain's Urban Leases Act (LAU), subletting without written consent is grounds for immediate contract termination.",
                es: "Incumplimiento grave: según la ley española (LAU), subarrendar sin permiso escrito es motivo de resolución del contrato.",
                nl: "Ernstige contractbreuk! Volgens de Spaanse huurwet (LAU) is onderverhuur zonder schriftelijke toestemming grond voor ontbinding."
              },
              npcReact: "Eso sí que está totalmente prohibido en el contrato y por ley; no podríamos seguir adelante así."
            },
            {
              text: "No voy a subarrendar a nadie. ¿Con cuántos días de antelación debo avisar si me voy antes?",
              trans: {
                "zh-TW": "我不會轉租給任何人。如果我提前搬走，要提前幾天通知？",
                en: "I won't sublet to anyone. How many days in advance do I need to give notice if I leave early?",
                es: "Pregunta clara y correcta; «con cuántos días de antelación» es muy natural.",
                nl: "Ik ga aan niemand onderverhuren. Hoeveel dagen van tevoren moet ik het melden als ik eerder vertrek?"
              },
              tier: "ok",
              feedback: {
                "zh-TW": "清楚又道地！「con cuántos días de antelación」（提前幾天）很常用；順便學起來法律專有名詞「el plazo de preaviso」會更專業。",
                en: "Clear and natural! «Con cuántos días de antelación» works great; learning the formal term «el plazo de preaviso» levels it up even further.",
                es: "Muy claro y natural. «Con cuántos días de antelación» es correcto; «plazo de preaviso» suena aún más formal.",
                nl: "Duidelijk en natuurlijk! «Con cuántos días de antelación» werkt goed; «plazo de preaviso» klinkt nog formeler."
              },
              npcReact: "Con treinta días de antelación una vez pasados los primeros seis meses, según la ley."
            }
          ]
        },
        {
          npc: "Como el piso está amueblado, quiero que todo quede claro para que no haya malentendidos cuando devuelva la fianza al final. ¿Qué te parece si revisamos el estado del piso?",
          npcTrans: {
            "zh-TW": "因為房子附家具，我希望把狀況交代清楚，以免將來退還押金時產生誤會。我們一起確認屋況怎麼樣？",
            en: "Since the apartment is furnished, I want everything to be clear so there are no misunderstandings when I return the deposit at the end. How about we review the apartment's condition?",
            es: "Propone revisar el estado de los muebles y la vivienda para proteger la devolución de la fianza.",
            nl: "Omdat het appartement gemeubileerd is, wil ik dat alles duidelijk is zodat er aan het eind geen misverstanden ontstaan over de borg. Zullen we de staat van het appartement doornemen?"
          },
          goal: {
            "zh-TW": "贊同房東的提議，並主動建議附上詳細家具清單（inventario）與屋況照片作為合約附件。",
            en: "Agree and suggest attaching a detailed inventory and photos of the apartment's current state to the contract.",
            es: "Acepta la propuesta y sugiere adjuntar un inventario detallado y fotos al contrato.",
            nl: "Ga akkoord en stel voor een gedetailleerde inventarislijst en foto's als bijlage bij het contract op te nemen."
          },
          options: [
            {
              text: "Sí, buena idea. Podemos apuntar los muebles principales antes de firmar.",
              trans: {
                "zh-TW": "對，好主意。我們簽約前可以把主要家具記下來。",
                en: "Yes, good idea. We can jot down the main furniture before signing.",
                es: "Propuesta sensata, aunque un inventario detallado con fotos protege mucho mejor.",
                nl: "Ja, goed idee. We kunnen de belangrijkste meubels opschrijven voordat we tekenen."
              },
              tier: "ok",
              feedback: {
                "zh-TW": "方向正確！如果想把保障做到位，建議不只列主要家具，還附上「詳細清點清單」（inventario detallado）與屋況照片。",
                en: "Right track! For full deposit protection, suggest an «inventario detallado» (detailed inventory) plus dated photos of existing wear.",
                es: "Buena idea. Para proteger mejor la fianza, conviene hacer un inventario detallado y añadir fotos.",
                nl: "Goede richting! Voor volledige bescherming van je borg kun je een «inventario detallado» met foto's voorstellen."
              },
              npcReact: "Estupendo, prepararé una lista completa para que la revisemos juntos el día de la firma."
            },
            {
              text: "Me parece imprescindible. Propongo adjuntar un inventario detallado y unas fotos del estado actual para evitar cualquier disputa futura.",
              trans: {
                "zh-TW": "我覺得這非常必要。我建議附上詳細的家具清單和現況照片，以免將來產生任何爭議。",
                en: "I think that's essential. I suggest attaching a detailed inventory and photos of the current condition to avoid any future disputes.",
                es: "Propuesta muy madura, profesional y redactada con vocabulario jurídico cotidiano excelente.",
                nl: "Dat lijkt me essentieel. Ik stel voor om een gedetailleerde inventarislijst en foto's van de huidige staat bij te voegen om toekomstige geschillen te voorkomen."
              },
              tier: "best",
              feedback: {
                "zh-TW": "滴水不漏！「Me parece imprescindible」（我認為不可或缺）、「adjuntar un inventario detallado」（附上詳細清單）與「evitar cualquier disputa」展現純熟的 B2 表達力。",
                en: "Rock-solid! «Me parece imprescindible», «adjuntar un inventario detallado», and «evitar cualquier disputa» show crisp B2 fluency.",
                es: "¡Impecable! «Imprescindible», «adjuntar un inventario detallado» y «evitar cualquier disputa» suenan muy profesionales.",
                nl: "IJzersterk! «Me parece imprescindible», «adjuntar un inventario detallado» en «evitar cualquier disputa» zijn vloeiend B2-Spaans."
              },
              npcReact: "¡Qué organizado! Así da gusto alquilar; preparo el inventario con fotos y te lo envío."
            },
            {
              text: "No hace falta hacer ningún inventario; confiemos en la buena suerte cuando termine el contrato.",
              trans: {
                "zh-TW": "不用做什麼清單啦；合約結束時靠好運氣就好。",
                en: "There's no need for any inventory; let's just trust good luck when the contract ends.",
                es: "Falta de previsión muy arriesgada cuando hay dinero de fianza de por medio.",
                nl: "Een inventarislijst is niet nodig; laten we aan het eind van het contract gewoon op geluk vertrouwen."
              },
              tier: "trap",
              feedback: {
                "zh-TW": "租屋押金動輒上千歐元，絕不能靠運氣！沒有書面清單和照片，退租時很難證明舊有的刮痕不是你造成的。",
                en: "Never leave a large deposit to luck! Without a signed inventory and photos, it's hard to prove pre-existing wear wasn't yours.",
                es: "Con una fianza importante de por medio nunca conviene improvisar; el inventario te protege a ti también.",
                nl: "Laat een hoge borg nooit aan het toeval over! Zonder inventarislijst en foto's kun je bestaande schade later lastig bewijzen."
              },
              npcReact: "Aunque haya confianza, siempre es mejor dejarlo documentado por el bien de ambos."
            }
          ]
        },
        {
          npc: "Creo que estamos de acuerdo en prácticamente todo. Esta tarde te mando el borrador del contrato por correo para que lo leas con calma. ¿Cómo procedemos?",
          npcTrans: {
            "zh-TW": "我覺得我們幾乎在所有條件上都達成共識了。今天下午我把合約草稿寄到你信箱，讓你慢慢看。接下來我們怎麼進行？",
            en: "I think we agree on practically everything. This afternoon I'll email you the draft contract so you can read it carefully. How shall we proceed?",
            es: "Propone enviarte el borrador del contrato por correo y te pregunta por los siguientes pasos.",
            nl: "Ik denk dat we het over vrijwel alles eens zijn. Vanmiddag mail ik je het conceptcontract zodat je het rustig kunt nalezen. Hoe gaan we verder?"
          },
          goal: {
            "zh-TW": "表示會仔細審閱草稿，確認無誤後約定簽約時間，並在簽約時透過銀行轉帳支付押金與首月租金及領取鑰匙。",
            en: "Say you'll review the draft carefully, confirm the signing appointment, and transfer the deposit upon signing and key handover.",
            es: "Confirma que revisarás el borrador y acuerda la firma, transferencia bancaria y entrega de llaves.",
            nl: "Zeg dat je het concept zorgvuldig doorneemt en spreek het tekenen, de bankoverschrijving en de sleuteloverdracht af."
          },
          options: [
            {
              text: "Toma la fianza en efectivo ahora mismo; no necesito ni recibo ni leer el contrato.",
              trans: {
                "zh-TW": "這些現金押金妳現在直接拿去；我不需要收據，也不用看合約。",
                en: "Take the deposit in cash right now; I don't need a receipt or to read the contract.",
                es: "Error financiero y legal gravísimo: nunca pagues sin contrato firmado ni justificante.",
                nl: "Hier is de borg contant meteen; ik hoef geen kwitantie en hoef het contract niet te lezen."
              },
              tier: "trap",
              feedback: {
                "zh-TW": "租屋防詐紅線！絕不要在未審閱並簽署正式合約前以現金付款，且務必透過銀行轉帳（transferencia）保留匯款憑證。",
                en: "Huge legal and scam red flag! Never hand over cash without reading and signing the contract—always use a traceable bank transfer («transferencia»).",
                es: "¡Error gravísimo! Nunca entregues dinero en efectivo sin contrato firmado ni justificante bancario.",
                nl: "Grote rode vlag! Betaal nooit contant zonder getekend contract en bewijs; gebruik altijd een bankoverschrijving («transferencia»)."
              },
              npcReact: "No, por favor, mejor hacemos todo bien: primero lees el borrador, firmamos y luego haces la transferencia."
            },
            {
              text: "Gracias, Elena. Lo leo esta noche y mañana te escribo para quedar a firmar y hacer la transferencia.",
              trans: {
                "zh-TW": "謝謝 Elena。我今晚看一下，明天寫信給妳約時間簽約並轉帳。",
                en: "Thanks, Elena. I'll read it tonight and message you tomorrow to meet up, sign, and make the transfer.",
                es: "Cierre claro, sensato y seguro con pago mediante transferencia.",
                nl: "Bedankt, Elena. Ik lees het vanavond door en mail je morgen om af te spreken voor het tekenen en de overboeking."
              },
              tier: "ok",
              feedback: {
                "zh-TW": "安全又清楚！用轉帳（transferencia）付款非常正確；若再補上確認「交鑰匙」（entrega de llaves）的節奏，收尾會更完整。",
                en: "Safe and clear! Paying by «transferencia» is the right move; confirming the «entrega de llaves» (key handover) completes the agreement.",
                es: "Claro y prudente. Mencionar también el día de la entrega de llaves dejaría el cierre perfecto.",
                nl: "Veilig en duidelijk! Betalen via «transferencia» is verstandig; de sleuteloverdracht («entrega de llaves») noemen maakt het helemaal af."
              },
              npcReact: "Fenomenal, quedo a la espera de tu correo mañana. ¡Un placer!"
            },
            {
              text: "Estupendo, Elena. En cuanto revise el borrador esta tarde, te confirmo si todo está correcto para quedar el viernes, firmar el contrato, hacer la transferencia y recoger las llaves.",
              trans: {
                "zh-TW": "太好了，Elena。今天下午我一審閱完草稿，就會跟妳確認是否都沒問題，然後約週五簽約、轉帳並領取鑰匙。",
                en: "Wonderful, Elena. As soon as I review the draft this afternoon, I'll confirm everything looks right so we can meet Friday to sign the contract, make the transfer, and pick up the keys.",
                es: "Cierre magistral con «en cuanto + subjuntivo» («revise») y plan claro paso a paso.",
                nl: "Geweldig, Elena. Zodra ik het concept vanmiddag heb doorgenomen, bevestig ik of alles klopt zodat we vrijdag kunnen afspreken om te tekenen, over te boeken en de sleutels op te halen."
              },
              tier: "best",
              feedback: {
                "zh-TW": "完美收官！「En cuanto revise el borrador」（我一審閱完草稿，搭配現在虛擬式）是道地 B2 語法亮點，而且簽約、轉帳、交屋流程井井有條。",
                en: "Flawless closing! «En cuanto revise el borrador» (using the subjunctive for a future trigger) is sharp B2 grammar, and the step-by-step plan is crystal clear.",
                es: "¡Cierre magistral! «En cuanto revise» (con subjuntivo de futuro) es un gran recurso B2 y deja todo atado.",
                nl: "Foutloze afronding! «En cuanto revise el borrador» (met aanvoegende wijs) is prachtig B2-Spaans en het stappenplan is glashelder."
              },
              npcReact: "¡Trato hecho! Te envío el borrador en una hora y nos vemos el viernes. ¡Bienvenido a Ruzafa!"
            }
          ]
        }
      ],
      keyPhrases: [
        {
          target: "¿Habría margen para ajustar la renta?",
          pron: "",
          meaning: {
            "zh-TW": "請問租金方面有調整的空間嗎？",
            en: "Would there be room to adjust the rent?",
            es: "Fórmula diplomática con condicional para negociar el precio de un alquiler.",
            nl: "Zou er ruimte zijn om de huur aan te passen?"
          },
          exampleTarget: "Si firmamos por dos años, ¿habría margen para ajustar un poco la renta?",
          exampleTrans: {
            "zh-TW": "如果我們簽兩年約，請問租金有稍微調整的空間嗎？",
            en: "If we sign for two years, would there be room to adjust the rent a little?",
            es: "Ejemplo de negociación cortés ofreciendo estabilidad a cambio.",
            nl: "Als we voor twee jaar tekenen, zou er dan ruimte zijn om de huur iets aan te passen?"
          }
        },
        {
          target: "conviene dejarlo por escrito en el contrato",
          pron: "",
          meaning: {
            "zh-TW": "最好把這點白紙黑字寫進合約裡",
            en: "it's best to put it in writing in the contract",
            es: "Expresión clave para asegurar acuerdos de forma formal y evitar malentendidos.",
            nl: "het is verstandig dit schriftelijk in het contract vast te leggen"
          },
          exampleTarget: "Para tranquilidad de ambos, conviene dejarlo por escrito en el contrato.",
          exampleTrans: {
            "zh-TW": "為了雙方安心，最好把這點白紙黑字寫進合約裡。",
            en: "For both parties' peace of mind, it's best to put it in writing in the contract.",
            es: "Frase diplomática que protege a inquilino y propietario por igual.",
            nl: "Voor beider gemoedsrust is het verstandig dit schriftelijk in het contract vast te leggen."
          }
        },
        {
          target: "¿Corren por cuenta del inquilino?",
          pron: "",
          meaning: {
            "zh-TW": "這些費用是由承租人負擔嗎？",
            en: "Are they paid by the tenant?",
            es: "Forma precisa de preguntar quién asume determinados gastos o impuestos.",
            nl: "Komen die voor rekening van de huurder?"
          },
          exampleTarget: "Disculpe, ¿los gastos de comunidad corren por cuenta del inquilino o del propietario?",
          exampleTrans: {
            "zh-TW": "不好意思，請問大樓管理費是由承租人還是房東負擔？",
            en: "Excuse me, are the building fees paid by the tenant or the landlord?",
            es: "Pregunta fundamental antes de firmar cualquier alquiler en España.",
            nl: "Pardon, komen de servicekosten voor rekening van de huurder of de verhuurder?"
          }
        },
        {
          target: "el plazo de preaviso",
          pron: "",
          meaning: {
            "zh-TW": "提前通知期／預告期",
            en: "the notice period",
            es: "Tiempo mínimo obligatorio para comunicar la salida antes de dejar un piso o empleo.",
            nl: "de opzegtermijn"
          },
          exampleTarget: "Según el contrato, el plazo de preaviso para marcharse es de treinta días.",
          exampleTrans: {
            "zh-TW": "根據合約，搬離的提前通知期是三十天。",
            en: "According to the contract, the notice period for moving out is thirty days.",
            es: "Uso habitual del término en contratos de alquiler y laborales.",
            nl: "Volgens het contract bedraagt de opzegtermijn voor vertrek dertig dagen."
          }
        },
        {
          target: "adjuntar un inventario detallado",
          pron: "",
          meaning: {
            "zh-TW": "附上詳細的物品清點清單",
            en: "to attach a detailed inventory",
            es: "Acción recomendable al alquilar un piso amueblado para proteger la fianza.",
            nl: "een gedetailleerde inventarislijst bijvoegen"
          },
          exampleTarget: "Propongo adjuntar un inventario detallado con fotos al anexo del contrato.",
          exampleTrans: {
            "zh-TW": "我建議在合約附件中附上附有照片的詳細清點清單。",
            en: "I suggest attaching a detailed inventory with photos to the contract annex.",
            es: "Medida práctica para evitar discusiones al devolver las llaves.",
            nl: "Ik stel voor om een gedetailleerde inventarislijst met foto's aan de bijlage van het contract toe te voegen."
          }
        },
        {
          target: "En cuanto revise el borrador, te confirmo",
          pron: "",
          meaning: {
            "zh-TW": "我一審閱完草稿就會跟你確認",
            en: "As soon as I review the draft, I'll confirm with you",
            es: "Construcción temporal con subjuntivo («en cuanto + revise») muy útil en acuerdos.",
            nl: "Zodra ik het concept heb doorgenomen, bevestig ik het je"
          },
          exampleTarget: "En cuanto revise el borrador del contrato, te confirmo la hora para firmar.",
          exampleTrans: {
            "zh-TW": "我一審閱完合約草稿，就會跟你確認簽約時間。",
            en: "As soon as I review the draft contract, I'll confirm the time to sign.",
            es: "Ejemplo claro de cómo cerrar un trato de forma organizada y educada.",
            nl: "Zodra ik het conceptcontract heb doorgenomen, bevestig ik het tijdstip om te tekenen."
          }
        }
      ]
    }
  ];
})();
