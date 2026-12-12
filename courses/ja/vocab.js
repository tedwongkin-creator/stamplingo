(function () {
  window.CoursePacks = window.CoursePacks || {};
  window.CoursePacks["ja"] = Object.assign(window.CoursePacks["ja"] || {}, {
    categories: [
      {
        id: "greetings",
        icon: "👋",
        label: {
          "zh-TW": "問候與禮儀",
          en: "Greetings & Etiquette",
          es: "Saludos y etiqueta",
          nl: "Begroetingen & Etiquette"
        }
      },
      {
        id: "food",
        icon: "🍜",
        label: {
          "zh-TW": "居酒屋、超商與飲食",
          en: "Izakaya, Konbini & Food",
          es: "Izakaya, konbini y comida",
          nl: "Izakaya, Konbini & Eten"
        }
      },
      {
        id: "travel",
        icon: "🚆",
        label: {
          "zh-TW": "JR、Suica 與交通",
          en: "JR, Suica & Transport",
          es: "JR, Suica y transporte",
          nl: "JR, Suica & Vervoer"
        }
      },
      {
        id: "daily",
        icon: "🏪",
        label: {
          "zh-TW": "日常、診所與區公所",
          en: "Daily Life, Clinic & Ward Office",
          es: "Vida diaria, clínica y municipio",
          nl: "Dagelijks Leven, Kliniek & Gemeente"
        }
      },
      {
        id: "work",
        icon: "💼",
        label: {
          "zh-TW": "打工與職場",
          en: "Baito & Workplace",
          es: "Trabajo parcial (baito) y oficina",
          nl: "Bijbaan (baito) & Werk"
        }
      },
      {
        id: "housing",
        icon: "🏠",
        label: {
          "zh-TW": "合租公寓與租屋",
          en: "Sharehouse & Renting",
          es: "Piso compartido y alquiler",
          nl: "Sharehouse & Huren"
        }
      },
      {
        id: "verbs",
        icon: "⚡",
        label: {
          "zh-TW": "核心動詞與形容詞",
          en: "Essential Verbs & Adjectives",
          es: "Verbos y adjetivos esenciales",
          nl: "Kernwerkwoorden & Bijvoeglijke Naamwoorden"
        }
      },
      {
        id: "expressions",
        icon: "💬",
        label: {
          "zh-TW": "語氣細節與文化陷阱",
          en: "Nuance & Cultural Traps",
          es: "Matices y trampas culturales",
          nl: "Nuance & Culturele Valkuilen"
        }
      }
    ],
    words: [
      // ==================== N5 (25 words) ====================
      {
        id: "ja_001",
        target: "すみません",
        romaji: "sumimasen",
        meaning: {
          "zh-TW": "不好意思／借過／謝謝",
          en: "excuse me / sorry / thank you",
          es: "disculpe / perdón / gracias",
          nl: "pardon / sorry / bedankt"
        },
        pos: "phrase",
        category: "greetings",
        level: "A1",
        pron: "su-mi-ma-sen",
        warning: {
          "zh-TW": "萬用魔術語！除了道歉與呼喚店員外，在別人替你多費心力（如幫你按電梯）時，也常說すみません表達感謝。",
          en: "Multi-purpose magic word! Used to call restaurant staff, apologize lightly, or say thank you when someone goes out of their way for you.",
          es: "¡Palabra mágica multiusos! Sirve para llamar al camarero, disculparse o dar las gracias cuando alguien hace un esfuerzo por ti.",
          nl: "Veelzijdig toverwoord! Je gebruikt het om personeel te roepen, je te verontschuldigen of iemand te bedanken voor de moeite."
        },
        exampleTarget: "すみません、メニューをお願いします。",
        exampleTrans: {
          "zh-TW": "不好意思，請給我菜單。",
          en: "Excuse me, could I have the menu please?",
          es: "Disculpe, ¿me trae el menú, por favor?",
          nl: "Pardon, mag ik de menukaart alstublieft?"
        }
      },
      {
        id: "ja_002",
        target: "お願いします",
        romaji: "onegaishimasu",
        meaning: {
          "zh-TW": "拜託了／請給我（點餐或請求時）",
          en: "please (when requesting or ordering)",
          es: "por favor (al pedir u ordenar)",
          nl: "alstublieft (bij bestellen of verzoeken)"
        },
        pos: "phrase",
        category: "greetings",
        level: "A1",
        pron: "おねがいします · o-ne-ga-i-shi-ma-su",
        warning: null,
        exampleTarget: "アイスコーヒーを一つお願いします。",
        exampleTrans: {
          "zh-TW": "請給我一杯冰咖啡。",
          en: "One iced coffee, please.",
          es: "Un café helado, por favor.",
          nl: "Eén ijskoffie, alstublieft."
        }
      },
      {
        id: "ja_003",
        target: "ありがとうございます",
        romaji: "arigatou gozaimasu",
        meaning: {
          "zh-TW": "非常感謝（禮貌說法）",
          en: "thank you very much (polite)",
          es: "muchas gracias (formal)",
          nl: "hartelijk bedankt (beleefd)"
        },
        pos: "phrase",
        category: "greetings",
        level: "A1",
        pron: "a-ri-ga-tou go-za-i-ma-su",
        warning: null,
        exampleTarget: "道を教えてくれて、ありがとうございます。",
        exampleTrans: {
          "zh-TW": "非常感謝您告訴我路怎麼走。",
          en: "Thank you very much for showing me the way.",
          es: "Muchas gracias por indicarme el camino.",
          nl: "Hartelijk bedankt voor het wijzen van de weg."
        }
      },
      {
        id: "ja_004",
        target: "いただきます",
        romaji: "itadakimasu",
        meaning: {
          "zh-TW": "我要開動了（用餐前感謝）",
          en: "thank you for the food (before eating)",
          es: "buen provecho / gracias por la comida (antes de comer)",
          nl: "eet smakelijk / dank voor het eten (voor de maaltijd)"
        },
        pos: "phrase",
        category: "food",
        level: "A1",
        pron: "i-ta-da-ki-ma-su",
        warning: null,
        exampleTarget: "美味しそうなラーメン！いただきます。",
        exampleTrans: {
          "zh-TW": "看起來好好吃的拉麵！我要開動了。",
          en: "What delicious-looking ramen! Let's eat.",
          es: "¡Qué ramen tan delicioso! ¡A comer!",
          nl: "Wat een heerlijk uitziende ramen! Eet smakelijk."
        }
      },
      {
        id: "ja_005",
        target: "ごちそうさまでした",
        romaji: "gochisousama deshita",
        meaning: {
          "zh-TW": "謝謝款待／我吃飽了（餐後道謝）",
          en: "thank you for the meal (after eating)",
          es: "muchas gracias por la comida (al terminar)",
          nl: "bedankt voor de maaltijd (na het eten)"
        },
        pos: "phrase",
        category: "food",
        level: "A1",
        pron: "go-chi-sou-sa-ma de-shi-ta",
        warning: null,
        exampleTarget: "とても美味しかったです。ごちそうさまでした！",
        exampleTrans: {
          "zh-TW": "非常好吃，謝謝款待！",
          en: "It was very delicious. Thank you for the meal!",
          es: "Estuvo riquísimo. ¡Muchas gracias por la comida!",
          nl: "Het was heel lekker. Bedankt voor de maaltijd!"
        }
      },
      {
        id: "ja_006",
        target: "大丈夫",
        romaji: "daijoubu",
        meaning: {
          "zh-TW": "沒關係／沒問題／不用了",
          en: "okay / all right / no thanks",
          es: "está bien / no hay problema / no, gracias",
          nl: "oké / geen probleem / nee, bedankt"
        },
        pos: "adj-na",
        category: "expressions",
        level: "A1",
        pron: "だいじょうぶ · da-i-jou-bu",
        warning: {
          "zh-TW": "漢字假朋友！在日語中不是「丈夫」或「男子漢」，而是「沒問題／還好」，在超商被問要不要袋子時說「大丈夫です」意為「不用了」。",
          en: "Kanji false friend for Chinese speakers! Means 'okay/fine' or a polite 'no thanks' (e.g., declining a shopping bag), never 'husband'.",
          es: "¡Falso amigo de kanji! Significa «está bien» o un «no, gracias» educado (como rechazar una bolsa en el konbini), no «esposo».",
          nl: "Kanji-valkuil! Betekent 'het gaat wel / oké' of beleefd 'nee bedankt' (bijv. voor een tasje), nooit 'echtgenoot'."
        },
        exampleTarget: "レジ袋は大丈夫です。エコバッグがあります。",
        exampleTrans: {
          "zh-TW": "購物袋不用了，我有帶環保袋。",
          en: "No plastic bag needed, thanks. I have a reusable bag.",
          es: "No necesito bolsa, gracias. Traigo mi bolsa reutilizable.",
          nl: "Een tasje hoeft niet, bedankt. Ik heb een eigen tas bij me."
        }
      },
      {
        id: "ja_007",
        target: "駅",
        romaji: "eki",
        meaning: {
          "zh-TW": "車站",
          en: "train station",
          es: "estación de tren",
          nl: "treinstation"
        },
        pos: "noun",
        category: "travel",
        level: "A1",
        pron: "えき · e-ki",
        warning: null,
        exampleTarget: "新宿駅の東口で待ち合わせしましょう。",
        exampleTrans: {
          "zh-TW": "我們在新宿車站的東口集合吧。",
          en: "Let's meet at the East Exit of Shinjuku Station.",
          es: "Quedemos en la salida este de la estación de Shinjuku.",
          nl: "Laten we afspreken bij de oostuitgang van station Shinjuku."
        }
      },
      {
        id: "ja_008",
        target: "電車",
        romaji: "densha",
        meaning: {
          "zh-TW": "電車／火車",
          en: "train (electric train)",
          es: "tren (eléctrico)",
          nl: "trein (elektrische trein)"
        },
        pos: "noun",
        category: "travel",
        level: "A1",
        pron: "でんしゃ · de-n-sha",
        warning: null,
        exampleTarget: "毎朝、電車で職場に通っています。",
        exampleTrans: {
          "zh-TW": "我每天早上搭電車去上班。",
          en: "I commute to work by train every morning.",
          es: "Voy al trabajo en tren todas las mañanas.",
          nl: "Ik reis elke ochtend met de trein naar mijn werk."
        }
      },
      {
        id: "ja_009",
        target: "切符",
        romaji: "kippu",
        meaning: {
          "zh-TW": "車票",
          en: "ticket (train or bus)",
          es: "billete / boleto (tren o autobús)",
          nl: "treinkaartje / vervoerbewijs"
        },
        pos: "noun",
        category: "travel",
        level: "A1",
        pron: "きっぷ · ki-ppu",
        warning: null,
        exampleTarget: "券売機で京都までの切符を買いました。",
        exampleTrans: {
          "zh-TW": "我在售票機買了去京都的車票。",
          en: "I bought a ticket to Kyoto at the ticket machine.",
          es: "Compré un billete a Kioto en la máquina expendedora.",
          nl: "Ik heb een kaartje naar Kyoto bij de automaat gekocht."
        }
      },
      {
        id: "ja_010",
        target: "コンビニ",
        romaji: "konbini",
        meaning: {
          "zh-TW": "便利商店／超商",
          en: "convenience store",
          es: "tienda de conveniencia",
          nl: "buurtsuper / gemakswinkel (24/7)"
        },
        pos: "noun",
        category: "daily",
        level: "A1",
        pron: "ko-n-bi-ni",
        warning: null,
        exampleTarget: "家の近くのコンビニで電気代を払えます。",
        exampleTrans: {
          "zh-TW": "在我家附近的便利商店就能繳電費。",
          en: "You can pay electricity bills at the convenience store near my house.",
          es: "Puedes pagar la factura de la luz en el konbini cerca de mi casa.",
          nl: "Bij de konbini bij mij in de buurt kun je de elektriciteitsrekening betalen."
        }
      },
      {
        id: "ja_011",
        target: "お弁当",
        romaji: "obentou",
        meaning: {
          "zh-TW": "便當／餐盒",
          en: "bento / boxed lunch",
          es: "bento / comida para llevar en caja",
          nl: "bento / lunchbox"
        },
        pos: "noun",
        category: "food",
        level: "A1",
        pron: "おべんとう · o-be-n-tou",
        warning: null,
        exampleTarget: "すみません、このお弁当を温めてください。",
        exampleTrans: {
          "zh-TW": "不好意思，請幫我把這個便當加熱。",
          en: "Excuse me, could you please heat up this bento?",
          es: "Disculpe, ¿podría calentar este bento, por favor?",
          nl: "Pardon, zou u deze bento kunnen opwarmen alstublieft?"
        }
      },
      {
        id: "ja_012",
        target: "お会計",
        romaji: "okaikei",
        meaning: {
          "zh-TW": "結帳／帳單",
          en: "the bill / check (at a restaurant)",
          es: "la cuenta (en un restaurante)",
          nl: "de rekening (in een restaurant)"
        },
        pos: "noun",
        category: "food",
        level: "A1",
        pron: "おかいけい · o-ka-i-ke-i",
        warning: {
          "zh-TW": "日本文化小提醒：日本餐廳不收小費，且大多是在出口櫃檯結帳，而非在座位上付錢（少數居酒屋例外）。",
          en: "Japan etiquette tip: There is no tipping in Japan, and you usually bring your bill slip to the register near the exit rather than paying at the table.",
          es: "Consejo cultural: en Japón no se deja propina y normalmente se paga en la caja cerca de la salida, no en la mesa.",
          nl: "Japanse etiquette: fooien geven is niet gebruikelijk en je rekent meestal af bij de kassa bij de uitgang, niet aan tafel."
        },
        exampleTarget: "すみません、お会計をお願いします。",
        exampleTrans: {
          "zh-TW": "不好意思，麻煩結帳。",
          en: "Excuse me, check please.",
          es: "Disculpe, la cuenta por favor.",
          nl: "Pardon, mogen wij afrekenen alstublieft?"
        }
      },
      {
        id: "ja_013",
        target: "現金",
        romaji: "genkin",
        meaning: {
          "zh-TW": "現金",
          en: "cash",
          es: "dinero en efectivo",
          nl: "contant geld"
        },
        pos: "noun",
        category: "daily",
        level: "A1",
        pron: "げんきん · ge-n-ki-n",
        warning: null,
        exampleTarget: "このラーメン屋は現金のみです。",
        exampleTrans: {
          "zh-TW": "這家拉麵店只收現金。",
          en: "This ramen shop is cash only.",
          es: "Esta tienda de ramen solo acepta efectivo.",
          nl: "Deze ramenzaak accepteert alleen contant geld."
        }
      },
      {
        id: "ja_014",
        target: "部屋",
        romaji: "heya",
        meaning: {
          "zh-TW": "房間",
          en: "room",
          es: "habitación / cuarto",
          nl: "kamer"
        },
        pos: "noun",
        category: "housing",
        level: "A1",
        pron: "へや · he-ya",
        warning: null,
        exampleTarget: "日当たりのいい部屋を探しています。",
        exampleTrans: {
          "zh-TW": "我正在找採光好的房間。",
          en: "I am looking for a room with good sunlight.",
          es: "Estoy buscando una habitación con buena luz natural.",
          nl: "Ik zoek een kamer met veel daglicht."
        }
      },
      {
        id: "ja_015",
        target: "鍵",
        romaji: "kagi",
        meaning: {
          "zh-TW": "鑰匙／鎖",
          en: "key / lock",
          es: "llave / cerradura",
          nl: "sleutel / slot"
        },
        pos: "noun",
        category: "housing",
        level: "A1",
        pron: "かぎ · ka-gi",
        warning: null,
        exampleTarget: "出かける前に玄関の鍵を閉めましたか。",
        exampleTrans: {
          "zh-TW": "出門前你有鎖玄關的大門嗎？",
          en: "Did you lock the front door before leaving?",
          es: "¿Cerraste con llave la puerta principal antes de salir?",
          nl: "Heb je de voordeur op slot gedaan voordat je wegging?"
        }
      },
      {
        id: "ja_016",
        target: "アルバイト",
        romaji: "arubaito",
        meaning: {
          "zh-TW": "打工／兼職（常簡稱バイト）",
          en: "part-time job (often shortened to baito)",
          es: "trabajo a tiempo parcial (abreviado baito)",
          nl: "bijbaan / parttimebaan (vaak afgekort tot baito)"
        },
        pos: "noun",
        category: "work",
        level: "A1",
        pron: "a-ru-ba-i-to",
        warning: null,
        exampleTarget: "カフェで週に三回アルバイトをしています。",
        exampleTrans: {
          "zh-TW": "我每週在咖啡廳打工三次。",
          en: "I work part-time at a cafe three times a week.",
          es: "Trabajo a tiempo parcial en una cafetería tres veces por semana.",
          nl: "Ik werk drie keer per week als bijbaan in een café."
        }
      },
      {
        id: "ja_017",
        target: "行く",
        romaji: "iku",
        meaning: {
          "zh-TW": "去／前往",
          en: "to go",
          es: "ir",
          nl: "gaan"
        },
        pos: "verb-u",
        category: "verbs",
        level: "A1",
        pron: "いく · i-ku",
        warning: null,
        exampleTarget: "週末に友達と温泉へ行きます。",
        exampleTrans: {
          "zh-TW": "週末我要和朋友去泡溫泉。",
          en: "I am going to a hot spring with friends this weekend.",
          es: "Este fin de semana voy a unas aguas termales con amigos.",
          nl: "Dit weekend ga ik met vrienden naar een warmwaterbron."
        }
      },
      {
        id: "ja_018",
        target: "食べる",
        romaji: "taberu",
        meaning: {
          "zh-TW": "吃",
          en: "to eat",
          es: "comer",
          nl: "eten"
        },
        pos: "verb-ru",
        category: "verbs",
        level: "A1",
        pron: "たべる · ta-be-ru",
        warning: null,
        exampleTarget: "仕事の後で一緒に夕飯を食べませんか。",
        exampleTrans: {
          "zh-TW": "下班後要不要一起吃晚餐？",
          en: "Would you like to eat dinner together after work?",
          es: "¿Te gustaría cenar juntos después del trabajo?",
          nl: "Zullen we na het werk samen avondeten?"
        }
      },
      {
        id: "ja_019",
        target: "買う",
        romaji: "kau",
        meaning: {
          "zh-TW": "買／購買",
          en: "to buy",
          es: "comprar",
          nl: "kopen"
        },
        pos: "verb-u",
        category: "verbs",
        level: "A1",
        pron: "かう · ka-u",
        warning: null,
        exampleTarget: "スーパーで安い野菜と卵を買いました。",
        exampleTrans: {
          "zh-TW": "我在超市買了便宜的蔬菜和雞蛋。",
          en: "I bought cheap vegetables and eggs at the supermarket.",
          es: "Compré verduras baratas y huevos en el supermercado.",
          nl: "Ik heb goedkope groenten en eieren in de supermarkt gekocht."
        }
      },
      {
        id: "ja_020",
        target: "見る",
        romaji: "miru",
        meaning: {
          "zh-TW": "看／觀看",
          en: "to see / look / watch",
          es: "ver / mirar",
          nl: "zien / kijken"
        },
        pos: "verb-ru",
        category: "verbs",
        level: "A1",
        pron: "みる · mi-ru",
        warning: null,
        exampleTarget: "スマホの地図を見ながら駅まで歩きました。",
        exampleTrans: {
          "zh-TW": "我邊看手機地圖邊走到車站。",
          en: "I walked to the station while looking at my phone map.",
          es: "Caminé hasta la estación mirando el mapa en mi móvil.",
          nl: "Ik liep naar het station terwijl ik op de kaart op mijn telefoon keek."
        }
      },
      {
        id: "ja_021",
        target: "高い",
        romaji: "takai",
        meaning: {
          "zh-TW": "貴的／高的",
          en: "expensive / tall / high",
          es: "caro / alto",
          nl: "duur / hoog"
        },
        pos: "adj-i",
        category: "verbs",
        level: "A1",
        pron: "たかい · ta-ka-i",
        warning: null,
        exampleTarget: "東京の中心部は家賃がとても高いです。",
        exampleTrans: {
          "zh-TW": "東京市中心的房租非常貴。",
          en: "Rent in central Tokyo is very expensive.",
          es: "El alquiler en el centro de Tokio es muy caro.",
          nl: "De huur in het centrum van Tokio is erg hoog."
        }
      },
      {
        id: "ja_022",
        target: "安い",
        romaji: "yasui",
        meaning: {
          "zh-TW": "便宜的",
          en: "cheap / inexpensive",
          es: "barato / económico",
          nl: "goedkoop / voordelig"
        },
        pos: "adj-i",
        category: "verbs",
        level: "A1",
        pron: "やすい · ya-su-i",
        warning: null,
        exampleTarget: "百円ショップは日用品が安くて助かります。",
        exampleTrans: {
          "zh-TW": "百圓商店的日用品很便宜，真是幫大忙。",
          en: "100-yen shops are a lifesaver with cheap daily goods.",
          es: "Las tiendas de 100 yenes salvan la vida con artículos diarios baratos.",
          nl: "100-yenwinkels zijn ideaal omdat dagelijkse spullen er goedkoop zijn."
        }
      },
      {
        id: "ja_023",
        target: "便利",
        romaji: "benri",
        meaning: {
          "zh-TW": "方便的／便利的",
          en: "convenient / handy",
          es: "conveniente / práctico",
          nl: "handig / praktisch"
        },
        pos: "adj-na",
        category: "daily",
        level: "A1",
        pron: "べんり · be-n-ri",
        warning: null,
        exampleTarget: "Suicaがあると電車も買い物も便利です。",
        exampleTrans: {
          "zh-TW": "有 Suica 卡的話，搭電車跟買東西都很方便。",
          en: "With a Suica card, both trains and shopping are convenient.",
          es: "Con una tarjeta Suica, tanto los trenes como las compras son muy cómodos.",
          nl: "Met een Suica-kaart zijn zowel de trein als boodschappen erg handig."
        }
      },
      {
        id: "ja_024",
        target: "は",
        romaji: "wa",
        meaning: {
          "zh-TW": "主題助詞（寫作は，讀作 wa）",
          en: "topic marker particle (written は, pronounced wa)",
          es: "partícula de tema (se escribe は, se pronuncia wa)",
          nl: "onderwerppartikel (geschreven は, uitgesproken als wa)"
        },
        pos: "particle",
        category: "expressions",
        level: "A1",
        pron: "wa",
        warning: null,
        exampleTarget: "私はワーキングホリデーで日本に来ました。",
        exampleTrans: {
          "zh-TW": "我是透過打工度假來日本的。",
          en: "I came to Japan on a Working Holiday.",
          es: "Vine a Japón con un visado de Working Holiday.",
          nl: "Ik ben met een Working Holiday-visum naar Japan gekomen."
        }
      },
      {
        id: "ja_025",
        target: "で",
        romaji: "de",
        meaning: {
          "zh-TW": "在（動作地點）／用（交通工具或手段）",
          en: "at (location of action) / by (means or transport)",
          es: "en (lugar de acción) / en o con (medio)",
          nl: "in/bij (plaats van handeling) / met (vervoer of middel)"
        },
        pos: "particle",
        category: "expressions",
        level: "A1",
        pron: "de",
        warning: null,
        exampleTarget: "カードで払ってもいいですか。",
        exampleTrans: {
          "zh-TW": "請問可以刷卡付款嗎？",
          en: "May I pay by card?",
          es: "¿Puedo pagar con tarjeta?",
          nl: "Mag ik met de pinpas of creditcard betalen?"
        }
      },

      // ==================== N4 (25 words) ====================
      {
        id: "ja_026",
        target: "お疲れ様です",
        romaji: "otsukaresama desu",
        meaning: {
          "zh-TW": "辛苦了（職場問候與下班道別）",
          en: "good work / thank you for your hard work",
          es: "buen trabajo / gracias por tu esfuerzo",
          nl: "goed gewerkt / bedankt voor je inzet"
        },
        pos: "phrase",
        category: "work",
        level: "A2",
        pron: "おつかれさまです · o-tsu-ka-re-sa-ma de-su",
        warning: {
          "zh-TW": "日本職場必備萬用語！不論上班打卡見到同事、在走廊擦身而過，還是下班道別，都會說「辛苦了」，並不是真的覺得對方很累。",
          en: "Essential Japanese workplace greeting! Used when arriving for a shift, passing coworkers in the hall, and leaving—not just when someone looks tired.",
          es: "¡Saludo laboral imprescindible en Japón! Se dice al llegar al turno, al cruzarte con colegas y al salir, aunque nadie esté cansado.",
          nl: "Onmisbare groet op de Japanse werkvloer! Je zegt het bij binnenkomst, op de gang én bij vertrek, niet alleen als iemand moe is."
        },
        exampleTarget: "お疲れ様です！今日のシフトは五時までです。",
        exampleTrans: {
          "zh-TW": "大家辛苦了！我今天的班到五點。",
          en: "Good work everyone! My shift today is until five.",
          es: "¡Buen trabajo a todos! Mi turno de hoy es hasta las cinco.",
          nl: "Goed gewerkt allemaal! Mijn dienst vandaag duurt tot vijf uur."
        }
      },
      {
        id: "ja_027",
        target: "いらっしゃいませ",
        romaji: "irasshaimase",
        meaning: {
          "zh-TW": "歡迎光臨（店員對客人說）",
          en: "welcome (said by shop or restaurant staff)",
          es: "bienvenido (dicho por el personal de tiendas)",
          nl: "welkom (gezegd door winkel- of horecapersoneel)"
        },
        pos: "phrase",
        category: "greetings",
        level: "A2",
        pron: "i-ra-ssha-i-ma-se",
        warning: {
          "zh-TW": "禮儀提醒：這是店員單向迎接客人的用語，身為客人不需要回說一樣的話，微笑點頭或直接逛即可。",
          en: "Etiquette tip: Customers do NOT say this back! Just give a light nod or carry on browsing—unless you are working a baito behind the counter.",
          es: "Consejo de etiqueta: como cliente NO debes responder repitiendo la frase; basta con asentir ligeramente o seguir mirando.",
          nl: "Etiquettetip: als klant zeg je dit NIET terug! Even vriendelijk knikken of gewoon doorlopen is helemaal prima."
        },
        exampleTarget: "いらっしゃいませ！何名様でしょうか。",
        exampleTrans: {
          "zh-TW": "歡迎光臨！請問幾位呢？",
          en: "Welcome! How many people in your party?",
          es: "¡Bienvenido! ¿Cuántas personas son?",
          nl: "Welkom! Met hoeveel personen bent u?"
        }
      },
      {
        id: "ja_028",
        target: "居酒屋",
        romaji: "izakaya",
        meaning: {
          "zh-TW": "居酒屋",
          en: "Japanese casual pub / tavern",
          es: "taberna japonesa informal",
          nl: "Japanse eetcafé / pub"
        },
        pos: "noun",
        category: "food",
        level: "A2",
        pron: "いざかや · i-za-ka-ya",
        warning: null,
        exampleTarget: "バイトの仲間と駅前の居酒屋で乾杯しました。",
        exampleTrans: {
          "zh-TW": "我和打工夥伴在車站前的居酒屋乾杯慶祝。",
          en: "I had drinks with my baito coworkers at an izakaya in front of the station.",
          es: "Brindé con mis compañeros del baito en una izakaya frente a la estación.",
          nl: "Ik heb met collega's van mijn bijbaan geproost in een izakaya voor het station."
        }
      },
      {
        id: "ja_029",
        target: "お通し",
        romaji: "otooshi",
        meaning: {
          "zh-TW": "居酒屋小菜（兼作座位費）",
          en: "small appetizer / table charge at an izakaya",
          es: "aperitivo inicial obligatorio (cargo de mesa en izakaya)",
          nl: "klein voorgerechtje / tafeltoeslag in een izakaya"
        },
        pos: "noun",
        category: "food",
        level: "A2",
        pron: "おとおし · o-too-shi",
        warning: {
          "zh-TW": "文化陷阱！居酒屋入座後會自動送上這道小菜，每人約 300 至 500 日圓，等同座位費，通常無法退掉。",
          en: "Cultural trap! Served automatically when you sit down at an izakaya (about 300-500 yen per person); it functions as a cover charge and is rarely optional.",
          es: "¡Trampa cultural! Se sirve automáticamente al sentarse en una izakaya (300-500 yenes por persona) como cargo de mesa y normalmente no se puede rechazar.",
          nl: "Culturele valkuil! Dit wordt automatisch geserveerd in een izakaya (ca. 300-500 yen p.p.) als tafeltoeslag en kun je meestal niet weigeren."
        },
        exampleTarget: "この居酒屋のお通しは枝豆と冷奴でした。",
        exampleTrans: {
          "zh-TW": "這家居酒屋的開胃小菜是毛豆和涼拌豆腐。",
          en: "The otooshi at this izakaya was edamame and chilled tofu.",
          es: "El otooshi de esta izakaya era edamame y tofu frío.",
          nl: "De otooshi in deze izakaya bestond uit edamame en koude tofu."
        }
      },
      {
        id: "ja_030",
        target: "飲み放題",
        romaji: "nomihoudai",
        meaning: {
          "zh-TW": "飲料／酒類喝到飽方案",
          en: "all-you-can-drink plan",
          es: "barra libre / bebida ilimitada por tiempo limitado",
          nl: "onbeperkt drinken (arrangement)"
        },
        pos: "noun",
        category: "food",
        level: "A2",
        pron: "のみほうだい · no-mi-hou-da-i",
        warning: null,
        exampleTarget: "二時間の飲み放題コースを予約しました。",
        exampleTrans: {
          "zh-TW": "我們預約了兩小時的喝到飽方案。",
          en: "We reserved a two-hour all-you-can-drink course.",
          es: "Reservamos un menú con dos horas de barra libre.",
          nl: "We hebben een twee uur durend onbeperkt-drinkenarrangement gereserveerd."
        }
      },
      {
        id: "ja_031",
        target: "持ち帰り",
        romaji: "mochikaeri",
        meaning: {
          "zh-TW": "外帶",
          en: "takeout / takeaway",
          es: "para llevar",
          nl: "afhalen / om mee te nemen"
        },
        pos: "noun",
        category: "food",
        level: "A2",
        pron: "もちかえり · mo-chi-ka-e-ri",
        warning: null,
        exampleTarget: "店内でお召し上がりですか、持ち帰りですか。",
        exampleTrans: {
          "zh-TW": "請問您要內用還是外帶？",
          en: "Will you be dining in or getting takeout?",
          es: "¿Para tomar aquí o para llevar?",
          nl: "Wilt u het hier opeten of meenemen?"
        }
      },
      {
        id: "ja_032",
        target: "乗り換え",
        romaji: "norikae",
        meaning: {
          "zh-TW": "轉乘／換車",
          en: "train or bus transfer",
          es: "transbordo (tren o autobús)",
          nl: "overstap (trein of bus)"
        },
        pos: "noun",
        category: "travel",
        level: "A2",
        pron: "のりかえ · no-ri-ka-e",
        warning: null,
        exampleTarget: "渋谷で山手線に乗り換えなければなりません。",
        exampleTrans: {
          "zh-TW": "我必須在澀谷轉乘山手線。",
          en: "I have to transfer to the Yamanote Line at Shibuya.",
          es: "Tengo que hacer transbordo a la línea Yamanote en Shibuya.",
          nl: "Ik moet op Shibuya overstappen op de Yamanote-lijn."
        }
      },
      {
        id: "ja_033",
        target: "改札",
        romaji: "kaisatsu",
        meaning: {
          "zh-TW": "檢票口／驗票閘門",
          en: "ticket gate",
          es: "puerta de billetes / torniquete",
          nl: "toegangspoortje (station)"
        },
        pos: "noun",
        category: "travel",
        level: "A2",
        pron: "かいさつ · ka-i-sa-tsu",
        warning: null,
        exampleTarget: "Suicaを改札にタッチして通ります。",
        exampleTrans: {
          "zh-TW": "把 Suica 卡輕觸驗票閘門即可通過。",
          en: "Tap your Suica on the ticket gate to pass through.",
          es: "Acerca tu tarjeta Suica al torniquete para pasar.",
          nl: "Houd je Suica tegen het toegangspoortje om door te lopen."
        }
      },
      {
        id: "ja_034",
        target: "終電",
        romaji: "shuuden",
        meaning: {
          "zh-TW": "末班車",
          en: "last train of the night",
          es: "último tren de la noche",
          nl: "laatste trein van de nacht"
        },
        pos: "noun",
        category: "travel",
        level: "A2",
        pron: "しゅうでん · shuu-de-n",
        warning: {
          "zh-TW": "日本交通提醒：日本電車並非 24 小時營運，通常午夜 12 點左右就是末班車；錯過只能搭昂貴計程車或待在網咖到清晨 5 點！",
          en: "Japan transit tip: Trains do NOT run 24/7—most last trains leave around midnight! Missing it means an expensive taxi or waiting at an internet cafe until ~5 AM.",
          es: "Aviso de transporte: los trenes en Japón no funcionan 24 horas; el último suele salir hacia medianoche. Si lo pierdes, toca taxi caro o esperar hasta las 5:00.",
          nl: "OV-tip in Japan: treinen rijden niet 24/7; de laatste trein vertrekt rond middernacht! Mis je hem, dan wacht een dure taxi of een internetcafé tot 5 uur."
        },
        exampleTarget: "そろそろ終電の時間なので、先に帰ります。",
        exampleTrans: {
          "zh-TW": "差不多是末班車時間了，我先回家囉。",
          en: "It's almost time for the last train, so I'm heading home first.",
          es: "Ya casi es la hora del último tren, así que me vuelvo ya a casa.",
          nl: "Het is bijna tijd voor de laatste trein, dus ik ga alvast naar huis."
        }
      },
      {
        id: "ja_035",
        target: "チャージ",
        romaji: "chaaji",
        meaning: {
          "zh-TW": "儲值／加值（IC 卡）",
          en: "topping up / reloading an IC card",
          es: "recarga (de tarjeta IC como Suica)",
          nl: "opladen / opwaarderen (OV-kaart)"
        },
        pos: "noun",
        category: "travel",
        level: "A2",
        pron: "chaa-ji",
        warning: null,
        exampleTarget: "残高が足りないので、三千円チャージしました。",
        exampleTrans: {
          "zh-TW": "因為餘額不足，我加值了三千日圓。",
          en: "My balance was low, so I topped up 3,000 yen.",
          es: "Como me quedaba poco saldo, recargué 3.000 yenes.",
          nl: "Mijn saldo was te laag, dus ik heb 3.000 yen opgeladen."
        }
      },
      {
        id: "ja_036",
        target: "病院",
        romaji: "byouin",
        meaning: {
          "zh-TW": "醫院／診所",
          en: "hospital / clinic",
          es: "hospital / clínica",
          nl: "ziekenhuis / kliniek"
        },
        pos: "noun",
        category: "daily",
        level: "A2",
        pron: "びょういん · byou-i-n",
        warning: null,
        exampleTarget: "熱が下がらないので、明日病院へ行きます。",
        exampleTrans: {
          "zh-TW": "因為燒一直退不下來，明天要去醫院看病。",
          en: "My fever won't go down, so I'm going to the clinic tomorrow.",
          es: "No me baja la fiebre, así que mañana iré a la clínica.",
          nl: "Mijn koorts zakt niet, dus morgen ga ik naar de kliniek."
        }
      },
      {
        id: "ja_037",
        target: "薬局",
        romaji: "yakkyoku",
        meaning: {
          "zh-TW": "藥局／藥妝店",
          en: "pharmacy / drugstore",
          es: "farmacia / droguería",
          nl: "apotheek / drogisterij"
        },
        pos: "noun",
        category: "daily",
        level: "A2",
        pron: "やっきょく · ya-kkyo-ku",
        warning: null,
        exampleTarget: "処方箋を持って近くの薬局で薬をもらいました。",
        exampleTrans: {
          "zh-TW": "我拿著處方箋到附近的藥局領了藥。",
          en: "I took my prescription to a nearby pharmacy to get my medicine.",
          es: "Llevé la receta a una farmacia cercana para recoger mi medicina.",
          nl: "Ik heb met mijn recept bij een apotheek in de buurt mijn medicijnen gehaald."
        }
      },
      {
        id: "ja_038",
        target: "ゴミ出し",
        romaji: "gomidashi",
        meaning: {
          "zh-TW": "倒垃圾",
          en: "taking out the trash",
          es: "sacar la basura",
          nl: "vuilnis buitenzetten"
        },
        pos: "noun",
        category: "housing",
        level: "A2",
        pron: "ごみだし · go-mi-da-shi",
        warning: {
          "zh-TW": "日本租屋必看！垃圾必須嚴格分類（可燃、不可燃、資源回收）並依規定日期在早上 8 點前丟出，否則會被貼紅單拒收。",
          en: "Strict housing rule in Japan! Trash must be sorted (burnable, non-burnable, recyclables) and placed out before ~8 AM on assigned days, or it gets left behind.",
          es: "¡Regla estricta en Japón! Hay que separar la basura y sacarla antes de las 8:00 en los días asignados, o te la dejan con una etiqueta de aviso.",
          nl: "Strenge huisregel in Japan! Afval moet zorgvuldig gescheiden worden en vóór ca. 8:00 uur op de juiste dag buiten staan, anders blijft het staan."
        },
        exampleTarget: "燃えるゴミ出しは火曜日と金曜日の朝です。",
        exampleTrans: {
          "zh-TW": "可燃垃圾的清運時間是星期二和星期五早上。",
          en: "Burnable trash collection is on Tuesday and Friday mornings.",
          es: "La basura orgánica/combustible se saca los martes y viernes por la mañana.",
          nl: "Brandbaar afval wordt op dinsdag- en vrijdagochtend opgehaald."
        }
      },
      {
        id: "ja_039",
        target: "家賃",
        romaji: "yachin",
        meaning: {
          "zh-TW": "房租",
          en: "monthly rent",
          es: "alquiler mensual",
          nl: "maandelijkse huur"
        },
        pos: "noun",
        category: "housing",
        level: "A2",
        pron: "やちん · ya-chi-n",
        warning: null,
        exampleTarget: "この部屋の管理費込みの家賃は七万円です。",
        exampleTrans: {
          "zh-TW": "這間房含管理費的月租是七萬日圓。",
          en: "The rent for this room including management fees is 70,000 yen.",
          es: "El alquiler de esta habitación con gastos de gestión incluidos es de 70.000 yenes.",
          nl: "De huur van deze kamer inclusief servicekosten is 70.000 yen."
        }
      },
      {
        id: "ja_040",
        target: "シェアハウス",
        romaji: "sheahausu",
        meaning: {
          "zh-TW": "合租公寓／共生公寓",
          en: "sharehouse / shared house",
          es: "casa compartida / piso compartido",
          nl: "sharehouse / gedeeld huis"
        },
        pos: "noun",
        category: "housing",
        level: "A2",
        pron: "she-a-ha-u-su",
        warning: null,
        exampleTarget: "家具付きのシェアハウスは初期費用が安いです。",
        exampleTrans: {
          "zh-TW": "附家具的合租公寓初期費用比較便宜。",
          en: "Furnished sharehouses have lower upfront move-in costs.",
          es: "Las casas compartidas amuebladas tienen costes iniciales más bajos.",
          nl: "Gemeubileerde sharehouses hebben veel lagere opstartkosten."
        }
      },
      {
        id: "ja_041",
        target: "シフト",
        romaji: "shifuto",
        meaning: {
          "zh-TW": "排班／班表",
          en: "work shift / shift schedule",
          es: "turno de trabajo / horario",
          nl: "werkdienst / rooster"
        },
        pos: "noun",
        category: "work",
        level: "A2",
        pron: "shi-fu-to",
        warning: null,
        exampleTarget: "来月のシフト希望をLINEで提出しました。",
        exampleTrans: {
          "zh-TW": "我已經透過 LINE 提交了下個月的希望排班表。",
          en: "I submitted my preferred shifts for next month via LINE.",
          es: "Envié mi disponibilidad de turnos para el próximo mes por LINE.",
          nl: "Ik heb mijn voorkeursdiensten voor volgende maand via LINE ingediend."
        }
      },
      {
        id: "ja_042",
        target: "時給",
        romaji: "jikyuu",
        meaning: {
          "zh-TW": "時薪",
          en: "hourly wage",
          es: "salario por hora",
          nl: "uurloon"
        },
        pos: "noun",
        category: "work",
        level: "A2",
        pron: "じきゅう · ji-kyuu",
        warning: null,
        exampleTarget: "深夜バイトは時給が二十五パーセント上がります。",
        exampleTrans: {
          "zh-TW": "深夜時段打工的時薪會加給百分之二十五。",
          en: "Late-night part-time shifts pay 25 percent higher hourly wages.",
          es: "Los turnos nocturnos aumentan el salario por hora en un 25 por ciento.",
          nl: "Nachtdiensten bij een bijbaan betalen 25 procent meer uurloon."
        }
      },
      {
        id: "ja_043",
        target: "店長",
        romaji: "tenchou",
        meaning: {
          "zh-TW": "店長",
          en: "store / shop manager",
          es: "gerente / encargado de tienda",
          nl: "bedrijfsleider / winkelmanager"
        },
        pos: "noun",
        category: "work",
        level: "A2",
        pron: "てんちょう · te-n-chou",
        warning: null,
        exampleTarget: "店長に休みの相談をしてもいいですか。",
        exampleTrans: {
          "zh-TW": "我可以找店長商量請假的事嗎？",
          en: "May I talk to the store manager about taking time off?",
          es: "¿Puedo hablar con el encargado sobre pedir un día libre?",
          nl: "Mag ik met de bedrijfsleider overleggen over een vrije dag?"
        }
      },
      {
        id: "ja_044",
        target: "勉強",
        romaji: "benkyou",
        meaning: {
          "zh-TW": "學習／用功讀書",
          en: "study / learning",
          es: "estudio / aprendizaje",
          nl: "studie / leren"
        },
        pos: "noun",
        category: "expressions",
        level: "A2",
        pron: "べんきょう · be-n-kyou",
        warning: {
          "zh-TW": "漢字假朋友！在日語中絕不是「勉強／不情願」，而是「學習／讀書」；在大阪商店街裡說「勉強します」甚至是指「算你便宜一點」！",
          en: "Kanji false friend! Means 'studying' (never 'reluctant' as in Chinese). In Osaka markets, 'benkyou shimasu' even means 'I'll give you a discount!'",
          es: "¡Falso amigo de kanji! Significa «estudiar» (no «forzado»). En los mercados de Osaka incluso se usa para pedir o dar un descuento.",
          nl: "Kanji-valkuil! Betekent 'studeren' (niet 'met tegenzin' zoals in het Chinees). Op markten in Osaka betekent het zelfs 'korting geven'!"
        },
        exampleTarget: "毎日三十分、日本語の単語を勉強しています。",
        exampleTrans: {
          "zh-TW": "我每天花三十分鐘學習日語單字。",
          en: "I study Japanese vocabulary for thirty minutes every day.",
          es: "Estudio vocabulario japonés durante treinta minutos cada día.",
          nl: "Ik leer elke dag dertig minuten Japanse woordjes."
        }
      },
      {
        id: "ja_045",
        target: "手紙",
        romaji: "tegami",
        meaning: {
          "zh-TW": "信件／書信",
          en: "letter (written mail)",
          es: "carta (correo escrito)",
          nl: "brief (post)"
        },
        pos: "noun",
        category: "daily",
        level: "A2",
        pron: "てがみ · te-ga-mi",
        warning: {
          "zh-TW": "經典漢字假朋友！指「書信」，絕對不是衛生紙（衛生紙在日語是 toiretto peepaa）。",
          en: "Famous kanji false friend! Means a handwritten letter—NOT toilet paper (toilet paper is toiretto peepaa).",
          es: "¡Famoso falso amigo de kanji! Significa carta escrita, NO papel higiénico (que es toiretto peepaa).",
          nl: "Bekende kanji-valkuil! Betekent een geschreven brief, NIET toiletpapier (dat is toiretto peepaa)."
        },
        exampleTarget: "区役所から大事な手紙がポストに届きました。",
        exampleTrans: {
          "zh-TW": "區公所寄來的重要信件送到信箱了。",
          en: "An important letter from the ward office arrived in my mailbox.",
          es: "Llegó una carta importante de la oficina municipal a mi buzón.",
          nl: "Er is een belangrijke brief van de gemeente in mijn brievenbus bezorgd."
        }
      },
      {
        id: "ja_046",
        target: "丈夫",
        romaji: "joubu",
        meaning: {
          "zh-TW": "堅固的／耐用的／健康的",
          en: "sturdy / durable / healthy",
          es: "resistente / duradero / sano",
          nl: "stevig / duurzaam / gezond"
        },
        pos: "adj-na",
        category: "expressions",
        level: "A2",
        pron: "じょうぶ · jou-bu",
        warning: {
          "zh-TW": "漢字假朋友！意思是「堅固／耐用／身體強健」，不是「先生／丈夫」（先生在日語中是「夫」或「主人」）。",
          en: "Kanji false friend! Means sturdy, durable, or physically strong—NOT husband (husband is otto or shujin).",
          es: "¡Falso amigo de kanji! Significa resistente, sólido o saludable, NO esposo (esposo es otto o shujin).",
          nl: "Kanji-valkuil! Betekent stevig, duurzaam of sterk/gezond, NIET echtgenoot (dat is otto of shujin)."
        },
        exampleTarget: "このスーツケースは軽くてとても丈夫です。",
        exampleTrans: {
          "zh-TW": "這個行李箱既輕巧又非常堅固耐用。",
          en: "This suitcase is lightweight and very sturdy.",
          es: "Esta maleta es ligera y muy resistente.",
          nl: "Deze koffer is licht en ontzettend stevig."
        }
      },
      {
        id: "ja_047",
        target: "探す",
        romaji: "sagasu",
        meaning: {
          "zh-TW": "尋找／找尋",
          en: "to search / look for",
          es: "buscar",
          nl: "zoeken"
        },
        pos: "verb-u",
        category: "verbs",
        level: "A2",
        pron: "さがす · sa-ga-su",
        warning: null,
        exampleTarget: "英語が活かせるアルバイトを探しています。",
        exampleTrans: {
          "zh-TW": "我正在找能發揮英語能力的打工。",
          en: "I am looking for a part-time job where I can use English.",
          es: "Estoy buscando un trabajo parcial donde pueda aprovechar el inglés.",
          nl: "Ik zoek een bijbaan waarbij ik mijn Engels kan gebruiken."
        }
      },
      {
        id: "ja_048",
        target: "借りる",
        romaji: "kariru",
        meaning: {
          "zh-TW": "借入／租借",
          en: "to borrow / rent",
          es: "pedir prestado / alquilar",
          nl: "lenen / huren"
        },
        pos: "verb-ru",
        category: "verbs",
        level: "A2",
        pron: "かりる · ka-ri-ru",
        warning: null,
        exampleTarget: "駅前の駐輪場で自転車を借りました。",
        exampleTrans: {
          "zh-TW": "我在車站前的單車停放處租了一輛腳踏車。",
          en: "I rented a bicycle at the bike lot in front of the station.",
          es: "Alquilé una bicicleta en el aparcamiento frente a la estación.",
          nl: "Ik heb een fiets gehuurd bij de fietsenstalling voor het station."
        }
      },
      {
        id: "ja_049",
        target: "働く",
        romaji: "hataraku",
        meaning: {
          "zh-TW": "工作／勞動",
          en: "to work",
          es: "trabajar",
          nl: "werken"
        },
        pos: "verb-u",
        category: "verbs",
        level: "A2",
        pron: "はたらく · ha-ta-ra-ku",
        warning: null,
        exampleTarget: "冬は北海道のスキー場で働きたいです。",
        exampleTrans: {
          "zh-TW": "冬天我想去北海道的滑雪場工作。",
          en: "In winter, I want to work at a ski resort in Hokkaido.",
          es: "En invierno quiero trabajar en una estación de esquí en Hokkaido.",
          nl: "In de winter wil ik in een skigebied op Hokkaido werken."
        }
      },
      {
        id: "ja_050",
        target: "すぐに",
        romaji: "suguni",
        meaning: {
          "zh-TW": "馬上／立刻",
          en: "immediately / right away",
          es: "enseguida / de inmediato",
          nl: "meteen / direct"
        },
        pos: "adv",
        category: "verbs",
        level: "A2",
        pron: "su-gu-ni",
        warning: null,
        exampleTarget: "確認したらすぐに折り返しご連絡します。",
        exampleTrans: {
          "zh-TW": "我確認之後馬上回電聯絡您。",
          en: "I will contact you right back as soon as I check.",
          es: "En cuanto lo compruebe, me pondré en contacto enseguida.",
          nl: "Zodra ik het heb gecontroleerd, neem ik direct contact op."
        }
      },

      // ==================== N3 (25 words) ====================
      {
        id: "ja_051",
        target: "結構です",
        romaji: "kekkou desu",
        meaning: {
          "zh-TW": "不用了／謝謝，夠了（委婉拒絕）",
          en: "no thank you / that's enough (polite refusal)",
          es: "no, gracias / ya es suficiente (rechazo cortés)",
          nl: "nee bedankt / het is goed zo (beleefde weigering)"
        },
        pos: "phrase",
        category: "expressions",
        level: "B1",
        pron: "けっこうです · ke-kkou de-su",
        warning: {
          "zh-TW": "經典日語陷阱！雖然「結構」有「很好／不錯」的意思，但別人詢問「需要嗎？」時回答「結構です」幾乎都是「不用了，謝謝」的拒絕語氣。",
          en: "Classic Japanese trap! Even though kekkou means 'fine/splendid', replying 'kekkou desu' to an offer almost always means 'No, thank you'—not 'Yes, great!'",
          es: "¡Trampa clásica japonesa! Aunque kekkou significa «estupendo», responder «kekkou desu» a una oferta casi siempre significa «no, gracias».",
          nl: "Klassieke Japanse valkuil! Hoewel kekkou 'prima' betekent, betekent 'kekkou desu' op een aanbod vrijwel altijd 'nee, bedankt'."
        },
        exampleTarget: "レシートは結構です、ありがとうございます。",
        exampleTrans: {
          "zh-TW": "收據不用了，謝謝您。",
          en: "No receipt needed, thank you.",
          es: "No necesito el recibo, gracias.",
          nl: "Ik hoef geen bonnetje, bedankt."
        }
      },
      {
        id: "ja_052",
        target: "よろしくお願いします",
        romaji: "yoroshiku onegaishimasu",
        meaning: {
          "zh-TW": "請多多指教／拜託您了／合作愉快",
          en: "nice to meet you / please take care of this / looking forward to working together",
          es: "mucho gusto / cuento contigo / encantado de colaborar",
          nl: "aangenaam / alvast bedankt voor uw hulp / op een fijne samenwerking"
        },
        pos: "phrase",
        category: "greetings",
        level: "B1",
        pron: "よろしくおねがいします · yo-ro-shi-ku o-ne-ga-i-shi-ma-su",
        warning: null,
        exampleTarget: "今日から新しく入りました。よろしくお願いします。",
        exampleTrans: {
          "zh-TW": "我是今天剛入職的新人，請大家多多指教。",
          en: "I just started today. I look forward to working with you.",
          es: "Empiezo hoy aquí. Encantado y cuento con vuestro apoyo.",
          nl: "Ik begin vandaag als nieuw teamlid. Ik kijk uit naar onze samenwerking."
        }
      },
      {
        id: "ja_053",
        target: "お先に失礼します",
        romaji: "osaki ni shitsurei shimasu",
        meaning: {
          "zh-TW": "我先告辭了（先下班時對同事說）",
          en: "excuse me for leaving before you",
          es: "disculpen que me retire antes (al salir del trabajo)",
          nl: "sorry dat ik alvast ga (afscheid na werkdienst)"
        },
        pos: "phrase",
        category: "work",
        level: "B1",
        pron: "おさきにしつれいします · o-sa-ki ni shi-tsu-re-i shi-ma-su",
        warning: null,
        exampleTarget: "シフトが終わりましたので、お先に失礼します。",
        exampleTrans: {
          "zh-TW": "我的班已經結束了，先告辭囉。",
          en: "My shift is over, so excuse me for leaving first.",
          es: "Ya terminó mi turno, así que disculpen que me marche antes.",
          nl: "Mijn dienst zit erop, dus ik ga alvast naar huis."
        }
      },
      {
        id: "ja_054",
        target: "市役所",
        romaji: "shiyakusho",
        meaning: {
          "zh-TW": "市政府／市政廳（東京 23 區稱區役所）",
          en: "city hall / municipal office (kuyakusho in Tokyo wards)",
          es: "ayuntamiento / oficina municipal",
          nl: "gemeentehuis / stadskantoor"
        },
        pos: "noun",
        category: "daily",
        level: "B1",
        pron: "しやくしょ · shi-ya-ku-sho",
        warning: null,
        exampleTarget: "引っ越したら十四日以内に市役所へ行く必要があります。",
        exampleTrans: {
          "zh-TW": "搬家後必須在十四天內前往市政府辦理登記。",
          en: "After moving, you need to visit city hall within fourteen days.",
          es: "Después de mudarte, debes acudir al ayuntamiento en un plazo de catorce días.",
          nl: "Na een verhuizing moet je binnen veertien dagen naar het gemeentehuis gaan."
        }
      },
      {
        id: "ja_055",
        target: "住民票",
        romaji: "juuminhyou",
        meaning: {
          "zh-TW": "住民票（居住證明，開戶與辦手機常用）",
          en: "residence certificate (needed for bank accounts and phone contracts)",
          es: "certificado de empadronamiento / residencia",
          nl: "uittreksel basisregistratie / woonplaatsbewijs"
        },
        pos: "noun",
        category: "daily",
        level: "B1",
        pron: "じゅうみんひょう · juu-mi-n-hyou",
        warning: null,
        exampleTarget: "銀行口座を作るために住民票を二通取りました。",
        exampleTrans: {
          "zh-TW": "為了開立銀行帳戶，我申請了兩份住民票。",
          en: "I obtained two copies of my residence certificate to open a bank account.",
          es: "Saqué dos copias del certificado de residencia para abrir una cuenta bancaria.",
          nl: "Ik heb twee kopieën van mijn woonplaatsbewijs aangevraagd om een bankrekening te openen."
        }
      },
      {
        id: "ja_056",
        target: "在留カード",
        romaji: "zairyuu kaado",
        meaning: {
          "zh-TW": "在留卡（外國居民身分證件）",
          en: "residence card (official ID for foreign residents)",
          es: "tarjeta de residencia (para residentes extranjeros)",
          nl: "verblijfskaart (voor buitenlandse inwoners)"
        },
        pos: "noun",
        category: "daily",
        level: "B1",
        pron: "ざいりゅうかーど · za-i-ryuu kaa-do",
        warning: {
          "zh-TW": "日本法規必知！外國人在日本居住必須隨時隨身攜帶在留卡正本，遇到警察盤查時若無法出示可能受罰。",
          en: "Japanese legal requirement! Foreign residents must carry their physical Residence Card at all times and present it if asked by police.",
          es: "¡Obligación legal en Japón! Los residentes extranjeros deben llevar siempre encima la tarjeta de residencia física y mostrarla si la policía la pide.",
          nl: "Wettelijke verplichting in Japan! Buitenlandse inwoners moeten hun fysieke verblijfskaart altijd bij zich dragen voor politiecontroles."
        },
        exampleTarget: "住所を登録すると在留カードの裏に記載されます。",
        exampleTrans: {
          "zh-TW": "登記地址後，新地址會印在在留卡的背面。",
          en: "Once you register your address, it is printed on the back of your residence card.",
          es: "Cuando registras tu dirección, la imprimen en el reverso de la tarjeta de residencia.",
          nl: "Zodra je je adres registreert, wordt het op de achterkant van je verblijfskaart geprint."
        }
      },
      {
        id: "ja_057",
        target: "保険証",
        romaji: "hokenshou",
        meaning: {
          "zh-TW": "健康保險證／健保卡",
          en: "health insurance card",
          es: "tarjeta de seguro médico",
          nl: "zorgverzekeringspas"
        },
        pos: "noun",
        category: "daily",
        level: "B1",
        pron: "ほけんしょう · ho-ke-n-shou",
        warning: null,
        exampleTarget: "クリニックの受付で保険証を提示してください。",
        exampleTrans: {
          "zh-TW": "請在診所櫃檯出示您的健保卡。",
          en: "Please show your health insurance card at the clinic reception.",
          es: "Por favor, muestre su tarjeta del seguro médico en la recepción de la clínica.",
          nl: "Toon alstublieft uw zorgverzekeringspas bij de balie van de kliniek."
        }
      },
      {
        id: "ja_058",
        target: "口座",
        romaji: "kouza",
        meaning: {
          "zh-TW": "銀行帳戶",
          en: "bank account",
          es: "cuenta bancaria",
          nl: "bankrekening"
        },
        pos: "noun",
        category: "daily",
        level: "B1",
        pron: "こうざ · kou-za",
        warning: null,
        exampleTarget: "給料の振込用にゆうちょ銀行の口座を開設しました。",
        exampleTrans: {
          "zh-TW": "為了領薪水匯款，我開立了日本郵貯銀行的帳戶。",
          en: "I opened a Japan Post Bank account for receiving salary deposits.",
          es: "Abrí una cuenta en Japan Post Bank para recibir la nómina.",
          nl: "Ik heb een rekening bij Japan Post Bank geopend om mijn salaris te ontvangen."
        }
      },
      {
        id: "ja_059",
        target: "定期券",
        romaji: "teikiken",
        meaning: {
          "zh-TW": "通勤定期票（區間內無限搭乘）",
          en: "commuter pass (unlimited rides between two stations)",
          es: "abono de transporte / pase mensual",
          nl: "trajectabonnement (onbeperkt reizen tussen twee stations)"
        },
        pos: "noun",
        category: "travel",
        level: "B1",
        pron: "ていきけん · te-i-ki-ke-n",
        warning: null,
        exampleTarget: "モバイルSuicaで三ヶ月の定期券を購入しました。",
        exampleTrans: {
          "zh-TW": "我用手機版 Suica 買了三個月的通勤定期票。",
          en: "I bought a three-month commuter pass on Mobile Suica.",
          es: "Compré un abono de tres meses en Mobile Suica.",
          nl: "Ik heb een trajectabonnement voor drie maanden op Mobile Suica gekocht."
        }
      },
      {
        id: "ja_060",
        target: "遅延",
        romaji: "chien",
        meaning: {
          "zh-TW": "延誤／誤點（列車）",
          en: "delay (of a train or transport)",
          es: "retraso / demora (de trenes)",
          nl: "vertraging (van trein of OV)"
        },
        pos: "noun",
        category: "travel",
        level: "B1",
        pron: "ちえん · chi-e-n",
        warning: null,
        exampleTarget: "電車の遅延証明書をもらって職場に提出しました。",
        exampleTrans: {
          "zh-TW": "我領了電車誤點證明書並交給公司。",
          en: "I got a train delay certificate and submitted it to my workplace.",
          es: "Pedí un justificante de retraso del tren y lo entregué en el trabajo.",
          nl: "Ik heb een vertragingsbewijs opgehaald en op mijn werk ingeleverd."
        }
      },
      {
        id: "ja_061",
        target: "各駅停車",
        romaji: "kakueki teisha",
        meaning: {
          "zh-TW": "各站皆停列車／普通車",
          en: "local train (stops at every station)",
          es: "tren local (para en todas las estaciones)",
          nl: "stoptrein (stopt op elk station)"
        },
        pos: "noun",
        category: "travel",
        level: "B1",
        pron: "かくえきていしゃ · ka-ku-e-ki te-i-sha",
        warning: null,
        exampleTarget: "急行は止まらないので、各駅停車に乗ってください。",
        exampleTrans: {
          "zh-TW": "快車不停那一站，請改搭各站皆停的普通車。",
          en: "The express does not stop there, so please take the local train.",
          es: "El expreso no para allí, así que toma el tren local.",
          nl: "De sneltrein stopt daar niet, dus neem de stoptrein alstublieft."
        }
      },
      {
        id: "ja_062",
        target: "敷金",
        romaji: "shikikin",
        meaning: {
          "zh-TW": "押金（退租扣除修繕費後可退還）",
          en: "refundable security deposit (renting)",
          es: "fianza / depósito reembolsable (alquiler)",
          nl: "borgsom (terugbetaalbaar bij huur)"
        },
        pos: "noun",
        category: "housing",
        level: "B1",
        pron: "しききん · shi-ki-ki-n",
        warning: null,
        exampleTarget: "部屋を綺麗に使えば、敷金の一部が戻ってきます。",
        exampleTrans: {
          "zh-TW": "只要愛惜使用房間，退租時就會退回一部分押金。",
          en: "If you keep the room clean, part of your security deposit is returned.",
          es: "Si mantienes la habitación limpia, te devuelven parte de la fianza.",
          nl: "Als je de kamer netjes houdt, krijg je een deel van de borg terug."
        }
      },
      {
        id: "ja_063",
        target: "礼金",
        romaji: "reikin",
        meaning: {
          "zh-TW": "禮金（給房東的不退還謝禮）",
          en: "non-refundable key money (gift to the landlord)",
          es: "dinero de agradecimiento no reembolsable al casero",
          nl: "niet-terugbetaalbaar sleutelgeld voor de verhuurder"
        },
        pos: "noun",
        category: "housing",
        level: "B1",
        pron: "れいきん · re-i-ki-n",
        warning: {
          "zh-TW": "日本租屋獨特制度！不同於押金（敷金），禮金通常是 1 至 2 個月房租，屬於感謝房東出租的費用，退租時完全不會退還。",
          en: "Unique Japanese renting custom! Unlike security deposit (shikikin), reikin is a non-refundable thank-you payment (often 1-2 months' rent) to the landlord.",
          es: "¡Costumbre única del alquiler japonés! A diferencia de la fianza, el reikin es un pago de 1 o 2 meses que NO se devuelve al marcharte.",
          nl: "Uniek Japans huurgebruik! Anders dan borg is reikin een niet-terugbetaalbaar bedankje (vaak 1-2 maanden huur) aan de verhuurder."
        },
        exampleTarget: "礼金ゼロの物件を優先して探しています。",
        exampleTrans: {
          "zh-TW": "我優先尋找免禮金的租屋物件。",
          en: "I am prioritizing apartments with zero key money.",
          es: "Estoy priorizando pisos sin pago de reikin.",
          nl: "Ik geef voorrang aan woningen zonder sleutelgeld (reikin)."
        }
      },
      {
        id: "ja_064",
        target: "不動産屋",
        romaji: "fudousanya",
        meaning: {
          "zh-TW": "房仲公司／不動產仲介",
          en: "real estate agency",
          es: "agencia inmobiliaria",
          nl: "makelaarskantoor"
        },
        pos: "noun",
        category: "housing",
        level: "B1",
        pron: "ふどうさんや · fu-dou-sa-n-ya",
        warning: null,
        exampleTarget: "外国人対応ができる不動産屋で内見を予約しました。",
        exampleTrans: {
          "zh-TW": "我向能接待外國人的房仲公司預約了看房。",
          en: "I booked a room viewing with a foreigner-friendly real estate agency.",
          es: "Reservé una visita en una inmobiliaria que atiende a extranjeros.",
          nl: "Ik heb een bezichtiging geboekt bij een makelaar die buitenlandse huurders helpt."
        }
      },
      {
        id: "ja_065",
        target: "まかない",
        romaji: "makanai",
        meaning: {
          "zh-TW": "員工餐（餐飲業打工福利）",
          en: "staff meal (perk at restaurant baito)",
          es: "comida para el personal (beneficio en restaurantes)",
          nl: "personeelsmaaltijd (voordeel bij horecabijbaan)"
        },
        pos: "noun",
        category: "food",
        level: "B1",
        pron: "ma-ka-na-i",
        warning: null,
        exampleTarget: "まかない付きの飲食店バイトだと食費が浮きます。",
        exampleTrans: {
          "zh-TW": "在附員工餐的餐飲店打工可以省下不少伙食費。",
          en: "Working at a restaurant with staff meals saves a lot on food costs.",
          es: "Trabajar en un restaurante con comida para el personal ahorra mucho dinero.",
          nl: "Werken in een restaurant met personeelsmaaltijden bespaart flink op boodschappen."
        }
      },
      {
        id: "ja_066",
        target: "履歴書",
        romaji: "rirekisho",
        meaning: {
          "zh-TW": "履歷表（日式標準格式）",
          en: "resume / CV (standard Japanese format)",
          es: "currículum vitae (formato japonés estándar)",
          nl: "cv / curriculum vitae (Japans standaardformaat)"
        },
        pos: "noun",
        category: "work",
        level: "B1",
        pron: "りれきしょ · ri-re-ki-sho",
        warning: null,
        exampleTarget: "コンビニで履歴書を印刷して証明写真を貼りました。",
        exampleTrans: {
          "zh-TW": "我在超商列印了履歷表並貼上證件照。",
          en: "I printed my resume at the konbini and attached an ID photo.",
          es: "Imprimí mi currículum en el konbini y pegué una foto de carné.",
          nl: "Ik heb mijn cv bij de konbini geprint en er een pasfoto op geplakt."
        }
      },
      {
        id: "ja_067",
        target: "面接",
        romaji: "mensetsu",
        meaning: {
          "zh-TW": "面試",
          en: "job interview",
          es: "entrevista de trabajo",
          nl: "sollicitatiegesprek"
        },
        pos: "noun",
        category: "work",
        level: "B1",
        pron: "めんせつ · me-n-se-tsu",
        warning: null,
        exampleTarget: "明日の午後、ホテルのフロントの面接があります。",
        exampleTrans: {
          "zh-TW": "明天下午我有一場飯店櫃檯的面試。",
          en: "Tomorrow afternoon I have an interview for a hotel front desk job.",
          es: "Mañana por la tarde tengo una entrevista para recepción de hotel.",
          nl: "Morgenmiddag heb ik een sollicitatiegesprek voor hotelreceptionist."
        }
      },
      {
        id: "ja_068",
        target: "交通費",
        romaji: "koutsuuhi",
        meaning: {
          "zh-TW": "交通費補助／通勤津貼",
          en: "commuting allowance / transport expenses",
          es: "subsidio de transporte / gastos de desplazamiento",
          nl: "reiskostenvergoeding"
        },
        pos: "noun",
        category: "work",
        level: "B1",
        pron: "こうつうひ · kou-tsuu-hi",
        warning: null,
        exampleTarget: "この職場は交通費が全額支給されます。",
        exampleTrans: {
          "zh-TW": "這間公司會全額補助交通費。",
          en: "This workplace reimburses commuting expenses in full.",
          es: "Este lugar de trabajo reembolsa la totalidad de los gastos de transporte.",
          nl: "Deze werkgever vergoedt de volledige reiskosten."
        }
      },
      {
        id: "ja_069",
        target: "割り勘",
        romaji: "warikan",
        meaning: {
          "zh-TW": "平分帳單／AA 制",
          en: "splitting the bill evenly",
          es: "dividir la cuenta a partes iguales",
          nl: "de rekening delen (ieder voor zich)"
        },
        pos: "noun",
        category: "food",
        level: "B1",
        pron: "わりかん · wa-ri-ka-n",
        warning: null,
        exampleTarget: "今日はみんなで割り勘にしましょう。",
        exampleTrans: {
          "zh-TW": "今天我們大家就平分帳單吧。",
          en: "Let's split the bill evenly among everyone today.",
          es: "Hoy dividamos la cuenta entre todos.",
          nl: "Laten we de rekening vandaag met z'n allen delen."
        }
      },
      {
        id: "ja_070",
        target: "申し込む",
        romaji: "moushikomu",
        meaning: {
          "zh-TW": "申請／報名",
          en: "to apply for / sign up for",
          es: "solicitar / inscribirse en",
          nl: "aanvragen / zich inschrijven voor"
        },
        pos: "verb-u",
        category: "verbs",
        level: "B1",
        pron: "もうしこむ · mou-shi-ko-mu",
        warning: null,
        exampleTarget: "オンラインで格安SIMカードを申し込みました。",
        exampleTrans: {
          "zh-TW": "我在網路上申請了一張平價 SIM 卡。",
          en: "I applied for a budget SIM card online.",
          es: "Solicité una tarjeta SIM económica por internet.",
          nl: "Ik heb online een voordelige simkaart aangevraagd."
        }
      },
      {
        id: "ja_071",
        target: "届ける",
        romaji: "todokeru",
        meaning: {
          "zh-TW": "送達／遞交／申報",
          en: "to deliver / report / submit (a notice)",
          es: "entregar / notificar / presentar",
          nl: "bezorgen / melden / indienen"
        },
        pos: "verb-ru",
        category: "verbs",
        level: "B1",
        pron: "とどける · to-do-ke-ru",
        warning: null,
        exampleTarget: "拾った財布を交番に届けました。",
        exampleTrans: {
          "zh-TW": "我把撿到的錢包送到派出所了。",
          en: "I turned in the wallet I found at the police box.",
          es: "Entregué la cartera que encontré en la comisaría local (koban).",
          nl: "Ik heb de gevonden portemonnee bij de politiepost afgegeven."
        }
      },
      {
        id: "ja_072",
        target: "調べる",
        romaji: "shiraberu",
        meaning: {
          "zh-TW": "查詢／調查／搜尋",
          en: "to look up / check / research",
          es: "buscar información / investigar / consultar",
          nl: "opzoeken / onderzoeken / nakijken"
        },
        pos: "verb-ru",
        category: "verbs",
        level: "B1",
        pron: "しらべる · shi-ra-be-ru",
        warning: null,
        exampleTarget: "出発前に乗り換えアプリでルートを調べました。",
        exampleTrans: {
          "zh-TW": "出發前我用轉乘 App 查好了路線。",
          en: "Before leaving, I checked the route on a transit app.",
          es: "Antes de salir, consulté la ruta en una aplicación de transporte.",
          nl: "Voor vertrek heb ik de route opgezocht in een OV-app."
        }
      },
      {
        id: "ja_073",
        target: "間に合う",
        romaji: "maniau",
        meaning: {
          "zh-TW": "趕得上／來得及",
          en: "to make it in time",
          es: "llegar a tiempo",
          nl: "het op tijd halen"
        },
        pos: "verb-u",
        category: "verbs",
        level: "B1",
        pron: "まにあう · ma-ni-a-u",
        warning: null,
        exampleTarget: "走ったので、ぎりぎり新幹線に間に合いました。",
        exampleTrans: {
          "zh-TW": "因為一路跑過來，剛好驚險趕上新幹線。",
          en: "Because I ran, I barely made it onto the Shinkansen in time.",
          es: "Como corrí, logré alcanzar el Shinkansen por los pelos.",
          nl: "Omdat ik rende, heb ik de Shinkansen nog net op tijd gehaald."
        }
      },
      {
        id: "ja_074",
        target: "せっかく",
        romaji: "sekkaku",
        meaning: {
          "zh-TW": "好不容易／難得／特地",
          en: "with much effort / rare opportunity / since you came all this way",
          es: "con tanto esfuerzo / ya que estamos aquí / oportunidad única",
          nl: "nu we er toch zijn / met veel moeite / zeldzame kans"
        },
        pos: "adv",
        category: "expressions",
        level: "B1",
        pron: "se-kka-ku",
        warning: null,
        exampleTarget: "せっかく日本にいるんだから、いろんな県を旅したいです。",
        exampleTrans: {
          "zh-TW": "難得人都在日本了，我想去各個縣市旅行看看。",
          en: "Since I'm all the way in Japan, I want to travel to different prefectures.",
          es: "Ya que estoy en Japón, quiero viajar por distintas prefecturas.",
          nl: "Nu ik toch in Japan ben, wil ik verschillende prefecturen verkennen."
        }
      },
      {
        id: "ja_075",
        target: "一応",
        romaji: "ichiou",
        meaning: {
          "zh-TW": "姑且／以防萬一／大致上",
          en: "just in case / tentatively / more or less",
          es: "por si acaso / provisionalmente / más o menos",
          nl: "voor de zekerheid / voorlopig / in principe"
        },
        pos: "adv",
        category: "expressions",
        level: "B1",
        pron: "いちおう · i-chi-ou",
        warning: null,
        exampleTarget: "雨が降るかもしれないので、一応折り畳み傘を持ちます。",
        exampleTrans: {
          "zh-TW": "可能會下雨，姑且帶把摺疊傘出門以防萬一。",
          en: "It might rain, so I'll bring a folding umbrella just in case.",
          es: "Puede que llueva, así que llevo un paraguas plegable por si acaso.",
          nl: "Het gaat misschien regenen, dus ik neem voor de zekerheid een paraplu mee."
        }
      },

      // ==================== N2 (25 words) ====================
      {
        id: "ja_076",
        target: "ちょっと",
        romaji: "chotto",
        meaning: {
          "zh-TW": "一點點／那個有點不太方便（委婉拒絕）",
          en: "a little / that's a bit difficult (soft indirect refusal)",
          es: "un poco / es un poco difícil (rechazo indirecto suave)",
          nl: "een beetje / dat komt wat lastig uit (indirecte weigering)"
        },
        pos: "adv",
        category: "expressions",
        level: "B2",
        pron: "cho-tto",
        warning: {
          "zh-TW": "委婉拒絕陷阱！當日本人停頓並說「明日はちょっと…」時，意思其實是禮貌地說「不行」，千萬別追問為什麼！",
          en: "Indirect refusal trap! When someone pauses and trails off with 'ashita wa chotto...', they are politely saying no—don't press them for details.",
          es: "¡Trampa de rechazo indirecto! Cuando alguien duda y dice «ashita wa chotto...», está diciendo que no con tacto; no insistas.",
          nl: "Indirecte weigering! Als iemand aarzelt met 'ashita wa chotto...', betekent dat beleefd 'nee'; vraag dan liever niet door."
        },
        exampleTarget: "すみません、その日は予定があってちょっと…。",
        exampleTrans: {
          "zh-TW": "不好意思，那天已經有安排了，有點不太方便……",
          en: "I'm sorry, I have plans that day so it's a bit difficult...",
          es: "Lo siento, ese día tengo planes y me viene un poco mal...",
          nl: "Sorry, ik heb die dag al plannen, dus dat lukt helaas niet..."
        }
      },
      {
        id: "ja_077",
        target: "考えます",
        romaji: "kangaemasu",
        meaning: {
          "zh-TW": "我考慮看看（常作為留面子的婉拒）",
          en: "I'll think about it (often a polite face-saving decline)",
          es: "lo pensaré (a menudo un «no» cortés)",
          nl: "ik denk erover na (vaak een beleefde afwijzing)"
        },
        pos: "phrase",
        category: "expressions",
        level: "B2",
        pron: "かんがえます · ka-n-ga-e-ma-su",
        warning: {
          "zh-TW": "文化語氣陷阱！在推銷、看房或邀約場合聽到「少し考えます」或「けんとうします」，多半代表委婉拒絕，而不是真的要再聯絡。",
          en: "Cultural nuance! In sales, housing, or invitations, 'sukoshi kangaemasu' frequently serves as a polite, face-saving decline rather than a literal promise to follow up.",
          es: "Matiz cultural: en ventas, alquileres o invitaciones, «sukoshi kangaemasu» suele ser una forma elegante de decir no.",
          nl: "Culturele nuance: bij verkoop, bezichtigingen of uitnodigingen is 'sukoshi kangaemasu' vaak een beleefde manier om nee te zeggen."
        },
        exampleTarget: "ありがとうございます。持ち帰って少し考えます。",
        exampleTrans: {
          "zh-TW": "謝謝您，我帶回去再稍微考慮一下。",
          en: "Thank you. I'll take this home and think it over a bit.",
          es: "Gracias. Me lo llevo a casa y lo pensaré un poco.",
          nl: "Bedankt. Ik neem het mee naar huis en denk er even over na."
        }
      },
      {
        id: "ja_078",
        target: "本音と建前",
        romaji: "honne to tatemae",
        meaning: {
          "zh-TW": "真心話與場面話",
          en: "true feelings vs. polite public facade",
          es: "sentimientos reales frente a fachada social educada",
          nl: "ware gevoelens versus beleefde buitenkant"
        },
        pos: "phrase",
        category: "expressions",
        level: "B2",
        pron: "ほんねとたてまえ · ho-n-ne to ta-te-ma-e",
        warning: null,
        exampleTarget: "日本で長く暮らすと、本音と建前の違いが見えてきます。",
        exampleTrans: {
          "zh-TW": "在日本住久了，就會逐漸看出真心話和場面話的差別。",
          en: "Living in Japan for a while helps you see the difference between honne and tatemae.",
          es: "Al vivir un tiempo en Japón, empiezas a notar la diferencia entre honne y tatemae.",
          nl: "Als je langer in Japan woont, ga je het verschil tussen honne en tatemae herkennen."
        }
      },
      {
        id: "ja_079",
        target: "空気を読む",
        romaji: "kuuki wo yomu",
        meaning: {
          "zh-TW": "讀空氣／察言觀色",
          en: "to read the room / sense the unspoken atmosphere",
          es: "leer el ambiente / captar las indirectas sociales",
          nl: "de sfeer aanvoelen / tussen de regels door lezen"
        },
        pos: "phrase",
        category: "expressions",
        level: "B2",
        pron: "くうきをよむ · kuu-ki wo yo-mu",
        warning: null,
        exampleTarget: "会議では空気を読んで発言するタイミングを見計らいます。",
        exampleTrans: {
          "zh-TW": "在會議上會觀察現場氣氛，抓準發言的時機。",
          en: "In meetings, people read the room to judge the right moment to speak.",
          es: "En las reuniones se lee el ambiente para elegir el momento adecuado de hablar.",
          nl: "In vergaderingen voel je de sfeer aan om het juiste moment te kiezen om iets te zeggen."
        }
      },
      {
        id: "ja_080",
        target: "恐縮です",
        romaji: "kyoushuku desu",
        meaning: {
          "zh-TW": "非常過意不去／不好意思麻煩您（商務敬語）",
          en: "I'm deeply obliged / sorry to trouble you (formal keigo)",
          es: "le quedo muy agradecido / disculpe las molestias (keigo formal)",
          nl: "zeer erkentelijk / excuses voor de moeite (formeel keigo)"
        },
        pos: "phrase",
        category: "greetings",
        level: "B2",
        pron: "きょうしゅくです · kyou-shu-ku de-su",
        warning: null,
        exampleTarget: "お忙しいところ大変恐縮ですが、ご確認いただけますか。",
        exampleTrans: {
          "zh-TW": "在您百忙之中打擾非常不好意思，請問方便確認一下嗎？",
          en: "I am terribly sorry to bother you while you are busy, but could you check this?",
          es: "Disculpe enormemente la molestia en medio de su agenda, ¿podría revisar esto?",
          nl: "Mijn welgemeende excuses dat ik u stoor in uw drukte, maar zou u dit kunnen nakijken?"
        }
      },
      {
        id: "ja_081",
        target: "お世話になっております",
        romaji: "osewa ni natte orimasu",
        meaning: {
          "zh-TW": "承蒙您一直以來的關照（商務書信與電話開場白）",
          en: "thank you for your continued support (standard business greeting)",
          es: "gracias por su continuo apoyo (saludo comercial estándar)",
          nl: "hartelijk dank voor de prettige samenwerking (standaard zakelijke groet)"
        },
        pos: "phrase",
        category: "greetings",
        level: "B2",
        pron: "おせわになっております · o-se-wa ni na-tte o-ri-ma-su",
        warning: null,
        exampleTarget: "いつも大変お世話になっております。書類を送付いたします。",
        exampleTrans: {
          "zh-TW": "一直以來承蒙您的關照，現為您寄上相關文件。",
          en: "Thank you for your continued support. I am sending over the documents.",
          es: "Muchas gracias por su continuo apoyo. Le adjunto los documentos.",
          nl: "Dank voor uw voortdurende steun. Hierbij stuur ik u de documenten toe."
        }
      },
      {
        id: "ja_082",
        target: "転入届",
        romaji: "tennyuutodoke",
        meaning: {
          "zh-TW": "遷入申報書（搬家 14 天內向公所申報）",
          en: "moving-in notification (filed at ward office within 14 days)",
          es: "notificación de empadronamiento / traslado entrante",
          nl: "verhuismelding bij inschrijving in een nieuwe gemeente"
        },
        pos: "noun",
        category: "daily",
        level: "B2",
        pron: "てんにゅうとどけ · te-n-nyuu-to-do-ke",
        warning: null,
        exampleTarget: "パスポートと在留カードを持って転入届を出しました。",
        exampleTrans: {
          "zh-TW": "我帶著護照和在留卡去辦理了遷入登記。",
          en: "I brought my passport and residence card to submit my moving-in notification.",
          es: "Llevé mi pasaporte y tarjeta de residencia para presentar la notificación de alta.",
          nl: "Ik heb met mijn paspoort en verblijfskaart mijn inschrijvingsmelding ingediend."
        }
      },
      {
        id: "ja_083",
        target: "国民健康保険",
        romaji: "kokumin kenkou hoken",
        meaning: {
          "zh-TW": "國民健康保險（看病自付三成）",
          en: "National Health Insurance (covers 70% of medical costs)",
          es: "Seguro Nacional de Salud (cubre el 70 % de gastos médicos)",
          nl: "Nationale Zorgverzekering (dekt 70% van medische kosten)"
        },
        pos: "noun",
        category: "daily",
        level: "B2",
        pron: "こくみんけんこうほけん · ko-ku-mi-n ke-n-kou ho-ke-n",
        warning: null,
        exampleTarget: "国民健康保険に入ると、医療費の自己負担は三割になります。",
        exampleTrans: {
          "zh-TW": "加入國民健康保險後，看診的醫療費用只需自付三成。",
          en: "When enrolled in National Health Insurance, you only pay 30% of medical bills.",
          es: "Con el Seguro Nacional de Salud, solo pagas el 30 % de los gastos médicos.",
          nl: "Met de Nationale Zorgverzekering betaal je zelf maar 30% van de zorgkosten."
        }
      },
      {
        id: "ja_084",
        target: "確定申告",
        romaji: "kakutei shinkoku",
        meaning: {
          "zh-TW": "年度所得稅申報／報稅",
          en: "final income tax return filing",
          es: "declaración anual de la renta",
          nl: "jaarlijkse belastingaangifte"
        },
        pos: "noun",
        category: "work",
        level: "B2",
        pron: "かくていしんこく · ka-ku-te-i shi-n-ko-ku",
        warning: null,
        exampleTarget: "複数のバイトを掛け持ちしたので、春に確定申告をしました。",
        exampleTrans: {
          "zh-TW": "因為同時兼了多份打工，我在春天辦理了年度報稅。",
          en: "Because I held multiple part-time jobs, I filed my tax return in spring.",
          es: "Como tuve varios trabajos a la vez, hice la declaración de la renta en primavera.",
          nl: "Omdat ik meerdere bijbanen had, heb ik in het voorjaar belastingaangifte gedaan."
        }
      },
      {
        id: "ja_085",
        target: "源泉徴収票",
        romaji: "gensen choushuuhyou",
        meaning: {
          "zh-TW": "扣繳憑單（退稅或轉職必備文件）",
          en: "annual tax withholding slip",
          es: "certificado anual de retenciones fiscales",
          nl: "jaaropgave (belastinginhouding)"
        },
        pos: "noun",
        category: "work",
        level: "B2",
        pron: "げんせんちょうしゅうひょう · ge-n-se-n chou-shuu-hyou",
        warning: null,
        exampleTarget: "帰国前に職場から源泉徴収票を発行してもらいました。",
        exampleTrans: {
          "zh-TW": "回國前我請公司開立了扣繳憑單。",
          en: "Before returning home, I asked my workplace to issue my tax withholding slip.",
          es: "Antes de volver a mi país, pedí a mi empresa el certificado de retenciones.",
          nl: "Voordat ik terugkeerde naar huis, vroeg ik mijn werkgever om mijn jaaropgave."
        }
      },
      {
        id: "ja_086",
        target: "有給休暇",
        romaji: "yuukyuu kyuuka",
        meaning: {
          "zh-TW": "特休／有薪年假（符合條件的打工族也享有）",
          en: "paid annual leave (also available to eligible baito workers)",
          es: "vacaciones pagadas (también para personal baito elegible)",
          nl: "betaald verlof / vakantiedagen (ook voor bijbaners die ervoor kwalificeren)"
        },
        pos: "noun",
        category: "work",
        level: "B2",
        pron: "ゆうきゅうきゅうか · yuu-kyuu kyuu-ka",
        warning: null,
        exampleTarget: "半年以上働いたので、有給休暇を使って旅行します。",
        exampleTrans: {
          "zh-TW": "因為工作滿半年以上了，我打算請有薪特休去旅行。",
          en: "I've worked over six months, so I'm using paid leave to take a trip.",
          es: "Llevo más de seis meses trabajando, así que usaré vacaciones pagadas para viajar.",
          nl: "Ik werk er nu ruim een halfjaar, dus ik neem betaald verlof op voor een reis."
        }
      },
      {
        id: "ja_087",
        target: "報連相",
        romaji: "hourensou",
        meaning: {
          "zh-TW": "報告、聯絡、商量（日本職場溝通鐵則）",
          en: "report, contact, consult (Japanese workplace rule)",
          es: "informar, contactar y consultar (regla laboral japonesa)",
          nl: "rapporteren, contacteren, overleggen (Japanse werkregel)"
        },
        pos: "noun",
        category: "work",
        level: "B2",
        pron: "ほうれんそう · hou-re-n-sou",
        warning: {
          "zh-TW": "職場諧音梗！報連相是「報告、聯絡、商量」的簡稱，雖然唸法跟「菠菜」一模一樣，但指的可是日本職場最重視的溝通原則。",
          en: "Workplace pun! Short for houkoku (report), renraku (contact), and soudan (consult)—pronounced just like 'spinach' (hourensou), making it easy to remember!",
          es: "¡Juego de palabras laboral! Abreviatura de informar, contactar y consultar; suena igual que «espinaca», lo que ayuda a recordarlo.",
          nl: "Woordspeling op de werkvloer! Afkorting van rapporteren, contacteren en overleggen—het klinkt precies als 'spinazie', zodat je het nooit vergeet!"
        },
        exampleTarget: "ミスが起きたら、早めに報連相を徹底しましょう。",
        exampleTrans: {
          "zh-TW": "一旦發生失誤，要徹底做到及早報告、聯絡與商量。",
          en: "When a mistake happens, make sure to report, contact, and consult early.",
          es: "Si ocurre un error, asegúrate de informar, contactar y consultar cuanto antes.",
          nl: "Als er een fout gebeurt, zorg dan dat je snel rapporteert, informeert en overlegt."
        }
      },
      {
        id: "ja_088",
        target: "保証人",
        romaji: "hoshounin",
        meaning: {
          "zh-TW": "保證人（租屋簽約常需提供）",
          en: "guarantor (often required to rent an apartment in Japan)",
          es: "avalista / fiador (a menudo exigido para alquilar)",
          nl: "garantsteller (vaak vereist bij het huren van een woning)"
        },
        pos: "noun",
        category: "housing",
        level: "B2",
        pron: "ほしょうにん · ho-shou-ni-n",
        warning: null,
        exampleTarget: "日本に保証人がいない場合、保証会社を利用できます。",
        exampleTrans: {
          "zh-TW": "如果在日本沒有保證人，可以付費使用保證公司服務。",
          en: "If you don't have a guarantor in Japan, you can use a guarantor company.",
          es: "Si no tienes avalista en Japón, puedes contratar una empresa avalista.",
          nl: "Als je geen garantsteller in Japan hebt, kun je een garantbedrijf inschakelen."
        }
      },
      {
        id: "ja_089",
        target: "更新料",
        romaji: "koushinryou",
        meaning: {
          "zh-TW": "續約費（關東地區常見每兩年收取一次）",
          en: "lease renewal fee (often charged every 2 years in Kanto)",
          es: "tarifa de renovación de contrato de alquiler",
          nl: "verlengingskosten van het huurcontract"
        },
        pos: "noun",
        category: "housing",
        level: "B2",
        pron: "こうしんりょう · kou-shi-n-ryou",
        warning: null,
        exampleTarget: "契約書で更新料がかかるかどうか事前に確認しました。",
        exampleTrans: {
          "zh-TW": "我事先在租屋合約裡確認了之後是否需要繳續約費。",
          en: "I checked the lease contract beforehand to see if there is a renewal fee.",
          es: "Comprobé de antemano en el contrato si se cobra tarifa de renovación.",
          nl: "Ik heb vooraf in het huurcontract gecontroleerd of er verlengingskosten gelden."
        }
      },
      {
        id: "ja_090",
        target: "退去",
        romaji: "taikyo",
        meaning: {
          "zh-TW": "退租／搬離租屋處",
          en: "moving out / vacating a rental property",
          es: "desalojo voluntario / dejar un piso alquilado",
          nl: "verhuizen / oplevering van een huurwoning"
        },
        pos: "noun",
        category: "housing",
        level: "B2",
        pron: "たいきょ · ta-i-kyo",
        warning: null,
        exampleTarget: "退去の一ヶ月前までに管理会社へ連絡する必要があります。",
        exampleTrans: {
          "zh-TW": "退租前至少一個月必須通知物業管理公司。",
          en: "You must notify the management company at least one month before moving out.",
          es: "Debes avisar a la agencia gestora al menos un mes antes de dejar el piso.",
          nl: "Je moet minstens één maand voor je vertrek de beheerder informeren."
        }
      },
      {
        id: "ja_091",
        target: "光熱費",
        romaji: "kounetsuhi",
        meaning: {
          "zh-TW": "水電瓦斯費",
          en: "utility bills (electricity, gas, water)",
          es: "gastos de suministros (luz, gas y agua)",
          nl: "nutsvoorzieningen (gas, water en licht)"
        },
        pos: "noun",
        category: "housing",
        level: "B2",
        pron: "こうねつひ · kou-ne-tsu-hi",
        warning: null,
        exampleTarget: "冬は暖房をよく使うので、光熱費が少し高くなります。",
        exampleTrans: {
          "zh-TW": "冬天常開暖氣，所以水電瓦斯費會稍微變高。",
          en: "Because I use the heater often in winter, utility bills get a bit higher.",
          es: "Como uso mucho la calefacción en invierno, las facturas suben un poco.",
          nl: "Omdat de verwarming in de winter veel aanstaat, stijgen de energiekosten wat."
        }
      },
      {
        id: "ja_092",
        target: "振込",
        romaji: "furikomi",
        meaning: {
          "zh-TW": "銀行轉帳／匯款",
          en: "bank transfer (common way to pay rent)",
          es: "transferencia bancaria",
          nl: "bankoverschrijving"
        },
        pos: "noun",
        category: "daily",
        level: "B2",
        pron: "ふりこみ · fu-ri-ko-mi",
        warning: null,
        exampleTarget: "毎月末までに家賃を銀行振込で支払います。",
        exampleTrans: {
          "zh-TW": "每個月底前我會透過銀行轉帳繳納房租。",
          en: "I pay my rent by bank transfer by the end of every month.",
          es: "Pago el alquiler mediante transferencia bancaria antes de fin de mes.",
          nl: "Ik betaal elke maand vóór het einde van de maand de huur via bankoverschrijving."
        }
      },
      {
        id: "ja_093",
        target: "運転見合わせ",
        romaji: "unten miawase",
        meaning: {
          "zh-TW": "列車暫停行駛／停駛",
          en: "temporary suspension of train service",
          es: "suspensión temporal del servicio ferroviario",
          nl: "tijdelijke stillegging van het treinverkeer"
        },
        pos: "noun",
        category: "travel",
        level: "B2",
        pron: "うんてんみあわせ · u-n-te-n mi-a-wa-se",
        warning: null,
        exampleTarget: "台風の影響で中央線は運転見合わせになっています。",
        exampleTrans: {
          "zh-TW": "受颱風影響，中央線目前暫停行駛。",
          en: "Due to the typhoon, service on the Chuo Line is temporarily suspended.",
          es: "Debido al tifón, el servicio de la línea Chuo está suspendido temporalmente.",
          nl: "Door de tyfoon ligt het treinverkeer op de Chuo-lijn tijdelijk stil."
        }
      },
      {
        id: "ja_094",
        target: "振替輸送",
        romaji: "furikae yusou",
        meaning: {
          "zh-TW": "替代運輸（停駛時免費改搭他線鐵路）",
          en: "alternative route transport (free detour via another railway during disruptions)",
          es: "transporte alternativo gratuito por otra línea ante incidencias",
          nl: "omreisregeling (gratis omreizen via een andere spoorlijn bij storingen)"
        },
        pos: "noun",
        category: "travel",
        level: "B2",
        pron: "ふりかえゆそう · fu-ri-ka-e yu-sou",
        warning: null,
        exampleTarget: "定期券があれば、振替輸送で地下鉄を利用できます。",
        exampleTrans: {
          "zh-TW": "只要持有定期票，就能利用替代運輸免費改搭地鐵。",
          en: "If you have a commuter pass, you can take the subway via alternative route transport.",
          es: "Si tienes abono, puedes usar el metro gratis mediante el transporte alternativo.",
          nl: "Met een trajectabonnement kun je via de omreisregeling gratis de metro nemen."
        }
      },
      {
        id: "ja_095",
        target: "おまかせ",
        romaji: "omakase",
        meaning: {
          "zh-TW": "交給主廚決定／無菜單料理",
          en: "leaving the choice to the chef",
          es: "menú a elección del chef (omakase)",
          nl: "keuze van de chef (omakase)"
        },
        pos: "noun",
        category: "food",
        level: "B2",
        pron: "o-ma-ka-se",
        warning: null,
        exampleTarget: "カウンターの寿司屋で旬のおまかせコースを楽しみました。",
        exampleTrans: {
          "zh-TW": "我在吧台壽司店享用了當季主廚精選套餐。",
          en: "I enjoyed a seasonal chef's choice course at a counter sushi restaurant.",
          es: "Disfruté de un menú omakase de temporada en una barra de sushi.",
          nl: "Ik heb aan de bar van een sushizaak genoten van een seizoensgebonden omakase-menu."
        }
      },
      {
        id: "ja_096",
        target: "勘違い",
        romaji: "kanchigai",
        meaning: {
          "zh-TW": "誤會／搞錯／會錯意",
          en: "misunderstanding / wrong assumption",
          es: "malentendido / suposición equivocada",
          nl: "misverstand / verkeerde aanname"
        },
        pos: "noun",
        category: "expressions",
        level: "B2",
        pron: "かんちがい · ka-n-chi-ga-i",
        warning: null,
        exampleTarget: "シフトの開始時間を勘違いしてしまい、焦りました。",
        exampleTrans: {
          "zh-TW": "我不小心搞錯了班表的開始時間，差點嚇壞。",
          en: "I misunderstood my shift start time and panicked.",
          es: "Confundí la hora de inicio de mi turno y me asusté mucho.",
          nl: "Ik had de begintijd van mijn dienst verkeerd begrepen en schrok enorm."
        }
      },
      {
        id: "ja_097",
        target: "馴染む",
        romaji: "najimu",
        meaning: {
          "zh-TW": "融入／適應／習慣（新環境）",
          en: "to fit in / get used to / blend into a new environment",
          es: "adaptarse / integrarse en un entorno nuevo",
          nl: "wennen aan / opgaan in een nieuwe omgeving"
        },
        pos: "verb-u",
        category: "verbs",
        level: "B2",
        pron: "なじむ · na-ji-mu",
        warning: null,
        exampleTarget: "三ヶ月ほどで地域の生活にもすっかり馴染みました。",
        exampleTrans: {
          "zh-TW": "大約三個月後，我也完全融入了當地社區的生活。",
          en: "After about three months, I completely settled into local neighborhood life.",
          es: "Al cabo de unos tres meses, me adapté por completo a la vida del barrio.",
          nl: "Na ongeveer drie maanden was ik helemaal gewend aan het leven in de buurt."
        }
      },
      {
        id: "ja_098",
        target: "やりがい",
        romaji: "yarigai",
        meaning: {
          "zh-TW": "成就感／工作的價值感",
          en: "sense of fulfillment / worth doing",
          es: "satisfacción personal / sentido de logro",
          nl: "voldoening / zingeving in werk"
        },
        pos: "noun",
        category: "work",
        level: "B2",
        pron: "ya-ri-ga-i",
        warning: null,
        exampleTarget: "お客様に感謝されると、この仕事にやりがいを感じます。",
        exampleTrans: {
          "zh-TW": "被客人道謝的時候，就覺得這份工作很有成就感。",
          en: "When customers thank me, I feel this job is truly rewarding.",
          es: "Cuando los clientes me dan las gracias, siento que este trabajo vale la pena.",
          nl: "Als klanten me bedanken, geeft dat veel voldoening in dit werk."
        }
      },
      {
        id: "ja_099",
        target: "申し訳ございません",
        romaji: "moushiwake gozaimasen",
        meaning: {
          "zh-TW": "非常抱歉／萬分歉意（最高敬語道歉）",
          en: "my sincerest apologies (very formal keigo)",
          es: "mis más sinceras disculpas (keigo muy formal)",
          nl: "mijn oprechte excuses (zeer formeel keigo)"
        },
        pos: "phrase",
        category: "greetings",
        level: "B2",
        pron: "もうしわけございません · mou-shi-wa-ke go-za-i-ma-se-n",
        warning: {
          "zh-TW": "敬語層級提醒：這是服務業與商務場合面對客人或主管時使用的正式道歉，比日常的すみません或ごめんなさい莊重得多。",
          en: "Keigo level tip: Used for customer service and workplace mistakes with clients or bosses—much more formal than sumimasen or gomen nasai.",
          es: "Nivel de keigo: disculpa muy formal usada en atención al cliente o errores laborales, mucho más seria que sumimasen.",
          nl: "Keigo-tip: zeer formele verontschuldiging voor klantenservice of zakelijke fouten, veel beleefder dan sumimasen."
        },
        exampleTarget: "お待たせしてしまい、大変申し訳ございません。",
        exampleTrans: {
          "zh-TW": "讓您久等了，實在萬分抱歉。",
          en: "I sincerely apologize for keeping you waiting.",
          es: "Lamento muchísimo haberle hecho esperar.",
          nl: "Mijn oprechte excuses voor het lange wachten."
        }
      },
      {
        id: "ja_100",
        target: "乗り越える",
        romaji: "norikoeru",
        meaning: {
          "zh-TW": "克服／度過（困難）",
          en: "to overcome / get through (a difficulty)",
          es: "superar / sobreponerse a (una dificultad)",
          nl: "overwinnen / doorstaan (een moeilijkheid)"
        },
        pos: "verb-ru",
        category: "verbs",
        level: "B2",
        pron: "のりこえる · no-ri-ko-e-ru",
        warning: null,
        exampleTarget: "言葉の壁を乗り越えて、たくさんの友達ができました。",
        exampleTrans: {
          "zh-TW": "克服了語言隔閡之後，我交到了好多朋友。",
          en: "After overcoming the language barrier, I made many friends.",
          es: "Tras superar la barrera del idioma, hice muchos amigos.",
          nl: "Na het overwinnen van de taalbarrière heb ik veel vrienden gemaakt."
        }
      }
    ]
  });
})();
