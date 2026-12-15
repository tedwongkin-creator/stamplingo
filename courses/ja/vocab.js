(function () {
  window.CoursePacks = window.CoursePacks || {};
  window.CoursePacks["ja"] = Object.assign(window.CoursePacks["ja"] || {}, {
  "categories": [
    {
      "id": "greetings",
      "icon": "👋",
      "label": {
        "zh-TW": "問候與禮儀",
        "en": "Greetings & Etiquette",
        "es": "Saludos y etiqueta",
        "nl": "Begroetingen & Etiquette"
      }
    },
    {
      "id": "food",
      "icon": "🍜",
      "label": {
        "zh-TW": "居酒屋、超商與飲食",
        "en": "Izakaya, Konbini & Food",
        "es": "Izakaya, konbini y comida",
        "nl": "Izakaya, Konbini & Eten"
      }
    },
    {
      "id": "travel",
      "icon": "🚆",
      "label": {
        "zh-TW": "JR、Suica 與交通",
        "en": "JR, Suica & Transport",
        "es": "JR, Suica y transporte",
        "nl": "JR, Suica & Vervoer"
      }
    },
    {
      "id": "daily",
      "icon": "🏪",
      "label": {
        "zh-TW": "日常、診所與區公所",
        "en": "Daily Life, Clinic & Ward Office",
        "es": "Vida diaria, clínica y municipio",
        "nl": "Dagelijks Leven, Kliniek & Gemeente"
      }
    },
    {
      "id": "work",
      "icon": "💼",
      "label": {
        "zh-TW": "打工與職場",
        "en": "Baito & Workplace",
        "es": "Trabajo parcial (baito) y oficina",
        "nl": "Bijbaan (baito) & Werk"
      }
    },
    {
      "id": "housing",
      "icon": "🏠",
      "label": {
        "zh-TW": "合租公寓與租屋",
        "en": "Sharehouse & Renting",
        "es": "Piso compartido y alquiler",
        "nl": "Sharehouse & Huren"
      }
    },
    {
      "id": "verbs",
      "icon": "⚡",
      "label": {
        "zh-TW": "核心動詞與形容詞",
        "en": "Essential Verbs & Adjectives",
        "es": "Verbos y adjetivos esenciales",
        "nl": "Kernwerkwoorden & Bijvoeglijke Naamwoorden"
      }
    },
    {
      "id": "expressions",
      "icon": "💬",
      "label": {
        "zh-TW": "語氣細節與文化陷阱",
        "en": "Nuance & Cultural Traps",
        "es": "Matices y trampas culturales",
        "nl": "Nuance & Culturele Valkuilen"
      }
    }
  ],
  "words": [
    {
      "id": "ja_001",
      "target": "すみません",
      "romaji": "sumimasen",
      "meaning": {
        "zh-TW": "不好意思／借過／謝謝",
        "en": "excuse me / sorry / thank you",
        "es": "disculpe / perdón / gracias",
        "nl": "pardon / sorry / bedankt"
      },
      "pos": "phrase",
      "category": "greetings",
      "level": "A1",
      "pron": "su-mi-ma-sen",
      "warning": {
        "zh-TW": "萬用魔術語！除了道歉與呼喚店員外，在別人替你多費心力（如幫你按電梯）時，也常說すみません表達感謝。",
        "en": "Multi-purpose magic word! Used to call restaurant staff, apologize lightly, or say thank you when someone goes out of their way for you.",
        "es": "¡Palabra mágica multiusos! Sirve para llamar al camarero, disculparse o dar las gracias cuando alguien hace un esfuerzo por ti.",
        "nl": "Veelzijdig toverwoord! Je gebruikt het om personeel te roepen, je te verontschuldigen of iemand te bedanken voor de moeite."
      },
      "exampleTarget": "すみません、メニューをお願いします。",
      "exampleTrans": {
        "zh-TW": "不好意思，請給我菜單。",
        "en": "Excuse me, could I have the menu please?",
        "es": "Disculpe, ¿me trae el menú, por favor?",
        "nl": "Pardon, mag ik de menukaart alstublieft?"
      }
    },
    {
      "id": "ja_002",
      "target": "お願いします",
      "romaji": "onegaishimasu",
      "meaning": {
        "zh-TW": "拜託了／請給我（點餐或請求時）",
        "en": "please (when requesting or ordering)",
        "es": "por favor (al pedir u ordenar)",
        "nl": "alstublieft (bij bestellen of verzoeken)"
      },
      "pos": "phrase",
      "category": "greetings",
      "level": "A1",
      "pron": "おねがいします · o-ne-ga-i-shi-ma-su",
      "warning": null,
      "exampleTarget": "アイスコーヒーを一つお願いします。",
      "exampleTrans": {
        "zh-TW": "請給我一杯冰咖啡。",
        "en": "One iced coffee, please.",
        "es": "Un café helado, por favor.",
        "nl": "Eén ijskoffie, alstublieft."
      }
    },
    {
      "id": "ja_003",
      "target": "ありがとうございます",
      "romaji": "arigatou gozaimasu",
      "meaning": {
        "zh-TW": "非常感謝（禮貌說法）",
        "en": "thank you very much (polite)",
        "es": "muchas gracias (formal)",
        "nl": "hartelijk bedankt (beleefd)"
      },
      "pos": "phrase",
      "category": "greetings",
      "level": "A1",
      "pron": "a-ri-ga-tou go-za-i-ma-su",
      "warning": null,
      "exampleTarget": "道を教えてくれて、ありがとうございます。",
      "exampleTrans": {
        "zh-TW": "非常感謝您告訴我路怎麼走。",
        "en": "Thank you very much for showing me the way.",
        "es": "Muchas gracias por indicarme el camino.",
        "nl": "Hartelijk bedankt voor het wijzen van de weg."
      }
    },
    {
      "id": "ja_004",
      "target": "いただきます",
      "romaji": "itadakimasu",
      "meaning": {
        "zh-TW": "我要開動了（用餐前感謝）",
        "en": "thank you for the food (before eating)",
        "es": "buen provecho / gracias por la comida (antes de comer)",
        "nl": "eet smakelijk / dank voor het eten (voor de maaltijd)"
      },
      "pos": "phrase",
      "category": "food",
      "level": "A1",
      "pron": "i-ta-da-ki-ma-su",
      "warning": null,
      "exampleTarget": "美味しそうなラーメン！いただきます。",
      "exampleTrans": {
        "zh-TW": "看起來好好吃的拉麵！我要開動了。",
        "en": "What delicious-looking ramen! Let's eat.",
        "es": "¡Qué ramen tan delicioso! ¡A comer!",
        "nl": "Wat een heerlijk uitziende ramen! Eet smakelijk."
      }
    },
    {
      "id": "ja_005",
      "target": "ごちそうさまでした",
      "romaji": "gochisousama deshita",
      "meaning": {
        "zh-TW": "謝謝款待／我吃飽了（餐後道謝）",
        "en": "thank you for the meal (after eating)",
        "es": "muchas gracias por la comida (al terminar)",
        "nl": "bedankt voor de maaltijd (na het eten)"
      },
      "pos": "phrase",
      "category": "food",
      "level": "A1",
      "pron": "go-chi-sou-sa-ma de-shi-ta",
      "warning": null,
      "exampleTarget": "とても美味しかったです。ごちそうさまでした！",
      "exampleTrans": {
        "zh-TW": "非常好吃，謝謝款待！",
        "en": "It was very delicious. Thank you for the meal!",
        "es": "Estuvo riquísimo. ¡Muchas gracias por la comida!",
        "nl": "Het was heel lekker. Bedankt voor de maaltijd!"
      }
    },
    {
      "id": "ja_006",
      "target": "大丈夫",
      "romaji": "daijoubu",
      "meaning": {
        "zh-TW": "沒關係／沒問題／不用了",
        "en": "okay / all right / no thanks",
        "es": "está bien / no hay problema / no, gracias",
        "nl": "oké / geen probleem / nee, bedankt"
      },
      "pos": "adj-na",
      "category": "expressions",
      "level": "A1",
      "pron": "だいじょうぶ · da-i-jou-bu",
      "warning": {
        "zh-TW": "漢字假朋友！在日語中不是「丈夫」或「男子漢」，而是「沒問題／還好」，在超商被問要不要袋子時說「大丈夫です」意為「不用了」。",
        "en": "Kanji false friend for Chinese speakers! Means 'okay/fine' or a polite 'no thanks' (e.g., declining a shopping bag), never 'husband'.",
        "es": "¡Falso amigo de kanji! Significa «está bien» o un «no, gracias» educado (como rechazar una bolsa en el konbini), no «esposo».",
        "nl": "Kanji-valkuil! Betekent 'het gaat wel / oké' of beleefd 'nee bedankt' (bijv. voor een tasje), nooit 'echtgenoot'."
      },
      "exampleTarget": "レジ袋は大丈夫です。エコバッグがあります。",
      "exampleTrans": {
        "zh-TW": "購物袋不用了，我有帶環保袋。",
        "en": "No plastic bag needed, thanks. I have a reusable bag.",
        "es": "No necesito bolsa, gracias. Traigo mi bolsa reutilizable.",
        "nl": "Een tasje hoeft niet, bedankt. Ik heb een eigen tas bij me."
      }
    },
    {
      "id": "ja_007",
      "target": "駅",
      "romaji": "eki",
      "meaning": {
        "zh-TW": "車站",
        "en": "train station",
        "es": "estación de tren",
        "nl": "treinstation"
      },
      "pos": "noun",
      "category": "travel",
      "level": "A1",
      "pron": "えき · e-ki",
      "warning": null,
      "exampleTarget": "新宿駅の東口で待ち合わせしましょう。",
      "exampleTrans": {
        "zh-TW": "我們在新宿車站的東口集合吧。",
        "en": "Let's meet at the East Exit of Shinjuku Station.",
        "es": "Quedemos en la salida este de la estación de Shinjuku.",
        "nl": "Laten we afspreken bij de oostuitgang van station Shinjuku."
      }
    },
    {
      "id": "ja_008",
      "target": "電車",
      "romaji": "densha",
      "meaning": {
        "zh-TW": "電車／火車",
        "en": "train (electric train)",
        "es": "tren (eléctrico)",
        "nl": "trein (elektrische trein)"
      },
      "pos": "noun",
      "category": "travel",
      "level": "A1",
      "pron": "でんしゃ · de-n-sha",
      "warning": null,
      "exampleTarget": "毎朝、電車で職場に通っています。",
      "exampleTrans": {
        "zh-TW": "我每天早上搭電車去上班。",
        "en": "I commute to work by train every morning.",
        "es": "Voy al trabajo en tren todas las mañanas.",
        "nl": "Ik reis elke ochtend met de trein naar mijn werk."
      }
    },
    {
      "id": "ja_009",
      "target": "切符",
      "romaji": "kippu",
      "meaning": {
        "zh-TW": "車票",
        "en": "ticket (train or bus)",
        "es": "billete / boleto (tren o autobús)",
        "nl": "treinkaartje / vervoerbewijs"
      },
      "pos": "noun",
      "category": "travel",
      "level": "A1",
      "pron": "きっぷ · ki-ppu",
      "warning": null,
      "exampleTarget": "券売機で京都までの切符を買いました。",
      "exampleTrans": {
        "zh-TW": "我在售票機買了去京都的車票。",
        "en": "I bought a ticket to Kyoto at the ticket machine.",
        "es": "Compré un billete a Kioto en la máquina expendedora.",
        "nl": "Ik heb een kaartje naar Kyoto bij de automaat gekocht."
      }
    },
    {
      "id": "ja_010",
      "target": "コンビニ",
      "romaji": "konbini",
      "meaning": {
        "zh-TW": "便利商店／超商",
        "en": "convenience store",
        "es": "tienda de conveniencia",
        "nl": "buurtsuper / gemakswinkel (24/7)"
      },
      "pos": "noun",
      "category": "daily",
      "level": "A1",
      "pron": "ko-n-bi-ni",
      "warning": null,
      "exampleTarget": "家の近くのコンビニで電気代を払えます。",
      "exampleTrans": {
        "zh-TW": "在我家附近的便利商店就能繳電費。",
        "en": "You can pay electricity bills at the convenience store near my house.",
        "es": "Puedes pagar la factura de la luz en el konbini cerca de mi casa.",
        "nl": "Bij de konbini bij mij in de buurt kun je de elektriciteitsrekening betalen."
      }
    },
    {
      "id": "ja_011",
      "target": "お弁当",
      "romaji": "obentou",
      "meaning": {
        "zh-TW": "便當／餐盒",
        "en": "bento / boxed lunch",
        "es": "bento / comida para llevar en caja",
        "nl": "bento / lunchbox"
      },
      "pos": "noun",
      "category": "food",
      "level": "A1",
      "pron": "おべんとう · o-be-n-tou",
      "warning": null,
      "exampleTarget": "すみません、このお弁当を温めてください。",
      "exampleTrans": {
        "zh-TW": "不好意思，請幫我把這個便當加熱。",
        "en": "Excuse me, could you please heat up this bento?",
        "es": "Disculpe, ¿podría calentar este bento, por favor?",
        "nl": "Pardon, zou u deze bento kunnen opwarmen alstublieft?"
      }
    },
    {
      "id": "ja_012",
      "target": "お会計",
      "romaji": "okaikei",
      "meaning": {
        "zh-TW": "結帳／帳單",
        "en": "the bill / check (at a restaurant)",
        "es": "la cuenta (en un restaurante)",
        "nl": "de rekening (in een restaurant)"
      },
      "pos": "noun",
      "category": "food",
      "level": "A1",
      "pron": "おかいけい · o-ka-i-ke-i",
      "warning": {
        "zh-TW": "日本文化小提醒：日本餐廳不收小費，且大多是在出口櫃檯結帳，而非在座位上付錢（少數居酒屋例外）。",
        "en": "Japan etiquette tip: There is no tipping in Japan, and you usually bring your bill slip to the register near the exit rather than paying at the table.",
        "es": "Consejo cultural: en Japón no se deja propina y normalmente se paga en la caja cerca de la salida, no en la mesa.",
        "nl": "Japanse etiquette: fooien geven is niet gebruikelijk en je rekent meestal af bij de kassa bij de uitgang, niet aan tafel."
      },
      "exampleTarget": "すみません、お会計をお願いします。",
      "exampleTrans": {
        "zh-TW": "不好意思，麻煩結帳。",
        "en": "Excuse me, check please.",
        "es": "Disculpe, la cuenta por favor.",
        "nl": "Pardon, mogen wij afrekenen alstublieft?"
      }
    },
    {
      "id": "ja_013",
      "target": "現金",
      "romaji": "genkin",
      "meaning": {
        "zh-TW": "現金",
        "en": "cash",
        "es": "dinero en efectivo",
        "nl": "contant geld"
      },
      "pos": "noun",
      "category": "daily",
      "level": "A1",
      "pron": "げんきん · ge-n-ki-n",
      "warning": null,
      "exampleTarget": "このラーメン屋は現金のみです。",
      "exampleTrans": {
        "zh-TW": "這家拉麵店只收現金。",
        "en": "This ramen shop is cash only.",
        "es": "Esta tienda de ramen solo acepta efectivo.",
        "nl": "Deze ramenzaak accepteert alleen contant geld."
      }
    },
    {
      "id": "ja_014",
      "target": "部屋",
      "romaji": "heya",
      "meaning": {
        "zh-TW": "房間",
        "en": "room",
        "es": "habitación / cuarto",
        "nl": "kamer"
      },
      "pos": "noun",
      "category": "housing",
      "level": "A1",
      "pron": "へや · he-ya",
      "warning": null,
      "exampleTarget": "日当たりのいい部屋を探しています。",
      "exampleTrans": {
        "zh-TW": "我正在找採光好的房間。",
        "en": "I am looking for a room with good sunlight.",
        "es": "Estoy buscando una habitación con buena luz natural.",
        "nl": "Ik zoek een kamer met veel daglicht."
      }
    },
    {
      "id": "ja_015",
      "target": "鍵",
      "romaji": "kagi",
      "meaning": {
        "zh-TW": "鑰匙／鎖",
        "en": "key / lock",
        "es": "llave / cerradura",
        "nl": "sleutel / slot"
      },
      "pos": "noun",
      "category": "housing",
      "level": "A1",
      "pron": "かぎ · ka-gi",
      "warning": null,
      "exampleTarget": "出かける前に玄関の鍵を閉めましたか。",
      "exampleTrans": {
        "zh-TW": "出門前你有鎖玄關的大門嗎？",
        "en": "Did you lock the front door before leaving?",
        "es": "¿Cerraste con llave la puerta principal antes de salir?",
        "nl": "Heb je de voordeur op slot gedaan voordat je wegging?"
      }
    },
    {
      "id": "ja_016",
      "target": "アルバイト",
      "romaji": "arubaito",
      "meaning": {
        "zh-TW": "打工／兼職（常簡稱バイト）",
        "en": "part-time job (often shortened to baito)",
        "es": "trabajo a tiempo parcial (abreviado baito)",
        "nl": "bijbaan / parttimebaan (vaak afgekort tot baito)"
      },
      "pos": "noun",
      "category": "work",
      "level": "A1",
      "pron": "a-ru-ba-i-to",
      "warning": null,
      "exampleTarget": "カフェで週に三回アルバイトをしています。",
      "exampleTrans": {
        "zh-TW": "我每週在咖啡廳打工三次。",
        "en": "I work part-time at a cafe three times a week.",
        "es": "Trabajo a tiempo parcial en una cafetería tres veces por semana.",
        "nl": "Ik werk drie keer per week als bijbaan in een café."
      }
    },
    {
      "id": "ja_017",
      "target": "行く",
      "romaji": "iku",
      "meaning": {
        "zh-TW": "去／前往",
        "en": "to go",
        "es": "ir",
        "nl": "gaan"
      },
      "pos": "verb-u",
      "category": "verbs",
      "level": "A1",
      "pron": "いく · i-ku",
      "warning": null,
      "exampleTarget": "週末に友達と温泉へ行きます。",
      "exampleTrans": {
        "zh-TW": "週末我要和朋友去泡溫泉。",
        "en": "I am going to a hot spring with friends this weekend.",
        "es": "Este fin de semana voy a unas aguas termales con amigos.",
        "nl": "Dit weekend ga ik met vrienden naar een warmwaterbron."
      }
    },
    {
      "id": "ja_018",
      "target": "食べる",
      "romaji": "taberu",
      "meaning": {
        "zh-TW": "吃",
        "en": "to eat",
        "es": "comer",
        "nl": "eten"
      },
      "pos": "verb-ru",
      "category": "verbs",
      "level": "A1",
      "pron": "たべる · ta-be-ru",
      "warning": null,
      "exampleTarget": "仕事の後で一緒に夕飯を食べませんか。",
      "exampleTrans": {
        "zh-TW": "下班後要不要一起吃晚餐？",
        "en": "Would you like to eat dinner together after work?",
        "es": "¿Te gustaría cenar juntos después del trabajo?",
        "nl": "Zullen we na het werk samen avondeten?"
      }
    },
    {
      "id": "ja_019",
      "target": "買う",
      "romaji": "kau",
      "meaning": {
        "zh-TW": "買／購買",
        "en": "to buy",
        "es": "comprar",
        "nl": "kopen"
      },
      "pos": "verb-u",
      "category": "verbs",
      "level": "A1",
      "pron": "かう · ka-u",
      "warning": null,
      "exampleTarget": "スーパーで安い野菜と卵を買いました。",
      "exampleTrans": {
        "zh-TW": "我在超市買了便宜的蔬菜和雞蛋。",
        "en": "I bought cheap vegetables and eggs at the supermarket.",
        "es": "Compré verduras baratas y huevos en el supermercado.",
        "nl": "Ik heb goedkope groenten en eieren in de supermarkt gekocht."
      }
    },
    {
      "id": "ja_020",
      "target": "見る",
      "romaji": "miru",
      "meaning": {
        "zh-TW": "看／觀看",
        "en": "to see / look / watch",
        "es": "ver / mirar",
        "nl": "zien / kijken"
      },
      "pos": "verb-ru",
      "category": "verbs",
      "level": "A1",
      "pron": "みる · mi-ru",
      "warning": null,
      "exampleTarget": "スマホの地図を見ながら駅まで歩きました。",
      "exampleTrans": {
        "zh-TW": "我邊看手機地圖邊走到車站。",
        "en": "I walked to the station while looking at my phone map.",
        "es": "Caminé hasta la estación mirando el mapa en mi móvil.",
        "nl": "Ik liep naar het station terwijl ik op de kaart op mijn telefoon keek."
      }
    },
    {
      "id": "ja_021",
      "target": "高い",
      "romaji": "takai",
      "meaning": {
        "zh-TW": "貴的／高的",
        "en": "expensive / tall / high",
        "es": "caro / alto",
        "nl": "duur / hoog"
      },
      "pos": "adj-i",
      "category": "verbs",
      "level": "A1",
      "pron": "たかい · ta-ka-i",
      "warning": null,
      "exampleTarget": "東京の中心部は家賃がとても高いです。",
      "exampleTrans": {
        "zh-TW": "東京市中心的房租非常貴。",
        "en": "Rent in central Tokyo is very expensive.",
        "es": "El alquiler en el centro de Tokio es muy caro.",
        "nl": "De huur in het centrum van Tokio is erg hoog."
      }
    },
    {
      "id": "ja_022",
      "target": "安い",
      "romaji": "yasui",
      "meaning": {
        "zh-TW": "便宜的",
        "en": "cheap / inexpensive",
        "es": "barato / económico",
        "nl": "goedkoop / voordelig"
      },
      "pos": "adj-i",
      "category": "verbs",
      "level": "A1",
      "pron": "やすい · ya-su-i",
      "warning": null,
      "exampleTarget": "百円ショップは日用品が安くて助かります。",
      "exampleTrans": {
        "zh-TW": "百圓商店的日用品很便宜，真是幫大忙。",
        "en": "100-yen shops are a lifesaver with cheap daily goods.",
        "es": "Las tiendas de 100 yenes salvan la vida con artículos diarios baratos.",
        "nl": "100-yenwinkels zijn ideaal omdat dagelijkse spullen er goedkoop zijn."
      }
    },
    {
      "id": "ja_023",
      "target": "便利",
      "romaji": "benri",
      "meaning": {
        "zh-TW": "方便的／便利的",
        "en": "convenient / handy",
        "es": "conveniente / práctico",
        "nl": "handig / praktisch"
      },
      "pos": "adj-na",
      "category": "daily",
      "level": "A1",
      "pron": "べんり · be-n-ri",
      "warning": null,
      "exampleTarget": "Suicaがあると電車も買い物も便利です。",
      "exampleTrans": {
        "zh-TW": "有 Suica 卡的話，搭電車跟買東西都很方便。",
        "en": "With a Suica card, both trains and shopping are convenient.",
        "es": "Con una tarjeta Suica, tanto los trenes como las compras son muy cómodos.",
        "nl": "Met een Suica-kaart zijn zowel de trein als boodschappen erg handig."
      }
    },
    {
      "id": "ja_024",
      "target": "は",
      "romaji": "wa",
      "meaning": {
        "zh-TW": "主題助詞（寫作は，讀作 wa）",
        "en": "topic marker particle (written は, pronounced wa)",
        "es": "partícula de tema (se escribe は, se pronuncia wa)",
        "nl": "onderwerppartikel (geschreven は, uitgesproken als wa)"
      },
      "pos": "particle",
      "category": "expressions",
      "level": "A1",
      "pron": "wa",
      "warning": null,
      "exampleTarget": "私はワーキングホリデーで日本に来ました。",
      "exampleTrans": {
        "zh-TW": "我是透過打工度假來日本的。",
        "en": "I came to Japan on a Working Holiday.",
        "es": "Vine a Japón con un visado de Working Holiday.",
        "nl": "Ik ben met een Working Holiday-visum naar Japan gekomen."
      }
    },
    {
      "id": "ja_025",
      "target": "で",
      "romaji": "de",
      "meaning": {
        "zh-TW": "在（動作地點）／用（交通工具或手段）",
        "en": "at (location of action) / by (means or transport)",
        "es": "en (lugar de acción) / en o con (medio)",
        "nl": "in/bij (plaats van handeling) / met (vervoer of middel)"
      },
      "pos": "particle",
      "category": "expressions",
      "level": "A1",
      "pron": "de",
      "warning": null,
      "exampleTarget": "カードで払ってもいいですか。",
      "exampleTrans": {
        "zh-TW": "請問可以刷卡付款嗎？",
        "en": "May I pay by card?",
        "es": "¿Puedo pagar con tarjeta?",
        "nl": "Mag ik met de pinpas of creditcard betalen?"
      }
    },
    {
      "id": "ja_026",
      "target": "お疲れ様です",
      "romaji": "otsukaresama desu",
      "meaning": {
        "zh-TW": "辛苦了（職場問候與下班道別）",
        "en": "good work / thank you for your hard work",
        "es": "buen trabajo / gracias por tu esfuerzo",
        "nl": "goed gewerkt / bedankt voor je inzet"
      },
      "pos": "phrase",
      "category": "work",
      "level": "A2",
      "pron": "おつかれさまです · o-tsu-ka-re-sa-ma de-su",
      "warning": {
        "zh-TW": "日本職場必備萬用語！不論上班打卡見到同事、在走廊擦身而過，還是下班道別，都會說「辛苦了」，並不是真的覺得對方很累。",
        "en": "Essential Japanese workplace greeting! Used when arriving for a shift, passing coworkers in the hall, and leaving—not just when someone looks tired.",
        "es": "¡Saludo laboral imprescindible en Japón! Se dice al llegar al turno, al cruzarte con colegas y al salir, aunque nadie esté cansado.",
        "nl": "Onmisbare groet op de Japanse werkvloer! Je zegt het bij binnenkomst, op de gang én bij vertrek, niet alleen als iemand moe is."
      },
      "exampleTarget": "お疲れ様です！今日のシフトは五時までです。",
      "exampleTrans": {
        "zh-TW": "大家辛苦了！我今天的班到五點。",
        "en": "Good work everyone! My shift today is until five.",
        "es": "¡Buen trabajo a todos! Mi turno de hoy es hasta las cinco.",
        "nl": "Goed gewerkt allemaal! Mijn dienst vandaag duurt tot vijf uur."
      }
    },
    {
      "id": "ja_027",
      "target": "いらっしゃいませ",
      "romaji": "irasshaimase",
      "meaning": {
        "zh-TW": "歡迎光臨（店員對客人說）",
        "en": "welcome (said by shop or restaurant staff)",
        "es": "bienvenido (dicho por el personal de tiendas)",
        "nl": "welkom (gezegd door winkel- of horecapersoneel)"
      },
      "pos": "phrase",
      "category": "greetings",
      "level": "A2",
      "pron": "i-ra-ssha-i-ma-se",
      "warning": {
        "zh-TW": "禮儀提醒：這是店員單向迎接客人的用語，身為客人不需要回說一樣的話，微笑點頭或直接逛即可。",
        "en": "Etiquette tip: Customers do NOT say this back! Just give a light nod or carry on browsing—unless you are working a baito behind the counter.",
        "es": "Consejo de etiqueta: como cliente NO debes responder repitiendo la frase; basta con asentir ligeramente o seguir mirando.",
        "nl": "Etiquettetip: als klant zeg je dit NIET terug! Even vriendelijk knikken of gewoon doorlopen is helemaal prima."
      },
      "exampleTarget": "いらっしゃいませ！何名様でしょうか。",
      "exampleTrans": {
        "zh-TW": "歡迎光臨！請問幾位呢？",
        "en": "Welcome! How many people in your party?",
        "es": "¡Bienvenido! ¿Cuántas personas son?",
        "nl": "Welkom! Met hoeveel personen bent u?"
      }
    },
    {
      "id": "ja_028",
      "target": "居酒屋",
      "romaji": "izakaya",
      "meaning": {
        "zh-TW": "居酒屋",
        "en": "Japanese casual pub / tavern",
        "es": "taberna japonesa informal",
        "nl": "Japanse eetcafé / pub"
      },
      "pos": "noun",
      "category": "food",
      "level": "A2",
      "pron": "いざかや · i-za-ka-ya",
      "warning": null,
      "exampleTarget": "バイトの仲間と駅前の居酒屋で乾杯しました。",
      "exampleTrans": {
        "zh-TW": "我和打工夥伴在車站前的居酒屋乾杯慶祝。",
        "en": "I had drinks with my baito coworkers at an izakaya in front of the station.",
        "es": "Brindé con mis compañeros del baito en una izakaya frente a la estación.",
        "nl": "Ik heb met collega's van mijn bijbaan geproost in een izakaya voor het station."
      }
    },
    {
      "id": "ja_029",
      "target": "お通し",
      "romaji": "otooshi",
      "meaning": {
        "zh-TW": "居酒屋小菜（兼作座位費）",
        "en": "small appetizer / table charge at an izakaya",
        "es": "aperitivo inicial obligatorio (cargo de mesa en izakaya)",
        "nl": "klein voorgerechtje / tafeltoeslag in een izakaya"
      },
      "pos": "noun",
      "category": "food",
      "level": "A2",
      "pron": "おとおし · o-too-shi",
      "warning": {
        "zh-TW": "文化陷阱！居酒屋入座後會自動送上這道小菜，每人約 300 至 500 日圓，等同座位費，通常無法退掉。",
        "en": "Cultural trap! Served automatically when you sit down at an izakaya (about 300-500 yen per person); it functions as a cover charge and is rarely optional.",
        "es": "¡Trampa cultural! Se sirve automáticamente al sentarse en una izakaya (300-500 yenes por persona) como cargo de mesa y normalmente no se puede rechazar.",
        "nl": "Culturele valkuil! Dit wordt automatisch geserveerd in een izakaya (ca. 300-500 yen p.p.) als tafeltoeslag en kun je meestal niet weigeren."
      },
      "exampleTarget": "この居酒屋のお通しは枝豆と冷奴でした。",
      "exampleTrans": {
        "zh-TW": "這家居酒屋的開胃小菜是毛豆和涼拌豆腐。",
        "en": "The otooshi at this izakaya was edamame and chilled tofu.",
        "es": "El otooshi de esta izakaya era edamame y tofu frío.",
        "nl": "De otooshi in deze izakaya bestond uit edamame en koude tofu."
      }
    },
    {
      "id": "ja_030",
      "target": "飲み放題",
      "romaji": "nomihoudai",
      "meaning": {
        "zh-TW": "飲料／酒類喝到飽方案",
        "en": "all-you-can-drink plan",
        "es": "barra libre / bebida ilimitada por tiempo limitado",
        "nl": "onbeperkt drinken (arrangement)"
      },
      "pos": "noun",
      "category": "food",
      "level": "A2",
      "pron": "のみほうだい · no-mi-hou-da-i",
      "warning": null,
      "exampleTarget": "二時間の飲み放題コースを予約しました。",
      "exampleTrans": {
        "zh-TW": "我們預約了兩小時的喝到飽方案。",
        "en": "We reserved a two-hour all-you-can-drink course.",
        "es": "Reservamos un menú con dos horas de barra libre.",
        "nl": "We hebben een twee uur durend onbeperkt-drinkenarrangement gereserveerd."
      }
    },
    {
      "id": "ja_031",
      "target": "持ち帰り",
      "romaji": "mochikaeri",
      "meaning": {
        "zh-TW": "外帶",
        "en": "takeout / takeaway",
        "es": "para llevar",
        "nl": "afhalen / om mee te nemen"
      },
      "pos": "noun",
      "category": "food",
      "level": "A2",
      "pron": "もちかえり · mo-chi-ka-e-ri",
      "warning": null,
      "exampleTarget": "店内でお召し上がりですか、持ち帰りですか。",
      "exampleTrans": {
        "zh-TW": "請問您要內用還是外帶？",
        "en": "Will you be dining in or getting takeout?",
        "es": "¿Para tomar aquí o para llevar?",
        "nl": "Wilt u het hier opeten of meenemen?"
      }
    },
    {
      "id": "ja_032",
      "target": "乗り換え",
      "romaji": "norikae",
      "meaning": {
        "zh-TW": "轉乘／換車",
        "en": "train or bus transfer",
        "es": "transbordo (tren o autobús)",
        "nl": "overstap (trein of bus)"
      },
      "pos": "noun",
      "category": "travel",
      "level": "A2",
      "pron": "のりかえ · no-ri-ka-e",
      "warning": null,
      "exampleTarget": "渋谷で山手線に乗り換えなければなりません。",
      "exampleTrans": {
        "zh-TW": "我必須在澀谷轉乘山手線。",
        "en": "I have to transfer to the Yamanote Line at Shibuya.",
        "es": "Tengo que hacer transbordo a la línea Yamanote en Shibuya.",
        "nl": "Ik moet op Shibuya overstappen op de Yamanote-lijn."
      }
    },
    {
      "id": "ja_033",
      "target": "改札",
      "romaji": "kaisatsu",
      "meaning": {
        "zh-TW": "檢票口／驗票閘門",
        "en": "ticket gate",
        "es": "puerta de billetes / torniquete",
        "nl": "toegangspoortje (station)"
      },
      "pos": "noun",
      "category": "travel",
      "level": "A2",
      "pron": "かいさつ · ka-i-sa-tsu",
      "warning": null,
      "exampleTarget": "Suicaを改札にタッチして通ります。",
      "exampleTrans": {
        "zh-TW": "把 Suica 卡輕觸驗票閘門即可通過。",
        "en": "Tap your Suica on the ticket gate to pass through.",
        "es": "Acerca tu tarjeta Suica al torniquete para pasar.",
        "nl": "Houd je Suica tegen het toegangspoortje om door te lopen."
      }
    },
    {
      "id": "ja_034",
      "target": "終電",
      "romaji": "shuuden",
      "meaning": {
        "zh-TW": "末班車",
        "en": "last train of the night",
        "es": "último tren de la noche",
        "nl": "laatste trein van de nacht"
      },
      "pos": "noun",
      "category": "travel",
      "level": "A2",
      "pron": "しゅうでん · shuu-de-n",
      "warning": {
        "zh-TW": "日本交通提醒：日本電車並非 24 小時營運，通常午夜 12 點左右就是末班車；錯過只能搭昂貴計程車或待在網咖到清晨 5 點！",
        "en": "Japan transit tip: Trains do NOT run 24/7—most last trains leave around midnight! Missing it means an expensive taxi or waiting at an internet cafe until ~5 AM.",
        "es": "Aviso de transporte: los trenes en Japón no funcionan 24 horas; el último suele salir hacia medianoche. Si lo pierdes, toca taxi caro o esperar hasta las 5:00.",
        "nl": "OV-tip in Japan: treinen rijden niet 24/7; de laatste trein vertrekt rond middernacht! Mis je hem, dan wacht een dure taxi of een internetcafé tot 5 uur."
      },
      "exampleTarget": "そろそろ終電の時間なので、先に帰ります。",
      "exampleTrans": {
        "zh-TW": "差不多是末班車時間了，我先回家囉。",
        "en": "It's almost time for the last train, so I'm heading home first.",
        "es": "Ya casi es la hora del último tren, así que me vuelvo ya a casa.",
        "nl": "Het is bijna tijd voor de laatste trein, dus ik ga alvast naar huis."
      }
    },
    {
      "id": "ja_035",
      "target": "チャージ",
      "romaji": "chaaji",
      "meaning": {
        "zh-TW": "儲值／加值（IC 卡）",
        "en": "topping up / reloading an IC card",
        "es": "recarga (de tarjeta IC como Suica)",
        "nl": "opladen / opwaarderen (OV-kaart)"
      },
      "pos": "noun",
      "category": "travel",
      "level": "A2",
      "pron": "chaa-ji",
      "warning": null,
      "exampleTarget": "残高が足りないので、三千円チャージしました。",
      "exampleTrans": {
        "zh-TW": "因為餘額不足，我加值了三千日圓。",
        "en": "My balance was low, so I topped up 3,000 yen.",
        "es": "Como me quedaba poco saldo, recargué 3.000 yenes.",
        "nl": "Mijn saldo was te laag, dus ik heb 3.000 yen opgeladen."
      }
    },
    {
      "id": "ja_036",
      "target": "病院",
      "romaji": "byouin",
      "meaning": {
        "zh-TW": "醫院／診所",
        "en": "hospital / clinic",
        "es": "hospital / clínica",
        "nl": "ziekenhuis / kliniek"
      },
      "pos": "noun",
      "category": "daily",
      "level": "A2",
      "pron": "びょういん · byou-i-n",
      "warning": null,
      "exampleTarget": "熱が下がらないので、明日病院へ行きます。",
      "exampleTrans": {
        "zh-TW": "因為燒一直退不下來，明天要去醫院看病。",
        "en": "My fever won't go down, so I'm going to the clinic tomorrow.",
        "es": "No me baja la fiebre, así que mañana iré a la clínica.",
        "nl": "Mijn koorts zakt niet, dus morgen ga ik naar de kliniek."
      }
    },
    {
      "id": "ja_037",
      "target": "薬局",
      "romaji": "yakkyoku",
      "meaning": {
        "zh-TW": "藥局／藥妝店",
        "en": "pharmacy / drugstore",
        "es": "farmacia / droguería",
        "nl": "apotheek / drogisterij"
      },
      "pos": "noun",
      "category": "daily",
      "level": "A2",
      "pron": "やっきょく · ya-kkyo-ku",
      "warning": null,
      "exampleTarget": "処方箋を持って近くの薬局で薬をもらいました。",
      "exampleTrans": {
        "zh-TW": "我拿著處方箋到附近的藥局領了藥。",
        "en": "I took my prescription to a nearby pharmacy to get my medicine.",
        "es": "Llevé la receta a una farmacia cercana para recoger mi medicina.",
        "nl": "Ik heb met mijn recept bij een apotheek in de buurt mijn medicijnen gehaald."
      }
    },
    {
      "id": "ja_038",
      "target": "ゴミ出し",
      "romaji": "gomidashi",
      "meaning": {
        "zh-TW": "倒垃圾",
        "en": "taking out the trash",
        "es": "sacar la basura",
        "nl": "vuilnis buitenzetten"
      },
      "pos": "noun",
      "category": "housing",
      "level": "A2",
      "pron": "ごみだし · go-mi-da-shi",
      "warning": {
        "zh-TW": "日本租屋必看！垃圾必須嚴格分類（可燃、不可燃、資源回收）並依規定日期在早上 8 點前丟出，否則會被貼紅單拒收。",
        "en": "Strict housing rule in Japan! Trash must be sorted (burnable, non-burnable, recyclables) and placed out before ~8 AM on assigned days, or it gets left behind.",
        "es": "¡Regla estricta en Japón! Hay que separar la basura y sacarla antes de las 8:00 en los días asignados, o te la dejan con una etiqueta de aviso.",
        "nl": "Strenge huisregel in Japan! Afval moet zorgvuldig gescheiden worden en vóór ca. 8:00 uur op de juiste dag buiten staan, anders blijft het staan."
      },
      "exampleTarget": "燃えるゴミ出しは火曜日と金曜日の朝です。",
      "exampleTrans": {
        "zh-TW": "可燃垃圾的清運時間是星期二和星期五早上。",
        "en": "Burnable trash collection is on Tuesday and Friday mornings.",
        "es": "La basura orgánica/combustible se saca los martes y viernes por la mañana.",
        "nl": "Brandbaar afval wordt op dinsdag- en vrijdagochtend opgehaald."
      }
    },
    {
      "id": "ja_039",
      "target": "家賃",
      "romaji": "yachin",
      "meaning": {
        "zh-TW": "房租",
        "en": "monthly rent",
        "es": "alquiler mensual",
        "nl": "maandelijkse huur"
      },
      "pos": "noun",
      "category": "housing",
      "level": "A2",
      "pron": "やちん · ya-chi-n",
      "warning": null,
      "exampleTarget": "この部屋の管理費込みの家賃は七万円です。",
      "exampleTrans": {
        "zh-TW": "這間房含管理費的月租是七萬日圓。",
        "en": "The rent for this room including management fees is 70,000 yen.",
        "es": "El alquiler de esta habitación con gastos de gestión incluidos es de 70.000 yenes.",
        "nl": "De huur van deze kamer inclusief servicekosten is 70.000 yen."
      }
    },
    {
      "id": "ja_040",
      "target": "シェアハウス",
      "romaji": "sheahausu",
      "meaning": {
        "zh-TW": "合租公寓／共生公寓",
        "en": "sharehouse / shared house",
        "es": "casa compartida / piso compartido",
        "nl": "sharehouse / gedeeld huis"
      },
      "pos": "noun",
      "category": "housing",
      "level": "A2",
      "pron": "she-a-ha-u-su",
      "warning": null,
      "exampleTarget": "家具付きのシェアハウスは初期費用が安いです。",
      "exampleTrans": {
        "zh-TW": "附家具的合租公寓初期費用比較便宜。",
        "en": "Furnished sharehouses have lower upfront move-in costs.",
        "es": "Las casas compartidas amuebladas tienen costes iniciales más bajos.",
        "nl": "Gemeubileerde sharehouses hebben veel lagere opstartkosten."
      }
    },
    {
      "id": "ja_041",
      "target": "シフト",
      "romaji": "shifuto",
      "meaning": {
        "zh-TW": "排班／班表",
        "en": "work shift / shift schedule",
        "es": "turno de trabajo / horario",
        "nl": "werkdienst / rooster"
      },
      "pos": "noun",
      "category": "work",
      "level": "A2",
      "pron": "shi-fu-to",
      "warning": null,
      "exampleTarget": "来月のシフト希望をLINEで提出しました。",
      "exampleTrans": {
        "zh-TW": "我已經透過 LINE 提交了下個月的希望排班表。",
        "en": "I submitted my preferred shifts for next month via LINE.",
        "es": "Envié mi disponibilidad de turnos para el próximo mes por LINE.",
        "nl": "Ik heb mijn voorkeursdiensten voor volgende maand via LINE ingediend."
      }
    },
    {
      "id": "ja_042",
      "target": "時給",
      "romaji": "jikyuu",
      "meaning": {
        "zh-TW": "時薪",
        "en": "hourly wage",
        "es": "salario por hora",
        "nl": "uurloon"
      },
      "pos": "noun",
      "category": "work",
      "level": "A2",
      "pron": "じきゅう · ji-kyuu",
      "warning": null,
      "exampleTarget": "深夜バイトは時給が二十五パーセント上がります。",
      "exampleTrans": {
        "zh-TW": "深夜時段打工的時薪會加給百分之二十五。",
        "en": "Late-night part-time shifts pay 25 percent higher hourly wages.",
        "es": "Los turnos nocturnos aumentan el salario por hora en un 25 por ciento.",
        "nl": "Nachtdiensten bij een bijbaan betalen 25 procent meer uurloon."
      }
    },
    {
      "id": "ja_043",
      "target": "店長",
      "romaji": "tenchou",
      "meaning": {
        "zh-TW": "店長",
        "en": "store / shop manager",
        "es": "gerente / encargado de tienda",
        "nl": "bedrijfsleider / winkelmanager"
      },
      "pos": "noun",
      "category": "work",
      "level": "A2",
      "pron": "てんちょう · te-n-chou",
      "warning": null,
      "exampleTarget": "店長に休みの相談をしてもいいですか。",
      "exampleTrans": {
        "zh-TW": "我可以找店長商量請假的事嗎？",
        "en": "May I talk to the store manager about taking time off?",
        "es": "¿Puedo hablar con el encargado sobre pedir un día libre?",
        "nl": "Mag ik met de bedrijfsleider overleggen over een vrije dag?"
      }
    },
    {
      "id": "ja_044",
      "target": "勉強",
      "romaji": "benkyou",
      "meaning": {
        "zh-TW": "學習／用功讀書",
        "en": "study / learning",
        "es": "estudio / aprendizaje",
        "nl": "studie / leren"
      },
      "pos": "noun",
      "category": "expressions",
      "level": "A2",
      "pron": "べんきょう · be-n-kyou",
      "warning": {
        "zh-TW": "漢字假朋友！在日語中絕不是「勉強／不情願」，而是「學習／讀書」；在大阪商店街裡說「勉強します」甚至是指「算你便宜一點」！",
        "en": "Kanji false friend! Means 'studying' (never 'reluctant' as in Chinese). In Osaka markets, 'benkyou shimasu' even means 'I'll give you a discount!'",
        "es": "¡Falso amigo de kanji! Significa «estudiar» (no «forzado»). En los mercados de Osaka incluso se usa para pedir o dar un descuento.",
        "nl": "Kanji-valkuil! Betekent 'studeren' (niet 'met tegenzin' zoals in het Chinees). Op markten in Osaka betekent het zelfs 'korting geven'!"
      },
      "exampleTarget": "毎日三十分、日本語の単語を勉強しています。",
      "exampleTrans": {
        "zh-TW": "我每天花三十分鐘學習日語單字。",
        "en": "I study Japanese vocabulary for thirty minutes every day.",
        "es": "Estudio vocabulario japonés durante treinta minutos cada día.",
        "nl": "Ik leer elke dag dertig minuten Japanse woordjes."
      }
    },
    {
      "id": "ja_045",
      "target": "手紙",
      "romaji": "tegami",
      "meaning": {
        "zh-TW": "信件／書信",
        "en": "letter (written mail)",
        "es": "carta (correo escrito)",
        "nl": "brief (post)"
      },
      "pos": "noun",
      "category": "daily",
      "level": "A2",
      "pron": "てがみ · te-ga-mi",
      "warning": {
        "zh-TW": "經典漢字假朋友！指「書信」，絕對不是衛生紙（衛生紙在日語是 toiretto peepaa）。",
        "en": "Famous kanji false friend! Means a handwritten letter—NOT toilet paper (toilet paper is toiretto peepaa).",
        "es": "¡Famoso falso amigo de kanji! Significa carta escrita, NO papel higiénico (que es toiretto peepaa).",
        "nl": "Bekende kanji-valkuil! Betekent een geschreven brief, NIET toiletpapier (dat is toiretto peepaa)."
      },
      "exampleTarget": "区役所から大事な手紙がポストに届きました。",
      "exampleTrans": {
        "zh-TW": "區公所寄來的重要信件送到信箱了。",
        "en": "An important letter from the ward office arrived in my mailbox.",
        "es": "Llegó una carta importante de la oficina municipal a mi buzón.",
        "nl": "Er is een belangrijke brief van de gemeente in mijn brievenbus bezorgd."
      }
    },
    {
      "id": "ja_046",
      "target": "丈夫",
      "romaji": "joubu",
      "meaning": {
        "zh-TW": "堅固的／耐用的／健康的",
        "en": "sturdy / durable / healthy",
        "es": "resistente / duradero / sano",
        "nl": "stevig / duurzaam / gezond"
      },
      "pos": "adj-na",
      "category": "expressions",
      "level": "A2",
      "pron": "じょうぶ · jou-bu",
      "warning": {
        "zh-TW": "漢字假朋友！意思是「堅固／耐用／身體強健」，不是「先生／丈夫」（先生在日語中是「夫」或「主人」）。",
        "en": "Kanji false friend! Means sturdy, durable, or physically strong—NOT husband (husband is otto or shujin).",
        "es": "¡Falso amigo de kanji! Significa resistente, sólido o saludable, NO esposo (esposo es otto o shujin).",
        "nl": "Kanji-valkuil! Betekent stevig, duurzaam of sterk/gezond, NIET echtgenoot (dat is otto of shujin)."
      },
      "exampleTarget": "このスーツケースは軽くてとても丈夫です。",
      "exampleTrans": {
        "zh-TW": "這個行李箱既輕巧又非常堅固耐用。",
        "en": "This suitcase is lightweight and very sturdy.",
        "es": "Esta maleta es ligera y muy resistente.",
        "nl": "Deze koffer is licht en ontzettend stevig."
      }
    },
    {
      "id": "ja_047",
      "target": "探す",
      "romaji": "sagasu",
      "meaning": {
        "zh-TW": "尋找／找尋",
        "en": "to search / look for",
        "es": "buscar",
        "nl": "zoeken"
      },
      "pos": "verb-u",
      "category": "verbs",
      "level": "A2",
      "pron": "さがす · sa-ga-su",
      "warning": null,
      "exampleTarget": "英語が活かせるアルバイトを探しています。",
      "exampleTrans": {
        "zh-TW": "我正在找能發揮英語能力的打工。",
        "en": "I am looking for a part-time job where I can use English.",
        "es": "Estoy buscando un trabajo parcial donde pueda aprovechar el inglés.",
        "nl": "Ik zoek een bijbaan waarbij ik mijn Engels kan gebruiken."
      }
    },
    {
      "id": "ja_048",
      "target": "借りる",
      "romaji": "kariru",
      "meaning": {
        "zh-TW": "借入／租借",
        "en": "to borrow / rent",
        "es": "pedir prestado / alquilar",
        "nl": "lenen / huren"
      },
      "pos": "verb-ru",
      "category": "verbs",
      "level": "A2",
      "pron": "かりる · ka-ri-ru",
      "warning": null,
      "exampleTarget": "駅前の駐輪場で自転車を借りました。",
      "exampleTrans": {
        "zh-TW": "我在車站前的單車停放處租了一輛腳踏車。",
        "en": "I rented a bicycle at the bike lot in front of the station.",
        "es": "Alquilé una bicicleta en el aparcamiento frente a la estación.",
        "nl": "Ik heb een fiets gehuurd bij de fietsenstalling voor het station."
      }
    },
    {
      "id": "ja_049",
      "target": "働く",
      "romaji": "hataraku",
      "meaning": {
        "zh-TW": "工作／勞動",
        "en": "to work",
        "es": "trabajar",
        "nl": "werken"
      },
      "pos": "verb-u",
      "category": "verbs",
      "level": "A2",
      "pron": "はたらく · ha-ta-ra-ku",
      "warning": null,
      "exampleTarget": "冬は北海道のスキー場で働きたいです。",
      "exampleTrans": {
        "zh-TW": "冬天我想去北海道的滑雪場工作。",
        "en": "In winter, I want to work at a ski resort in Hokkaido.",
        "es": "En invierno quiero trabajar en una estación de esquí en Hokkaido.",
        "nl": "In de winter wil ik in een skigebied op Hokkaido werken."
      }
    },
    {
      "id": "ja_050",
      "target": "すぐに",
      "romaji": "suguni",
      "meaning": {
        "zh-TW": "馬上／立刻",
        "en": "immediately / right away",
        "es": "enseguida / de inmediato",
        "nl": "meteen / direct"
      },
      "pos": "adv",
      "category": "verbs",
      "level": "A2",
      "pron": "su-gu-ni",
      "warning": null,
      "exampleTarget": "確認したらすぐに折り返しご連絡します。",
      "exampleTrans": {
        "zh-TW": "我確認之後馬上回電聯絡您。",
        "en": "I will contact you right back as soon as I check.",
        "es": "En cuanto lo compruebe, me pondré en contacto enseguida.",
        "nl": "Zodra ik het heb gecontroleerd, neem ik direct contact op."
      }
    },
    {
      "id": "ja_051",
      "target": "結構です",
      "romaji": "kekkou desu",
      "meaning": {
        "zh-TW": "不用了／謝謝，夠了（委婉拒絕）",
        "en": "no thank you / that's enough (polite refusal)",
        "es": "no, gracias / ya es suficiente (rechazo cortés)",
        "nl": "nee bedankt / het is goed zo (beleefde weigering)"
      },
      "pos": "phrase",
      "category": "expressions",
      "level": "B1",
      "pron": "けっこうです · ke-kkou de-su",
      "warning": {
        "zh-TW": "經典日語陷阱！雖然「結構」有「很好／不錯」的意思，但別人詢問「需要嗎？」時回答「結構です」幾乎都是「不用了，謝謝」的拒絕語氣。",
        "en": "Classic Japanese trap! Even though kekkou means 'fine/splendid', replying 'kekkou desu' to an offer almost always means 'No, thank you'—not 'Yes, great!'",
        "es": "¡Trampa clásica japonesa! Aunque kekkou significa «estupendo», responder «kekkou desu» a una oferta casi siempre significa «no, gracias».",
        "nl": "Klassieke Japanse valkuil! Hoewel kekkou 'prima' betekent, betekent 'kekkou desu' op een aanbod vrijwel altijd 'nee, bedankt'."
      },
      "exampleTarget": "レシートは結構です、ありがとうございます。",
      "exampleTrans": {
        "zh-TW": "收據不用了，謝謝您。",
        "en": "No receipt needed, thank you.",
        "es": "No necesito el recibo, gracias.",
        "nl": "Ik hoef geen bonnetje, bedankt."
      }
    },
    {
      "id": "ja_052",
      "target": "よろしくお願いします",
      "romaji": "yoroshiku onegaishimasu",
      "meaning": {
        "zh-TW": "請多多指教／拜託您了／合作愉快",
        "en": "nice to meet you / please take care of this / looking forward to working together",
        "es": "mucho gusto / cuento contigo / encantado de colaborar",
        "nl": "aangenaam / alvast bedankt voor uw hulp / op een fijne samenwerking"
      },
      "pos": "phrase",
      "category": "greetings",
      "level": "B1",
      "pron": "よろしくおねがいします · yo-ro-shi-ku o-ne-ga-i-shi-ma-su",
      "warning": null,
      "exampleTarget": "今日から新しく入りました。よろしくお願いします。",
      "exampleTrans": {
        "zh-TW": "我是今天剛入職的新人，請大家多多指教。",
        "en": "I just started today. I look forward to working with you.",
        "es": "Empiezo hoy aquí. Encantado y cuento con vuestro apoyo.",
        "nl": "Ik begin vandaag als nieuw teamlid. Ik kijk uit naar onze samenwerking."
      }
    },
    {
      "id": "ja_053",
      "target": "お先に失礼します",
      "romaji": "osaki ni shitsurei shimasu",
      "meaning": {
        "zh-TW": "我先告辭了（先下班時對同事說）",
        "en": "excuse me for leaving before you",
        "es": "disculpen que me retire antes (al salir del trabajo)",
        "nl": "sorry dat ik alvast ga (afscheid na werkdienst)"
      },
      "pos": "phrase",
      "category": "work",
      "level": "B1",
      "pron": "おさきにしつれいします · o-sa-ki ni shi-tsu-re-i shi-ma-su",
      "warning": null,
      "exampleTarget": "シフトが終わりましたので、お先に失礼します。",
      "exampleTrans": {
        "zh-TW": "我的班已經結束了，先告辭囉。",
        "en": "My shift is over, so excuse me for leaving first.",
        "es": "Ya terminó mi turno, así que disculpen que me marche antes.",
        "nl": "Mijn dienst zit erop, dus ik ga alvast naar huis."
      }
    },
    {
      "id": "ja_054",
      "target": "市役所",
      "romaji": "shiyakusho",
      "meaning": {
        "zh-TW": "市政府／市政廳（東京 23 區稱區役所）",
        "en": "city hall / municipal office (kuyakusho in Tokyo wards)",
        "es": "ayuntamiento / oficina municipal",
        "nl": "gemeentehuis / stadskantoor"
      },
      "pos": "noun",
      "category": "daily",
      "level": "B1",
      "pron": "しやくしょ · shi-ya-ku-sho",
      "warning": null,
      "exampleTarget": "引っ越したら十四日以内に市役所へ行く必要があります。",
      "exampleTrans": {
        "zh-TW": "搬家後必須在十四天內前往市政府辦理登記。",
        "en": "After moving, you need to visit city hall within fourteen days.",
        "es": "Después de mudarte, debes acudir al ayuntamiento en un plazo de catorce días.",
        "nl": "Na een verhuizing moet je binnen veertien dagen naar het gemeentehuis gaan."
      }
    },
    {
      "id": "ja_055",
      "target": "住民票",
      "romaji": "juuminhyou",
      "meaning": {
        "zh-TW": "住民票（居住證明，開戶與辦手機常用）",
        "en": "residence certificate (needed for bank accounts and phone contracts)",
        "es": "certificado de empadronamiento / residencia",
        "nl": "uittreksel basisregistratie / woonplaatsbewijs"
      },
      "pos": "noun",
      "category": "daily",
      "level": "B1",
      "pron": "じゅうみんひょう · juu-mi-n-hyou",
      "warning": null,
      "exampleTarget": "銀行口座を作るために住民票を二通取りました。",
      "exampleTrans": {
        "zh-TW": "為了開立銀行帳戶，我申請了兩份住民票。",
        "en": "I obtained two copies of my residence certificate to open a bank account.",
        "es": "Saqué dos copias del certificado de residencia para abrir una cuenta bancaria.",
        "nl": "Ik heb twee kopieën van mijn woonplaatsbewijs aangevraagd om een bankrekening te openen."
      }
    },
    {
      "id": "ja_056",
      "target": "在留カード",
      "romaji": "zairyuu kaado",
      "meaning": {
        "zh-TW": "在留卡（外國居民身分證件）",
        "en": "residence card (official ID for foreign residents)",
        "es": "tarjeta de residencia (para residentes extranjeros)",
        "nl": "verblijfskaart (voor buitenlandse inwoners)"
      },
      "pos": "noun",
      "category": "daily",
      "level": "B1",
      "pron": "ざいりゅうかーど · za-i-ryuu kaa-do",
      "warning": {
        "zh-TW": "日本法規必知！外國人在日本居住必須隨時隨身攜帶在留卡正本，遇到警察盤查時若無法出示可能受罰。",
        "en": "Japanese legal requirement! Foreign residents must carry their physical Residence Card at all times and present it if asked by police.",
        "es": "¡Obligación legal en Japón! Los residentes extranjeros deben llevar siempre encima la tarjeta de residencia física y mostrarla si la policía la pide.",
        "nl": "Wettelijke verplichting in Japan! Buitenlandse inwoners moeten hun fysieke verblijfskaart altijd bij zich dragen voor politiecontroles."
      },
      "exampleTarget": "住所を登録すると在留カードの裏に記載されます。",
      "exampleTrans": {
        "zh-TW": "登記地址後，新地址會印在在留卡的背面。",
        "en": "Once you register your address, it is printed on the back of your residence card.",
        "es": "Cuando registras tu dirección, la imprimen en el reverso de la tarjeta de residencia.",
        "nl": "Zodra je je adres registreert, wordt het op de achterkant van je verblijfskaart geprint."
      }
    },
    {
      "id": "ja_057",
      "target": "保険証",
      "romaji": "hokenshou",
      "meaning": {
        "zh-TW": "健康保險證／健保卡",
        "en": "health insurance card",
        "es": "tarjeta de seguro médico",
        "nl": "zorgverzekeringspas"
      },
      "pos": "noun",
      "category": "daily",
      "level": "B1",
      "pron": "ほけんしょう · ho-ke-n-shou",
      "warning": null,
      "exampleTarget": "クリニックの受付で保険証を提示してください。",
      "exampleTrans": {
        "zh-TW": "請在診所櫃檯出示您的健保卡。",
        "en": "Please show your health insurance card at the clinic reception.",
        "es": "Por favor, muestre su tarjeta del seguro médico en la recepción de la clínica.",
        "nl": "Toon alstublieft uw zorgverzekeringspas bij de balie van de kliniek."
      }
    },
    {
      "id": "ja_058",
      "target": "口座",
      "romaji": "kouza",
      "meaning": {
        "zh-TW": "銀行帳戶",
        "en": "bank account",
        "es": "cuenta bancaria",
        "nl": "bankrekening"
      },
      "pos": "noun",
      "category": "daily",
      "level": "B1",
      "pron": "こうざ · kou-za",
      "warning": null,
      "exampleTarget": "給料の振込用にゆうちょ銀行の口座を開設しました。",
      "exampleTrans": {
        "zh-TW": "為了領薪水匯款，我開立了日本郵貯銀行的帳戶。",
        "en": "I opened a Japan Post Bank account for receiving salary deposits.",
        "es": "Abrí una cuenta en Japan Post Bank para recibir la nómina.",
        "nl": "Ik heb een rekening bij Japan Post Bank geopend om mijn salaris te ontvangen."
      }
    },
    {
      "id": "ja_059",
      "target": "定期券",
      "romaji": "teikiken",
      "meaning": {
        "zh-TW": "通勤定期票（區間內無限搭乘）",
        "en": "commuter pass (unlimited rides between two stations)",
        "es": "abono de transporte / pase mensual",
        "nl": "trajectabonnement (onbeperkt reizen tussen twee stations)"
      },
      "pos": "noun",
      "category": "travel",
      "level": "B1",
      "pron": "ていきけん · te-i-ki-ke-n",
      "warning": null,
      "exampleTarget": "モバイルSuicaで三ヶ月の定期券を購入しました。",
      "exampleTrans": {
        "zh-TW": "我用手機版 Suica 買了三個月的通勤定期票。",
        "en": "I bought a three-month commuter pass on Mobile Suica.",
        "es": "Compré un abono de tres meses en Mobile Suica.",
        "nl": "Ik heb een trajectabonnement voor drie maanden op Mobile Suica gekocht."
      }
    },
    {
      "id": "ja_060",
      "target": "遅延",
      "romaji": "chien",
      "meaning": {
        "zh-TW": "延誤／誤點（列車）",
        "en": "delay (of a train or transport)",
        "es": "retraso / demora (de trenes)",
        "nl": "vertraging (van trein of OV)"
      },
      "pos": "noun",
      "category": "travel",
      "level": "B1",
      "pron": "ちえん · chi-e-n",
      "warning": null,
      "exampleTarget": "電車の遅延証明書をもらって職場に提出しました。",
      "exampleTrans": {
        "zh-TW": "我領了電車誤點證明書並交給公司。",
        "en": "I got a train delay certificate and submitted it to my workplace.",
        "es": "Pedí un justificante de retraso del tren y lo entregué en el trabajo.",
        "nl": "Ik heb een vertragingsbewijs opgehaald en op mijn werk ingeleverd."
      }
    },
    {
      "id": "ja_061",
      "target": "各駅停車",
      "romaji": "kakueki teisha",
      "meaning": {
        "zh-TW": "各站皆停列車／普通車",
        "en": "local train (stops at every station)",
        "es": "tren local (para en todas las estaciones)",
        "nl": "stoptrein (stopt op elk station)"
      },
      "pos": "noun",
      "category": "travel",
      "level": "B1",
      "pron": "かくえきていしゃ · ka-ku-e-ki te-i-sha",
      "warning": null,
      "exampleTarget": "急行は止まらないので、各駅停車に乗ってください。",
      "exampleTrans": {
        "zh-TW": "快車不停那一站，請改搭各站皆停的普通車。",
        "en": "The express does not stop there, so please take the local train.",
        "es": "El expreso no para allí, así que toma el tren local.",
        "nl": "De sneltrein stopt daar niet, dus neem de stoptrein alstublieft."
      }
    },
    {
      "id": "ja_062",
      "target": "敷金",
      "romaji": "shikikin",
      "meaning": {
        "zh-TW": "押金（退租扣除修繕費後可退還）",
        "en": "refundable security deposit (renting)",
        "es": "fianza / depósito reembolsable (alquiler)",
        "nl": "borgsom (terugbetaalbaar bij huur)"
      },
      "pos": "noun",
      "category": "housing",
      "level": "B1",
      "pron": "しききん · shi-ki-ki-n",
      "warning": null,
      "exampleTarget": "部屋を綺麗に使えば、敷金の一部が戻ってきます。",
      "exampleTrans": {
        "zh-TW": "只要愛惜使用房間，退租時就會退回一部分押金。",
        "en": "If you keep the room clean, part of your security deposit is returned.",
        "es": "Si mantienes la habitación limpia, te devuelven parte de la fianza.",
        "nl": "Als je de kamer netjes houdt, krijg je een deel van de borg terug."
      }
    },
    {
      "id": "ja_063",
      "target": "礼金",
      "romaji": "reikin",
      "meaning": {
        "zh-TW": "禮金（給房東的不退還謝禮）",
        "en": "non-refundable key money (gift to the landlord)",
        "es": "dinero de agradecimiento no reembolsable al casero",
        "nl": "niet-terugbetaalbaar sleutelgeld voor de verhuurder"
      },
      "pos": "noun",
      "category": "housing",
      "level": "B1",
      "pron": "れいきん · re-i-ki-n",
      "warning": {
        "zh-TW": "日本租屋獨特制度！不同於押金（敷金），禮金通常是 1 至 2 個月房租，屬於感謝房東出租的費用，退租時完全不會退還。",
        "en": "Unique Japanese renting custom! Unlike security deposit (shikikin), reikin is a non-refundable thank-you payment (often 1-2 months' rent) to the landlord.",
        "es": "¡Costumbre única del alquiler japonés! A diferencia de la fianza, el reikin es un pago de 1 o 2 meses que NO se devuelve al marcharte.",
        "nl": "Uniek Japans huurgebruik! Anders dan borg is reikin een niet-terugbetaalbaar bedankje (vaak 1-2 maanden huur) aan de verhuurder."
      },
      "exampleTarget": "礼金ゼロの物件を優先して探しています。",
      "exampleTrans": {
        "zh-TW": "我優先尋找免禮金的租屋物件。",
        "en": "I am prioritizing apartments with zero key money.",
        "es": "Estoy priorizando pisos sin pago de reikin.",
        "nl": "Ik geef voorrang aan woningen zonder sleutelgeld (reikin)."
      }
    },
    {
      "id": "ja_064",
      "target": "不動産屋",
      "romaji": "fudousanya",
      "meaning": {
        "zh-TW": "房仲公司／不動產仲介",
        "en": "real estate agency",
        "es": "agencia inmobiliaria",
        "nl": "makelaarskantoor"
      },
      "pos": "noun",
      "category": "housing",
      "level": "B1",
      "pron": "ふどうさんや · fu-dou-sa-n-ya",
      "warning": null,
      "exampleTarget": "外国人対応ができる不動産屋で内見を予約しました。",
      "exampleTrans": {
        "zh-TW": "我向能接待外國人的房仲公司預約了看房。",
        "en": "I booked a room viewing with a foreigner-friendly real estate agency.",
        "es": "Reservé una visita en una inmobiliaria que atiende a extranjeros.",
        "nl": "Ik heb een bezichtiging geboekt bij een makelaar die buitenlandse huurders helpt."
      }
    },
    {
      "id": "ja_065",
      "target": "まかない",
      "romaji": "makanai",
      "meaning": {
        "zh-TW": "員工餐（餐飲業打工福利）",
        "en": "staff meal (perk at restaurant baito)",
        "es": "comida para el personal (beneficio en restaurantes)",
        "nl": "personeelsmaaltijd (voordeel bij horecabijbaan)"
      },
      "pos": "noun",
      "category": "food",
      "level": "B1",
      "pron": "ma-ka-na-i",
      "warning": null,
      "exampleTarget": "まかない付きの飲食店バイトだと食費が浮きます。",
      "exampleTrans": {
        "zh-TW": "在附員工餐的餐飲店打工可以省下不少伙食費。",
        "en": "Working at a restaurant with staff meals saves a lot on food costs.",
        "es": "Trabajar en un restaurante con comida para el personal ahorra mucho dinero.",
        "nl": "Werken in een restaurant met personeelsmaaltijden bespaart flink op boodschappen."
      }
    },
    {
      "id": "ja_066",
      "target": "履歴書",
      "romaji": "rirekisho",
      "meaning": {
        "zh-TW": "履歷表（日式標準格式）",
        "en": "resume / CV (standard Japanese format)",
        "es": "currículum vitae (formato japonés estándar)",
        "nl": "cv / curriculum vitae (Japans standaardformaat)"
      },
      "pos": "noun",
      "category": "work",
      "level": "B1",
      "pron": "りれきしょ · ri-re-ki-sho",
      "warning": null,
      "exampleTarget": "コンビニで履歴書を印刷して証明写真を貼りました。",
      "exampleTrans": {
        "zh-TW": "我在超商列印了履歷表並貼上證件照。",
        "en": "I printed my resume at the konbini and attached an ID photo.",
        "es": "Imprimí mi currículum en el konbini y pegué una foto de carné.",
        "nl": "Ik heb mijn cv bij de konbini geprint en er een pasfoto op geplakt."
      }
    },
    {
      "id": "ja_067",
      "target": "面接",
      "romaji": "mensetsu",
      "meaning": {
        "zh-TW": "面試",
        "en": "job interview",
        "es": "entrevista de trabajo",
        "nl": "sollicitatiegesprek"
      },
      "pos": "noun",
      "category": "work",
      "level": "B1",
      "pron": "めんせつ · me-n-se-tsu",
      "warning": null,
      "exampleTarget": "明日の午後、ホテルのフロントの面接があります。",
      "exampleTrans": {
        "zh-TW": "明天下午我有一場飯店櫃檯的面試。",
        "en": "Tomorrow afternoon I have an interview for a hotel front desk job.",
        "es": "Mañana por la tarde tengo una entrevista para recepción de hotel.",
        "nl": "Morgenmiddag heb ik een sollicitatiegesprek voor hotelreceptionist."
      }
    },
    {
      "id": "ja_068",
      "target": "交通費",
      "romaji": "koutsuuhi",
      "meaning": {
        "zh-TW": "交通費補助／通勤津貼",
        "en": "commuting allowance / transport expenses",
        "es": "subsidio de transporte / gastos de desplazamiento",
        "nl": "reiskostenvergoeding"
      },
      "pos": "noun",
      "category": "work",
      "level": "B1",
      "pron": "こうつうひ · kou-tsuu-hi",
      "warning": null,
      "exampleTarget": "この職場は交通費が全額支給されます。",
      "exampleTrans": {
        "zh-TW": "這間公司會全額補助交通費。",
        "en": "This workplace reimburses commuting expenses in full.",
        "es": "Este lugar de trabajo reembolsa la totalidad de los gastos de transporte.",
        "nl": "Deze werkgever vergoedt de volledige reiskosten."
      }
    },
    {
      "id": "ja_069",
      "target": "割り勘",
      "romaji": "warikan",
      "meaning": {
        "zh-TW": "平分帳單／AA 制",
        "en": "splitting the bill evenly",
        "es": "dividir la cuenta a partes iguales",
        "nl": "de rekening delen (ieder voor zich)"
      },
      "pos": "noun",
      "category": "food",
      "level": "B1",
      "pron": "わりかん · wa-ri-ka-n",
      "warning": null,
      "exampleTarget": "今日はみんなで割り勘にしましょう。",
      "exampleTrans": {
        "zh-TW": "今天我們大家就平分帳單吧。",
        "en": "Let's split the bill evenly among everyone today.",
        "es": "Hoy dividamos la cuenta entre todos.",
        "nl": "Laten we de rekening vandaag met z'n allen delen."
      }
    },
    {
      "id": "ja_070",
      "target": "申し込む",
      "romaji": "moushikomu",
      "meaning": {
        "zh-TW": "申請／報名",
        "en": "to apply for / sign up for",
        "es": "solicitar / inscribirse en",
        "nl": "aanvragen / zich inschrijven voor"
      },
      "pos": "verb-u",
      "category": "verbs",
      "level": "B1",
      "pron": "もうしこむ · mou-shi-ko-mu",
      "warning": null,
      "exampleTarget": "オンラインで格安SIMカードを申し込みました。",
      "exampleTrans": {
        "zh-TW": "我在網路上申請了一張平價 SIM 卡。",
        "en": "I applied for a budget SIM card online.",
        "es": "Solicité una tarjeta SIM económica por internet.",
        "nl": "Ik heb online een voordelige simkaart aangevraagd."
      }
    },
    {
      "id": "ja_071",
      "target": "届ける",
      "romaji": "todokeru",
      "meaning": {
        "zh-TW": "送達／遞交／申報",
        "en": "to deliver / report / submit (a notice)",
        "es": "entregar / notificar / presentar",
        "nl": "bezorgen / melden / indienen"
      },
      "pos": "verb-ru",
      "category": "verbs",
      "level": "B1",
      "pron": "とどける · to-do-ke-ru",
      "warning": null,
      "exampleTarget": "拾った財布を交番に届けました。",
      "exampleTrans": {
        "zh-TW": "我把撿到的錢包送到派出所了。",
        "en": "I turned in the wallet I found at the police box.",
        "es": "Entregué la cartera que encontré en la comisaría local (koban).",
        "nl": "Ik heb de gevonden portemonnee bij de politiepost afgegeven."
      }
    },
    {
      "id": "ja_072",
      "target": "調べる",
      "romaji": "shiraberu",
      "meaning": {
        "zh-TW": "查詢／調查／搜尋",
        "en": "to look up / check / research",
        "es": "buscar información / investigar / consultar",
        "nl": "opzoeken / onderzoeken / nakijken"
      },
      "pos": "verb-ru",
      "category": "verbs",
      "level": "B1",
      "pron": "しらべる · shi-ra-be-ru",
      "warning": null,
      "exampleTarget": "出発前に乗り換えアプリでルートを調べました。",
      "exampleTrans": {
        "zh-TW": "出發前我用轉乘 App 查好了路線。",
        "en": "Before leaving, I checked the route on a transit app.",
        "es": "Antes de salir, consulté la ruta en una aplicación de transporte.",
        "nl": "Voor vertrek heb ik de route opgezocht in een OV-app."
      }
    },
    {
      "id": "ja_073",
      "target": "間に合う",
      "romaji": "maniau",
      "meaning": {
        "zh-TW": "趕得上／來得及",
        "en": "to make it in time",
        "es": "llegar a tiempo",
        "nl": "het op tijd halen"
      },
      "pos": "verb-u",
      "category": "verbs",
      "level": "B1",
      "pron": "まにあう · ma-ni-a-u",
      "warning": null,
      "exampleTarget": "走ったので、ぎりぎり新幹線に間に合いました。",
      "exampleTrans": {
        "zh-TW": "因為一路跑過來，剛好驚險趕上新幹線。",
        "en": "Because I ran, I barely made it onto the Shinkansen in time.",
        "es": "Como corrí, logré alcanzar el Shinkansen por los pelos.",
        "nl": "Omdat ik rende, heb ik de Shinkansen nog net op tijd gehaald."
      }
    },
    {
      "id": "ja_074",
      "target": "せっかく",
      "romaji": "sekkaku",
      "meaning": {
        "zh-TW": "好不容易／難得／特地",
        "en": "with much effort / rare opportunity / since you came all this way",
        "es": "con tanto esfuerzo / ya que estamos aquí / oportunidad única",
        "nl": "nu we er toch zijn / met veel moeite / zeldzame kans"
      },
      "pos": "adv",
      "category": "expressions",
      "level": "B1",
      "pron": "se-kka-ku",
      "warning": null,
      "exampleTarget": "せっかく日本にいるんだから、いろんな県を旅したいです。",
      "exampleTrans": {
        "zh-TW": "難得人都在日本了，我想去各個縣市旅行看看。",
        "en": "Since I'm all the way in Japan, I want to travel to different prefectures.",
        "es": "Ya que estoy en Japón, quiero viajar por distintas prefecturas.",
        "nl": "Nu ik toch in Japan ben, wil ik verschillende prefecturen verkennen."
      }
    },
    {
      "id": "ja_075",
      "target": "一応",
      "romaji": "ichiou",
      "meaning": {
        "zh-TW": "姑且／以防萬一／大致上",
        "en": "just in case / tentatively / more or less",
        "es": "por si acaso / provisionalmente / más o menos",
        "nl": "voor de zekerheid / voorlopig / in principe"
      },
      "pos": "adv",
      "category": "expressions",
      "level": "B1",
      "pron": "いちおう · i-chi-ou",
      "warning": null,
      "exampleTarget": "雨が降るかもしれないので、一応折り畳み傘を持ちます。",
      "exampleTrans": {
        "zh-TW": "可能會下雨，姑且帶把摺疊傘出門以防萬一。",
        "en": "It might rain, so I'll bring a folding umbrella just in case.",
        "es": "Puede que llueva, así que llevo un paraguas plegable por si acaso.",
        "nl": "Het gaat misschien regenen, dus ik neem voor de zekerheid een paraplu mee."
      }
    },
    {
      "id": "ja_076",
      "target": "ちょっと",
      "romaji": "chotto",
      "meaning": {
        "zh-TW": "一點點／那個有點不太方便（委婉拒絕）",
        "en": "a little / that's a bit difficult (soft indirect refusal)",
        "es": "un poco / es un poco difícil (rechazo indirecto suave)",
        "nl": "een beetje / dat komt wat lastig uit (indirecte weigering)"
      },
      "pos": "adv",
      "category": "expressions",
      "level": "B2",
      "pron": "cho-tto",
      "warning": {
        "zh-TW": "委婉拒絕陷阱！當日本人停頓並說「明日はちょっと…」時，意思其實是禮貌地說「不行」，千萬別追問為什麼！",
        "en": "Indirect refusal trap! When someone pauses and trails off with 'ashita wa chotto...', they are politely saying no—don't press them for details.",
        "es": "¡Trampa de rechazo indirecto! Cuando alguien duda y dice «ashita wa chotto...», está diciendo que no con tacto; no insistas.",
        "nl": "Indirecte weigering! Als iemand aarzelt met 'ashita wa chotto...', betekent dat beleefd 'nee'; vraag dan liever niet door."
      },
      "exampleTarget": "すみません、その日は予定があってちょっと…。",
      "exampleTrans": {
        "zh-TW": "不好意思，那天已經有安排了，有點不太方便……",
        "en": "I'm sorry, I have plans that day so it's a bit difficult...",
        "es": "Lo siento, ese día tengo planes y me viene un poco mal...",
        "nl": "Sorry, ik heb die dag al plannen, dus dat lukt helaas niet..."
      }
    },
    {
      "id": "ja_077",
      "target": "考えます",
      "romaji": "kangaemasu",
      "meaning": {
        "zh-TW": "我考慮看看（常作為留面子的婉拒）",
        "en": "I'll think about it (often a polite face-saving decline)",
        "es": "lo pensaré (a menudo un «no» cortés)",
        "nl": "ik denk erover na (vaak een beleefde afwijzing)"
      },
      "pos": "phrase",
      "category": "expressions",
      "level": "B2",
      "pron": "かんがえます · ka-n-ga-e-ma-su",
      "warning": {
        "zh-TW": "文化語氣陷阱！在推銷、看房或邀約場合聽到「少し考えます」或「けんとうします」，多半代表委婉拒絕，而不是真的要再聯絡。",
        "en": "Cultural nuance! In sales, housing, or invitations, 'sukoshi kangaemasu' frequently serves as a polite, face-saving decline rather than a literal promise to follow up.",
        "es": "Matiz cultural: en ventas, alquileres o invitaciones, «sukoshi kangaemasu» suele ser una forma elegante de decir no.",
        "nl": "Culturele nuance: bij verkoop, bezichtigingen of uitnodigingen is 'sukoshi kangaemasu' vaak een beleefde manier om nee te zeggen."
      },
      "exampleTarget": "ありがとうございます。持ち帰って少し考えます。",
      "exampleTrans": {
        "zh-TW": "謝謝您，我帶回去再稍微考慮一下。",
        "en": "Thank you. I'll take this home and think it over a bit.",
        "es": "Gracias. Me lo llevo a casa y lo pensaré un poco.",
        "nl": "Bedankt. Ik neem het mee naar huis en denk er even over na."
      }
    },
    {
      "id": "ja_078",
      "target": "本音と建前",
      "romaji": "honne to tatemae",
      "meaning": {
        "zh-TW": "真心話與場面話",
        "en": "true feelings vs. polite public facade",
        "es": "sentimientos reales frente a fachada social educada",
        "nl": "ware gevoelens versus beleefde buitenkant"
      },
      "pos": "phrase",
      "category": "expressions",
      "level": "B2",
      "pron": "ほんねとたてまえ · ho-n-ne to ta-te-ma-e",
      "warning": null,
      "exampleTarget": "日本で長く暮らすと、本音と建前の違いが見えてきます。",
      "exampleTrans": {
        "zh-TW": "在日本住久了，就會逐漸看出真心話和場面話的差別。",
        "en": "Living in Japan for a while helps you see the difference between honne and tatemae.",
        "es": "Al vivir un tiempo en Japón, empiezas a notar la diferencia entre honne y tatemae.",
        "nl": "Als je langer in Japan woont, ga je het verschil tussen honne en tatemae herkennen."
      }
    },
    {
      "id": "ja_079",
      "target": "空気を読む",
      "romaji": "kuuki wo yomu",
      "meaning": {
        "zh-TW": "讀空氣／察言觀色",
        "en": "to read the room / sense the unspoken atmosphere",
        "es": "leer el ambiente / captar las indirectas sociales",
        "nl": "de sfeer aanvoelen / tussen de regels door lezen"
      },
      "pos": "phrase",
      "category": "expressions",
      "level": "B2",
      "pron": "くうきをよむ · kuu-ki wo yo-mu",
      "warning": null,
      "exampleTarget": "会議では空気を読んで発言するタイミングを見計らいます。",
      "exampleTrans": {
        "zh-TW": "在會議上會觀察現場氣氛，抓準發言的時機。",
        "en": "In meetings, people read the room to judge the right moment to speak.",
        "es": "En las reuniones se lee el ambiente para elegir el momento adecuado de hablar.",
        "nl": "In vergaderingen voel je de sfeer aan om het juiste moment te kiezen om iets te zeggen."
      }
    },
    {
      "id": "ja_080",
      "target": "恐縮です",
      "romaji": "kyoushuku desu",
      "meaning": {
        "zh-TW": "非常過意不去／不好意思麻煩您（商務敬語）",
        "en": "I'm deeply obliged / sorry to trouble you (formal keigo)",
        "es": "le quedo muy agradecido / disculpe las molestias (keigo formal)",
        "nl": "zeer erkentelijk / excuses voor de moeite (formeel keigo)"
      },
      "pos": "phrase",
      "category": "greetings",
      "level": "B2",
      "pron": "きょうしゅくです · kyou-shu-ku de-su",
      "warning": null,
      "exampleTarget": "お忙しいところ大変恐縮ですが、ご確認いただけますか。",
      "exampleTrans": {
        "zh-TW": "在您百忙之中打擾非常不好意思，請問方便確認一下嗎？",
        "en": "I am terribly sorry to bother you while you are busy, but could you check this?",
        "es": "Disculpe enormemente la molestia en medio de su agenda, ¿podría revisar esto?",
        "nl": "Mijn welgemeende excuses dat ik u stoor in uw drukte, maar zou u dit kunnen nakijken?"
      }
    },
    {
      "id": "ja_081",
      "target": "お世話になっております",
      "romaji": "osewa ni natte orimasu",
      "meaning": {
        "zh-TW": "承蒙您一直以來的關照（商務書信與電話開場白）",
        "en": "thank you for your continued support (standard business greeting)",
        "es": "gracias por su continuo apoyo (saludo comercial estándar)",
        "nl": "hartelijk dank voor de prettige samenwerking (standaard zakelijke groet)"
      },
      "pos": "phrase",
      "category": "greetings",
      "level": "B2",
      "pron": "おせわになっております · o-se-wa ni na-tte o-ri-ma-su",
      "warning": null,
      "exampleTarget": "いつも大変お世話になっております。書類を送付いたします。",
      "exampleTrans": {
        "zh-TW": "一直以來承蒙您的關照，現為您寄上相關文件。",
        "en": "Thank you for your continued support. I am sending over the documents.",
        "es": "Muchas gracias por su continuo apoyo. Le adjunto los documentos.",
        "nl": "Dank voor uw voortdurende steun. Hierbij stuur ik u de documenten toe."
      }
    },
    {
      "id": "ja_082",
      "target": "転入届",
      "romaji": "tennyuutodoke",
      "meaning": {
        "zh-TW": "遷入申報書（搬家 14 天內向公所申報）",
        "en": "moving-in notification (filed at ward office within 14 days)",
        "es": "notificación de empadronamiento / traslado entrante",
        "nl": "verhuismelding bij inschrijving in een nieuwe gemeente"
      },
      "pos": "noun",
      "category": "daily",
      "level": "B2",
      "pron": "てんにゅうとどけ · te-n-nyuu-to-do-ke",
      "warning": null,
      "exampleTarget": "パスポートと在留カードを持って転入届を出しました。",
      "exampleTrans": {
        "zh-TW": "我帶著護照和在留卡去辦理了遷入登記。",
        "en": "I brought my passport and residence card to submit my moving-in notification.",
        "es": "Llevé mi pasaporte y tarjeta de residencia para presentar la notificación de alta.",
        "nl": "Ik heb met mijn paspoort en verblijfskaart mijn inschrijvingsmelding ingediend."
      }
    },
    {
      "id": "ja_083",
      "target": "国民健康保険",
      "romaji": "kokumin kenkou hoken",
      "meaning": {
        "zh-TW": "國民健康保險（看病自付三成）",
        "en": "National Health Insurance (covers 70% of medical costs)",
        "es": "Seguro Nacional de Salud (cubre el 70 % de gastos médicos)",
        "nl": "Nationale Zorgverzekering (dekt 70% van medische kosten)"
      },
      "pos": "noun",
      "category": "daily",
      "level": "B2",
      "pron": "こくみんけんこうほけん · ko-ku-mi-n ke-n-kou ho-ke-n",
      "warning": null,
      "exampleTarget": "国民健康保険に入ると、医療費の自己負担は三割になります。",
      "exampleTrans": {
        "zh-TW": "加入國民健康保險後，看診的醫療費用只需自付三成。",
        "en": "When enrolled in National Health Insurance, you only pay 30% of medical bills.",
        "es": "Con el Seguro Nacional de Salud, solo pagas el 30 % de los gastos médicos.",
        "nl": "Met de Nationale Zorgverzekering betaal je zelf maar 30% van de zorgkosten."
      }
    },
    {
      "id": "ja_084",
      "target": "確定申告",
      "romaji": "kakutei shinkoku",
      "meaning": {
        "zh-TW": "年度所得稅申報／報稅",
        "en": "final income tax return filing",
        "es": "declaración anual de la renta",
        "nl": "jaarlijkse belastingaangifte"
      },
      "pos": "noun",
      "category": "work",
      "level": "B2",
      "pron": "かくていしんこく · ka-ku-te-i shi-n-ko-ku",
      "warning": null,
      "exampleTarget": "複数のバイトを掛け持ちしたので、春に確定申告をしました。",
      "exampleTrans": {
        "zh-TW": "因為同時兼了多份打工，我在春天辦理了年度報稅。",
        "en": "Because I held multiple part-time jobs, I filed my tax return in spring.",
        "es": "Como tuve varios trabajos a la vez, hice la declaración de la renta en primavera.",
        "nl": "Omdat ik meerdere bijbanen had, heb ik in het voorjaar belastingaangifte gedaan."
      }
    },
    {
      "id": "ja_085",
      "target": "源泉徴収票",
      "romaji": "gensen choushuuhyou",
      "meaning": {
        "zh-TW": "扣繳憑單（退稅或轉職必備文件）",
        "en": "annual tax withholding slip",
        "es": "certificado anual de retenciones fiscales",
        "nl": "jaaropgave (belastinginhouding)"
      },
      "pos": "noun",
      "category": "work",
      "level": "B2",
      "pron": "げんせんちょうしゅうひょう · ge-n-se-n chou-shuu-hyou",
      "warning": null,
      "exampleTarget": "帰国前に職場から源泉徴収票を発行してもらいました。",
      "exampleTrans": {
        "zh-TW": "回國前我請公司開立了扣繳憑單。",
        "en": "Before returning home, I asked my workplace to issue my tax withholding slip.",
        "es": "Antes de volver a mi país, pedí a mi empresa el certificado de retenciones.",
        "nl": "Voordat ik terugkeerde naar huis, vroeg ik mijn werkgever om mijn jaaropgave."
      }
    },
    {
      "id": "ja_086",
      "target": "有給休暇",
      "romaji": "yuukyuu kyuuka",
      "meaning": {
        "zh-TW": "特休／有薪年假（符合條件的打工族也享有）",
        "en": "paid annual leave (also available to eligible baito workers)",
        "es": "vacaciones pagadas (también para personal baito elegible)",
        "nl": "betaald verlof / vakantiedagen (ook voor bijbaners die ervoor kwalificeren)"
      },
      "pos": "noun",
      "category": "work",
      "level": "B2",
      "pron": "ゆうきゅうきゅうか · yuu-kyuu kyuu-ka",
      "warning": null,
      "exampleTarget": "半年以上働いたので、有給休暇を使って旅行します。",
      "exampleTrans": {
        "zh-TW": "因為工作滿半年以上了，我打算請有薪特休去旅行。",
        "en": "I've worked over six months, so I'm using paid leave to take a trip.",
        "es": "Llevo más de seis meses trabajando, así que usaré vacaciones pagadas para viajar.",
        "nl": "Ik werk er nu ruim een halfjaar, dus ik neem betaald verlof op voor een reis."
      }
    },
    {
      "id": "ja_087",
      "target": "報連相",
      "romaji": "hourensou",
      "meaning": {
        "zh-TW": "報告、聯絡、商量（日本職場溝通鐵則）",
        "en": "report, contact, consult (Japanese workplace rule)",
        "es": "informar, contactar y consultar (regla laboral japonesa)",
        "nl": "rapporteren, contacteren, overleggen (Japanse werkregel)"
      },
      "pos": "noun",
      "category": "work",
      "level": "B2",
      "pron": "ほうれんそう · hou-re-n-sou",
      "warning": {
        "zh-TW": "職場諧音梗！報連相是「報告、聯絡、商量」的簡稱，雖然唸法跟「菠菜」一模一樣，但指的可是日本職場最重視的溝通原則。",
        "en": "Workplace pun! Short for houkoku (report), renraku (contact), and soudan (consult)—pronounced just like 'spinach' (hourensou), making it easy to remember!",
        "es": "¡Juego de palabras laboral! Abreviatura de informar, contactar y consultar; suena igual que «espinaca», lo que ayuda a recordarlo.",
        "nl": "Woordspeling op de werkvloer! Afkorting van rapporteren, contacteren en overleggen—het klinkt precies als 'spinazie', zodat je het nooit vergeet!"
      },
      "exampleTarget": "ミスが起きたら、早めに報連相を徹底しましょう。",
      "exampleTrans": {
        "zh-TW": "一旦發生失誤，要徹底做到及早報告、聯絡與商量。",
        "en": "When a mistake happens, make sure to report, contact, and consult early.",
        "es": "Si ocurre un error, asegúrate de informar, contactar y consultar cuanto antes.",
        "nl": "Als er een fout gebeurt, zorg dan dat je snel rapporteert, informeert en overlegt."
      }
    },
    {
      "id": "ja_088",
      "target": "保証人",
      "romaji": "hoshounin",
      "meaning": {
        "zh-TW": "保證人（租屋簽約常需提供）",
        "en": "guarantor (often required to rent an apartment in Japan)",
        "es": "avalista / fiador (a menudo exigido para alquilar)",
        "nl": "garantsteller (vaak vereist bij het huren van een woning)"
      },
      "pos": "noun",
      "category": "housing",
      "level": "B2",
      "pron": "ほしょうにん · ho-shou-ni-n",
      "warning": null,
      "exampleTarget": "日本に保証人がいない場合、保証会社を利用できます。",
      "exampleTrans": {
        "zh-TW": "如果在日本沒有保證人，可以付費使用保證公司服務。",
        "en": "If you don't have a guarantor in Japan, you can use a guarantor company.",
        "es": "Si no tienes avalista en Japón, puedes contratar una empresa avalista.",
        "nl": "Als je geen garantsteller in Japan hebt, kun je een garantbedrijf inschakelen."
      }
    },
    {
      "id": "ja_089",
      "target": "更新料",
      "romaji": "koushinryou",
      "meaning": {
        "zh-TW": "續約費（關東地區常見每兩年收取一次）",
        "en": "lease renewal fee (often charged every 2 years in Kanto)",
        "es": "tarifa de renovación de contrato de alquiler",
        "nl": "verlengingskosten van het huurcontract"
      },
      "pos": "noun",
      "category": "housing",
      "level": "B2",
      "pron": "こうしんりょう · kou-shi-n-ryou",
      "warning": null,
      "exampleTarget": "契約書で更新料がかかるかどうか事前に確認しました。",
      "exampleTrans": {
        "zh-TW": "我事先在租屋合約裡確認了之後是否需要繳續約費。",
        "en": "I checked the lease contract beforehand to see if there is a renewal fee.",
        "es": "Comprobé de antemano en el contrato si se cobra tarifa de renovación.",
        "nl": "Ik heb vooraf in het huurcontract gecontroleerd of er verlengingskosten gelden."
      }
    },
    {
      "id": "ja_090",
      "target": "退去",
      "romaji": "taikyo",
      "meaning": {
        "zh-TW": "退租／搬離租屋處",
        "en": "moving out / vacating a rental property",
        "es": "desalojo voluntario / dejar un piso alquilado",
        "nl": "verhuizen / oplevering van een huurwoning"
      },
      "pos": "noun",
      "category": "housing",
      "level": "B2",
      "pron": "たいきょ · ta-i-kyo",
      "warning": null,
      "exampleTarget": "退去の一ヶ月前までに管理会社へ連絡する必要があります。",
      "exampleTrans": {
        "zh-TW": "退租前至少一個月必須通知物業管理公司。",
        "en": "You must notify the management company at least one month before moving out.",
        "es": "Debes avisar a la agencia gestora al menos un mes antes de dejar el piso.",
        "nl": "Je moet minstens één maand voor je vertrek de beheerder informeren."
      }
    },
    {
      "id": "ja_091",
      "target": "光熱費",
      "romaji": "kounetsuhi",
      "meaning": {
        "zh-TW": "水電瓦斯費",
        "en": "utility bills (electricity, gas, water)",
        "es": "gastos de suministros (luz, gas y agua)",
        "nl": "nutsvoorzieningen (gas, water en licht)"
      },
      "pos": "noun",
      "category": "housing",
      "level": "B2",
      "pron": "こうねつひ · kou-ne-tsu-hi",
      "warning": null,
      "exampleTarget": "冬は暖房をよく使うので、光熱費が少し高くなります。",
      "exampleTrans": {
        "zh-TW": "冬天常開暖氣，所以水電瓦斯費會稍微變高。",
        "en": "Because I use the heater often in winter, utility bills get a bit higher.",
        "es": "Como uso mucho la calefacción en invierno, las facturas suben un poco.",
        "nl": "Omdat de verwarming in de winter veel aanstaat, stijgen de energiekosten wat."
      }
    },
    {
      "id": "ja_092",
      "target": "振込",
      "romaji": "furikomi",
      "meaning": {
        "zh-TW": "銀行轉帳／匯款",
        "en": "bank transfer (common way to pay rent)",
        "es": "transferencia bancaria",
        "nl": "bankoverschrijving"
      },
      "pos": "noun",
      "category": "daily",
      "level": "B2",
      "pron": "ふりこみ · fu-ri-ko-mi",
      "warning": null,
      "exampleTarget": "毎月末までに家賃を銀行振込で支払います。",
      "exampleTrans": {
        "zh-TW": "每個月底前我會透過銀行轉帳繳納房租。",
        "en": "I pay my rent by bank transfer by the end of every month.",
        "es": "Pago el alquiler mediante transferencia bancaria antes de fin de mes.",
        "nl": "Ik betaal elke maand vóór het einde van de maand de huur via bankoverschrijving."
      }
    },
    {
      "id": "ja_093",
      "target": "運転見合わせ",
      "romaji": "unten miawase",
      "meaning": {
        "zh-TW": "列車暫停行駛／停駛",
        "en": "temporary suspension of train service",
        "es": "suspensión temporal del servicio ferroviario",
        "nl": "tijdelijke stillegging van het treinverkeer"
      },
      "pos": "noun",
      "category": "travel",
      "level": "B2",
      "pron": "うんてんみあわせ · u-n-te-n mi-a-wa-se",
      "warning": null,
      "exampleTarget": "台風の影響で中央線は運転見合わせになっています。",
      "exampleTrans": {
        "zh-TW": "受颱風影響，中央線目前暫停行駛。",
        "en": "Due to the typhoon, service on the Chuo Line is temporarily suspended.",
        "es": "Debido al tifón, el servicio de la línea Chuo está suspendido temporalmente.",
        "nl": "Door de tyfoon ligt het treinverkeer op de Chuo-lijn tijdelijk stil."
      }
    },
    {
      "id": "ja_094",
      "target": "振替輸送",
      "romaji": "furikae yusou",
      "meaning": {
        "zh-TW": "替代運輸（停駛時免費改搭他線鐵路）",
        "en": "alternative route transport (free detour via another railway during disruptions)",
        "es": "transporte alternativo gratuito por otra línea ante incidencias",
        "nl": "omreisregeling (gratis omreizen via een andere spoorlijn bij storingen)"
      },
      "pos": "noun",
      "category": "travel",
      "level": "B2",
      "pron": "ふりかえゆそう · fu-ri-ka-e yu-sou",
      "warning": null,
      "exampleTarget": "定期券があれば、振替輸送で地下鉄を利用できます。",
      "exampleTrans": {
        "zh-TW": "只要持有定期票，就能利用替代運輸免費改搭地鐵。",
        "en": "If you have a commuter pass, you can take the subway via alternative route transport.",
        "es": "Si tienes abono, puedes usar el metro gratis mediante el transporte alternativo.",
        "nl": "Met een trajectabonnement kun je via de omreisregeling gratis de metro nemen."
      }
    },
    {
      "id": "ja_095",
      "target": "おまかせ",
      "romaji": "omakase",
      "meaning": {
        "zh-TW": "交給主廚決定／無菜單料理",
        "en": "leaving the choice to the chef",
        "es": "menú a elección del chef (omakase)",
        "nl": "keuze van de chef (omakase)"
      },
      "pos": "noun",
      "category": "food",
      "level": "B2",
      "pron": "o-ma-ka-se",
      "warning": null,
      "exampleTarget": "カウンターの寿司屋で旬のおまかせコースを楽しみました。",
      "exampleTrans": {
        "zh-TW": "我在吧台壽司店享用了當季主廚精選套餐。",
        "en": "I enjoyed a seasonal chef's choice course at a counter sushi restaurant.",
        "es": "Disfruté de un menú omakase de temporada en una barra de sushi.",
        "nl": "Ik heb aan de bar van een sushizaak genoten van een seizoensgebonden omakase-menu."
      }
    },
    {
      "id": "ja_096",
      "target": "勘違い",
      "romaji": "kanchigai",
      "meaning": {
        "zh-TW": "誤會／搞錯／會錯意",
        "en": "misunderstanding / wrong assumption",
        "es": "malentendido / suposición equivocada",
        "nl": "misverstand / verkeerde aanname"
      },
      "pos": "noun",
      "category": "expressions",
      "level": "B2",
      "pron": "かんちがい · ka-n-chi-ga-i",
      "warning": null,
      "exampleTarget": "シフトの開始時間を勘違いしてしまい、焦りました。",
      "exampleTrans": {
        "zh-TW": "我不小心搞錯了班表的開始時間，差點嚇壞。",
        "en": "I misunderstood my shift start time and panicked.",
        "es": "Confundí la hora de inicio de mi turno y me asusté mucho.",
        "nl": "Ik had de begintijd van mijn dienst verkeerd begrepen en schrok enorm."
      }
    },
    {
      "id": "ja_097",
      "target": "馴染む",
      "romaji": "najimu",
      "meaning": {
        "zh-TW": "融入／適應／習慣（新環境）",
        "en": "to fit in / get used to / blend into a new environment",
        "es": "adaptarse / integrarse en un entorno nuevo",
        "nl": "wennen aan / opgaan in een nieuwe omgeving"
      },
      "pos": "verb-u",
      "category": "verbs",
      "level": "B2",
      "pron": "なじむ · na-ji-mu",
      "warning": null,
      "exampleTarget": "三ヶ月ほどで地域の生活にもすっかり馴染みました。",
      "exampleTrans": {
        "zh-TW": "大約三個月後，我也完全融入了當地社區的生活。",
        "en": "After about three months, I completely settled into local neighborhood life.",
        "es": "Al cabo de unos tres meses, me adapté por completo a la vida del barrio.",
        "nl": "Na ongeveer drie maanden was ik helemaal gewend aan het leven in de buurt."
      }
    },
    {
      "id": "ja_098",
      "target": "やりがい",
      "romaji": "yarigai",
      "meaning": {
        "zh-TW": "成就感／工作的價值感",
        "en": "sense of fulfillment / worth doing",
        "es": "satisfacción personal / sentido de logro",
        "nl": "voldoening / zingeving in werk"
      },
      "pos": "noun",
      "category": "work",
      "level": "B2",
      "pron": "ya-ri-ga-i",
      "warning": null,
      "exampleTarget": "お客様に感謝されると、この仕事にやりがいを感じます。",
      "exampleTrans": {
        "zh-TW": "被客人道謝的時候，就覺得這份工作很有成就感。",
        "en": "When customers thank me, I feel this job is truly rewarding.",
        "es": "Cuando los clientes me dan las gracias, siento que este trabajo vale la pena.",
        "nl": "Als klanten me bedanken, geeft dat veel voldoening in dit werk."
      }
    },
    {
      "id": "ja_099",
      "target": "申し訳ございません",
      "romaji": "moushiwake gozaimasen",
      "meaning": {
        "zh-TW": "非常抱歉／萬分歉意（最高敬語道歉）",
        "en": "my sincerest apologies (very formal keigo)",
        "es": "mis más sinceras disculpas (keigo muy formal)",
        "nl": "mijn oprechte excuses (zeer formeel keigo)"
      },
      "pos": "phrase",
      "category": "greetings",
      "level": "B2",
      "pron": "もうしわけございません · mou-shi-wa-ke go-za-i-ma-se-n",
      "warning": {
        "zh-TW": "敬語層級提醒：這是服務業與商務場合面對客人或主管時使用的正式道歉，比日常的すみません或ごめんなさい莊重得多。",
        "en": "Keigo level tip: Used for customer service and workplace mistakes with clients or bosses—much more formal than sumimasen or gomen nasai.",
        "es": "Nivel de keigo: disculpa muy formal usada en atención al cliente o errores laborales, mucho más seria que sumimasen.",
        "nl": "Keigo-tip: zeer formele verontschuldiging voor klantenservice of zakelijke fouten, veel beleefder dan sumimasen."
      },
      "exampleTarget": "お待たせしてしまい、大変申し訳ございません。",
      "exampleTrans": {
        "zh-TW": "讓您久等了，實在萬分抱歉。",
        "en": "I sincerely apologize for keeping you waiting.",
        "es": "Lamento muchísimo haberle hecho esperar.",
        "nl": "Mijn oprechte excuses voor het lange wachten."
      }
    },
    {
      "id": "ja_100",
      "target": "乗り越える",
      "romaji": "norikoeru",
      "meaning": {
        "zh-TW": "克服／度過（困難）",
        "en": "to overcome / get through (a difficulty)",
        "es": "superar / sobreponerse a (una dificultad)",
        "nl": "overwinnen / doorstaan (een moeilijkheid)"
      },
      "pos": "verb-ru",
      "category": "verbs",
      "level": "B2",
      "pron": "のりこえる · no-ri-ko-e-ru",
      "warning": null,
      "exampleTarget": "言葉の壁を乗り越えて、たくさんの友達ができました。",
      "exampleTrans": {
        "zh-TW": "克服了語言隔閡之後，我交到了好多朋友。",
        "en": "After overcoming the language barrier, I made many friends.",
        "es": "Tras superar la barrera del idioma, hice muchos amigos.",
        "nl": "Na het overwinnen van de taalbarrière heb ik veel vrienden gemaakt."
      }
    },
    {
      "id": "ja_101",
      "target": "おはようございます",
      "romaji": "ohayou gozaimasu",
      "meaning": {
        "zh-TW": "早安（禮貌說法）",
        "en": "good morning (polite)",
        "es": "buenos días (formal)",
        "nl": "goedemorgen (beleefd)"
      },
      "pos": "phrase",
      "category": "greetings",
      "level": "A1",
      "pron": "o-ha-you go-za-i-ma-su",
      "warning": {
        "zh-TW": "日本職場文化！在餐廳或居酒屋打工時，就算下午或晚上才開始上班，進店時也要對同事說「おはようございます」作為開工問候。",
        "en": "Japanese workplace culture! At part-time jobs like restaurants or izakaya, you say ohayou gozaimasu when starting your shift—even in the afternoon or evening.",
        "es": "¡Cultura laboral japonesa! En trabajos de medio tiempo (baito), se dice ohayou gozaimasu al empezar el turno, incluso si es por la tarde o la noche.",
        "nl": "Japanse werkcultuur! Bij bijbaantjes (baito) zeg je ohayou gozaimasu als je dienst begint, zelfs 's middags of 's avonds."
      },
      "exampleTarget": "店長、おはようございます。今日もよろしくお願いします。",
      "exampleTrans": {
        "zh-TW": "店長早安，今天也請多多指教。",
        "en": "Good morning, Manager. Looking forward to working with you today.",
        "es": "Buenos días, gerente. Cuento con su apoyo hoy también.",
        "nl": "Goedemorgen, manager. Fijne samenwerking vandaag."
      }
    },
    {
      "id": "ja_102",
      "target": "またね",
      "romaji": "mata ne",
      "meaning": {
        "zh-TW": "下次見／掰掰（輕鬆）",
        "en": "see you later (casual)",
        "es": "hasta luego / nos vemos (informal)",
        "nl": "tot ziens / tot snel (informeel)"
      },
      "pos": "phrase",
      "category": "greetings",
      "level": "A1",
      "pron": "ma-ta ne",
      "warning": null,
      "exampleTarget": "今日は楽しかったよ。じゃあ、またね！",
      "exampleTrans": {
        "zh-TW": "今天好開心喔。那下次見囉！",
        "en": "Today was fun. Well then, see you later!",
        "es": "Hoy fue muy divertido. Bueno, ¡nos vemos!",
        "nl": "Vandaag was leuk. Nou, tot de volgende keer!"
      }
    },
    {
      "id": "ja_103",
      "target": "いってきます",
      "romaji": "ittekimasu",
      "meaning": {
        "zh-TW": "我出門了",
        "en": "I'm heading out (leaving home)",
        "es": "ya me voy / salgo ahora (de casa)",
        "nl": "ik ga er vandoor (bij vertrek van huis)"
      },
      "pos": "phrase",
      "category": "greetings",
      "level": "A1",
      "pron": "i-tte-ki-ma-su",
      "warning": {
        "zh-TW": "住合租公寓或寄宿家庭必備！出門時說「いってきます」，留在家裡的人會回「いってらっしゃい」（路上小心），天天說很快就能拉近距離。",
        "en": "Essential in sharehouses and homestays! Say ittekimasu when leaving, and housemates reply itterasshai (have a good day).",
        "es": "¡Imprescindible en pisos compartidos! Di ittekimasu al salir de casa y tus compañeros responderán itterasshai (que te vaya bien).",
        "nl": "Onmisbaar in een sharehouse! Zeg ittekimasu als je de deur uitgaat; huisgenoten antwoorden met itterasshai (fijne dag)."
      },
      "exampleTarget": "もうバイトの時間だ。いってきます！",
      "exampleTrans": {
        "zh-TW": "已經到打工的時間了。我出門囉！",
        "en": "It's time for my part-time job already. I'm heading out!",
        "es": "Ya es hora de mi trabajo. ¡Ya me voy!",
        "nl": "Het is al tijd voor mijn bijbaan. Ik ga!"
      }
    },
    {
      "id": "ja_104",
      "target": "ただいま",
      "romaji": "tadaima",
      "meaning": {
        "zh-TW": "我回來了",
        "en": "I'm home / I'm back",
        "es": "ya llegué / ya estoy en casa",
        "nl": "ik ben weer thuis"
      },
      "pos": "phrase",
      "category": "greetings",
      "level": "A1",
      "pron": "ta-da-i-ma",
      "warning": null,
      "exampleTarget": "ただいま！スーパーでお菓子を買ってきたよ。",
      "exampleTrans": {
        "zh-TW": "我回來了！我去超市買了零食回來喔。",
        "en": "I'm home! I bought some snacks at the supermarket.",
        "es": "¡Ya llegué! Compré unos aperitivos en el supermercado.",
        "nl": "Ik ben thuis! Ik heb snacks gekocht bij de supermarkt."
      }
    },
    {
      "id": "ja_105",
      "target": "レジ袋",
      "romaji": "rejibukuro",
      "meaning": {
        "zh-TW": "塑膠購物袋",
        "en": "plastic shopping bag",
        "es": "bolsa de plástico (de supermercado)",
        "nl": "plastic tasje (bij de kassa)"
      },
      "pos": "noun",
      "category": "daily",
      "level": "A1",
      "pron": "れじぶくろ · re-ji-bu-ku-ro",
      "warning": {
        "zh-TW": "日本超商與超市塑膠袋皆需付費，結帳時店員一定會問「レジ袋はご利用ですか？」（需要袋子嗎？），不需要時回「大丈夫です」即可。",
        "en": "Plastic bags cost extra in Japan. Cashiers always ask 'Rejibukuro wa goriyou desu ka?'; reply 'Daijoubu desu' if you don't need one.",
        "es": "En Japón las bolsas son de pago. En caja siempre te preguntan si necesitas una; responde «Daijoubu desu» para rechazarla.",
        "nl": "Plastic tasjes kosten geld in Japan. De kassamedewerker vraagt altijd of je er een wilt; zeg 'Daijoubu desu' als je geen tasje nodig hebt."
      },
      "exampleTarget": "すみません、レジ袋を一枚お願いします。",
      "exampleTrans": {
        "zh-TW": "不好意思，請給我一個購物袋。",
        "en": "Excuse me, one plastic bag please.",
        "es": "Disculpe, una bolsa de plástico, por favor.",
        "nl": "Pardon, mag ik één plastic tasje alstublieft?"
      }
    },
    {
      "id": "ja_106",
      "target": "スーパー",
      "romaji": "suupaa",
      "meaning": {
        "zh-TW": "超市",
        "en": "supermarket",
        "es": "supermercado",
        "nl": "supermarkt"
      },
      "pos": "noun",
      "category": "food",
      "level": "A1",
      "pron": "suu-paa",
      "warning": null,
      "exampleTarget": "帰りに駅前のスーパーで野菜を買います。",
      "exampleTrans": {
        "zh-TW": "回程會在車站前的超市買蔬菜。",
        "en": "I'll buy vegetables at the supermarket in front of the station on my way home.",
        "es": "De regreso compraré verduras en el supermercado frente a la estación.",
        "nl": "Op de terugweg koop ik groenten bij de supermarkt voor het station."
      }
    },
    {
      "id": "ja_107",
      "target": "お水",
      "romaji": "omizu",
      "meaning": {
        "zh-TW": "水／白開水（禮貌說法）",
        "en": "water (polite)",
        "es": "agua (cortés)",
        "nl": "water (beleefd)"
      },
      "pos": "noun",
      "category": "food",
      "level": "A1",
      "pron": "おみず · o-mi-zu",
      "warning": null,
      "exampleTarget": "すみません、お水をもう一杯いただけますか。",
      "exampleTrans": {
        "zh-TW": "不好意思，可以再給我一杯水嗎？",
        "en": "Excuse me, could I have one more glass of water?",
        "es": "Disculpe, ¿me podría traer otro vaso de agua?",
        "nl": "Pardon, mag ik nog een glas water alstublieft?"
      }
    },
    {
      "id": "ja_108",
      "target": "メニュー",
      "romaji": "menyuu",
      "meaning": {
        "zh-TW": "菜單",
        "en": "menu",
        "es": "menú / carta",
        "nl": "menukaart"
      },
      "pos": "noun",
      "category": "food",
      "level": "A1",
      "pron": "me-nyuu",
      "warning": null,
      "exampleTarget": "英語のメニューはありますか。",
      "exampleTrans": {
        "zh-TW": "請問有英文菜單嗎？",
        "en": "Do you have an English menu?",
        "es": "¿Tienen menú en inglés?",
        "nl": "Heeft u een Engelse menukaart?"
      }
    },
    {
      "id": "ja_109",
      "target": "お箸",
      "romaji": "ohashi",
      "meaning": {
        "zh-TW": "筷子",
        "en": "chopsticks",
        "es": "palillos",
        "nl": "eetstokjes"
      },
      "pos": "noun",
      "category": "food",
      "level": "A1",
      "pron": "おはし · o-ha-shi",
      "warning": {
        "zh-TW": "餐桌禁忌！切勿把筷子直插在白飯上（立て箸），也不要用筷子互相傳菜（渡し箸），這兩種動作都與日本喪禮習俗相關。",
        "en": "Dining taboo! Never stick chopsticks upright in rice or pass food chopstick-to-chopstick—both resemble Japanese funeral rituals.",
        "es": "¡Tabú en la mesa! Nunca claves los palillos en el arroz ni pases comida de palillos a palillos, ya que recuerdan a ritos funerarios japoneses.",
        "nl": "Tafeltaboe! Steek eetstokjes nooit rechtop in rijst en geef geen eten door van stokje naar stokje; beide lijken op Japanse begrafenisrituelen."
      },
      "exampleTarget": "お弁当にお箸を二膳つけてください。",
      "exampleTrans": {
        "zh-TW": "便當請幫我附兩雙筷子。",
        "en": "Please include two pairs of chopsticks with the bento.",
        "es": "Por favor, incluya dos pares de palillos con el bento.",
        "nl": "Doe alstublieft twee paar eetstokjes bij de bento."
      }
    },
    {
      "id": "ja_110",
      "target": "バス",
      "romaji": "basu",
      "meaning": {
        "zh-TW": "公車／巴士",
        "en": "bus",
        "es": "autobús",
        "nl": "bus"
      },
      "pos": "noun",
      "category": "travel",
      "level": "A1",
      "pron": "ba-su",
      "warning": null,
      "exampleTarget": "空港行きのバスは三番乗り場から出ます。",
      "exampleTrans": {
        "zh-TW": "往機場的巴士從三號乘車處發車。",
        "en": "The airport bus departs from platform 3.",
        "es": "El autobús al aeropuerto sale de la parada número 3.",
        "nl": "De bus naar de luchthaven vertrekt vanaf halte 3."
      }
    },
    {
      "id": "ja_111",
      "target": "出口",
      "romaji": "deguchi",
      "meaning": {
        "zh-TW": "出口",
        "en": "exit",
        "es": "salida",
        "nl": "uitgang"
      },
      "pos": "noun",
      "category": "travel",
      "level": "A1",
      "pron": "でぐち · de-gu-chi",
      "warning": null,
      "exampleTarget": "北出口を出て右に曲がると市役所があります。",
      "exampleTrans": {
        "zh-TW": "從北出口出去右轉就是市公所。",
        "en": "Exit through the North Exit and turn right to find City Hall.",
        "es": "Sal por la salida norte y gira a la derecha para llegar al ayuntamiento.",
        "nl": "Ga via de noorduitgang naar buiten en sla rechtsaf voor het stadhuis."
      }
    },
    {
      "id": "ja_112",
      "target": "入口",
      "romaji": "iriguchi",
      "meaning": {
        "zh-TW": "入口",
        "en": "entrance",
        "es": "entrada",
        "nl": "ingang"
      },
      "pos": "noun",
      "category": "travel",
      "level": "A1",
      "pron": "いりぐち · i-ri-gu-chi",
      "warning": null,
      "exampleTarget": "建物の入口でカードキーをかざしてください。",
      "exampleTrans": {
        "zh-TW": "請在大樓入口感應門禁卡。",
        "en": "Please tap your keycard at the building entrance.",
        "es": "Por favor, pasa la tarjeta llave en la entrada del edificio.",
        "nl": "Houd je sleutelkaart tegen de lezer bij de ingang van het gebouw."
      }
    },
    {
      "id": "ja_113",
      "target": "自転車",
      "romaji": "jitensha",
      "meaning": {
        "zh-TW": "腳踏車／自行車",
        "en": "bicycle",
        "es": "bicicleta",
        "nl": "fiets"
      },
      "pos": "noun",
      "category": "travel",
      "level": "A1",
      "pron": "じてんしゃ · ji-ten-sha",
      "warning": {
        "zh-TW": "日本買腳踏車必須辦理「防犯登錄」，且嚴格取締酒駕、騎車滑手機與雙載，違規會被罰款甚至面臨刑事處罰！",
        "en": "Bicycles in Japan require anti-theft registration (bouhan touroku). Riding drunk, using a phone, or double-riding carries strict fines.",
        "es": "En Japón las bicis requieren registro antirrobo (bouhan touroku). Conducir ebrio o mirando el móvil conlleva multas severas.",
        "nl": "Fietsen in Japan vereisen diefstalregistratie (bouhan touroku). Fietsen onder invloed of met een telefoon wordt streng beboet."
      },
      "exampleTarget": "毎朝、自転車で十五分かけて駅まで行きます。",
      "exampleTrans": {
        "zh-TW": "每天早上騎腳踏車花十五分鐘到車站。",
        "en": "Every morning I bike 15 minutes to the station.",
        "es": "Cada mañana voy en bicicleta 15 minutos hasta la estación.",
        "nl": "Elke ochtend fiets ik 15 minuten naar het station."
      }
    },
    {
      "id": "ja_114",
      "target": "郵便局",
      "romaji": "yuubinkyoku",
      "meaning": {
        "zh-TW": "郵局",
        "en": "post office",
        "es": "oficina de correos",
        "nl": "postkantoor"
      },
      "pos": "noun",
      "category": "daily",
      "level": "A1",
      "pron": "ゆうびんきょく · yuu-bin-kyo-ku",
      "warning": null,
      "exampleTarget": "郵便局で台湾へ荷物を送りました。",
      "exampleTrans": {
        "zh-TW": "我在郵局寄了包裹回台灣。",
        "en": "I sent a package to Taiwan from the post office.",
        "es": "Envié un paquete a Taiwán desde la oficina de correos.",
        "nl": "Ik heb bij het postkantoor een pakket naar Taiwan verstuurd."
      }
    },
    {
      "id": "ja_115",
      "target": "銀行",
      "romaji": "ginkou",
      "meaning": {
        "zh-TW": "銀行",
        "en": "bank",
        "es": "banco",
        "nl": "bank"
      },
      "pos": "noun",
      "category": "daily",
      "level": "A1",
      "pron": "ぎんこう · gin-kou",
      "warning": null,
      "exampleTarget": "日本の銀行は平日の午後三時に閉まります。",
      "exampleTrans": {
        "zh-TW": "日本的銀行櫃檯平日下午三點就關門。",
        "en": "Bank counters in Japan close at 3 PM on weekdays.",
        "es": "Las ventanillas de los bancos en Japón cierran a las 15:00 entre semana.",
        "nl": "Bankbalies in Japan sluiten doordeweeks al om 15:00 uur."
      }
    },
    {
      "id": "ja_116",
      "target": "電話",
      "romaji": "denwa",
      "meaning": {
        "zh-TW": "電話／打電話",
        "en": "telephone / phone call",
        "es": "teléfono / llamada",
        "nl": "telefoon / telefoongesprek"
      },
      "pos": "noun",
      "category": "daily",
      "level": "A1",
      "pron": "でんわ · den-wa",
      "warning": null,
      "exampleTarget": "後で不動産屋に電話をかけます。",
      "exampleTrans": {
        "zh-TW": "等一下我會打電話給房仲。",
        "en": "I'll call the real estate agency later.",
        "es": "Llamaré a la inmobiliaria más tarde.",
        "nl": "Ik bel het makelaarskantoor later even."
      }
    },
    {
      "id": "ja_117",
      "target": "トイレ",
      "romaji": "toire",
      "meaning": {
        "zh-TW": "廁所／洗手間",
        "en": "restroom / toilet",
        "es": "baño / aseo",
        "nl": "toilet / wc"
      },
      "pos": "noun",
      "category": "daily",
      "level": "A1",
      "pron": "to-i-re",
      "warning": null,
      "exampleTarget": "すみません、トイレはどこですか。",
      "exampleTrans": {
        "zh-TW": "不好意思，請問廁所在哪裡？",
        "en": "Excuse me, where is the restroom?",
        "es": "Disculpe, ¿dónde está el baño?",
        "nl": "Pardon, waar is het toilet?"
      }
    },
    {
      "id": "ja_118",
      "target": "洗濯機",
      "romaji": "sentakuki",
      "meaning": {
        "zh-TW": "洗衣機",
        "en": "washing machine",
        "es": "lavadora",
        "nl": "wasmachine"
      },
      "pos": "noun",
      "category": "housing",
      "level": "A1",
      "pron": "せんたくき · sen-ta-ku-ki",
      "warning": null,
      "exampleTarget": "シェアハウスの洗濯機は夜十時まで使えます。",
      "exampleTrans": {
        "zh-TW": "合租公寓的洗衣機可以使用到晚上十點。",
        "en": "The sharehouse washing machine can be used until 10 PM.",
        "es": "La lavadora del piso compartido se puede usar hasta las 22:00.",
        "nl": "De wasmachine van het sharehouse mag tot 22:00 uur worden gebruikt."
      }
    },
    {
      "id": "ja_119",
      "target": "冷蔵庫",
      "romaji": "reizouko",
      "meaning": {
        "zh-TW": "冰箱",
        "en": "refrigerator / fridge",
        "es": "nevera / refrigerador",
        "nl": "koelkast"
      },
      "pos": "noun",
      "category": "housing",
      "level": "A1",
      "pron": "れいぞうこ · re-i-zou-ko",
      "warning": null,
      "exampleTarget": "共用冷蔵庫の牛乳には名前を書いてください。",
      "exampleTrans": {
        "zh-TW": "共用冰箱裡的牛奶請寫上名字。",
        "en": "Please write your name on your milk in the shared fridge.",
        "es": "Por favor, escribe tu nombre en la leche de la nevera compartida.",
        "nl": "Schrijf alsjeblieft je naam op je melk in de gedeelde koelkast."
      }
    },
    {
      "id": "ja_120",
      "target": "飲む",
      "romaji": "nomu",
      "meaning": {
        "zh-TW": "喝／吃（藥）",
        "en": "to drink / to take (medicine)",
        "es": "beber / tomar (medicina)",
        "nl": "drinken / innemen (medicijnen)"
      },
      "pos": "verb-u",
      "category": "verbs",
      "level": "A1",
      "pron": "のむ · no-mu",
      "warning": null,
      "exampleTarget": "食後にこの薬を一日三回飲んでください。",
      "exampleTrans": {
        "zh-TW": "請在飯後服用這個藥，一天三次。",
        "en": "Please take this medicine three times a day after meals.",
        "es": "Por favor, tome esta medicina tres veces al día después de comer.",
        "nl": "Neem dit medicijn alstublieft drie keer per dag na de maaltijd in."
      }
    },
    {
      "id": "ja_121",
      "target": "待つ",
      "romaji": "matsu",
      "meaning": {
        "zh-TW": "等待",
        "en": "to wait",
        "es": "esperar",
        "nl": "wachten"
      },
      "pos": "verb-u",
      "category": "verbs",
      "level": "A1",
      "pron": "まつ · ma-tsu",
      "warning": null,
      "exampleTarget": "番号が呼ばれるまで待合室でお待ちください。",
      "exampleTrans": {
        "zh-TW": "叫號前請在候診室稍候。",
        "en": "Please wait in the waiting room until your number is called.",
        "es": "Por favor, espere en la sala de espera hasta que llamen su número.",
        "nl": "Wacht alstublieft in de wachtkamer tot uw nummer wordt omgeroepen."
      }
    },
    {
      "id": "ja_122",
      "target": "聞く",
      "romaji": "kiku",
      "meaning": {
        "zh-TW": "聽／詢問",
        "en": "to listen / to ask",
        "es": "escuchar / preguntar",
        "nl": "luisteren / vragen"
      },
      "pos": "verb-u",
      "category": "verbs",
      "level": "A1",
      "pron": "きく · ki-ku",
      "warning": null,
      "exampleTarget": "分からないことがあったら、先輩に聞いてください。",
      "exampleTrans": {
        "zh-TW": "有不懂的地方請隨時問前輩。",
        "en": "If there's anything you don't understand, please ask a senior coworker.",
        "es": "Si hay algo que no entiendes, pregúntale a un compañero veterano.",
        "nl": "Als je iets niet begrijpt, vraag het dan aan een ervaren collega."
      }
    },
    {
      "id": "ja_123",
      "target": "遠い",
      "romaji": "tooi",
      "meaning": {
        "zh-TW": "遠的",
        "en": "far / distant",
        "es": "lejos / lejano",
        "nl": "ver"
      },
      "pos": "adj-i",
      "category": "verbs",
      "level": "A1",
      "pron": "とおい · to-o-i",
      "warning": null,
      "exampleTarget": "このアパートは家賃が安いけれど、駅から少し遠いです。",
      "exampleTrans": {
        "zh-TW": "這間公寓房租很便宜，但離車站有點遠。",
        "en": "This apartment has cheap rent, but it's a bit far from the station.",
        "es": "Este apartamento tiene alquiler barato, pero está un poco lejos de la estación.",
        "nl": "Dit appartement heeft een lage huur, maar het ligt wat ver van het station."
      }
    },
    {
      "id": "ja_124",
      "target": "近い",
      "romaji": "chikai",
      "meaning": {
        "zh-TW": "近的",
        "en": "near / close",
        "es": "cerca / cercano",
        "nl": "dichtbij"
      },
      "pos": "adj-i",
      "category": "verbs",
      "level": "A1",
      "pron": "ちかい · chi-ka-i",
      "warning": null,
      "exampleTarget": "コンビニと薬局が近いので、とても暮らしやすいです。",
      "exampleTrans": {
        "zh-TW": "超商跟藥局都很近，住起來非常方便。",
        "en": "The konbini and pharmacy are close by, so it's very easy to live here.",
        "es": "El konbini y la farmacia están cerca, así que es muy cómodo vivir aquí.",
        "nl": "De konbini en apotheek zijn dichtbij, dus het woont hier heel fijn."
      }
    },
    {
      "id": "ja_125",
      "target": "に",
      "romaji": "ni",
      "meaning": {
        "zh-TW": "在／到／於（助詞：時間點、目的地、存在地點）",
        "en": "at / to / in (particle for time, destination, static location)",
        "es": "en / a (partícula de tiempo, destino y ubicación estática)",
        "nl": "in / op / naar (partikel voor tijd, bestemming en vaste locatie)"
      },
      "pos": "particle",
      "category": "verbs",
      "level": "A1",
      "pron": "ni",
      "warning": {
        "zh-TW": "N5 必考助詞陷阱！存在動詞（いる／ある）與目的地用「に」（東京に住む），但「動作發生的場所」要用「で」（カフェでバイトする）。",
        "en": "Classic N5 particle trap! Use ni for destinations and static existence (Toukyou ni sumu), but use de for where an action takes place (kafe de hataraku).",
        "es": "¡Trampa clásica de N5! Usa ni para destino o existencia estática (Toukyou ni sumu), pero de para el lugar donde ocurre una acción (kafe de hataraku).",
        "nl": "Klassieke N5-valkuil! Gebruik ni voor bestemming of verblijf (Toukyou ni sumu), maar de voor de plek waar een handeling gebeurt (kafe de hataraku)."
      },
      "exampleTarget": "四月に大阪に引っ越して、九時に出勤します。",
      "exampleTrans": {
        "zh-TW": "四月搬到大阪，早上九點上班。",
        "en": "I'm moving to Osaka in April and starting work at 9 AM.",
        "es": "Me mudo a Osaka en abril y entro a trabajar a las nueve.",
        "nl": "In april verhuis ik naar Osaka en ik begin om negen uur met werken."
      }
    },
    {
      "id": "ja_126",
      "target": "割引",
      "romaji": "waribiki",
      "meaning": {
        "zh-TW": "折扣／打折",
        "en": "discount",
        "es": "descuento",
        "nl": "korting"
      },
      "pos": "noun",
      "category": "food",
      "level": "A2",
      "pron": "わりびき · wa-ri-bi-ki",
      "warning": null,
      "exampleTarget": "夜八時を過ぎると、お惣菜に二十パーセント割引のシールが貼られます。",
      "exampleTrans": {
        "zh-TW": "過了晚上八點，熟食就會貼上打八折的貼紙。",
        "en": "After 8 PM, 20% discount stickers are put on the prepared side dishes.",
        "es": "Después de las 20:00 ponen pegatinas de 20 % de descuento en la comida preparada.",
        "nl": "Na 20:00 uur worden er stickers met 20% korting op de kant-en-klaargerechten geplakt."
      }
    },
    {
      "id": "ja_127",
      "target": "半額",
      "romaji": "hangaku",
      "meaning": {
        "zh-TW": "半價／五折",
        "en": "half price",
        "es": "mitad de precio",
        "nl": "halve prijs"
      },
      "pos": "noun",
      "category": "food",
      "level": "A2",
      "pron": "はんがく · han-ga-ku",
      "warning": {
        "zh-TW": "打工度假省錢神技！日本超市關門前一至兩小時會在便當、壽司與生鮮貼上「半額」紅貼紙，晚餐常常能省下一半預算。",
        "en": "Working Holiday budget hack! Japanese supermarkets put bright red 'hangaku' (50% off) stickers on sushi and bento 1–2 hours before closing.",
        "es": "¡Truco de ahorro en Working Holiday! Los supermercados japoneses ponen pegatinas rojas de hangaku (50 %) al sushi y bento 1 o 2 horas antes de cerrar.",
        "nl": "Budgettip voor Working Holiday! Japanse supermarkten plakken 1–2 uur voor sluitingstijd rode hangaku-stickers (50% korting) op sushi en bento."
      },
      "exampleTarget": "バイト帰りに半額のお寿司を買えてラッキーでした。",
      "exampleTrans": {
        "zh-TW": "打工回程買到半價壽司，超幸運！",
        "en": "I was lucky to grab half-price sushi on my way home from my part-time job.",
        "es": "Tuve suerte de conseguir sushi a mitad de precio al volver del trabajo.",
        "nl": "Ik had geluk dat ik op weg naar huis van mijn bijbaan sushi voor de halve prijs kon kopen."
      }
    },
    {
      "id": "ja_128",
      "target": "領収書",
      "romaji": "ryoushuusho",
      "meaning": {
        "zh-TW": "正式收據／報帳憑證",
        "en": "official receipt (for expense claims)",
        "es": "recibo oficial / factura (para reembolsos)",
        "nl": "officiële kwitantie (voor declaraties)"
      },
      "pos": "noun",
      "category": "daily",
      "level": "A2",
      "pron": "りょうしゅうしょ · ryou-shuu-sho",
      "warning": {
        "zh-TW": "與一般發票收據（レシート）不同！向公司報帳或報稅需要正式收據，店員會問你「宛名はどうなさいますか？」（抬頭要寫什麼？）。",
        "en": "Different from a casual cash register receipt (reshiito)! For company reimbursements or taxes, ask for a ryoushuusho and give the payee name (atena).",
        "es": "Distinto del ticket normal (reshiito). Para reembolsos de empresa o impuestos pide un ryoushuusho y dicta el nombre del destinatario (atena).",
        "nl": "Anders dan een gewone kassabon (reshiito)! Voor zakelijke declaraties vraag je om een ryoushuusho op naam (atena)."
      },
      "exampleTarget": "すみません、会社名で領収書をお願いします。",
      "exampleTrans": {
        "zh-TW": "不好意思，請幫我開公司抬頭的收據。",
        "en": "Excuse me, could I get an official receipt under my company's name?",
        "es": "Disculpe, ¿me puede emitir un recibo oficial a nombre de la empresa?",
        "nl": "Pardon, mag ik een officiële kwitantie op naam van mijn bedrijf?"
      }
    },
    {
      "id": "ja_129",
      "target": "キャッシュカード",
      "romaji": "kyasshu kaado",
      "meaning": {
        "zh-TW": "提款卡／金融卡",
        "en": "bank ATM card / cash card",
        "es": "tarjeta de débito / cajero",
        "nl": "bankpas / pinpas (voor geldautomaat)"
      },
      "pos": "noun",
      "category": "daily",
      "level": "A2",
      "pron": "kya-sshu kaa-do",
      "warning": {
        "zh-TW": "和製英語注意！「キャッシュカード」只能用來在 ATM 提款、存款與轉帳，通常不能刷卡消費；信用卡叫做「クレジットカード」。",
        "en": "Wasei-eigo alert! A kyasshu kaado is strictly a bank ATM card for withdrawals/transfers—often NOT usable for shopping. Credit cards are kurejitto kaado.",
        "es": "¡Cuidado con el wasei-eigo! La kyasshu kaado sirve para el cajero automático, no suele servir para pagar en tiendas (esa es la kurejitto kaado).",
        "nl": "Wasei-eigo opgelet! Een kyasshu kaado is een Japanse geldautomaatpas, vaak niet geschikt voor winkelaankopen (een creditcard heet kurejitto kaado)."
      },
      "exampleTarget": "口座を開設してから一週間ほどでキャッシュカードが届きます。",
      "exampleTrans": {
        "zh-TW": "開戶後大約一週就會收到提款卡。",
        "en": "Your ATM cash card will arrive about a week after opening the account.",
        "es": "La tarjeta de cajero llega aproximadamente una semana después de abrir la cuenta.",
        "nl": "Ongeveer een week na het openen van de rekening komt je bankpas met de post."
      }
    },
    {
      "id": "ja_130",
      "target": "診察券",
      "romaji": "shinsatsuken",
      "meaning": {
        "zh-TW": "掛號證／診療卡",
        "en": "clinic patient card",
        "es": "tarjeta de paciente (de clínica)",
        "nl": "patiëntenpas (van een kliniek)"
      },
      "pos": "noun",
      "category": "daily",
      "level": "A2",
      "pron": "しんさつけん · shin-sa-tsu-ken",
      "warning": {
        "zh-TW": "日本每家診所或醫院都會發一張專屬「診察券」，複診時務必連同日本健保卡一起帶去櫃檯報到！",
        "en": "Every clinic and hospital in Japan issues its own shinsatsuken. Always bring it together with your health insurance card (hokenshou) on return visits.",
        "es": "Cada clínica en Japón emite su propia shinsatsuken. Llévala siempre junto con tu tarjeta de seguro médico (hokenshou) al volver.",
        "nl": "Elke kliniek in Japan geeft een eigen shinsatsuken uit. Neem deze bij een vervolgbezoek altijd mee samen met je zorgpas (hokenshou)."
      },
      "exampleTarget": "受付で保険証と診察券を出してください。",
      "exampleTrans": {
        "zh-TW": "請在掛號櫃檯出示健保卡與診療卡。",
        "en": "Please present your insurance card and patient card at reception.",
        "es": "Por favor, entregue su tarjeta del seguro y la tarjeta de paciente en recepción.",
        "nl": "Geef uw zorgverzekeringspas en patiëntenpas alstublieft af bij de balie."
      }
    },
    {
      "id": "ja_131",
      "target": "熱がある",
      "romaji": "netsu ga aru",
      "meaning": {
        "zh-TW": "發燒",
        "en": "to have a fever",
        "es": "tener fiebre",
        "nl": "koorts hebben"
      },
      "pos": "phrase",
      "category": "daily",
      "level": "A2",
      "pron": "ねつがある · ne-tsu ga a-ru",
      "warning": null,
      "exampleTarget": "昨夜から三十八度の熱があるので、今日は休ませてください。",
      "exampleTrans": {
        "zh-TW": "從昨晚開始就發燒到三十八度，今天請讓我請假。",
        "en": "I've had a 38°C fever since last night, so please let me take today off.",
        "es": "Tengo 38 °C de fiebre desde anoche, así que por favor déjeme faltar hoy.",
        "nl": "Ik heb sinds gisteravond 38 graden koorts, dus mag ik vandaag ziek melden?"
      }
    },
    {
      "id": "ja_132",
      "target": "予約",
      "romaji": "yoyaku",
      "meaning": {
        "zh-TW": "預約／訂位",
        "en": "reservation / appointment",
        "es": "reserva / cita",
        "nl": "reservering / afspraak"
      },
      "pos": "noun",
      "category": "daily",
      "level": "A2",
      "pron": "よやく · yo-ya-ku",
      "warning": null,
      "exampleTarget": "内科のクリニックはネットで予約できます。",
      "exampleTrans": {
        "zh-TW": "這間內科診所可以在網路上預約。",
        "en": "You can book an appointment at the internal medicine clinic online.",
        "es": "Puedes pedir cita por internet en la clínica de medicina interna.",
        "nl": "Je kunt online een afspraak maken bij de huisartsenkliniek."
      }
    },
    {
      "id": "ja_133",
      "target": "台風",
      "romaji": "taifuu",
      "meaning": {
        "zh-TW": "颱風",
        "en": "typhoon",
        "es": "tifón",
        "nl": "tyfoon"
      },
      "pos": "noun",
      "category": "daily",
      "level": "A2",
      "pron": "たいふう · ta-i-fuu",
      "warning": null,
      "exampleTarget": "台風が近づいているので、明日の電車は止まるかもしれません。",
      "exampleTrans": {
        "zh-TW": "因為颱風正在接近，明天的電車可能會停駛。",
        "en": "A typhoon is approaching, so trains might stop running tomorrow.",
        "es": "Se acerca un tifón, así que mañana podrían suspenderse los trenes.",
        "nl": "Er nadert een tyfoon, dus de treinen rijden morgen mogelijk niet."
      }
    },
    {
      "id": "ja_134",
      "target": "地震",
      "romaji": "jishin",
      "meaning": {
        "zh-TW": "地震",
        "en": "earthquake",
        "es": "terremoto / sismo",
        "nl": "aardbeving"
      },
      "pos": "noun",
      "category": "daily",
      "level": "A2",
      "pron": "じしん · ji-shin",
      "warning": null,
      "exampleTarget": "大きい地震が起きたら、まず机の下に入って頭を守ってください。",
      "exampleTrans": {
        "zh-TW": "發生大地震時，請先躲到桌子底下保護頭部。",
        "en": "If a big earthquake hits, get under a desk first and protect your head.",
        "es": "Si ocurre un terremoto fuerte, métete primero bajo la mesa y protégete la cabeza.",
        "nl": "Duik bij een grote aardbeving eerst onder een tafel en bescherm je hoofd."
      }
    },
    {
      "id": "ja_135",
      "target": "天気予報",
      "romaji": "tenkiyohou",
      "meaning": {
        "zh-TW": "氣象預報",
        "en": "weather forecast",
        "es": "pronóstico del tiempo",
        "nl": "weersverwachting"
      },
      "pos": "noun",
      "category": "daily",
      "level": "A2",
      "pron": "てんきよほう · ten-ki-yo-hou",
      "warning": null,
      "exampleTarget": "天気予報によると、夕方から雨が降るそうです。",
      "exampleTrans": {
        "zh-TW": "根據氣象預報，傍晚起好像會下雨。",
        "en": "According to the weather forecast, it's going to rain from the evening.",
        "es": "Según el pronóstico del tiempo, lloverá a partir de la tarde.",
        "nl": "Volgens de weersverwachting gaat het vanaf de avond regenen."
      }
    },
    {
      "id": "ja_136",
      "target": "水道代",
      "romaji": "suidoudai",
      "meaning": {
        "zh-TW": "水費",
        "en": "water bill",
        "es": "factura del agua",
        "nl": "waterrekening"
      },
      "pos": "noun",
      "category": "housing",
      "level": "A2",
      "pron": "すいどうだい · su-i-dou-da-i",
      "warning": null,
      "exampleTarget": "水道代は二ヶ月に一度、コンビニで払っています。",
      "exampleTrans": {
        "zh-TW": "水費每兩個月一次在超商繳費。",
        "en": "I pay the water bill once every two months at the konbini.",
        "es": "Pago la factura del agua cada dos meses en el konbini.",
        "nl": "Ik betaal de waterrekening eens per twee maanden bij de konbini."
      }
    },
    {
      "id": "ja_137",
      "target": "電気代",
      "romaji": "denkidai",
      "meaning": {
        "zh-TW": "電費",
        "en": "electricity bill",
        "es": "factura de la luz",
        "nl": "elektriciteitsrekening"
      },
      "pos": "noun",
      "category": "housing",
      "level": "A2",
      "pron": "でんきだい · den-ki-da-i",
      "warning": null,
      "exampleTarget": "夏にエアコンをつけっぱなしにしたら、電気代が高くなりました。",
      "exampleTrans": {
        "zh-TW": "夏天一直開著冷氣，電費就變貴了。",
        "en": "My electricity bill got expensive after leaving the AC on in summer.",
        "es": "Al dejar el aire acondicionado encendido en verano, la factura de la luz subió mucho.",
        "nl": "Toen ik de airco in de zomer liet aanstaan, werd de elektriciteitsrekening hoog."
      }
    },
    {
      "id": "ja_138",
      "target": "鍵をなくす",
      "romaji": "kagi wo nakusu",
      "meaning": {
        "zh-TW": "弄丟鑰匙",
        "en": "to lose one's keys",
        "es": "perder las llaves",
        "nl": "je sleutels kwijtraken"
      },
      "pos": "phrase",
      "category": "housing",
      "level": "A2",
      "pron": "かぎをなくす · ka-gi wo na-ku-su",
      "warning": null,
      "exampleTarget": "部屋の鍵をなくしたので、すぐに管理会社へ連絡しました。",
      "exampleTrans": {
        "zh-TW": "我把房間鑰匙弄丟了，立刻聯絡了物業管理公司。",
        "en": "I lost my apartment keys, so I contacted the management company right away.",
        "es": "Perdí las llaves del piso, así que avisé enseguida a la empresa administradora.",
        "nl": "Ik ben mijn huissleutels kwijtgeraakt, dus ik heb meteen de beheerder gebeld."
      }
    },
    {
      "id": "ja_139",
      "target": "掃除",
      "romaji": "souji",
      "meaning": {
        "zh-TW": "打掃／清潔",
        "en": "cleaning",
        "es": "limpieza",
        "nl": "schoonmaken"
      },
      "pos": "noun",
      "category": "housing",
      "level": "A2",
      "pron": "そうじ · sou-ji",
      "warning": null,
      "exampleTarget": "日曜日はキッチンとお風呂の掃除当番です。",
      "exampleTrans": {
        "zh-TW": "星期天輪到我打掃廚房跟浴室。",
        "en": "On Sunday it's my turn to clean the kitchen and bathroom.",
        "es": "El domingo me toca limpiar la cocina y el baño.",
        "nl": "Op zondag is het mijn beurt om de keuken en badkamer schoon te maken."
      }
    },
    {
      "id": "ja_140",
      "target": "急行",
      "romaji": "kyuukou",
      "meaning": {
        "zh-TW": "急行列車／快車",
        "en": "express train",
        "es": "tren exprés",
        "nl": "sneltrein (express)"
      },
      "pos": "noun",
      "category": "travel",
      "level": "A2",
      "pron": "きゅうこう · kyuu-kou",
      "warning": null,
      "exampleTarget": "急行は私の最寄り駅には止まりません。",
      "exampleTrans": {
        "zh-TW": "急行列車不停靠我最近的車站。",
        "en": "The express train doesn't stop at my nearest station.",
        "es": "El tren exprés no para en mi estación más cercana.",
        "nl": "De sneltrein stopt niet op mijn dichtstbijzijnde station."
      }
    },
    {
      "id": "ja_141",
      "target": "運賃",
      "romaji": "unchin",
      "meaning": {
        "zh-TW": "車資／票價",
        "en": "fare (train/bus)",
        "es": "tarifa / precio del billete",
        "nl": "ritprijs / tarief"
      },
      "pos": "noun",
      "category": "travel",
      "level": "A2",
      "pron": "うんちん · un-chin",
      "warning": null,
      "exampleTarget": "渋谷から横浜までの運賃はいくらですか。",
      "exampleTrans": {
        "zh-TW": "從澀谷到橫濱的車資是多少錢？",
        "en": "How much is the fare from Shibuya to Yokohama?",
        "es": "¿Cuánto cuesta el billete de Shibuya a Yokohama?",
        "nl": "Hoeveel kost de treinrit van Shibuya naar Yokohama?"
      }
    },
    {
      "id": "ja_142",
      "target": "休憩",
      "romaji": "kyuukei",
      "meaning": {
        "zh-TW": "休息（工作空檔）",
        "en": "break / rest (at work)",
        "es": "descanso / pausa (en el trabajo)",
        "nl": "pauze (op het werk)"
      },
      "pos": "noun",
      "category": "work",
      "level": "A2",
      "pron": "きゅうけい · kyuu-ke-i",
      "warning": null,
      "exampleTarget": "六時間以上働くときは、四十五分の休憩があります。",
      "exampleTrans": {
        "zh-TW": "工作滿六小時以上會有四十五分鐘的休息時間。",
        "en": "When working over six hours, you get a 45-minute break.",
        "es": "Cuando trabajas más de seis horas, tienes un descanso de 45 minutos.",
        "nl": "Als je langer dan zes uur werkt, krijg je 45 minuten pauze."
      }
    },
    {
      "id": "ja_143",
      "target": "遅刻",
      "romaji": "chikoku",
      "meaning": {
        "zh-TW": "遲到",
        "en": "being late / tardiness",
        "es": "llegar tarde / retraso",
        "nl": "te laat komen"
      },
      "pos": "noun",
      "category": "work",
      "level": "A2",
      "pron": "ちこく · chi-ko-ku",
      "warning": {
        "zh-TW": "日本職場非常重視守時！一般會在排班開始前 10 分鐘到場換裝準備，萬一電車延誤快遲到，哪怕只晚 5 分鐘也務必立刻打電話報備並領取延誤證明書。",
        "en": "Punctuality is huge in Japan! Aim to arrive 10 minutes early. Even if you'll only be 5 minutes late, call ahead immediately and grab a delay certificate (chien shoumeisho).",
        "es": "La puntualidad es clave en Japón. Llega 10 minutos antes; incluso si te retrasas 5 minutos, llama de inmediato y pide el certificado de retraso del tren.",
        "nl": "Stiptheid is heilig in Japan. Kom 10 minuten te vroeg; bel zelfs bij 5 minuten vertraging meteen op en vraag op het station een vertragingsbewijs."
      },
      "exampleTarget": "電車が遅れているので、十分ほど遅刻しそうです。",
      "exampleTrans": {
        "zh-TW": "因為電車誤點，我大概會遲到十分鐘。",
        "en": "My train is delayed, so I'll probably be about ten minutes late.",
        "es": "El tren lleva retraso, así que creo que llegaré unos diez minutos tarde.",
        "nl": "De trein heeft vertraging, dus ik kom waarschijnlijk tien minuten te laat."
      }
    },
    {
      "id": "ja_144",
      "target": "残業",
      "romaji": "zangyou",
      "meaning": {
        "zh-TW": "加班",
        "en": "overtime work",
        "es": "horas extras",
        "nl": "overwerk"
      },
      "pos": "noun",
      "category": "work",
      "level": "A2",
      "pron": "ざんぎょう · zan-gyou",
      "warning": null,
      "exampleTarget": "今月は忙しいので、少し残業が増えています。",
      "exampleTrans": {
        "zh-TW": "這個月比較忙，所以加班變多了一點。",
        "en": "It's busy this month, so my overtime hours have increased a bit.",
        "es": "Este mes hay mucho trabajo, así que han aumentado un poco las horas extras.",
        "nl": "Het is druk deze maand, dus ik maak wat meer overuren."
      }
    },
    {
      "id": "ja_145",
      "target": "注文",
      "romaji": "chuumon",
      "meaning": {
        "zh-TW": "點餐／下單",
        "en": "order (restaurant or online)",
        "es": "pedido (restaurante o tienda en línea)",
        "nl": "bestelling (restaurant of online)"
      },
      "pos": "noun",
      "category": "food",
      "level": "A2",
      "pron": "ちゅうもん · chuu-mon",
      "warning": null,
      "exampleTarget": "すみません、注文をお願いします。",
      "exampleTrans": {
        "zh-TW": "不好意思，我要點餐。",
        "en": "Excuse me, I'd like to order please.",
        "es": "Disculpe, queremos pedir, por favor.",
        "nl": "Pardon, we willen graag bestellen."
      }
    },
    {
      "id": "ja_146",
      "target": "変える",
      "romaji": "kaeru",
      "meaning": {
        "zh-TW": "改變／更換",
        "en": "to change (something)",
        "es": "cambiar (algo)",
        "nl": "veranderen / wijzigen"
      },
      "pos": "verb-ru",
      "category": "verbs",
      "level": "A2",
      "pron": "かえる · ka-e-ru",
      "warning": null,
      "exampleTarget": "引っ越したら、銀行の住所を変えなければなりません。",
      "exampleTrans": {
        "zh-TW": "搬家後必須更改銀行的登記地址。",
        "en": "After moving, I have to update my address with the bank.",
        "es": "Al mudarme, tengo que cambiar mi dirección en el banco.",
        "nl": "Na de verhuizing moet ik mijn adres bij de bank wijzigen."
      }
    },
    {
      "id": "ja_147",
      "target": "決める",
      "romaji": "kimeru",
      "meaning": {
        "zh-TW": "決定",
        "en": "to decide",
        "es": "decidir",
        "nl": "beslissen"
      },
      "pos": "verb-ru",
      "category": "verbs",
      "level": "A2",
      "pron": "きめる · ki-me-ru",
      "warning": null,
      "exampleTarget": "内見してから、どの部屋にするか決めます。",
      "exampleTrans": {
        "zh-TW": "看過房子之後再決定要租哪一間。",
        "en": "I'll decide which room to pick after viewing them.",
        "es": "Decidiré qué habitación elegir después de visitarla.",
        "nl": "Ik beslis na de bezichtiging welke kamer ik neem."
      }
    },
    {
      "id": "ja_148",
      "target": "払う",
      "romaji": "harau",
      "meaning": {
        "zh-TW": "支付／付錢",
        "en": "to pay",
        "es": "pagar",
        "nl": "betalen"
      },
      "pos": "verb-u",
      "category": "verbs",
      "level": "A2",
      "pron": "はらう · ha-ra-u",
      "warning": null,
      "exampleTarget": "ここは現金しか使えないので、現金で払います。",
      "exampleTrans": {
        "zh-TW": "這裡只能付現，所以我用現金付。",
        "en": "This place only takes cash, so I'll pay in cash.",
        "es": "Aquí solo aceptan efectivo, así que pago en efectivo.",
        "nl": "Hier kun je alleen contant betalen, dus ik betaal cash."
      }
    },
    {
      "id": "ja_149",
      "target": "助かる",
      "romaji": "tasukaru",
      "meaning": {
        "zh-TW": "幫了大忙／得救了",
        "en": "to be helped / what a lifesaver",
        "es": "ser de gran ayuda / salvarse",
        "nl": "geholpen zijn / wat een redding"
      },
      "pos": "verb-u",
      "category": "expressions",
      "level": "A2",
      "pron": "たすかる · ta-su-ka-ru",
      "warning": {
        "zh-TW": "超地道的高頻感謝語！同事幫你代班或朋友借你傘時，說「ほんとうに助かります！」（真的幫了我大忙！）比單純說謝謝更顯得自然貼心。",
        "en": "Super natural gratitude phrase! Saying 'Hontou ni tasukarimasu!' (That really saves me / helps so much!) sounds much warmer than a plain thank you.",
        "es": "¡Expresión muy natural de gratitud! Decir «Hontou ni tasukarimasu» (¡me salvas la vida / qué gran ayuda!) suena más cercano que un simple gracias.",
        "nl": "Heel natuurlijke manier om iemand te bedanken! 'Hontou ni tasukarimasu!' (dat helpt enorm!) klinkt veel warmer dan alleen bedankt."
      },
      "exampleTarget": "シフトを代わってくれて本当に助かりました！",
      "exampleTrans": {
        "zh-TW": "謝謝你幫我代班，真的幫了大忙！",
        "en": "Thank you for covering my shift—you really saved me!",
        "es": "¡Gracias por cubrir mi turno, me has salvado!",
        "nl": "Bedankt dat je mijn dienst overnam, je hebt me echt gered!"
      }
    },
    {
      "id": "ja_150",
      "target": "気をつけて",
      "romaji": "ki wo tsukete",
      "meaning": {
        "zh-TW": "小心／路上注意安全",
        "en": "take care / be careful",
        "es": "ten cuidado / cuídate",
        "nl": "pas goed op / wees voorzichtig"
      },
      "pos": "phrase",
      "category": "greetings",
      "level": "A2",
      "pron": "きをつけて · ki wo tsu-ke-te",
      "warning": null,
      "exampleTarget": "夜は暗いから、気をつけて帰ってね。",
      "exampleTrans": {
        "zh-TW": "晚上很暗，回家路上小心喔。",
        "en": "It's dark at night, so get home safely!",
        "es": "Está oscuro por la noche, así que vuelve con cuidado.",
        "nl": "Het is donker buiten, kom veilig thuis hè."
      }
    },
    {
      "id": "ja_151",
      "target": "口座開設",
      "romaji": "kouza kaisetsu",
      "meaning": {
        "zh-TW": "銀行開戶",
        "en": "opening a bank account",
        "es": "apertura de cuenta bancaria",
        "nl": "een bankrekening openen"
      },
      "pos": "noun",
      "category": "daily",
      "level": "B1",
      "pron": "こうざかいせつ · kou-za ka-i-se-tsu",
      "warning": {
        "zh-TW": "打工度假新手指南！日本大型銀行多半要求居住滿半年才能開戶，剛入境建議先去郵貯銀行（ゆうちょ銀行）辦理「口座開設」，攜帶在留卡、護照與日本手機號碼。",
        "en": "Working Holiday tip! Many major Japanese banks require 6 months of residency, so new arrivals usually open their first account at Japan Post Bank (Yuucho) with a residence card and phone number.",
        "es": "¡Consejo Working Holiday! Muchos bancos exigen 6 meses de residencia; al llegar, lo más práctico es abrir cuenta en Japan Post Bank (Yuucho) con tu tarjeta de residencia.",
        "nl": "Working Holiday-tip! Grote banken eisen vaak 6 maanden verblijf; begin daarom meestal bij Japan Post Bank (Yuucho) met je verblijfskaart en Japanse nummer."
      },
      "exampleTarget": "ゆうちょ銀行で口座開設の手続きをしました。",
      "exampleTrans": {
        "zh-TW": "我在郵貯銀行辦理了開戶手續。",
        "en": "I completed the procedure to open an account at Japan Post Bank.",
        "es": "Hice los trámites para abrir una cuenta en Japan Post Bank.",
        "nl": "Ik heb de aanvraag voor een rekening bij Japan Post Bank afgerond."
      }
    },
    {
      "id": "ja_152",
      "target": "引き出す",
      "romaji": "hikidasu",
      "meaning": {
        "zh-TW": "提款／領錢",
        "en": "to withdraw (cash)",
        "es": "retirar (dinero)",
        "nl": "opnemen (geld)"
      },
      "pos": "verb-u",
      "category": "verbs",
      "level": "B1",
      "pron": "ひきだす · hi-ki-da-su",
      "warning": null,
      "exampleTarget": "コンビニのATMで三万円引き出しました。",
      "exampleTrans": {
        "zh-TW": "我在超商的 ATM 領了三萬日圓。",
        "en": "I withdrew 30,000 yen at the konbini ATM.",
        "es": "Retiré 30 000 yenes en el cajero del konbini.",
        "nl": "Ik heb 30.000 yen gepind bij de geldautomaat in de konbini."
      }
    },
    {
      "id": "ja_153",
      "target": "処方箋",
      "romaji": "shohousen",
      "meaning": {
        "zh-TW": "處方箋",
        "en": "medical prescription",
        "es": "receta médica",
        "nl": "doktersrecept"
      },
      "pos": "noun",
      "category": "daily",
      "level": "B1",
      "pron": "しょほうせん · sho-hou-sen",
      "warning": {
        "zh-TW": "日本採醫藥分業！看完診後診所只會給你處方箋，必須在含看診當天的 4 天內拿到外面的「調劑藥局」領藥，過期就失效了。",
        "en": "Clinics and pharmacies are separate in Japan! A shohousen expires in just 4 days (including the issue date), so take it to a dispensing pharmacy (chouzai yakkyoku) promptly.",
        "es": "En Japón la consulta y la farmacia van por separado. La receta (shohousen) caduca en solo 4 días, así que llévala pronto a una farmacia de dispensación.",
        "nl": "Kliniek en apotheek zijn in Japan gescheiden! Een recept (shohousen) is slechts 4 dagen geldig (inclusief de dag van uitgifte), dus ga snel naar een apotheek."
      },
      "exampleTarget": "病院でもらった処方箋を近くの調剤薬局に持っていきました。",
      "exampleTrans": {
        "zh-TW": "我拿著醫院開的處方箋去了附近的調劑藥局。",
        "en": "I took the prescription I got at the clinic to a nearby pharmacy.",
        "es": "Llevé la receta que me dieron en la clínica a una farmacia cercana.",
        "nl": "Ik bracht het recept van de kliniek naar een apotheek in de buurt."
      }
    },
    {
      "id": "ja_154",
      "target": "花粉症",
      "romaji": "kafunshou",
      "meaning": {
        "zh-TW": "花粉症",
        "en": "hay fever / pollen allergy",
        "es": "alergia al polen / fiebre del heno",
        "nl": "hooikoorts / pollenallergie"
      },
      "pos": "noun",
      "category": "daily",
      "level": "B1",
      "pron": "かふんしょう · ka-fun-shou",
      "warning": null,
      "exampleTarget": "春になると花粉症で目がとてもかゆくなります。",
      "exampleTrans": {
        "zh-TW": "一到春天就因為花粉症眼睛癢到不行。",
        "en": "In spring my eyes get super itchy because of hay fever.",
        "es": "En primavera me pican muchísimo los ojos por la alergia al polen.",
        "nl": "In de lente jeuken mijn ogen enorm door hooikoorts."
      }
    },
    {
      "id": "ja_155",
      "target": "賞味期限",
      "romaji": "shoumikigen",
      "meaning": {
        "zh-TW": "賞味期限／最佳賞味期",
        "en": "best-before date",
        "es": "fecha de consumo preferente",
        "nl": "ten minste houdbaar tot (THT)"
      },
      "pos": "noun",
      "category": "food",
      "level": "B1",
      "pron": "しょうみきげん · shou-mi-ki-gen",
      "warning": {
        "zh-TW": "別和「消費期限」搞混！「賞味期限」多標示在零食與飲料上，指「最美味的期限」；便當與生鮮標的是「消費期限」，過了就不建議食用。",
        "en": "Don't confuse with shouhikigen (use-by date)! Shoumikigen means peak flavor on snacks/drinks, whereas shouhikigen on bento/meat is a strict food-safety deadline.",
        "es": "¡No lo confundas con shouhikigen (caducidad)! Shoumikigen indica sabor óptimo en snacks, mientras que shouhikigen en bentos y carnes es el límite seguro de consumo.",
        "nl": "Verwar dit niet met shouhikigen (TGT)! Shoumikigen staat voor optimale smaak op snacks; shouhikigen op bento en vlees is de uiterste gebruiksdatum."
      },
      "exampleTarget": "このカップ麺は賞味期限がまだ半年以上あります。",
      "exampleTrans": {
        "zh-TW": "這碗泡麵的賞味期限還有半年以上。",
        "en": "These cup noodles still have over six months left before their best-before date.",
        "es": "Estos fideos instantáneos aún tienen más de seis meses de consumo preferente.",
        "nl": "Deze cupnoedels zijn nog meer dan een half jaar houdbaar."
      }
    },
    {
      "id": "ja_156",
      "target": "不在票",
      "romaji": "fuzaihyou",
      "meaning": {
        "zh-TW": "未送達通知單／招領單",
        "en": "missed delivery notice",
        "es": "aviso de entrega fallida",
        "nl": "niet-thuisbericht (pakketdienst)"
      },
      "pos": "noun",
      "category": "daily",
      "level": "B1",
      "pron": "ふざいひょう · fu-za-i-hyou",
      "warning": null,
      "exampleTarget": "ポストに不在票が入っていたので、夜に受け取ることにしました。",
      "exampleTrans": {
        "zh-TW": "信箱裡有不在通知單，所以我決定改約晚上收件。",
        "en": "There was a missed delivery slip in my mailbox, so I arranged to receive it tonight.",
        "es": "Había un aviso de entrega en el buzón, así que pedí recibir el paquete por la noche.",
        "nl": "Er lag een niet-thuisbericht in de brievenbus, dus ik laat het vanavond bezorgen."
      }
    },
    {
      "id": "ja_157",
      "target": "再配達",
      "romaji": "saihaitatsu",
      "meaning": {
        "zh-TW": "重新配送／再次投遞",
        "en": "redelivery",
        "es": "reentrega / nuevo envío a domicilio",
        "nl": "herbezorging"
      },
      "pos": "noun",
      "category": "daily",
      "level": "B1",
      "pron": "さいはいたつ · sa-i-ha-i-ta-tsu",
      "warning": {
        "zh-TW": "日本宅配超貼心！掃描不在票上的 QR Code 就能免費線上預約「再配達」並指定時段（如 19:00–21:00），不用硬著頭皮打日文電話。",
        "en": "Super convenient in Japan! Scan the QR code on your missed-delivery slip to book a free redelivery time window (e.g., 19:00–21:00) online without making a phone call.",
        "es": "¡Muy práctico en Japón! Escanea el código QR del aviso para programar una reentrega gratuita en tu franja horaria (ej. 19:00–21:00) sin tener que llamar.",
        "nl": "Superhandig in Japan! Scan de QR-code op het niet-thuisbericht om gratis een nieuw tijdvak (bijv. 19:00–21:00) te kiezen zonder te hoeven bellen."
      },
      "exampleTarget": "スマホから明日の午前中に再配達を依頼しました。",
      "exampleTrans": {
        "zh-TW": "我用手機申請了明天上午重新配送。",
        "en": "I requested redelivery for tomorrow morning from my smartphone.",
        "es": "Solicité la reentrega para mañana por la mañana desde el móvil.",
        "nl": "Ik heb via mijn telefoon herbezorging voor morgenochtend aangevraagd."
      }
    },
    {
      "id": "ja_158",
      "target": "宅配ボックス",
      "romaji": "takuhai bokkusu",
      "meaning": {
        "zh-TW": "社區宅配櫃／包裹置物櫃",
        "en": "parcel delivery locker",
        "es": "casillero de paquetería",
        "nl": "pakketkluis (in appartementencomplex)"
      },
      "pos": "noun",
      "category": "housing",
      "level": "B1",
      "pron": "たくはいぼっくす · ta-ku-ha-i bo-kku-su",
      "warning": null,
      "exampleTarget": "宅配ボックス付きのマンションなら、仕事中でも荷物を受け取れます。",
      "exampleTrans": {
        "zh-TW": "如果是附有宅配櫃的大樓，上班不在家也能收包裹。",
        "en": "In an apartment building with parcel lockers, you can receive packages even while at work.",
        "es": "En un edificio con casilleros de paquetería puedes recibir paquetes aunque estés trabajando.",
        "nl": "In een appartementencomplex met pakketkluizen kun je ook tijdens werktijd pakketjes ontvangen."
      }
    },
    {
      "id": "ja_159",
      "target": "避難",
      "romaji": "hinan",
      "meaning": {
        "zh-TW": "避難／撤離",
        "en": "evacuation / taking shelter",
        "es": "evacuación / refugio",
        "nl": "evacuatie / schuilen"
      },
      "pos": "noun",
      "category": "daily",
      "level": "B1",
      "pron": "ひなん · hi-nan",
      "warning": null,
      "exampleTarget": "川の近くに住んでいるので、大雨のときは早めに避難します。",
      "exampleTrans": {
        "zh-TW": "因為住在河邊，下豪雨時會提早撤離避難。",
        "en": "Since I live near a river, I evacuate early during heavy rain.",
        "es": "Como vivo cerca de un río, evacuo con antelación cuando llueve muy fuerte.",
        "nl": "Omdat ik bij een rivier woon, evacueer ik op tijd bij zware regenval."
      }
    },
    {
      "id": "ja_160",
      "target": "騒音",
      "romaji": "souon",
      "meaning": {
        "zh-TW": "噪音",
        "en": "noise / noise disturbance",
        "es": "ruido / molestia sonora",
        "nl": "geluidsoverlast / lawaai"
      },
      "pos": "noun",
      "category": "housing",
      "level": "B1",
      "pron": "そうおん · sou-on",
      "warning": null,
      "exampleTarget": "木造アパートは壁が薄いので、夜中の騒音に気をつけてください。",
      "exampleTrans": {
        "zh-TW": "木造公寓隔音較薄，請注意半夜不要製造噪音。",
        "en": "Wooden apartments have thin walls, so please watch out for late-night noise.",
        "es": "Los apartamentos de madera tienen paredes finas, así que cuida el ruido por la noche.",
        "nl": "Houten appartementen zijn gehorig, dus let 's nachts goed op geluidsoverlast."
      }
    },
    {
      "id": "ja_161",
      "target": "通勤手当",
      "romaji": "tsuukin teate",
      "meaning": {
        "zh-TW": "通勤津貼",
        "en": "commuting allowance",
        "es": "subsidio de transporte",
        "nl": "reiskostenvergoeding"
      },
      "pos": "noun",
      "category": "work",
      "level": "B1",
      "pron": "つうきんてあて · tsuu-kin te-a-te",
      "warning": null,
      "exampleTarget": "この職場は月二万円まで通勤手当が出ます。",
      "exampleTrans": {
        "zh-TW": "這份工作每月最高補助兩萬日圓的通勤津貼。",
        "en": "This workplace pays a commuting allowance of up to 20,000 yen per month.",
        "es": "Este trabajo ofrece un subsidio de transporte de hasta 20 000 yenes al mes.",
        "nl": "Deze werkplek geeft een reiskostenvergoeding tot 20.000 yen per maand."
      }
    },
    {
      "id": "ja_162",
      "target": "給与明細",
      "romaji": "kyuuyo meisai",
      "meaning": {
        "zh-TW": "薪資單／薪資明細",
        "en": "payslip / salary statement",
        "es": "nómina / recibo de sueldo",
        "nl": "loonstrook"
      },
      "pos": "noun",
      "category": "work",
      "level": "B1",
      "pron": "きゅうよめいさい · kyuu-yo me-i-sa-i",
      "warning": null,
      "exampleTarget": "毎月の給与明細で所得税と残業代を確認しています。",
      "exampleTrans": {
        "zh-TW": "我每個月都會在薪資明細上核對所得稅跟加班費。",
        "en": "I check my income tax and overtime pay on my payslip every month.",
        "es": "Reviso el impuesto sobre la renta y las horas extras en mi nómina cada mes.",
        "nl": "Ik controleer elke maand de inkomstenbelasting en overuren op mijn loonstrook."
      }
    },
    {
      "id": "ja_163",
      "target": "欠勤",
      "romaji": "kekkin",
      "meaning": {
        "zh-TW": "缺勤／請假未出勤",
        "en": "absence from work",
        "es": "ausencia laboral",
        "nl": "verzuim / afwezigheid van werk"
      },
      "pos": "noun",
      "category": "work",
      "level": "B1",
      "pron": "けっきん · ke-kkin",
      "warning": null,
      "exampleTarget": "体調不良のため、本日は欠勤のご連絡をいたします。",
      "exampleTrans": {
        "zh-TW": "因身體不適，謹此通知今日請假無法出勤。",
        "en": "I am contacting you to report my absence today due to poor health.",
        "es": "Me pongo en contacto para avisar de mi ausencia hoy por motivos de salud.",
        "nl": "Ik neem contact op om mij vandaag wegens ziekte afwezig te melden."
      }
    },
    {
      "id": "ja_164",
      "target": "契約書",
      "romaji": "keiyakusho",
      "meaning": {
        "zh-TW": "合約書／契約書",
        "en": "written contract / agreement",
        "es": "contrato escrito",
        "nl": "schriftelijk contract"
      },
      "pos": "noun",
      "category": "housing",
      "level": "B1",
      "pron": "けいやくしょ · ke-i-ya-ku-sho",
      "warning": null,
      "exampleTarget": "サインする前に、賃貸契約書の退去条件をよく読みました。",
      "exampleTrans": {
        "zh-TW": "簽名之前我仔細讀了租賃合約書上的退租條件。",
        "en": "Before signing, I carefully read the move-out terms in the lease contract.",
        "es": "Antes de firmar, leí bien las condiciones de salida en el contrato de alquiler.",
        "nl": "Voor het tekenen heb ik de opzegvoorwaarden in het huurcontract goed gelezen."
      }
    },
    {
      "id": "ja_165",
      "target": "解約",
      "romaji": "kaiyaku",
      "meaning": {
        "zh-TW": "解約／取消合約",
        "en": "cancellation of a contract",
        "es": "cancelación de contrato",
        "nl": "opzegging van een contract"
      },
      "pos": "noun",
      "category": "daily",
      "level": "B1",
      "pron": "かいやく · ka-i-ya-ku",
      "warning": null,
      "exampleTarget": "帰国の一ヶ月前までにSIMカードとWi-Fiを解約します。",
      "exampleTrans": {
        "zh-TW": "回國前一個月內要把 SIM 卡跟 Wi-Fi 解約。",
        "en": "I'll cancel my SIM card and Wi-Fi at least a month before returning home.",
        "es": "Cancelaré la tarjeta SIM y el Wi-Fi al menos un mes antes de volver a mi país.",
        "nl": "Minstens een maand voor mijn terugkeer zeg ik mijn simkaart en wifi op."
      }
    },
    {
      "id": "ja_166",
      "target": "手数料",
      "romaji": "tesuuryou",
      "meaning": {
        "zh-TW": "手續費",
        "en": "handling fee / transaction fee",
        "es": "comisión / tarifa de gestión",
        "nl": "administratiekosten / transactiekosten"
      },
      "pos": "noun",
      "category": "daily",
      "level": "B1",
      "pron": "てすうりょう · te-suu-ryou",
      "warning": null,
      "exampleTarget": "平日の昼間なら、ATMの引き出し手数料は無料です。",
      "exampleTrans": {
        "zh-TW": "平日白天的話，ATM 提款手續費免費。",
        "en": "During weekday daytime hours, ATM withdrawal fees are free.",
        "es": "En horario diurno entre semana, no cobran comisión por retirar en el cajero.",
        "nl": "Doordeweeks overdag is geld opnemen bij de automaat gratis."
      }
    },
    {
      "id": "ja_167",
      "target": "乗り過ごす",
      "romaji": "norisugosu",
      "meaning": {
        "zh-TW": "坐過站",
        "en": "to miss one's stop / ride past one's station",
        "es": "pasarse de parada / estación",
        "nl": "je halte of station voorbijrijden"
      },
      "pos": "verb-u",
      "category": "travel",
      "level": "B1",
      "pron": "のりすごす · no-ri-su-go-su",
      "warning": null,
      "exampleTarget": "電車で寝てしまい、二駅も乗り過ごしてしまいました。",
      "exampleTrans": {
        "zh-TW": "在電車上不小心睡著，竟然坐過了兩站。",
        "en": "I fell asleep on the train and rode two stations past my stop.",
        "es": "Me quedé dormido en el tren y me pasé dos estaciones.",
        "nl": "Ik viel in slaap in de trein en reed twee stations te ver."
      }
    },
    {
      "id": "ja_168",
      "target": "満員電車",
      "romaji": "manin densha",
      "meaning": {
        "zh-TW": "擠滿人的通勤電車",
        "en": "packed rush-hour train",
        "es": "tren abarrotado (hora punta)",
        "nl": "bomvolle spitsuurtrein"
      },
      "pos": "noun",
      "category": "travel",
      "level": "B1",
      "pron": "まんいんでんしゃ · ma-n-in den-sha",
      "warning": null,
      "exampleTarget": "朝の満員電車ではリュックを前に抱えるのがマナーです。",
      "exampleTrans": {
        "zh-TW": "搭早上的尖峰電車時，把後背包背在胸前是基本禮儀。",
        "en": "On a packed morning train, holding your backpack in front of you is good etiquette.",
        "es": "En el tren abarrotado de la mañana, es buena educación llevar la mochila delante.",
        "nl": "In een volle ochtendtrein is het netjes om je rugzak op je buik te dragen."
      }
    },
    {
      "id": "ja_169",
      "target": "食べ放題",
      "romaji": "tabehoudai",
      "meaning": {
        "zh-TW": "吃到飽",
        "en": "all-you-can-eat",
        "es": "tenedor libre / come todo lo que puedas",
        "nl": "all-you-can-eat / onbeperkt eten"
      },
      "pos": "noun",
      "category": "food",
      "level": "B1",
      "pron": "たべほうだい · ta-be-hou-da-i",
      "warning": null,
      "exampleTarget": "送別会で焼肉の食べ放題コースを予約しました。",
      "exampleTrans": {
        "zh-TW": "歡送會我們預約了燒肉吃到飽方案。",
        "en": "We booked an all-you-can-eat yakiniku course for the farewell party.",
        "es": "Reservamos un menú de barbacoa japonesa de tenedor libre para la fiesta de despedida.",
        "nl": "We hebben een all-you-can-eat yakiniku-menu geboekt voor het afscheidsfeest."
      }
    },
    {
      "id": "ja_170",
      "target": "慣れる",
      "romaji": "nareru",
      "meaning": {
        "zh-TW": "習慣／適應",
        "en": "to get used to",
        "es": "acostumbrarse",
        "nl": "wennen aan"
      },
      "pos": "verb-ru",
      "category": "verbs",
      "level": "B1",
      "pron": "なれる · na-re-ru",
      "warning": null,
      "exampleTarget": "日本に来て三ヶ月で、ゴミの分別にもすっかり慣れました。",
      "exampleTrans": {
        "zh-TW": "來日本三個月，我已經完全習慣垃圾分類了。",
        "en": "Three months into living in Japan, I've completely gotten used to sorting trash.",
        "es": "Tras tres meses en Japón, ya me he acostumbrado del todo a separar la basura.",
        "nl": "Na drie maanden in Japan ben ik helemaal gewend geraakt aan het scheiden van afval."
      }
    },
    {
      "id": "ja_171",
      "target": "預ける",
      "romaji": "azukeru",
      "meaning": {
        "zh-TW": "寄存（行李）／存入（金錢）",
        "en": "to deposit (money) / to check in or store (luggage)",
        "es": "depositar (dinero) / dejar en consigna (equipaje)",
        "nl": "storten (geld) / in bewaring geven (bagage)"
      },
      "pos": "verb-ru",
      "category": "verbs",
      "level": "B1",
      "pron": "あずける · a-zu-ke-ru",
      "warning": null,
      "exampleTarget": "チェックイン前に、駅のコインロッカーにスーツケースを預けました。",
      "exampleTrans": {
        "zh-TW": "辦理入住前，我先把行李箱寄放在車站的投幣置物櫃。",
        "en": "Before check-in, I stored my suitcase in a coin locker at the station.",
        "es": "Antes del check-in, dejé la maleta en una taquilla de la estación.",
        "nl": "Voor het inchecken heb ik mijn koffer in een kluisje op het station gezet."
      }
    },
    {
      "id": "ja_172",
      "target": "問い合わせ",
      "romaji": "toiawase",
      "meaning": {
        "zh-TW": "詢問／客服洽詢",
        "en": "inquiry / customer contact",
        "es": "consulta / atención al cliente",
        "nl": "navraag / contactaanvraag"
      },
      "pos": "noun",
      "category": "daily",
      "level": "B1",
      "pron": "といあわせ · to-i-a-wa-se",
      "warning": null,
      "exampleTarget": "不明な点は、ホームページのお問い合わせフォームからご連絡ください。",
      "exampleTrans": {
        "zh-TW": "如有任何疑問，請透過官網的客服表單與我們聯絡。",
        "en": "If anything is unclear, please contact us via the website inquiry form.",
        "es": "Si tiene dudas, contáctenos a través del formulario de consulta en la web.",
        "nl": "Neem bij vragen contact met ons op via het contactformulier op de website."
      }
    },
    {
      "id": "ja_173",
      "target": "なるほど",
      "romaji": "naruhodo",
      "meaning": {
        "zh-TW": "原來如此／確實有道理",
        "en": "I see / that makes sense",
        "es": "ya veo / tiene sentido",
        "nl": "aha / dat klinkt logisch"
      },
      "pos": "adv",
      "category": "expressions",
      "level": "B1",
      "pron": "na-ru-ho-do",
      "warning": {
        "zh-TW": "職場敬語陷阱！對同輩或朋友說「なるほど」很自然，但對上司或長輩說會帶有「我認同你的說法」的上對下語氣，建議改用「勉強になります」或「おっしゃる通りです」。",
        "en": "Workplace politeness trap! Naruhodo is great with peers, but avoid saying it to bosses—it subtly implies you're evaluating their statement. Use 'Benkyou ni narimasu' instead.",
        "es": "¡Trampa de cortesía laboral! Naruhodo está bien con compañeros, pero evítalo con jefes (suena algo evaluativo). Mejor di «Benkyou ni narimasu».",
        "nl": "Beleefdheidsvalkuil op het werk! Naruhodo is prima met collega's, maar vermijd het tegen bazen; het klinkt licht belerend. Gebruik liever 'Benkyou ni narimasu'."
      },
      "exampleTarget": "なるほど、だからこの書類にハンコが必要なんですね。",
      "exampleTrans": {
        "zh-TW": "原來如此，所以這份文件才需要蓋印章啊。",
        "en": "I see, so that's why this document requires a personal stamp.",
        "es": "Ya veo, por eso este documento necesita sello personal.",
        "nl": "Aha, daarom is er dus een stempel nodig op dit document."
      }
    },
    {
      "id": "ja_174",
      "target": "やっぱり",
      "romaji": "yappari",
      "meaning": {
        "zh-TW": "果然／還是",
        "en": "as expected / after all",
        "es": "como esperaba / al final",
        "nl": "zoals verwacht / toch maar"
      },
      "pos": "adv",
      "category": "expressions",
      "level": "B1",
      "pron": "ya-ppa-ri",
      "warning": null,
      "exampleTarget": "迷ったけれど、やっぱり駅から近い部屋に決めました。",
      "exampleTrans": {
        "zh-TW": "猶豫了一下，果然還是決定選離車站近的房間。",
        "en": "I hesitated, but I decided on the room close to the station after all.",
        "es": "Lo dudé un poco, pero al final me quedé con la habitación cerca de la estación.",
        "nl": "Ik twijfelde even, maar ik heb toch maar gekozen voor de kamer dicht bij het station."
      }
    },
    {
      "id": "ja_175",
      "target": "おかげさまで",
      "romaji": "okagesama de",
      "meaning": {
        "zh-TW": "託您的福／幸虧",
        "en": "thanks to you / fortunately",
        "es": "gracias a usted / por suerte",
        "nl": "dankzij u / gelukkig"
      },
      "pos": "phrase",
      "category": "greetings",
      "level": "B1",
      "pron": "o-ka-ge-sa-ma de",
      "warning": null,
      "exampleTarget": "おかげさまで、無事にアルバイトが決まりました。",
      "exampleTrans": {
        "zh-TW": "託您的福，我順利找到打工了。",
        "en": "Thanks to your support, I successfully landed a part-time job.",
        "es": "Gracias a su apoyo, conseguí el trabajo de medio tiempo sin problemas.",
        "nl": "Dankzij uw hulp heb ik gelukkig een bijbaan gevonden."
      }
    },
    {
      "id": "ja_176",
      "target": "源泉徴収",
      "romaji": "gensen choushuu",
      "meaning": {
        "zh-TW": "薪資預扣所得稅",
        "en": "tax withholding at source",
        "es": "retención de impuestos en origen",
        "nl": "loonheffing / bronbelasting"
      },
      "pos": "noun",
      "category": "work",
      "level": "B2",
      "pron": "げんせんちょうしゅう · gen-sen chou-shuu",
      "warning": {
        "zh-TW": "打工度假必懂稅務！非居住者身分（原則上在日未滿一年）的打工薪資可能會被適用 20.42% 的預扣所得稅率，務必在報到前向雇主確認扣稅規則。",
        "en": "Crucial Working Holiday tax term! Non-residents (typically under 1 year in Japan) may have a flat 20.42% income tax withheld—confirm your tax status with your employer early.",
        "es": "¡Término fiscal clave en Working Holiday! A los no residentes (normalmente menos de 1 año en Japón) se les puede retener un 20,42 % de impuestos; confírmalo con tu empleador.",
        "nl": "Belangrijke belastingterm voor Working Holiday! Bij niet-ingezetenen (meestal korter dan 1 jaar in Japan) kan 20,42% loonbelasting worden ingehouden; check dit met je werkgever."
      },
      "exampleTarget": "毎月の給料から所得税が源泉徴収されています。",
      "exampleTrans": {
        "zh-TW": "每個月的薪水都會先預扣所得稅。",
        "en": "Income tax is withheld from my monthly paycheck at source.",
        "es": "El impuesto sobre la renta se retiene directamente de mi sueldo mensual.",
        "nl": "De inkomstenbelasting wordt elke maand direct op mijn salaris ingehouden."
      }
    },
    {
      "id": "ja_177",
      "target": "年末調整",
      "romaji": "nenmatsu chousei",
      "meaning": {
        "zh-TW": "年末稅務調整（雇主代辦退補稅）",
        "en": "year-end tax adjustment",
        "es": "ajuste fiscal de fin de año",
        "nl": "eindejaarsbelastingverrekening"
      },
      "pos": "noun",
      "category": "work",
      "level": "B2",
      "pron": "ねんまつちょうせい · nen-ma-tsu chou-se-i",
      "warning": {
        "zh-TW": "年底若有在單一公司持續受雇（居住者身分），雇主會在 11–12 月代辦「年末調整」結算退稅；若同時打兩份以上工或中途離職，則須隔年自己做「確定申告」。",
        "en": "If employed at one company as a resident through December, your employer files nenmatsu chousei to refund overpaid tax. If you held multiple jobs or quit mid-year, file kakutei shinkoku yourself.",
        "es": "Si trabajas en una sola empresa en diciembre como residente, la empresa hace el nenmatsu chousei. Si tuviste varios empleos, deberás presentar el kakutei shinkoku.",
        "nl": "Werk je in december als ingezetene bij één werkgever, dan regelt die de nenmatsu chousei. Bij meerdere banen doe je zelf belastingaangifte (kakutei shinkoku)."
      },
      "exampleTarget": "十一月中に年末調整の書類を会社に提出してください。",
      "exampleTrans": {
        "zh-TW": "請於十一月底前將年末調整的資料繳交給公司。",
        "en": "Please submit your year-end tax adjustment forms to the company within November.",
        "es": "Por favor, entrega los documentos del ajuste fiscal de fin de año en noviembre.",
        "nl": "Lever de formulieren voor de eindejaarsverrekening alstublieft in november in."
      }
    },
    {
      "id": "ja_178",
      "target": "住民税",
      "romaji": "juuminzei",
      "meaning": {
        "zh-TW": "住民稅／地方居民稅",
        "en": "municipal / resident tax",
        "es": "impuesto municipal de residencia",
        "nl": "gemeentelijke inwonersbelasting"
      },
      "pos": "noun",
      "category": "daily",
      "level": "B2",
      "pron": "じゅうみんぜい · juu-min-ze-i",
      "warning": {
        "zh-TW": "離境前千萬別漏掉！日本住民稅是根據前一年所得於隔年 6 月起開徵，只要 1 月 1 日有在日住民登錄就可能收到繳費單，回國前要到區公所結清或指定納稅管理人。",
        "en": "Don't forget before leaving Japan! Resident tax is billed from June of the following year if you were registered on January 1. Settle it at the ward office or appoint a tax representative before departing.",
        "es": "¡No lo olvides antes de irte de Japón! Si estabas empadronado el 1 de enero, el impuesto llega a partir de junio siguiente; liquídalo en el municipio antes de marcharte.",
        "nl": "Vergeet dit niet voor je vertrek! Als je op 1 januari stond ingeschreven, volgt de aanslag vanaf juni het jaar erop; regel betaling bij de gemeente voor je weggaat."
      },
      "exampleTarget": "来年の六月から住民税の納付書が自宅に届きます。",
      "exampleTrans": {
        "zh-TW": "明年六月起住民稅的繳費單就會寄到家裡。",
        "en": "From June next year, resident tax payment slips will be mailed to my address.",
        "es": "A partir de junio del próximo año llegarán a casa las boletas del impuesto municipal.",
        "nl": "Vanaf juni volgend jaar komen de aanslagen voor de inwonersbelasting thuis binnen."
      }
    },
    {
      "id": "ja_179",
      "target": "試用期間",
      "romaji": "shiyou kikan",
      "meaning": {
        "zh-TW": "試用期",
        "en": "probation / trial period",
        "es": "período de prueba",
        "nl": "proeftijd"
      },
      "pos": "noun",
      "category": "work",
      "level": "B2",
      "pron": "しようきかん · shi-you ki-kan",
      "warning": null,
      "exampleTarget": "最初の三ヶ月は試用期間ですが、時給は変わりません。",
      "exampleTrans": {
        "zh-TW": "前三個月是試用期，但時薪不變。",
        "en": "The first three months are a probation period, though the hourly wage stays the same.",
        "es": "Los primeros tres meses son período de prueba, pero el salario por hora no cambia.",
        "nl": "De eerste drie maanden zijn proeftijd, maar het uurloon blijft hetzelfde."
      }
    },
    {
      "id": "ja_180",
      "target": "引き継ぎ",
      "romaji": "hikitsugi",
      "meaning": {
        "zh-TW": "工作交接",
        "en": "handover (of work duties)",
        "es": "traspaso de tareas / relevo",
        "nl": "overdracht (van werkzaamheden)"
      },
      "pos": "noun",
      "category": "work",
      "level": "B2",
      "pron": "ひきつぎ · hi-ki-tsu-gi",
      "warning": null,
      "exampleTarget": "帰国前に新しいスタッフへ業務の引き継ぎを終わらせました。",
      "exampleTrans": {
        "zh-TW": "我在回國前已經把業務交接給新進員工了。",
        "en": "I finished handing over my duties to the new staff member before returning home.",
        "es": "Terminé el traspaso de tareas al nuevo compañero antes de volver a mi país.",
        "nl": "Voor mijn terugkeer heb ik de overdracht aan de nieuwe collega afgerond."
      }
    },
    {
      "id": "ja_181",
      "target": "雇用契約",
      "romaji": "koyou keiyaku",
      "meaning": {
        "zh-TW": "僱傭合約／勞動契約",
        "en": "employment contract",
        "es": "contrato laboral",
        "nl": "arbeidsovereenkomst"
      },
      "pos": "noun",
      "category": "work",
      "level": "B2",
      "pron": "こようけいやく · ko-you ke-i-ya-ku",
      "warning": null,
      "exampleTarget": "働き始める前に、時給やシフト条件が書かれた雇用契約書を受け取りました。",
      "exampleTrans": {
        "zh-TW": "開始工作前，我拿到了載明時薪與排班條件的僱傭合約書。",
        "en": "Before starting work, I received an employment contract listing the wage and shift terms.",
        "es": "Antes de empezar, recibí el contrato laboral con el salario y las condiciones de turno.",
        "nl": "Voor ik begon, ontving ik een arbeidscontract met het loon en de roosterafspraken."
      }
    },
    {
      "id": "ja_182",
      "target": "労災保険",
      "romaji": "rousai hoken",
      "meaning": {
        "zh-TW": "勞工災害保險（職災險）",
        "en": "workers' accident compensation insurance",
        "es": "seguro de accidentes laborales",
        "nl": "arbeidsongevallenverzekering"
      },
      "pos": "noun",
      "category": "work",
      "level": "B2",
      "pron": "ろうさいほけん · rou-sa-i ho-ken",
      "warning": {
        "zh-TW": "打工族重要權益！即使持打工度假簽證做兼職，只要在工作或上下班通勤途中受傷，一樣受到日本職災保險保障，保費由雇主全額負擔。",
        "en": "Know your rights! Even part-time Working Holiday workers are legally covered by rousai hoken for workplace or commuting injuries, paid 100% by the employer.",
        "es": "¡Conoce tus derechos! Incluso trabajando a tiempo parcial con Working Holiday estás cubierto por el seguro laboral (rousai hoken) en el trabajo y el trayecto.",
        "nl": "Ken je rechten! Ook bijbaantjes op een Working Holiday-visum vallen wettelijk onder rousai hoken bij werk- of woon-werkongevallen, volledig betaald door de werkgever."
      },
      "exampleTarget": "アルバイト中でも、仕事中のけがは労災保険の対象になります。",
      "exampleTrans": {
        "zh-TW": "即使是打工，工作時受傷也在職災保險的給付範圍內。",
        "en": "Even for part-time staff, injuries on the job are covered by workers' compensation.",
        "es": "Incluso en trabajos parciales, las lesiones laborales están cubiertas por el seguro.",
        "nl": "Ook bij een bijbaan vallen bedrijfsongevallen onder de arbeidsongevallenverzekering."
      }
    },
    {
      "id": "ja_183",
      "target": "転出届",
      "romaji": "tenshutsutodoke",
      "meaning": {
        "zh-TW": "遷出申報單",
        "en": "moving-out notification",
        "es": "notificación de baja de residencia",
        "nl": "uitschrijvingsformulier (gemeente)"
      },
      "pos": "noun",
      "category": "daily",
      "level": "B2",
      "pron": "てんしゅつとどけ · ten-shu-tsu-to-do-ke",
      "warning": null,
      "exampleTarget": "別の市へ引っ越す前に、市役所で転出届を出しました。",
      "exampleTrans": {
        "zh-TW": "搬到另一個城市前，我先到市公所辦理了遷出申報。",
        "en": "Before moving to another city, I filed a moving-out notification at City Hall.",
        "es": "Antes de mudarme a otra ciudad, presenté la notificación de salida en el ayuntamiento.",
        "nl": "Voordat ik naar een andere stad verhuisde, deed ik aangifte van vertrek bij het gemeentehuis."
      }
    },
    {
      "id": "ja_184",
      "target": "口座振替",
      "romaji": "kouza furikae",
      "meaning": {
        "zh-TW": "銀行帳戶自動扣款",
        "en": "automatic bank debit / direct debit",
        "es": "domiciliación bancaria",
        "nl": "automatische incasso"
      },
      "pos": "noun",
      "category": "daily",
      "level": "B2",
      "pron": "こうざふりかえ · kou-za fu-ri-ka-e",
      "warning": null,
      "exampleTarget": "家賃と光熱費を口座振替に設定したので、払い忘れがありません。",
      "exampleTrans": {
        "zh-TW": "我把房租跟水電瓦斯設成帳戶自動扣款，就不怕忘記繳費了。",
        "en": "I set up direct debit for rent and utilities so I never miss a payment.",
        "es": "Domicilié el alquiler y los suministros para no olvidarme nunca de pagarlos.",
        "nl": "Ik heb automatische incasso ingesteld voor huur en energie, zodat ik geen betaling vergeet."
      }
    },
    {
      "id": "ja_185",
      "target": "本人確認",
      "romaji": "honnin kakunin",
      "meaning": {
        "zh-TW": "身分驗證／核對本人身分",
        "en": "identity verification",
        "es": "verificación de identidad",
        "nl": "identiteitscontrole"
      },
      "pos": "noun",
      "category": "daily",
      "level": "B2",
      "pron": "ほんにんかくにん · ho-n-nin ka-ku-nin",
      "warning": null,
      "exampleTarget": "スマホの契約には、在留カードによる本人確認が必要です。",
      "exampleTrans": {
        "zh-TW": "申辦日本手機門號需要用在留卡進行身分驗證。",
        "en": "Identity verification with your residence card is required for a phone contract.",
        "es": "Para contratar un móvil se requiere verificación de identidad con la tarjeta de residencia.",
        "nl": "Voor een telefoonabonnement is identiteitscontrole met je verblijfskaart vereist."
      }
    },
    {
      "id": "ja_186",
      "target": "避難所",
      "romaji": "hinanjo",
      "meaning": {
        "zh-TW": "避難收容所",
        "en": "evacuation shelter",
        "es": "refugio de evacuación",
        "nl": "evacuatiecentrum / schuilplaats"
      },
      "pos": "noun",
      "category": "daily",
      "level": "B2",
      "pron": "ひなんじょ · hi-nan-jo",
      "warning": null,
      "exampleTarget": "引っ越したら、まず最寄りの避難所の場所を確認しておきましょう。",
      "exampleTrans": {
        "zh-TW": "搬到新住處後，先確認好最近的避難收容所在哪裡吧。",
        "en": "After moving in, first check the location of your nearest evacuation shelter.",
        "es": "Al mudarte, comprueba primero dónde está el refugio de evacuación más cercano.",
        "nl": "Check na je verhuizing meteen waar de dichtstbijzijnde noodopvanglocatie is."
      }
    },
    {
      "id": "ja_187",
      "target": "緊急地震速報",
      "romaji": "kinkyuu jishin sokuhou",
      "meaning": {
        "zh-TW": "緊急地震速報",
        "en": "Earthquake Early Warning alert",
        "es": "alerta sísmica temprana",
        "nl": "vroegtijdige aardbevingswaarschuwing"
      },
      "pos": "noun",
      "category": "daily",
      "level": "B2",
      "pron": "きんきゅうじしんそくほう · kin-kyuu ji-shin so-ku-hou",
      "warning": null,
      "exampleTarget": "スマホから緊急地震速報の警報音が鳴り、全員が身構えました。",
      "exampleTrans": {
        "zh-TW": "手機響起緊急地震速報的警報聲，大家立刻提高警覺。",
        "en": "The Earthquake Early Warning siren went off on our phones, and everyone braced themselves.",
        "es": "Sonó la alarma sísmica en los móviles y todos nos pusimos en alerta.",
        "nl": "Het alarm van de aardbevingswaarschuwing ging af op onze telefoons en iedereen zette zich schrap."
      }
    },
    {
      "id": "ja_188",
      "target": "原状回復",
      "romaji": "genjou kaifuku",
      "meaning": {
        "zh-TW": "恢復原狀（退租點交）",
        "en": "restoration to original condition (move-out)",
        "es": "restauración al estado original (al dejar el piso)",
        "nl": "oplevering in oorspronkelijke staat"
      },
      "pos": "noun",
      "category": "housing",
      "level": "B2",
      "pron": "げんじょうかいふく · gen-jou ka-i-fu-ku",
      "warning": {
        "zh-TW": "日本租屋防坑知識！退租「恢復原狀」只涵蓋人為疏失造成的損壞，正常居住產生的自然老化與日曬褪色依官方指引原則上不應從押金扣除，入住時記得先拍照存證。",
        "en": "Renting protection tip! Under Japanese guidelines, genjou kaifuku covers tenant-caused damage, not normal wear and tear—always take move-in photos to protect your deposit.",
        "es": "¡Consejo para evitar abusos al alquilar! El desgaste normal no suele descontarse de la fianza; haz fotos al entrar para respaldar tu depósito.",
        "nl": "Huurtip! Normale slijtage hoort volgens Japanse richtlijnen niet van je borg af te gaan; maak bij intrek altijd foto's als bewijs."
      },
      "exampleTarget": "退去時の原状回復費用をめぐって、管理会社と確認しました。",
      "exampleTrans": {
        "zh-TW": "我跟物業公司確認了退租時的恢復原狀費用明細。",
        "en": "I reviewed the move-out restoration costs with the management company.",
        "es": "Revisé con la agencia los gastos de restauración al dejar el apartamento.",
        "nl": "Ik heb de herstelkosten bij oplevering met de beheerder doorgenomen."
      }
    },
    {
      "id": "ja_189",
      "target": "管理費",
      "romaji": "kanrihi",
      "meaning": {
        "zh-TW": "大樓管理費",
        "en": "building management / maintenance fee",
        "es": "gastos de comunidad / mantenimiento",
        "nl": "servicekosten (appartement)"
      },
      "pos": "noun",
      "category": "housing",
      "level": "B2",
      "pron": "かんりひ · kan-ri-hi",
      "warning": null,
      "exampleTarget": "家賃は六万円ですが、別に管理費が五千円かかります。",
      "exampleTrans": {
        "zh-TW": "房租是六萬日圓，另外還要加五千日圓管理費。",
        "en": "Rent is 60,000 yen, plus an extra 5,000 yen management fee.",
        "es": "El alquiler es de 60 000 yenes, más 5000 yenes de gastos de comunidad.",
        "nl": "De huur is 60.000 yen, plus 5.000 yen aan servicekosten."
      }
    },
    {
      "id": "ja_190",
      "target": "初期費用",
      "romaji": "shoki hiyou",
      "meaning": {
        "zh-TW": "初期費用（租屋頭期款）",
        "en": "initial upfront costs (move-in fees)",
        "es": "costes iniciales (de mudanza/alquiler)",
        "nl": "aanloopkosten / eenmalige instapkosten"
      },
      "pos": "noun",
      "category": "housing",
      "level": "B2",
      "pron": "しょきひよう · sho-ki hi-you",
      "warning": null,
      "exampleTarget": "敷金と礼金なしの物件を選んだので、初期費用を抑えられました。",
      "exampleTrans": {
        "zh-TW": "因為選了免押金免禮金的物件，成功壓低了租屋初期費用。",
        "en": "Choosing a place with no deposit or key money kept my move-in costs down.",
        "es": "Al elegir un piso sin fianza ni dinero llave, reduje mucho los costes iniciales.",
        "nl": "Door een woning zonder borg of sleutelgeld te kiezen, bleven de startkosten laag."
      }
    },
    {
      "id": "ja_191",
      "target": "始発",
      "romaji": "shihatsu",
      "meaning": {
        "zh-TW": "首班車",
        "en": "first train of the day",
        "es": "primer tren del día",
        "nl": "eerste trein van de dag"
      },
      "pos": "noun",
      "category": "travel",
      "level": "B2",
      "pron": "しはつ · shi-ha-tsu",
      "warning": null,
      "exampleTarget": "終電を逃したので、カフェで始発まで待つことにしました。",
      "exampleTrans": {
        "zh-TW": "錯過了末班車，只好在咖啡廳等到首班車發車。",
        "en": "I missed the last train, so I decided to wait at a cafe until the first train.",
        "es": "Perdí el último tren, así que decidí esperar en una cafetería hasta el primero.",
        "nl": "Ik heb de laatste trein gemist, dus ik wacht in een café op de eerste trein."
      }
    },
    {
      "id": "ja_192",
      "target": "払い戻し",
      "romaji": "haraimodoshi",
      "meaning": {
        "zh-TW": "退票／退款",
        "en": "refund (tickets or passes)",
        "es": "reembolso / devolución",
        "nl": "terugbetaling / restitutie"
      },
      "pos": "noun",
      "category": "travel",
      "level": "B2",
      "pron": "はらいもどし · ha-ra-i-mo-do-shi",
      "warning": null,
      "exampleTarget": "帰国するので、駅の窓口で定期券の払い戻しをしました。",
      "exampleTrans": {
        "zh-TW": "因為要回國了，我去車站窗口辦理了定期票退費。",
        "en": "Since I'm heading home, I got a refund on my commuter pass at the station counter.",
        "es": "Como regreso a mi país, pedí el reembolso del abono de transporte en taquilla.",
        "nl": "Omdat ik terugkeer naar huis, heb ik bij het loket mijn ov-abonnement laten terugbetalen."
      }
    },
    {
      "id": "ja_193",
      "target": "旬",
      "romaji": "shun",
      "meaning": {
        "zh-TW": "當季／盛產期（食材）",
        "en": "peak season (for food/produce)",
        "es": "de temporada (alimentos)",
        "nl": "hoogseizoen (voor seizoensproducten)"
      },
      "pos": "noun",
      "category": "food",
      "level": "B2",
      "pron": "しゅん · shun",
      "warning": null,
      "exampleTarget": "秋はさんまが旬なので、スーパーでも安くて美味しいです。",
      "exampleTrans": {
        "zh-TW": "秋天正好是秋刀魚盛產季，在超市買又便宜又好吃。",
        "en": "Pacific saury is in peak season in autumn, so it's cheap and delicious even at supermarkets.",
        "es": "En otoño la paparda está de temporada, así que es barata y deliciosa incluso en el súper.",
        "nl": "In de herfst is makreelgeep in het seizoen, dus ook in de supermarkt goedkoop en heerlijk."
      }
    },
    {
      "id": "ja_194",
      "target": "引き受ける",
      "romaji": "hikiukeru",
      "meaning": {
        "zh-TW": "承接／答應負責",
        "en": "to take on / to undertake",
        "es": "hacerse cargo / aceptar (una tarea)",
        "nl": "op zich nemen / aannemen"
      },
      "pos": "verb-ru",
      "category": "verbs",
      "level": "B2",
      "pron": "ひきうける · hi-ki-u-ke-ru",
      "warning": null,
      "exampleTarget": "人手が足りないそうなので、週末のシフトを引き受けました。",
      "exampleTrans": {
        "zh-TW": "聽說店裡人手不足，我就接下了週末的班。",
        "en": "I heard they were short-staffed, so I took on the weekend shift.",
        "es": "Como faltaba personal, acepté cubrir el turno del fin de semana.",
        "nl": "Omdat ze personeel tekortkwamen, heb ik de weekenddienst op mij genomen."
      }
    },
    {
      "id": "ja_195",
      "target": "見直す",
      "romaji": "minaosu",
      "meaning": {
        "zh-TW": "重新檢視／調整",
        "en": "to review / to reconsider",
        "es": "revisar / replantearse",
        "nl": "herzien / opnieuw bekijken"
      },
      "pos": "verb-u",
      "category": "verbs",
      "level": "B2",
      "pron": "みなおす · mi-na-o-su",
      "warning": null,
      "exampleTarget": "生活費を節約するために、スマホの料金プランを見直しました。",
      "exampleTrans": {
        "zh-TW": "為了省生活費，我重新檢視了手機資費方案。",
        "en": "To save on living expenses, I reviewed my smartphone billing plan.",
        "es": "Para ahorrar en gastos diarios, revisé mi tarifa de teléfono móvil.",
        "nl": "Om op woonlasten te besparen, heb ik mijn mobiele abonnement herzien."
      }
    },
    {
      "id": "ja_196",
      "target": "差し支えない",
      "romaji": "sashitsukaenai",
      "meaning": {
        "zh-TW": "無妨／不介意",
        "en": "to be acceptable / no objection",
        "es": "no haber inconveniente",
        "nl": "geen bezwaar zijn / acceptabel zijn"
      },
      "pos": "adj-i",
      "category": "expressions",
      "level": "B2",
      "pron": "さしつかえない · sa-shi-tsu-ka-e-na-i",
      "warning": null,
      "exampleTarget": "差し支えなければ、電話番号を教えていただけますか。",
      "exampleTrans": {
        "zh-TW": "如果您不介意的話，方便告訴我您的電話號碼嗎？",
        "en": "If you don't mind, could you share your phone number?",
        "es": "Si no le importa, ¿podría indicarme su número de teléfono?",
        "nl": "Als u er geen bezwaar tegen heeft, mag ik dan uw telefoonnummer?"
      }
    },
    {
      "id": "ja_197",
      "target": "承知しました",
      "romaji": "shouchi shimashita",
      "meaning": {
        "zh-TW": "明白了／遵命（謙讓敬語）",
        "en": "understood / certainly (humble keigo)",
        "es": "entendido / con mucho gusto (keigo humilde)",
        "nl": "begrepen / komt in orde (beleefd keigo)"
      },
      "pos": "phrase",
      "category": "greetings",
      "level": "B2",
      "pron": "しょうちしました · shou-chi shi-ma-shi-ta",
      "warning": {
        "zh-TW": "日本職場敬語關鍵！對上司或客戶回覆「知道了」時，避免使用「了解しました」（偏平輩對下屬），改說「承知しました」或「かしこまりました」才顯得專業有禮。",
        "en": "Key Japanese business keigo! Avoid 'Ryoukai shimashita' with bosses or clients (it's peer-to-peer). Use 'Shouchi shimashita' or 'Kashikomarimashita' to sound professional.",
        "es": "¡Clave de keigo laboral! Evita «Ryoukai shimashita» con jefes o clientes; usa «Shouchi shimashita» para sonar profesional y respetuoso.",
        "nl": "Belangrijk Japans zakelijk keigo! Vermijd 'Ryoukai shimashita' tegen bazen of klanten; gebruik 'Shouchi shimashita' voor een professionele toon."
      },
      "exampleTarget": "承知しました。シフト変更の件、店長にも伝えておきます。",
      "exampleTrans": {
        "zh-TW": "明白了，調班的事我也會一併轉告店長。",
        "en": "Understood. I will also let the manager know about the shift change.",
        "es": "Entendido. También informaré al gerente sobre el cambio de turno.",
        "nl": "Begrepen. Ik geef de roosterwijziging ook door aan de manager."
      }
    },
    {
      "id": "ja_198",
      "target": "お手数ですが",
      "romaji": "otesuu desu ga",
      "meaning": {
        "zh-TW": "不好意思麻煩您，但……",
        "en": "sorry to trouble you, but...",
        "es": "disculpe las molestias, pero...",
        "nl": "excuses voor het ongemak, maar..."
      },
      "pos": "phrase",
      "category": "expressions",
      "level": "B2",
      "pron": "おてすうですが · o-te-suu de-su ga",
      "warning": null,
      "exampleTarget": "お手数ですが、添付の書類をご確認いただけますでしょうか。",
      "exampleTrans": {
        "zh-TW": "不好意思麻煩您，能否請您確認附件中的文件呢？",
        "en": "Sorry to trouble you, but could you please check the attached document?",
        "es": "Disculpe las molestias, ¿podría revisar el documento adjunto?",
        "nl": "Excuses voor de moeite, maar zou u het bijgevoegde document willen bekijken?"
      }
    },
    {
      "id": "ja_199",
      "target": "念のため",
      "romaji": "nen no tame",
      "meaning": {
        "zh-TW": "為了保險起見／以防萬一",
        "en": "just in case / to be on the safe side",
        "es": "por si acaso / para estar seguros",
        "nl": "voor de zekerheid"
      },
      "pos": "adv",
      "category": "expressions",
      "level": "B2",
      "pron": "ねんのため · ne-n no ta-me",
      "warning": null,
      "exampleTarget": "念のため、在留カードとパスポートの両方を持っていきます。",
      "exampleTrans": {
        "zh-TW": "為了保險起見，在留卡跟護照我都會帶著。",
        "en": "Just in case, I'll bring both my residence card and my passport.",
        "es": "Por si acaso, llevaré tanto mi tarjeta de residencia como el pasaporte.",
        "nl": "Voor de zekerheid neem ik zowel mijn verblijfskaart als mijn paspoort mee."
      }
    },
    {
      "id": "ja_200",
      "target": "気配り",
      "romaji": "kikubari",
      "meaning": {
        "zh-TW": "細心體貼／周到關照",
        "en": "thoughtfulness / attentiveness to others",
        "es": "consideración / atención a los detalles",
        "nl": "attentheid / oog voor anderen"
      },
      "pos": "noun",
      "category": "expressions",
      "level": "B2",
      "pron": "きくばり · ki-ku-ba-ri",
      "warning": null,
      "exampleTarget": "日本の接客では、お客様の立場に立った細やかな気配りが大切にされます。",
      "exampleTrans": {
        "zh-TW": "在日本的服務業中，站在顧客立場的細膩體貼非常受重視。",
        "en": "In Japanese customer service, thoughtful attention from the customer's perspective is highly valued.",
        "es": "En la atención al cliente japonesa se valora mucho la consideración hacia el cliente.",
        "nl": "In de Japanse dienstverlening wordt attente zorg vanuit het oogpunt van de klant zeer gewaardeerd."
      }
    }
  ]
});
})();
