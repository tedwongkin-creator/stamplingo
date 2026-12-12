(function () {
  window.EmergencyCards = {
    categories: [
      { id: "medical", icon: "🏥", label: { "zh-TW": "醫療藥局", en: "Medical", es: "Salud", nl: "Medisch" } },
      { id: "police", icon: "👮", label: { "zh-TW": "報警遺失", en: "Police & Lost", es: "Policía", nl: "Politie" } },
      { id: "housing", icon: "🏠", label: { "zh-TW": "租屋維修", en: "Housing", es: "Vivienda", nl: "Wonen" } },
      { id: "transit", icon: "🚆", label: { "zh-TW": "交通迷路", en: "Transit", es: "Transporte", nl: "Vervoer" } },
      { id: "dining", icon: "🍽️", label: { "zh-TW": "飲食過敏", en: "Allergies", es: "Alergias", nl: "Allergieën" } }
    ],
    destinations: {
      es: {
        hotlines: [
          { num: "112", label: { "zh-TW": "歐盟通用急救（警/醫/消）", en: "EU All Emergencies", es: "Emergencias (UE)", nl: "EU Noodnummer" } },
          { num: "091", label: { "zh-TW": "西班牙國家警察", en: "National Police", es: "Policía Nacional", nl: "Nationale Politie" } },
          { num: "061", label: { "zh-TW": "緊急醫療救護", en: "Medical Emergency", es: "Urgencias Médicas", nl: "Medische spoed" } }
        ],
        cards: [
          {
            id: "em_es_01",
            category: "medical",
            target: "Necesito un médico, tengo fiebre alta y seguro médico de viaje.",
            pron: "/ne.θeˈsi.to um ˈme.ði.ko | ˈteŋ.ɡo ˈfje.βɾe ˈal.ta i seˈɣu.ɾo ˈme.ði.ko ðe ˈβja.xe/",
            meaning: {
              "zh-TW": "我需要看醫生，我發高燒了，而且我有旅遊醫療保險。",
              en: "I need a doctor, I have a high fever and travel health insurance.",
              es: "Necesito atención médica urgente por fiebre alta (tengo seguro de viaje).",
              nl: "Ik heb een arts nodig, ik heb hoge koorts en een reisverzekering."
            },
            tip: {
              "zh-TW": "出示保險卡與護照，公立醫院急診入口標示為「Urgencias」。",
              en: "Show your insurance policy & passport; hospital ER is signed 'Urgencias'.",
              es: "Lleva tu pasaporte y póliza; la entrada de emergencia dice «Urgencias».",
              nl: "Toon je polis en paspoort; de spoedeisende hulp heet 'Urgencias'."
            }
          },
          {
            id: "em_es_02",
            category: "medical",
            target: "Me duele mucho la garganta y el estómago; ¿qué me recomienda en la farmacia?",
            pron: "/me ˈðwe.le ˈmu.tʃo la ɣaɾˈɣan.ta j el esˈto.ma.ɣo | ˈke me re.koˈmjen.da en la faɾˈma.θja/",
            meaning: {
              "zh-TW": "我喉嚨和胃非常痛，請問藥局推薦什麼藥？",
              en: "My throat and stomach hurt badly; what do you recommend at the pharmacy?",
              es: "Tengo fuerte dolor de garganta y estómago; ¿qué medicamento sin receta me aconseja?",
              nl: "Ik heb erge keel- en buikpijn; wat raadt u aan bij de apotheek?"
            },
            tip: {
              "zh-TW": "認明綠色發光十字招牌，夜間或假日可找值班藥局「Farmacia de guardia」。",
              en: "Look for the glowing green cross; after hours search 'Farmacia de guardia'.",
              es: "Busca la cruz verde luminosa; de noche o festivos acude a una «Farmacia de guardia».",
              nl: "Zoek het groene kruis; 's avonds of op feestdagen ga je naar een 'Farmacia de guardia'."
            }
          },
          {
            id: "em_es_03",
            category: "medical",
            target: "¡Ayuda, por favor! Tengo dificultad para respirar, llame a una ambulancia.",
            pron: "/aˈʝu.ða poɾ faˈβoɾ | ˈteŋ.ɡo ði.fi.kulˈtað ˈpa.ɾa res.piˈɾaɾ | ˈʎa.me a ˈu.na am.buˈlan.θja/",
            meaning: {
              "zh-TW": "拜託幫幫我！我呼吸困難，請幫我叫救護車。",
              en: "Help, please! I'm having trouble breathing, please call an ambulance.",
              es: "Emergencia respiratoria grave; por favor, llame inmediatamente al 112 o 061.",
              nl: "Help alstublieft! Ik krijg moeilijk adem, bel een ambulance."
            },
            tip: {
              "zh-TW": "撥打 112 免付費且提供英語接聽，務必先說出街道名稱與門牌號碼。",
              en: "112 is free and has English operators; give your exact street name and number first.",
              es: "El 112 es gratuito y atiende en inglés; indica primero la calle y el número exacto.",
              nl: "112 is gratis en spreekt Engels; geef eerst je straatnaam en huisnummer door."
            }
          },
          {
            id: "em_es_04",
            category: "police",
            target: "Me han robado el pasaporte y la cartera; necesito poner una denuncia.",
            pron: "/me an roˈβa.ðo el pa.saˈpoɾ.te i la kaɾˈte.ɾa | ne.θeˈsi.to poˈneɾ ˈu.na ðeˈnun.θja/",
            meaning: {
              "zh-TW": "我的護照和錢包被偷了，我需要報案並開立報案證明。",
              en: "My passport and wallet were stolen; I need to file a police report.",
              es: "Sufrí el robo de mi pasaporte y cartera; necesito tramitar una denuncia oficial.",
              nl: "Mijn paspoort en portemonnee zijn gestolen; ik moet aangifte doen."
            },
            tip: {
              "zh-TW": "向國家警察局（Comisaría）申請「Denuncia」副本，補辦護照與申請保險理賠皆必備。",
              en: "Ask for a stamped copy of the 'Denuncia' at the Comisaría for insurance and embassy use.",
              es: "Pide copia sellada de la denuncia en la Comisaría; es obligatoria para el seguro y consulado.",
              nl: "Vraag om een gestempelde kopie van de 'Denuncia' voor je verzekering en ambassade."
            }
          },
          {
            id: "em_es_05",
            category: "police",
            target: "He perdido mi teléfono y mi mochila; ¿dónde está la oficina de objetos perdidos?",
            pron: "/e peɾˈði.ðo mi teˈle.fo.no i mi moˈtʃi.la | ˈdon.de esˈta la o.fiˈθi.na ðe oβˈxe.tos peɾˈði.ðos/",
            meaning: {
              "zh-TW": "我弄丟了手機和背包，請問失物招領處在哪裡？",
              en: "I lost my phone and backpack; where is the lost and found office?",
              es: "Extravié mi móvil y mochila; ¿dónde puedo consultar objetos perdidos?",
              nl: "Ik ben mijn telefoon en rugzak kwijt; waar is de afdeling gevonden voorwerpen?"
            },
            tip: {
              "zh-TW": "先鎖定銀行卡並備妥手機 IMEI 碼，各城市市政廳皆設有「Objetos Perdidos」。",
              en: "Freeze your bank cards first and note your phone IMEI; cities run an 'Objetos Perdidos' desk.",
              es: "Bloquea tus tarjetas y ten a mano el IMEI; cada ayuntamiento tiene oficina de Objetos Perdidos.",
              nl: "Blokkeer je betaalpassen en noteer je IMEI; gemeenten hebben een bureau 'Objetos Perdidos'."
            }
          },
          {
            id: "em_es_06",
            category: "police",
            target: "Necesito contactar con mi consulado; ¿habla alguien inglés o hay un intérprete?",
            pron: "/ne.θeˈsi.to kon.takˈtaɾ kom mi kon.suˈla.ðo | ˈa.βla ˈal.ɣjen iŋˈɡles o aj un inˈteɾ.pɾe.te/",
            meaning: {
              "zh-TW": "我需要聯絡我的領事館或代表處，請問這裡有人會說英語或有翻譯嗎？",
              en: "I need to contact my consulate; does anyone speak English or is there an interpreter?",
              es: "Necesito comunicarme con mi embajada o consulado y solicitar apoyo en inglés.",
              nl: "Ik moet contact opnemen met mijn consulaat; spreekt iemand Engels of is er een tolk?"
            },
            tip: {
              "zh-TW": "西班牙警方設有觀光客外語報案專線（SATE），平時手機應存好駐外代表處急難救助電話。",
              en: "Spain offers tourist police support (SATE); keep your embassy emergency number saved offline.",
              es: "En zonas turísticas existe el servicio SATE con atención en idiomas extranjeros.",
              nl: "In toeristische steden biedt SATE politiehulp in het Engels; sla je ambassadenummer offline op."
            }
          },
          {
            id: "em_es_07",
            category: "housing",
            target: "Me he quedado fuera del piso con las llaves dentro; necesito al casero o un cerrajero.",
            pron: "/me e keˈða.ðo ˈfwe.ɾa ðel ˈpi.so kon laz ˈʎa.βez ˈðen.tɾo | ne.θeˈsi.to al kaˈse.ɾo o un θe.raˈxe.ɾo/",
            meaning: {
              "zh-TW": "我把鑰匙忘在屋裡被鎖在門外了，我需要聯絡房東或找鎖匠。",
              en: "I locked myself out of the flat with the keys inside; I need the landlord or a locksmith.",
              es: "Dejé las llaves puestas por dentro y no puedo entrar; necesito al propietario o un cerrajero.",
              nl: "Ik heb mezelf buitengesloten met de sleutels binnen; ik heb de verhuurder of een slotenmaker nodig."
            },
            tip: {
              "zh-TW": "西班牙大門關上即自動反鎖！叫鎖匠（Cerrajero）前務必先問清楚報價，避免夜間天價收費。",
              en: "Spanish doors auto-lock when shut! Always confirm the full fee before calling an emergency 'cerrajero'.",
              es: "Muchas puertas cierran de golpe; pide presupuesto cerrado antes de aceptar un cerrajero 24h.",
              nl: "Spaanse deuren vallen vaak direct in het slot; vraag altijd vooraf een vaste prijs aan een slotenmaker."
            }
          },
          {
            id: "em_es_08",
            category: "housing",
            target: "No hay agua caliente y la calefacción no funciona; ¿puede enviar un técnico?",
            pron: "/no aj ˈa.ɣwa kaˈljen.te i la ka.le.fakˈθjon no funˈθjo.na | ˈpwe.ðe emˈbjaɾ un ˈtek.ni.ko/",
            meaning: {
              "zh-TW": "家裡沒有熱水而且暖氣壞了，請問可以派師傅來修嗎？",
              en: "There is no hot water and the heating isn't working; can you send a technician?",
              es: "Nos hemos quedado sin agua caliente ni calefacción; necesitamos revisión técnica urgente.",
              nl: "Er is geen warm water en de verwarming werkt niet; kunt u een monteur sturen?"
            },
            tip: {
              "zh-TW": "拍下熱水器（Caldera）的錯誤代碼與壓力錶傳給房東，能大幅加快報修進度。",
              en: "Send your landlord a photo of the boiler ('caldera') error code and pressure gauge.",
              es: "Envía al casero una foto del código de error de la caldera y de la presión del agua.",
              nl: "Stuur de verhuurder een foto van de foutcode op de ketel ('caldera') en de waterdruk."
            }
          },
          {
            id: "em_es_09",
            category: "housing",
            target: "Hay una fuga de agua debajo del fregadero y se ha ido la luz en el piso.",
            pron: "/aj ˈu.na ˈfu.ɣa ðe ˈa.ɣwa ðeˈβa.xo ðel fɾe.ɣaˈðe.ɾo i se a ˈi.ðo la luθ en el ˈpi.so/",
            meaning: {
              "zh-TW": "水槽下面在漏水，而且公寓剛剛停電了。",
              en: "There is a water leak under the sink and the power went out in the apartment.",
              es: "Tenemos una fuga de agua bajo el fregadero y un corte eléctrico en la vivienda.",
              nl: "Er is een waterlek onder de gootsteen en de stroom is uitgevallen in het appartement."
            },
            tip: {
              "zh-TW": "先關閉總水閥（Llave de paso），再檢查玄關配電箱（Cuadro eléctrico）是否跳電。",
              en: "Shut off the main water valve ('llave de paso') first, then check the fuse box ('cuadro eléctrico').",
              es: "Cierra primero la llave de paso del agua y revisa luego los diferenciales del cuadro eléctrico.",
              nl: "Draai eerst de hoofdkraan ('llave de paso') dicht en kijk daarna in de meterkast ('cuadro eléctrico')."
            }
          },
          {
            id: "em_es_10",
            category: "transit",
            target: "He perdido el último tren por un retraso; ¿qué alternativa tengo para llegar?",
            pron: "/e peɾˈði.ðo el ˈul.ti.mo tɾem poɾ un reˈtɾa.so | ˈke al.teɾ.naˈti.βa ˈteŋ.ɡo ˈpa.ɾa ʎeˈɣaɾ/",
            meaning: {
              "zh-TW": "因為班次誤點我錯過了末班車，請問還有什麼替代方式可以抵達？",
              en: "I missed the last train due to a delay; what alternative do I have to get there?",
              es: "Por un retraso perdí el último tren o enlace; ¿me pueden reubicar o indicar otra ruta?",
              nl: "Ik heb de laatste trein gemist door een vertraging; welk alternatief heb ik om er te komen?"
            },
            tip: {
              "zh-TW": "若搭乘 Renfe 長途列車因誤點錯過轉乘，立即至服務台（Atención al Cliente）要求免費改簽或退費證明。",
              en: "On Renfe delays, go straight to 'Atención al Cliente' for free rebooking or delay compensation.",
              es: "Con Renfe, acude a Atención al Cliente para pedir justificante de retraso, cambio o reembolso.",
              nl: "Ga bij Renfe-vertraging direct naar 'Atención al Cliente' voor gratis omboeking of compensatie."
            }
          },
          {
            id: "em_es_11",
            category: "transit",
            target: "Perdone, estoy perdido; ¿de qué andén sale el tren hacia el centro?",
            pron: "/peɾˈðo.ne esˈtoj peɾˈði.ðo | de ke anˈden ˈsa.le el tɾen ˈa.θja el ˈθen.tɾo/",
            meaning: {
              "zh-TW": "不好意思，我迷路了，請問開往市中心的火車在第幾月台？",
              en: "Excuse me, I'm lost; which platform does the train to the city centre leave from?",
              es: "Disculpe, me he desorientado; ¿en qué andén o vía sale el tren dirección centro?",
              nl: "Pardon, ik ben verdwaald; vanaf welk perron vertrekt de trein naar het centrum?"
            },
            tip: {
              "zh-TW": "西班牙車站常標示「Vía」（股道）與「Andén」（月台），搭 Cercanías 郊區火車要注意終點站方向。",
              en: "Stations display 'Vía' (track) and 'Andén' (platform); always check the final destination on Cercanías.",
              es: "Fíjate en las pantallas de «Vía» y «Andén» y confirma siempre el destino final de la línea.",
              nl: "Let op de borden voor 'Vía' (spoor) en 'Andén' (perron) en controleer altijd de eindbestemming."
            }
          },
          {
            id: "em_es_12",
            category: "transit",
            target: "Mi tarjeta de transporte no funciona en el torno y me ha cobrado dos veces.",
            pron: "/mi taɾˈxe.ta ðe tɾansˈpoɾ.te no funˈθjo.na en el ˈtoɾ.no i me a koˈβɾa.ðo ðoz ˈβe.θes/",
            meaning: {
              "zh-TW": "我的交通卡在閘門刷不過，而且好像重複扣款了兩次。",
              en: "My transit card isn't working at the gate and it charged me twice.",
              es: "Mi abono o billete da error en el torno y se ha realizado un cobro duplicado.",
              nl: "Mijn vervoerskaart werkt niet bij het poortje en er is twee keer afgeschreven."
            },
            tip: {
              "zh-TW": "按閘門旁的紅色對講鈕（Interfono）或找站務員，並保留購票收據（Justificante）以便退費。",
              en: "Press the red intercom button ('Interfono') by the gate and keep your receipt ('justificante').",
              es: "Pulsa el interfono del torno o acude a taquilla con el justificante de pago para reclamar.",
              nl: "Druk op de intercom bij het poortje en bewaar je betaalbewijs ('justificante') voor terugbetaling."
            }
          },
          {
            id: "em_es_13",
            category: "dining",
            target: "Tengo alergia grave a los cacahuetes, frutos secos y mariscos; ni siquiera trazas, por favor.",
            pron: "/ˈteŋ.ɡo aˈleɾ.xja ˈɣɾa.βe a los ka.kaˈwe.tes | ˈfɾu.tos ˈse.kos i maˈɾis.kos | ni siˈkje.ɾa ˈtɾa.θas poɾ faˈβoɾ/",
            meaning: {
              "zh-TW": "我對花生、堅果和海鮮甲殼類有嚴重過敏，請務必連微量殘留都不要有。",
              en: "I have a severe allergy to peanuts, tree nuts, and shellfish; not even traces, please.",
              es: "Sufro alergia severa a cacahuetes, frutos secos y marisco; no puede contener ni trazas.",
              nl: "Ik ben ernstig allergisch voor pinda's, noten en schaaldieren; zelfs geen sporen alstublieft."
            },
            tip: {
              "zh-TW": "歐盟法規規定餐廳必須提供過敏原清單，點餐前可直接說「¿Tienen carta de alérgenos?」。",
              en: "EU law requires allergen charts; ask '¿Tienen carta de alérgenos?' before ordering.",
              es: "Por ley europea todos los locales deben mostrar la carta de alérgenos; pídela al camarero.",
              nl: "Volgens EU-wetgeving moet elk restaurant een allergenenkaart hebben; vraag naar de 'carta de alérgenos'."
            }
          },
          {
            id: "em_es_14",
            category: "dining",
            target: "No como carne, cerdo ni alcohol; ¿este plato lleva alguno de estos ingredientes?",
            pron: "/no ˈko.mo ˈkaɾ.ne | ˈθeɾ.ðo nj al.koˈol | ˈes.te ˈpla.to ˈʎe.βa alˈɣu.no ðe ˈes.toz iŋ.ɡɾeˈðjen.tes/",
            meaning: {
              "zh-TW": "我不吃肉類、豬肉與含酒精料理，請問這道菜含有這些成分嗎？",
              en: "I don't eat meat, pork, or alcohol; does this dish contain any of these ingredients?",
              es: "No consumo carne, cerdo ni alcohol; ¿me confirma si este plato lleva algún caldo o ingrediente así?",
              nl: "Ik eet geen vlees, varkensvlees of alcohol; bevat dit gerecht een van deze ingrediënten?"
            },
            tip: {
              "zh-TW": "西班牙許多湯品與燉豆會加火腿（Jamón）或肉高湯，素食者務必再確認「¿Sin jamón ni caldo de carne?」。",
              en: "Spanish soups and veggies often include ham ('jamón') or meat stock; double-check explicitly.",
              es: "Muchos platos de verduras llevan taquitos de jamón o caldo de carne; conviene aclararlo siempre.",
              nl: "Spaanse groentegerechten bevatten vaak ham ('jamón') of vleesbouillon; vraag het expliciet na."
            }
          },
          {
            id: "em_es_15",
            category: "dining",
            target: "¿Podemos pagar por separado? Además necesito una factura o recibo detallado.",
            pron: "/poˈðe.mos paˈɣaɾ poɾ se.paˈɾa.ðo | a.ðeˈmaz ne.θeˈsi.to ˈu.na fakˈtu.ɾa o reˈθi.βo ðe.taˈʎa.ðo/",
            meaning: {
              "zh-TW": "請問我們可以分開結帳嗎？另外我需要一張明細收據或發票。",
              en: "Can we pay separately? I also need an itemized receipt or invoice.",
              es: "¿Podemos dividir la cuenta? También necesito el ticket desglosado o factura.",
              nl: "Kunnen we apart betalen? Ik heb ook een gespecificeerde bon of factuur nodig."
            },
            tip: {
              "zh-TW": "結帳通常喊「La cuenta, por favor」，若要報帳則索取「Factura」並出示你的 NIE 或護照號碼。",
              en: "Ask for 'La cuenta' to pay, and request a 'factura' with your NIE/passport if expensing.",
              es: "Si necesitas factura oficial para gastos, facilita tu NIE o pasaporte al pedir la cuenta.",
              nl: "Vraag om 'La cuenta' voor de rekening, en om een 'factura' met je NIE of paspoort voor declaraties."
            }
          }
        ]
      },
      en: {
        hotlines: [
          { num: "999 / 911", label: { "zh-TW": "英國 999 / 加拿大 911 急救", en: "UK 999 / Canada 911 Emergency", es: "Emergencias RU (999) / CA (911)", nl: "VK 999 / Canada 911 Nood" } },
          { num: "000", label: { "zh-TW": "澳洲緊急救援（警/醫/消）", en: "Australia Emergency (Triple Zero)", es: "Emergencias Australia (000)", nl: "Australië Noodnummer (000)" } },
          { num: "111", label: { "zh-TW": "英國 NHS 非緊急醫療專線", en: "UK NHS 111 Medical Advice", es: "Salud no urgente NHS 111 (RU)", nl: "VK NHS 111 Medisch advies" } }
        ],
        cards: [
          {
            id: "em_en_01",
            category: "medical",
            target: "I need to see a doctor urgently; I have a high fever and travel health insurance.",
            pron: "/aɪ niːd tə siː ə ˈdɒk.tə ˈɜː.dʒənt.li | aɪ hæv ə haɪ ˈfiː.vər ənd ˈtræv.əl helθ ɪnˈʃʊə.rəns/",
            meaning: {
              "zh-TW": "我急需看醫生，我發高燒了，而且我有旅遊醫療保險。",
              en: "I need urgent medical attention for a high fever and I am covered by travel insurance.",
              es: "Necesito ver a un médico con urgencia; tengo fiebre alta y seguro médico de viaje.",
              nl: "Ik moet dringend een arts zien; ik heb hoge koorts en een reisverzekering."
            },
            tip: {
              "zh-TW": "英國非危及生命先打 NHS 111；澳洲可找「Bulk Billing」診所，加拿大則搜尋「Walk-in Clinic」。",
              en: "Call NHS 111 in the UK; look for a 'Walk-in Clinic' in Canada or 'GP / Urgent Care' in Australia.",
              es: "En RU llama al NHS 111; en Canadá busca una «Walk-in Clinic» y en Australia un «GP» o «Urgent Care».",
              nl: "Bel NHS 111 in het VK; zoek in Canada een 'Walk-in Clinic' en in Australië een 'GP' of 'Urgent Care'."
            }
          },
          {
            id: "em_en_02",
            category: "medical",
            target: "I have a bad sore throat and stomach ache; what over-the-counter medicine do you recommend?",
            pron: "/aɪ hæv ə bæd sɔː θrəʊt ənd ˈstʌm.ək eɪk | wɒt ˌəʊ.və.ðəˈkaʊn.tə ˈmed.sən duː juː ˌrek.əˈmend/",
            meaning: {
              "zh-TW": "我喉嚨很痛而且胃痛，請問藥師推薦哪種非處方藥？",
              en: "Asking a pharmacist for non-prescription relief for throat and stomach symptoms.",
              es: "Tengo fuerte dolor de garganta y estómago; ¿qué medicamento sin receta me recomienda?",
              nl: "Ik heb erge keel- en buikpijn; welk vrij verkrijgbaar medicijn raadt u aan?"
            },
            tip: {
              "zh-TW": "在英國與澳洲藥局常稱為「Chemist」，加拿大則稱「Pharmacy / Drugstore」，藥師多可免費提供諮詢。",
              en: "Pharmacies are called 'Chemist' in the UK/AU and 'Drugstore' in CA; pharmacists give free advice.",
              es: "En RU y Australia se llaman «Chemist» y en Canadá «Drugstore»; el farmacéutico asesora gratis.",
              nl: "Apotheken heten 'Chemist' in VK/AU en 'Drugstore' in Canada; apothekers geven gratis advies."
            }
          },
          {
            id: "em_en_03",
            category: "medical",
            target: "Please help! I'm having trouble breathing and I think it's an allergic reaction—call an ambulance!",
            pron: "/pliːz help | aɪm ˈhæv.ɪŋ ˈtrʌb.əl ˈbriː.ðɪŋ ənd aɪ θɪŋk ɪts ən əˈlɜː.dʒɪk riˈæk.ʃən | kɔːl ən ˈæm.bjʊ.ləns/",
            meaning: {
              "zh-TW": "請幫幫我！我呼吸困難，懷疑是過敏反應，請叫救護車！",
              en: "Emergency call-out for breathing difficulty or severe allergic reaction requiring an ambulance.",
              es: "¡Ayuda, por favor! Me cuesta respirar y creo que es una reacción alérgica; ¡llame a una ambulancia!",
              nl: "Help alstublieft! Ik krijg moeilijk adem en denk dat het een allergische reactie is—bel een ambulance!"
            },
            tip: {
              "zh-TW": "急救號碼：英國 999、澳洲 000、加拿大 911；若你隨身帶有腎上腺素筆（EpiPen）務必立刻告知旁人。",
              en: "Dial 999 (UK), 000 (AU), or 911 (CA); tell bystanders immediately if you carry an EpiPen or inhaler.",
              es: "Marca 999 (RU), 000 (AU) o 911 (CA) y avisa enseguida si llevas EpiPen o inhalador.",
              nl: "Bel 999 (VK), 000 (AU) of 911 (CA) en zeg direct of je een EpiPen of inhalator bij je hebt."
            }
          },
          {
            id: "em_en_04",
            category: "police",
            target: "My passport and wallet were stolen; I need an official police report number for my insurance.",
            pron: "/maɪ ˈpɑːs.pɔːt ənd ˈwɒl.ɪt wɜː ˈstəʊ.lən | aɪ niːd ən əˈfɪʃ.əl pəˈliːs rɪˈpɔːt ˈnʌm.bə fɔː maɪ ɪnˈʃʊə.rəns/",
            meaning: {
              "zh-TW": "我的護照和錢包被偷了，我需要正式報案編號以便申請保險理賠。",
              en: "Reporting theft of passport/wallet and requesting a Crime Reference / Police Report Number.",
              es: "Me robaron el pasaporte y la cartera; necesito un número oficial de denuncia para el seguro.",
              nl: "Mijn paspoort en portemonnee zijn gestolen; ik heb een officieel aangiftenummer nodig voor mijn verzekering."
            },
            tip: {
              "zh-TW": "非即時危險可打非緊急警方專線：英國 101、澳洲 131 444，務必記下「Crime Reference Number」。",
              en: "For non-emergencies dial 101 (UK) or 131 444 (AU), and always write down the Crime Reference Number.",
              es: "Sin peligro inmediato, llama al 101 (RU) o 131 444 (AU) y anota el número de expediente policial.",
              nl: "Bel voor niet-spoed 101 (VK) of 131 444 (AU) en noteer altijd het 'Crime Reference Number'."
            }
          },
          {
            id: "em_en_05",
            category: "police",
            target: "I lost my phone and bag; could you tell me how to file a lost property report?",
            pron: "/aɪ lɒst maɪ fəʊn ənd bæɡ | kʊd juː tel miː haʊ tə faɪl ə lɒst ˈprɒp.ə.ti rɪˈpɔːt/",
            meaning: {
              "zh-TW": "我弄丟了手機和包包，請問要怎麼填寫遺失物申報單？",
              en: "Asking how to register a lost phone and bag with Lost Property or local police.",
              es: "Perdí mi teléfono y mi bolso; ¿podría indicarme cómo registrar un reporte de objetos perdidos?",
              nl: "Ik ben mijn telefoon en tas kwijt; kunt u mij vertellen hoe ik verloren voorwerpen kan melden?"
            },
            tip: {
              "zh-TW": "許多英澳加城市支援線上填報「Lost Property」，同時記得使用「Find My」標記手機遺失。",
              en: "Many UK, AU, and CA police/transit sites let you file Lost Property online; enable 'Find My' immediately.",
              es: "En RU, AU y CA suele poder tramitarse online; activa enseguida el modo perdido en tu teléfono.",
              nl: "In VK, AU en CA kun je vermissing vaak online melden; zet direct de verloren-modus van je telefoon aan."
            }
          },
          {
            id: "em_en_06",
            category: "police",
            target: "I need to contact my embassy or consulate urgently; could I use a phone or request an interpreter?",
            pron: "/aɪ niːd tə ˈkɒn.tækt maɪ ˈem.bə.si ɔː ˈkɒn.sjʊ.lət ˈɜː.dʒənt.li | kʊd aɪ juːz ə fəʊn ɔː rɪˈkwest ən ɪnˈtɜː.prɪ.tə/",
            meaning: {
              "zh-TW": "我急需聯絡我的大使館或代表處，請問我可以借用電話或申請口譯協助嗎？",
              en: "Requesting access to a phone to reach your embassy/consulate and an interpreter if needed.",
              es: "Necesito contactar urgentemente con mi embajada o consulado; ¿puedo usar un teléfono o pedir intérprete?",
              nl: "Ik moet dringend mijn ambassade of consulaat bereiken; mag ik een telefoon gebruiken of een tolk vragen?"
            },
            tip: {
              "zh-TW": "報案或就醫時你有權要求免費電話翻譯服務（如澳洲的 TIS National 131 450）。",
              en: "Public hospitals and police offer free phone interpreters (e.g., TIS National 131 450 in Australia).",
              es: "Hospitales públicos y policía ofrecen intérpretes gratuitos (en Australia, TIS National 131 450).",
              nl: "Ziekenhuizen en politie bieden gratis telefoontolken (in Australië via TIS National 131 450)."
            }
          },
          {
            id: "em_en_07",
            category: "housing",
            target: "I accidentally locked myself out of my flat; do you have a spare key or a trusted locksmith?",
            pron: "/aɪ ˌæk.sɪˈden.təl.i lɒkt maɪˈself aʊt əv maɪ flæt | duː juː hæv ə speə kiː ɔː ə ˈtrʌs.tɪd ˈlɒk.smɪθ/",
            meaning: {
              "zh-TW": "我不小心把自己鎖在公寓外面了，請問你有備用鑰匙或可信任的鎖匠嗎？",
              en: "Letting your landlord or flatmate know you are locked out and need a spare key or locksmith.",
              es: "Me quedé fuera del apartamento por accidente; ¿tienes llave de repuesto o un cerrajero de confianza?",
              nl: "Ik heb mezelf per ongeluk buitengesloten; heb je een reservesleutel of een betrouwbare slotenmaker?"
            },
            tip: {
              "zh-TW": "先聯絡房東、仲介（Real estate agent）或室友，以免自行找夜間鎖匠被收高額開門費。",
              en: "Always try your landlord, letting agent, or housemates first—after-hours locksmiths can be very pricey.",
              es: "Contacta primero al propietario, agencia o compañeros antes de pagar un cerrajero nocturno.",
              nl: "Bel eerst je verhuurder, makelaar of huisgenoten voordat je een dure nachtslotenmaker inschakelt."
            }
          },
          {
            id: "em_en_08",
            category: "housing",
            target: "There's no hot water and the heating isn't working; could you arrange an urgent repair?",
            pron: "/ðeəz nəʊ hɒt ˈwɔː.tər ənd ðə ˈhiː.tɪŋ ˈɪz.ənt ˈwɜː.kɪŋ | kʊd juː əˈreɪndʒ ən ˈɜː.dʒənt rɪˈpeə/",
            meaning: {
              "zh-TW": "屋裡沒有熱水而且暖氣故障了，請問可以安排緊急維修嗎？",
              en: "Reporting broken heating and hot water to your landlord or property manager for urgent repair.",
              es: "No hay agua caliente y la calefacción no funciona; ¿podría gestionar una reparación urgente?",
              nl: "Er is geen warm water en de verwarming doet het niet; kunt u een spoedreparatie regelen?"
            },
            tip: {
              "zh-TW": "英國、澳洲與加拿大租屋法多將熱水與暖氣列為緊急修繕，務必同時用簡訊或電子郵件留存紀錄。",
              en: "Hot water and heating are classed as urgent repairs—always follow up by text or email for a paper trail.",
              es: "Agua caliente y calefacción son reparaciones urgentes; deja siempre constancia por mensaje o correo.",
              nl: "Warm water en verwarming vallen onder spoedreparaties; bevestig je melding altijd per e-mail of bericht."
            }
          },
          {
            id: "em_en_09",
            category: "housing",
            target: "Water is leaking under the kitchen sink and the power just tripped; where is the main shut-off?",
            pron: "/ˈwɔː.tər ɪz ˈliː.kɪŋ ˈʌn.də ðə ˈkɪtʃ.ɪn sɪŋk ənd ðə ˈpaʊ.ə dʒʌst trɪpt | weəz ðə meɪn ˈʃʌt.ɒf/",
            meaning: {
              "zh-TW": "廚房水槽下方在漏水，而且剛剛跳電了，請問總開關在哪裡？",
              en: "Alerting your landlord/housemate to a leak and tripped breaker, asking for the shut-off valve.",
              es: "Hay una fuga de agua bajo el fregadero y saltó la luz; ¿dónde está la llave de paso principal?",
              nl: "Er lekt water onder de gootsteen en de stroom is uitgeslagen; waar zit de hoofdkraan?"
            },
            tip: {
              "zh-TW": "水閥總開關在英國常稱「Stopcock」，配電箱則稱「Fuse box / Breaker panel」，切勿在積水處觸碰插座。",
              en: "The water shut-off is called a 'stopcock' in the UK; never touch electrical switches with wet hands.",
              es: "En RU la llave de paso se llama «stopcock»; nunca toques el cuadro eléctrico con las manos mojadas.",
              nl: "In het VK heet de hoofdkraan 'stopcock'; raak nooit de stoppenkast aan met natte handen."
            }
          },
          {
            id: "em_en_10",
            category: "transit",
            target: "I missed the last train because of a delay; is there a replacement bus or overnight option?",
            pron: "/aɪ mɪst ðə lɑːst treɪn bɪˈkɒz əv ə dɪˈleɪ | ɪz ðeər ə rɪˈpleɪs.mənt bʌs ɔː ˈəʊ.və.naɪt ˈɒp.ʃən/",
            meaning: {
              "zh-TW": "因為班次誤點我錯過了末班車，請問有接駁巴士或夜間交通選項嗎？",
              en: "Asking station staff for a rail replacement bus or overnight travel after a missed connection.",
              es: "Perdí el último tren por un retraso; ¿hay autobús sustitutorio o alguna opción nocturna?",
              nl: "Ik heb de laatste trein gemist door een vertraging; is er een vervangende bus of nachtoptie?"
            },
            tip: {
              "zh-TW": "在英國搭火車因誤點錯過末班車，鐵路公司有義務安排免費替代交通或住宿，並可申請「Delay Repay」退費。",
              en: "In the UK, rail operators must get you to your destination if a delay strands you—also claim 'Delay Repay'.",
              es: "En RU la operadora debe llevarte a destino si su retraso te deja tirado; solicita también «Delay Repay».",
              nl: "In het VK moet de vervoerder alternatief vervoer regelen als je strandt; vraag ook 'Delay Repay' aan."
            }
          },
          {
            id: "em_en_11",
            category: "transit",
            target: "Excuse me, I'm a bit lost—which platform goes to the city centre?",
            pron: "/ɪkˈskjuːz miː | aɪm ə bɪt lɒst | wɪtʃ ˈplæt.fɔːm ɡəʊz tə ðə ˈsɪt.i ˈsen.tə/",
            meaning: {
              "zh-TW": "不好意思，我有點迷路了，請問哪個月台是開往市中心的？",
              en: "Politely asking for the right train or subway platform heading downtown.",
              es: "Disculpe, estoy un poco perdido; ¿qué andén va hacia el centro de la ciudad?",
              nl: "Pardon, ik ben een beetje verdwaald—welk perron gaat naar het stadscentrum?"
            },
            tip: {
              "zh-TW": "市中心在英國稱「City centre」，在澳洲常稱「CBD」，在加拿大則常說「Downtown」。",
              en: "Say 'City centre' in the UK, 'CBD' in Australia, and 'Downtown' in Canada so locals understand fast.",
              es: "Usa «City centre» en RU, «CBD» en Australia y «Downtown» en Canadá.",
              nl: "Gebruik 'City centre' in het VK, 'CBD' in Australië en 'Downtown' in Canada."
            }
          },
          {
            id: "em_en_12",
            category: "transit",
            target: "My transit card won't tap at the gate and I think I was charged twice.",
            pron: "/maɪ ˈtræn.zɪt kɑːd wəʊnt tæp ət ðə ɡeɪt ənd aɪ θɪŋk aɪ wəz tʃɑːdʒd twaɪs/",
            meaning: {
              "zh-TW": "我的交通卡在閘門刷不過去，而且我覺得被重複扣款了。",
              en: "Telling station staff your transit card failed to tap and may have double-charged you.",
              es: "Mi tarjeta de transporte no funciona en el torno y creo que me cobró dos veces.",
              nl: "Mijn ov-kaart werkt niet bij het poortje en ik denk dat er twee keer is afgeschreven."
            },
            tip: {
              "zh-TW": "英國 Oyster / Contactless、澳洲 Opal/Myki、加拿大 Presto/Compass 若忘記刷出會扣最高額度，請找站務員協助修正。",
              en: "Always tap on and off with the same card (Oyster/Opal/Myki/Presto/Compass) to avoid maximum fares.",
              es: "Usa siempre la misma tarjeta al entrar y salir (Oyster/Opal/Myki/Presto) para evitar la tarifa máxima.",
              nl: "Check altijd in en uit met dezelfde kaart (Oyster/Opal/Myki/Presto) om het maximumtarief te voorkomen."
            }
          },
          {
            id: "em_en_13",
            category: "dining",
            target: "I have a severe allergy to peanuts, tree nuts, and shellfish—no traces or shared oil, please.",
            pron: "/aɪ hæv ə sɪˈvɪər ˈæl.ə.dʒi tə ˈpiː.nʌts | triː nʌts | ənd ˈʃel.fɪʃ | nəʊ ˈtreɪ.sɪz ɔː ʃeəd ɔɪl pliːz/",
            meaning: {
              "zh-TW": "我對花生、堅果和甲殼類海鮮嚴重過敏，請避免任何微量殘留或共用炸油。",
              en: "Clearly warning restaurant staff of life-threatening nut and shellfish allergies and cross-contact.",
              es: "Tengo alergia grave a cacahuetes, frutos secos y marisco; sin trazas ni aceite compartido, por favor.",
              nl: "Ik ben ernstig allergisch voor pinda's, noten en schaaldieren—geen sporen of gedeelde frituurolie."
            },
            tip: {
              "zh-TW": "點餐時請直接請服務生告知廚房「Severe allergy」，英澳加餐廳對過敏原管理相當嚴格。",
              en: "Ask your server to flag 'severe allergy' directly with the kitchen; staff in UK/AU/CA take this very seriously.",
              es: "Pide al camarero que avise directamente a cocina de tu alergia grave; suelen tener protocolos estrictos.",
              nl: "Vraag de bediening om 'severe allergy' direct aan de keuken door te geven."
            }
          },
          {
            id: "em_en_14",
            category: "dining",
            target: "I don't eat meat, pork, or alcohol; could you check if this dish contains any?",
            pron: "/aɪ dəʊnt iːt miːt | pɔːk | ɔː ˈæl.kə.hɒl | kʊd juː tʃek ɪf ðɪs dɪʃ kənˈteɪnz ˈen.i/",
            meaning: {
              "zh-TW": "我不吃肉類、豬肉與酒精，請問能幫我確認這道菜有沒有含這些成分嗎？",
              en: "Checking with your server whether a dish or its sauce contains meat, pork, or alcohol.",
              es: "No como carne, cerdo ni alcohol; ¿podría comprobar si este plato contiene alguno?",
              nl: "Ik eet geen vlees, varkensvlees of alcohol; kunt u nakijken of dit gerecht dat bevat?"
            },
            tip: {
              "zh-TW": "菜單上常見標示：V（蛋奶素 Vegetarian）、VG（純素 Vegan）、GF（無麩質 Gluten-Free）、DF（無乳製品）。",
              en: "Menu codes: V (Vegetarian), VG (Vegan), GF (Gluten-Free), DF (Dairy-Free); always check sauces too.",
              es: "Códigos de menú: V (vegetariano), VG (vegano), GF (sin gluten), DF (sin lácteos).",
              nl: "Menucodes: V (vegetarisch), VG (vegan), GF (glutenvrij), DF (zuivelvrij); controleer ook sauzen."
            }
          },
          {
            id: "em_en_15",
            category: "dining",
            target: "Could we split the bill separately, and may I have an itemized receipt please?",
            pron: "/kʊd wiː splɪt ðə bɪl ˈsep.rət.li | ənd meɪ aɪ hæv ən ˈaɪ.tə.maɪzd rɪˈsiːt pliːz/",
            meaning: {
              "zh-TW": "請問我們可以分開結帳嗎？另外可以給我一張明細收據嗎？",
              en: "Asking to pay separate checks and requesting an itemized receipt.",
              es: "¿Podríamos dividir la cuenta por separado y darme un recibo detallado, por favor?",
              nl: "Kunnen we de rekening apart betalen en mag ik een gespecificeerde bon alstublieft?"
            },
            tip: {
              "zh-TW": "加拿大餐廳普遍需給 15–20% 小費；英國常見帳單已內含 12.5% 服務費（Service charge），澳洲則通常不需小費。",
              en: "Tipping: 15–20% in Canada, 12.5% service charge often included in the UK, rarely expected in Australia.",
              es: "Propinas: 15-20 % en Canadá; en RU suele venir incluido el 12,5 %; en Australia no es obligatoria.",
              nl: "Fooi: 15-20% in Canada, in het VK vaak 12,5% inbegrepen, in Australië meestal niet verwacht."
            }
          }
        ]
      },
      nl: {
        hotlines: [
          { num: "112", label: { "zh-TW": "緊急救護・報警・消防", en: "Emergency (Police/Fire/Amb)", es: "Emergencias (UE)", nl: "Spoed (Politie/Brandweer/Amb)" } },
          { num: "0900-8844", label: { "zh-TW": "荷蘭非緊急報警專線", en: "Non-Urgent Police", es: "Policía no urgente", nl: "Politie (geen spoed)" } },
          { num: "Huisartsenpost", label: { "zh-TW": "夜間假日急診家庭醫師", en: "After-Hours GP Clinic", es: "Médico de guardia (noche/finde)", nl: "Huisartsenpost (avond/weekend)" } }
        ],
        cards: [
          {
            id: "em_nl_01",
            category: "medical",
            target: "Ik heb een arts nodig, ik heb hoge koorts en ik heb een reisverzekering.",
            pron: "/ɪk hɛp ən ɑrts ˈnoː.dəx | ɪk hɛp ˈhoː.ɣə koːrts ɛn ɪk hɛp ən ˈrɛis.fərˌzeː.kə.rɪŋ/",
            meaning: {
              "zh-TW": "我需要看醫生，我發高燒了，而且我有旅遊醫療保險。",
              en: "I need a doctor, I have a high fever and I have travel health insurance.",
              es: "Necesito un médico, tengo fiebre alta y cuento con seguro médico de viaje.",
              nl: "Ik heb medische hulp nodig vanwege hoge koorts en ik ben verzekerd via mijn reisverzekering."
            },
            tip: {
              "zh-TW": "荷蘭看診需先預約家庭醫師（Huisarts）；夜間或週末先致電當地的「Huisartsenpost」，勿直接衝醫院急診。",
              en: "In NL, contact a GP ('huisarts') first; evenings/weekends call the 'Huisartsenpost' before visiting ER.",
              es: "En Países Bajos se acude primero al médico de cabecera (huisarts) o al «Huisartsenpost» fuera de horario.",
              nl: "Bel overdag een huisarts en 's avonds of in het weekend altijd eerst de Huisartsenpost."
            }
          },
          {
            id: "em_nl_02",
            category: "medical",
            target: "Ik heb erge keelpijn en buikpijn; wat raadt u aan bij de apotheek?",
            pron: "/ɪk hɛp ˈɛr.ɣə ˈkeːl.pɛin ɛn ˈbœyk.pɛin | ʋɑt raːt y aːn bɛi də ˌa.poːˈteːk/",
            meaning: {
              "zh-TW": "我喉嚨很痛而且肚子痛，請問藥局推薦什麼成藥？",
              en: "I have a bad sore throat and stomach pain; what do you recommend at the pharmacy?",
              es: "Tengo fuerte dolor de garganta y estómago; ¿qué me recomienda en la farmacia?",
              nl: "Ik heb veel last van keelpijn en buikpijn; welk middel adviseert u?"
            },
            tip: {
              "zh-TW": "一般止痛藥如撲熱息痛（Paracetamol）在藥妝店（Etos、Kruidvat）即可買到，處方藥才需要去「Apotheek」。",
              en: "Basic painkillers (paracetamol) are sold at drugstores (Etos, Kruidvat); prescriptions require an 'Apotheek'.",
              es: "El paracetamol se vende en droguerías (Etos, Kruidvat); para recetas acude a una «Apotheek».",
              nl: "Paracetamol koop je bij de drogist (Etos/Kruidvat); voor recepten ga je naar de apotheek."
            }
          },
          {
            id: "em_nl_03",
            category: "medical",
            target: "Help alstublieft! Ik krijg moeilijk adem, bel direct een ambulance!",
            pron: "/hɛlp ˌɑls.tyˈblift | ɪk krɛix ˈmui.lək ˈaː.dəm | bɛl diˈrɛkt ən ˌɑm.byˈlɑn.sə/",
            meaning: {
              "zh-TW": "拜託救救我！我呼吸困難，請立刻幫我叫救護車！",
              en: "Help please! I'm having trouble breathing, call an ambulance immediately!",
              es: "¡Ayuda, por favor! Me cuesta respirar, ¡llame de inmediato a una ambulancia!",
              nl: "Medisch noodgeval bij benauwdheid; bel meteen 112 voor een ambulance."
            },
            tip: {
              "zh-TW": "生命危急請直接撥打 112，接線員皆精通英語；荷蘭醫院急診室稱為「Spoedeisende Hulp (SEH)」。",
              en: "Dial 112 for life-threatening emergencies (English spoken); hospital ER is 'Spoedeisende Hulp (SEH)'.",
              es: "Llama al 112 en emergencias vitales (hablan inglés); urgencias hospitalarias es «Spoedeisende Hulp (SEH)».",
              nl: "Bel bij levensgevaar direct 112; de ziekenhuisafdeling heet Spoedeisende Hulp (SEH)."
            }
          },
          {
            id: "em_nl_04",
            category: "police",
            target: "Mijn paspoort en portemonnee zijn gestolen; ik wil graag aangifte doen.",
            pron: "/mɛin ˈpɑs.poːrt ɛn ˌpɔr.tə.mɔˈneː zɛin xəˈstoː.lə | ɪk ʋɪl xraːx ˈaːn.ɣɪf.tə dun/",
            meaning: {
              "zh-TW": "我的護照和錢包被偷了，我要報案並取得報案證明。",
              en: "My passport and wallet were stolen; I would like to file a police report.",
              es: "Me han robado el pasaporte y la cartera; quiero presentar una denuncia.",
              nl: "Mijn paspoort en portemonnee zijn ontvreemd; ik wil een officiële aangifte indienen."
            },
            tip: {
              "zh-TW": "報案稱為「Aangifte doen」，荷蘭許多警局需先撥 0900-8844 預約或於 politie.nl 線上申報。",
              en: "Police reports ('aangifte') often require an appointment via 0900-8844 or filing at politie.nl.",
              es: "Para hacer la denuncia («aangifte») suele pedirse cita en el 0900-8844 o en politie.nl.",
              nl: "Aangifte doe je vaak op afspraak via 0900-8844 of online op politie.nl."
            }
          },
          {
            id: "em_nl_05",
            category: "police",
            target: "Ik ben mijn telefoon en tas kwijt; waar kan ik gevonden voorwerpen navragen?",
            pron: "/ɪk bɛn mɛin ˌteː.ləˈfoːn ɛn tɑs kʋɛit | ʋaːr kɑn ɪk xəˈvɔn.də ˈvoːr.ʋɛr.pə ˈnaː.vraː.ɣə/",
            meaning: {
              "zh-TW": "我弄丟了手機和包包，請問要去哪裡查詢失物招領？",
              en: "I lost my phone and bag; where can I check lost and found?",
              es: "Perdí mi teléfono y mi bolso; ¿dónde puedo consultar objetos perdidos?",
              nl: "Ik ben mijn telefoon en tas verloren; waar kan ik terecht voor gevonden voorwerpen?"
            },
            tip: {
              "zh-TW": "荷蘭全國失物招領可上 iLost.co 或 verlorenofgevonden.nl 查詢，火車上遺失則查 NS 官網。",
              en: "Search Dutch lost property on iLost.co or verlorenofgevonden.nl, and NS.nl for items left on trains.",
              es: "Consulta objetos perdidos en iLost.co o verlorenofgevonden.nl, y en NS.nl si fue en tren.",
              nl: "Kijk op iLost.co of verlorenofgevonden.nl, en op NS.nl als je iets in de trein bent vergeten."
            }
          },
          {
            id: "em_nl_06",
            category: "police",
            target: "Ik moet dringend contact opnemen met mijn ambassade; spreekt u Engels?",
            pron: "/ɪk mut ˈdrɪŋ.ənt kɔnˈtɑkt ˈɔp.neː.mə mɛt mɛin ˌɑm.bɑˈsaː.də | spreːkt y ˈɛŋ.əls/",
            meaning: {
              "zh-TW": "我急需聯絡我的大使館或代表處，請問您會說英語嗎？",
              en: "I urgently need to contact my embassy; do you speak English?",
              es: "Necesito contactar urgentemente con mi embajada; ¿habla inglés?",
              nl: "Ik moet met spoed mijn ambassade bereiken; kunnen we in het Engels spreken?"
            },
            tip: {
              "zh-TW": "荷蘭多數使領館與代表處皆位於海牙（Den Haag），且當地警消與公務員英語普及率極高。",
              en: "Most embassies in the Netherlands are in The Hague (Den Haag), and police speak fluent English.",
              es: "La mayoría de embajadas están en La Haya (Den Haag) y la policía habla inglés con fluidez.",
              nl: "De meeste ambassades bevinden zich in Den Haag; politie en hulpverleners spreken uitstekend Engels."
            }
          },
          {
            id: "em_nl_07",
            category: "housing",
            target: "Ik heb mezelf buitengesloten met de sleutels binnen; kunt u helpen of een slotenmaker bellen?",
            pron: "/ɪk hɛp məˈzɛlf ˈbœy.tə.xəˌsloː.tə mɛt də ˈsløː.təls ˈbɪ.nə | kʏnt y ˈhɛl.pə ɔf ən ˈsloː.təˌmaː.kər ˈbɛ.lə/",
            meaning: {
              "zh-TW": "我把鑰匙忘在屋裡反鎖在門外了，請問可以幫忙或聯絡鎖匠嗎？",
              en: "I locked myself out with the keys inside; can you help or call a locksmith?",
              es: "Me dejé las llaves dentro y quedé fuera; ¿puede ayudarme o llamar a un cerrajero?",
              nl: "Mijn sleutels liggen nog binnen en de deur is dichtgevallen; kunt u helpen?"
            },
            tip: {
              "zh-TW": "荷蘭網路搜尋「slotenmaker」常有高價詐騙，務必先聯絡房東或選擇有 PKVW 認證且事前報價的合法鎖匠。",
              en: "Beware rogue online locksmiths in NL! Call your landlord first or use a PKVW-certified locksmith with upfront pricing.",
              es: "Cuidado con cerrajeros fraudulentos online; llama primero al casero o exige precio cerrado y sello PKVW.",
              nl: "Pas op voor malafide slotenmakers online; bel eerst de verhuurder en vraag altijd vooraf een vaste prijs."
            }
          },
          {
            id: "em_nl_08",
            category: "housing",
            target: "Er is geen warm water en de verwarming werkt niet; de cv-ketel geeft een storing.",
            pron: "/ɛr ɪs xeːn ʋɑrm ˈʋaː.tər ɛn də vərˈʋɑr.mɪŋ ʋɛrkt nit | də seːˈveːˌkeː.təl xeːft ən ˈstoː.rɪŋ/",
            meaning: {
              "zh-TW": "家裡沒有熱水而且暖氣不工作了，鍋爐顯示故障代碼。",
              en: "There is no hot water and the heating isn't working; the boiler shows an error.",
              es: "No hay agua caliente ni calefacción; la caldera (cv-ketel) marca una avería.",
              nl: "We hebben geen warm water en de verwarming doet het niet door een storing op de cv-ketel."
            },
            tip: {
              "zh-TW": "檢查鍋爐（CV-ketel）水壓是否低於 1.5 bar，並拍下螢幕故障碼傳給房東或物業公司。",
              en: "Check if the boiler ('cv-ketel') pressure is below 1.5 bar and send a photo of the error code to your landlord.",
              es: "Comprueba si la presión de la caldera bajó de 1,5 bar y envía foto del código de error al casero.",
              nl: "Controleer of de waterdruk van de cv-ketel onder 1,5 bar zit en stuur een foto van de foutcode."
            }
          },
          {
            id: "em_nl_09",
            category: "housing",
            target: "Er is een waterlek onder de gootsteen en de stroom is uitgevallen in huis.",
            pron: "/ɛr ɪs ən ˈʋaː.tər.lɛk ˈɔn.dər də ˈxoːt.steːn ɛn də stroːm ɪs ˈœyt.xəˌvɑ.lə ɪn hœys/",
            meaning: {
              "zh-TW": "水槽下方漏水了，而且整間屋子剛剛停電。",
              en: "There is a water leak under the sink and the power went out in the house.",
              es: "Hay una fuga de agua bajo el fregadero y se fue la electricidad en casa.",
              nl: "Het lekt onder de gootsteen en de elektriciteit is uitgevallen."
            },
            tip: {
              "zh-TW": "先關掉水表總閥（Hoofdkraan），再檢查配電箱（Meterkast）的漏電斷路器（Aardlekschakelaar）是否跳開。",
              en: "Shut off the main valve ('hoofdkraan'), then check the fuse box ('meterkast') for a tripped switch.",
              es: "Cierra la llave general («hoofdkraan») y revisa el cuadro eléctrico («meterkast»).",
              nl: "Draai eerst de hoofdkraan dicht en controleer daarna de aardlekschakelaar in de meterkast."
            }
          },
          {
            id: "em_nl_10",
            category: "transit",
            target: "Ik heb de laatste trein gemist door een vertraging; hoe kom ik nu nog thuis?",
            pron: "/ɪk hɛp də ˈlaːt.stə trɛin xəˈmɪst doːr ən vərˈtraː.ɣɪŋ | hu kɔm ɪk ny nɔx tœys/",
            meaning: {
              "zh-TW": "因為火車誤點我錯過了末班車，請問現在要怎麼回家？",
              en: "I missed the last train due to a delay; how can I still get home tonight?",
              es: "Perdí el último tren por un retraso; ¿cómo puedo volver a casa ahora?",
              nl: "Door een vertraging heb ik de laatste aansluiting gemist; welk vervoer is er nog?"
            },
            tip: {
              "zh-TW": "打開 9292 或 NS App 查看夜間火車（Nachtnet）或替代巴士；若因 NS 誤點滯留可至服務台申請免費計程車或補償。",
              en: "Check 9292 or the NS app for night trains ('Nachtnet'); if stranded by an NS delay, ask NS staff for a taxi voucher.",
              es: "Consulta 9292 o la app de NS; si un retraso de NS te deja sin último enlace, pide asistencia al personal.",
              nl: "Check 9292 of de NS-app; strand je door een NS-vertraging, meld je dan bij een NS-medewerker of de infozuil."
            }
          },
          {
            id: "em_nl_11",
            category: "transit",
            target: "Pardon, ik ben de weg kwijt; vanaf welk spoor vertrekt de trein naar het centrum?",
            pron: "/pɑrˈdɔn | ɪk bɛn də ʋɛx kʋɛit | vɑnˈɑf ʋɛlk spoːr vərˈtrɛkt də trɛin naːr ət ˈsɛn.trʏm/",
            meaning: {
              "zh-TW": "不好意思，我迷路了，請問開往市中心的火車在幾號月台發車？",
              en: "Excuse me, I'm lost; which track does the train to the city centre leave from?",
              es: "Disculpe, estoy perdido; ¿de qué vía sale el tren hacia el centro?",
              nl: "Excuseer, ik ben verdwaald; vanaf welk spoor rijdt de trein richting het centrum?"
            },
            tip: {
              "zh-TW": "荷蘭月台分為「a / b」兩段（如 Spoor 4a 與 4b），上車前務必確認螢幕上的車廂停靠區段。",
              en: "Dutch platforms split into 'a' and 'b' sections (e.g. Spoor 4a/4b)—check the overhead screen carefully.",
              es: "Los andenes («spoor») se dividen en zonas a y b; comprueba siempre la pantalla antes de subir.",
              nl: "Let goed op spoorsectie a of b op de borden, want soms vertrekken er twee treinen vanaf hetzelfde spoor."
            }
          },
          {
            id: "em_nl_12",
            category: "transit",
            target: "Mijn OV-chipkaart werkt niet bij het poortje en er is twee keer afgeschreven.",
            pron: "/mɛin oːˈveːˌtʃɪp.kaːrt ʋɛrkt nit bɛi ət ˈpoːr.tjə ɛn ɛr ɪs tʋeː keːr ˈɑf.xəˌskreː.və/",
            meaning: {
              "zh-TW": "我的荷蘭交通卡在閘門感應失敗，而且被扣款了兩次。",
              en: "My OV-chipkaart isn't working at the gate and I was charged twice.",
              es: "Mi tarjeta OV-chipkaart falla en el torno y me ha cobrado dos veces.",
              nl: "Mijn OV-chipkaart of betaalpas werkt niet bij het poortje en is dubbel afgeschreven."
            },
            tip: {
              "zh-TW": "進出站務必刷同一張 OV-chipkaart 或銀行卡（OVpay），忘記刷出可在 uitcheckgemist.nl 申請退還差額。",
              en: "Always tap in and out with the same card (OV-chipkaart or OVpay); claim missed check-outs at uitcheckgemist.nl.",
              es: "Valida entrada y salida con la misma tarjeta; si olvidaste salir, reclama en uitcheckgemist.nl.",
              nl: "Check altijd in en uit met dezelfde pas; vergeten uit te checken regel je via uitcheckgemist.nl."
            }
          },
          {
            id: "em_nl_13",
            category: "dining",
            target: "Ik ben ernstig allergisch voor pinda's, noten en schaaldieren; zelfs geen sporen alstublieft.",
            pron: "/ɪk bɛn ˈɛrn.stəx ɑˈlɛr.ɣis voːr ˈpɪn.daːs | ˈnoː.tə ɛn ˈsxaːl.diː.rə | zɛlfs xeːn ˈspoː.rə ˌɑls.tyˈblift/",
            meaning: {
              "zh-TW": "我對花生、堅果和甲殼類海鮮有嚴重過敏，請務必連微量殘留都不要有。",
              en: "I am severely allergic to peanuts, nuts, and shellfish; not even traces please.",
              es: "Soy gravemente alérgico a cacahuetes, frutos secos y marisco; ni siquiera trazas, por favor.",
              nl: "Ik heb een ernstige allergie voor pinda's, noten en schaaldieren; ook geen sporen ervan."
            },
            tip: {
              "zh-TW": "荷蘭薯條店與小吃常含沙嗲花生醬（Satésaus / Pindasaus），點餐前務必特別確認醬料與炸油。",
              en: "Dutch snack bars heavily use peanut sauce ('satésaus'); always double-check sauces and fryers.",
              es: "En Países Bajos la salsa de cacahuete («satésaus») es muy común; verifica siempre salsas y freidoras.",
              nl: "Let extra op bij snackbars en Aziatische gerechten vanwege satésaus (pindasaus) en gedeelde frituur."
            }
          },
          {
            id: "em_nl_14",
            category: "dining",
            target: "Ik eet geen vlees, varkensvlees of alcohol; zit een van deze ingrediënten in dit gerecht?",
            pron: "/ɪk eːt xeːn vleːs | ˈvɑr.kəns.vleːs ɔf ˈɑl.koː.hɔl | zɪt eːn vɑn ˈdeː.zə ˌɪn.ɣreː.diˈɛn.tə ɪn dɪt xəˈrɛxt/",
            meaning: {
              "zh-TW": "我不吃肉類、豬肉與含酒精料理，請問這道菜裡面有這些食材嗎？",
              en: "I don't eat meat, pork, or alcohol; does this dish contain any of these ingredients?",
              es: "No como carne, cerdo ni alcohol; ¿lleva este plato alguno de estos ingredientes?",
              nl: "Ik eet geen vlees, varkensvlees of alcohol; kunt u checken of dat in dit gerecht zit?"
            },
            tip: {
              "zh-TW": "荷蘭餐廳素食選項豐富，可留意「Vegetarisch」（蛋奶素）或「Plantaardig / Vegan」（純素）標示。",
              en: "Dutch menus clearly mark 'Vegetarisch' (vegetarian) and 'Plantaardig / Vegan' (plant-based).",
              es: "Busca en la carta «Vegetarisch» (vegetariano) o «Plantaardig / Vegan» (vegano).",
              nl: "Op veel Nederlandse menukaarten staat 'Vegetarisch' of 'Plantaardig' duidelijk aangegeven."
            }
          },
          {
            id: "em_nl_15",
            category: "dining",
            target: "Kunnen we apart betalen? En mag ik een gespecificeerde bon alstublieft?",
            pron: "/ˈkʏ.nə ʋə aˈpɑrt bəˈtaː.lə | ɛn mɑx ɪk ən xəˌspeː.si.fiˈseːr.də bɔn ˌɑls.tyˈblift/",
            meaning: {
              "zh-TW": "請問我們可以分開結帳嗎？另外可以給我一張明細收據嗎？",
              en: "Can we pay separately? And may I have an itemized receipt please?",
              es: "¿Podemos pagar por separado? ¿Y me podría dar un recibo detallado, por favor?",
              nl: "Mogen we apart afrekenen en kunt u mij een gespecificeerd bonnetje geven?"
            },
            tip: {
              "zh-TW": "荷蘭許多店家只收刷卡（Pin only）且較常接受 Maestro / V-Pay 或新版 Visa/Mastercard 金融卡，結帳前留意「Alleen pinnen」。",
              en: "Many Dutch cafes are card-only ('Alleen pinnen') and prefer debit cards; carry a backup payment method.",
              es: "Muchos locales solo aceptan tarjeta («Alleen pinnen») y prefieren débito; ten una alternativa lista.",
              nl: "Veel zaken zijn 'Alleen pinnen' en accepteren niet altijd creditcards; apart betalen is heel gebruikelijk."
            }
          }
        ]
      },
      ja: {
        hotlines: [
          { num: "110", label: { "zh-TW": "日本報警專線（警察局）", en: "Police Emergency", es: "Policía (Emergencias)", nl: "Politie (Noodnummer)" } },
          { num: "119", label: { "zh-TW": "救護車・消防車", en: "Ambulance & Fire", es: "Ambulancia y Bomberos", nl: "Ambulance & Brandweer" } },
          { num: "#7119", label: { "zh-TW": "救急安心醫療諮詢專線", en: "24/7 Medical Advice Line", es: "Consulta médica urgente", nl: "Medische advieslijn (#7119)" } }
        ],
        cards: [
          {
            id: "em_ja_01",
            category: "medical",
            target: "高熱があるので診察をお願いします。海外旅行保険に入っています。",
            pron: "こうねつ が ある ので しんさつ を おねがいします · kōnetsu ga aru node shinsatsu o onegaishimasu. かいがい りょこう ほけん に はいっています · kaigai ryokō hoken ni haitte imasu.",
            meaning: {
              "zh-TW": "我發高燒了，請安排看診。我有投保海外旅遊醫療保險。",
              en: "I have a high fever so please let me see a doctor. I have overseas travel insurance.",
              es: "Tengo fiebre alta y necesito consulta médica. Tengo seguro médico de viaje.",
              nl: "Ik heb hoge koorts en wil graag een arts zien. Ik heb een reisverzekering."
            },
            tip: {
              "zh-TW": "發燒時部分日本診所需先電話預約「發熱門診」，並帶齊護照、在留卡、健保卡與保險單。",
              en: "Call ahead for fever clinics ('hatsunetsu gairai') and bring your passport, Residence Card, and insurance.",
              es: "Con fiebre muchas clínicas piden cita previa; lleva pasaporte, tarjeta de residencia y póliza.",
              nl: "Bel bij koorts vooraf naar de kliniek en neem paspoort, verblijfskaart en verzekeringspolis mee."
            }
          },
          {
            id: "em_ja_02",
            category: "medical",
            target: "のどとお腹がひどく痛みます。おすすめの市販薬はありますか？",
            pron: "のど と おなか が ひどく いたみます · nodo to onaka ga hidoku itamimasu. おすすめ の しはんやく は ありますか · osusume no shihanyaku wa arimasu ka?",
            meaning: {
              "zh-TW": "我喉嚨和肚子非常痛，請問有推薦的成藥嗎？",
              en: "My throat and stomach hurt badly. Is there an over-the-counter medicine you recommend?",
              es: "Me duelen mucho la garganta y el estómago. ¿Qué medicamento sin receta recomienda?",
              nl: "Mijn keel en buik doen erg pijn. Welk vrij verkrijgbaar medicijn raadt u aan?"
            },
            tip: {
              "zh-TW": "藥妝店購買第一類醫藥品需由藥劑師說明，購買時告知是否對任何藥物過敏或正在服藥。",
              en: "Class-1 OTC medicines require a pharmacist's check; mention any drug allergies before buying.",
              es: "Algunos fármacos requieren consulta con el farmacéutico en tienda; indica tus alergias.",
              nl: "Sommige zelfzorgmiddelen vereisen uitleg van een apotheker; meld eventuele medicijnallergieën."
            }
          },
          {
            id: "em_ja_03",
            category: "medical",
            target: "助けてください！息が苦しいです。救急車を呼んでください！",
            pron: "たすけて ください · tasukete kudasai! いき が くるしい です · iki ga kurushii desu. きゅうきゅうしゃ を よんで ください · kyūkyūsha o yonde kudasai!",
            meaning: {
              "zh-TW": "請救救我！我呼吸困難，請幫我叫救護車！",
              en: "Please help me! I'm having trouble breathing. Please call an ambulance!",
              es: "¡Ayúdeme, por favor! Me cuesta respirar. ¡Llame a una ambulancia!",
              nl: "Help alstublieft! Ik krijg moeilijk adem. Bel alstublieft een ambulance!"
            },
            tip: {
              "zh-TW": "日本叫救護車（119）本身免費且多地區支援多語三方口譯；若不確定是否叫車，先撥 #7119 諮詢。",
              en: "Ambulances (119) are free in Japan with multilingual support; dial #7119 if unsure whether to call 119.",
              es: "La ambulancia (119) es gratuita y ofrece traducción; marca #7119 si dudas si es emergencia.",
              nl: "Een ambulance (119) is gratis in Japan; bel #7119 bij twijfel of directe spoed nodig is."
            }
          },
          {
            id: "em_ja_04",
            category: "police",
            target: "パスポートと財布を盗まれました。盗難届を出したいです。",
            pron: "ぱすぽーと と さいふ を ぬすまれました · pasupōto to saifu o nusumaremashita. とうなんとどけ を だしたい です · tōnan-todoke o dashitai desu.",
            meaning: {
              "zh-TW": "我的護照和錢包被偷了，我要填寫失竊報案單。",
              en: "My passport and wallet were stolen. I need to file a theft report.",
              es: "Me robaron el pasaporte y la cartera. Necesito presentar una denuncia por robo.",
              nl: "Mijn paspoort en portemonnee zijn gestolen. Ik wil aangifte van diefstal doen."
            },
            tip: {
              "zh-TW": "立即前往最近的派出所（Kōban）報案並記下受理編號（juri-bangō），補發護照與保險理賠都需要。",
              en: "Go to the nearest police box ('Kōban') and get the receipt number ('juri-bangō') for insurance/embassy.",
              es: "Acude al puesto policial más cercano («Kōban») y pide el número de registro («juri-bangō»).",
              nl: "Ga naar de dichtstbijzijnde politiepost ('Kōban') en vraag het registratienummer ('juri-bangō')."
            }
          },
          {
            id: "em_ja_05",
            category: "police",
            target: "スマホとかばんをなくしました。遺失届を出せますか？",
            pron: "すまほ と かばん を なくしました · sumaho to kaban o nakushimashita. いしつとどけ を だせます か · ishitsu-todoke o dasemasu ka?",
            meaning: {
              "zh-TW": "我弄丟了手機和包包，請問可以填寫遺失申報單嗎？",
              en: "I lost my smartphone and bag. Can I file a lost property report?",
              es: "Perdí mi teléfono y mi bolso. ¿Puedo presentar un parte de extravío?",
              nl: "Ik ben mijn telefoon en tas kwijt. Kan ik een vermissingsmelding doen?"
            },
            tip: {
              "zh-TW": "日本拾獲歸還率極高！除了在派出所填寫遺失單，若是掉在車站或電車上也要同時詢問站務室。",
              en: "Japan has a very high return rate! File at a Kōban AND check the station's lost & found office.",
              es: "En Japón suelen devolverse los objetos perdidos; avisa tanto en el Kōban como en la estación.",
              nl: "Gevonden spullen worden in Japan vaak teruggebracht; meld het zowel bij een Kōban als op het station."
            }
          },
          {
            id: "em_ja_06",
            category: "police",
            target: "大使館に連絡したいです。英語か中国語が話せる方はいますか？",
            pron: "たいしかん に れんらく したい です · taishikan ni renraku shitai desu. えいご か ちゅうごくご が はなせる かた は います か · eigo ka chūgokugo ga hanaseru kata wa imasu ka?",
            meaning: {
              "zh-TW": "我想要聯絡大使館或代表處，請問有會說英語或中文的人員嗎？",
              en: "I need to contact my embassy. Is there anyone who speaks English or Chinese?",
              es: "Necesito contactar con mi embajada. ¿Hay alguien que hable inglés o chino?",
              nl: "Ik wil contact opnemen met mijn ambassade. Spreekt hier iemand Engels of Chinees?"
            },
            tip: {
              "zh-TW": "日本國家旅遊局設有 24 小時多語急難熱線（050-3816-2787），支援中、英、韓文協助。",
              en: "JNTO runs a 24/7 Visitor Hotline (050-3816-2787) in English, Chinese, and Korean for emergencies.",
              es: "JNTO ofrece línea 24h multilingüe (050-3816-2787) en inglés, chino y coreano para emergencias.",
              nl: "JNTO heeft een 24/7 hulplijn (050-3816-2787) in het Engels, Chinees en Koreaans voor noodgevallen."
            }
          },
          {
            id: "em_ja_07",
            category: "housing",
            target: "部屋の鍵を中に忘れたまま締め出されました。管理会社に連絡したいです。",
            pron: "へや の かぎ を なか に わすれた まま しめだされました · heya no kagi o naka ni wasureta mama shimedasaremashita. かんりがいしゃ に れんらく したい です · kanri-gaisha ni renraku shitai desu.",
            meaning: {
              "zh-TW": "我把鑰匙忘在房間裡被鎖在門外了，我需要聯絡物業管理公司。",
              en: "I got locked out with my room key inside. I need to contact the management company.",
              es: "Me dejé las llaves dentro y me quedé fuera de la habitación; necesito contactar a la administración.",
              nl: "Ik ben buitengesloten met de sleutel binnen; ik moet het beheerbedrijf bellen."
            },
            tip: {
              "zh-TW": "租約上通常附有 24 小時緊急支援專線；切勿隨便搜尋網路鎖匠，以免夜間開鎖被收數萬日圓。",
              en: "Check your lease for a 24h support number; avoid random online locksmiths who charge steep night fees.",
              es: "Revisa el teléfono 24h de tu contrato; evita cerrajeros aleatorios online con tarifas abusivas.",
              nl: "Check het 24-uursnummer in je huurcontract; voorkom dure noodslotenmakers via internet."
            }
          },
          {
            id: "em_ja_08",
            category: "housing",
            target: "お湯が出なくて暖房も動きません。修理をお願いできますか？",
            pron: "おゆ が でなくて だんぼう も うごきません · oyu ga denakute danbō mo ugokimasen. しゅうり を おねがい できます か · shūri o onegai dekimasu ka?",
            meaning: {
              "zh-TW": "家裡沒有熱水而且暖氣也無法啟動，請問可以安排維修嗎？",
              en: "There is no hot water and the heating isn't working. Could you arrange a repair?",
              es: "No sale agua caliente y la calefacción no funciona. ¿Pueden enviar una reparación?",
              nl: "Er is geen warm water en de verwarming werkt niet. Kunt u een reparatie regelen?"
            },
            tip: {
              "zh-TW": "地震後日本瓦斯表常會自動切斷安全閥，若沒熱水先確認室外瓦斯表（gasu-mētā）紅燈是否閃爍並按復歸鈕。",
              en: "Japanese gas meters auto-shutoff after earthquakes; check if the meter light is blinking and press reset.",
              es: "Tras un sismo el contador de gas se bloquea automáticamente; revisa si parpadea para reiniciarlo.",
              nl: "Japanse gasmeters slaan na een aardbeving automatisch af; controleer of het resetlampje knippert."
            }
          },
          {
            id: "em_ja_09",
            category: "housing",
            target: "キッチンの下から水漏れしています。部屋のブレーカーも落ちました。",
            pron: "きっちん の した から みずもれ しています · kitchin no shita kara mizumore shite imasu. へや の ぶれーかー も おちました · heya no burēkā mo ochimashita.",
            meaning: {
              "zh-TW": "廚房水槽下方在漏水，而且房間的電源總開關也跳電了。",
              en: "Water is leaking under the kitchen sink, and the room's circuit breaker tripped too.",
              es: "Hay una fuga de agua bajo el fregadero y también saltó el interruptor eléctrico.",
              nl: "Er lekt water onder het aanrecht en de stop is ook doorgeslagen."
            },
            tip: {
              "zh-TW": "先以毛巾吸水並拍照錄影存證，若同時使用吹風機與微波爐容易跳電，配電箱通常位於玄關上方。",
              en: "Take photos/video right away for your landlord; breaker panels are usually mounted high near the entryway.",
              es: "Haz fotos y vídeo enseguida para la inmobiliaria; el cuadro eléctrico suele estar sobre la entrada.",
              nl: "Maak direct foto's voor de verhuurder; de stoppenkast zit meestal hoog bij de voordeur."
            }
          },
          {
            id: "em_ja_10",
            category: "transit",
            target: "遅延で終電を逃しました。朝まで行ける方法か近くのホテルはありますか？",
            pron: "ちえん で しゅうでん を のがしました · chien de shūden o nogashimashita. あさ まで いける ほうほう か ちかく の ほてる は ありますか · asa made ikeru hōhō ka chikaku no hoteru wa arimasu ka?",
            meaning: {
              "zh-TW": "因為列車誤點我錯過了末班車，請問還有替代交通方式或附近的旅館嗎？",
              en: "I missed the last train because of a delay. Is there another way to go or a nearby hotel?",
              es: "Perdí el último tren por un retraso. ¿Hay otra ruta o algún hotel cercano?",
              nl: "Ik heb de laatste trein gemist door vertraging. Is er een alternatief of een hotel in de buurt?"
            },
            tip: {
              "zh-TW": "若隔天需向公司請假，務必向站務員索取免費的「遲延證明書」（chien shōmeisho），夜間也可找膠囊旅館或網咖。",
              en: "Ask station staff for a free delay slip ('chien shōmeisho') for work; capsule hotels/net cafes help overnight.",
              es: "Pide al personal un justificante de retraso («chien shōmeisho») para el trabajo; hay hoteles cápsula cerca.",
              nl: "Vraag om een gratis vertragingsbewijs ('chien shōmeisho') voor je werk; capsulehotels bieden uitkomst."
            }
          },
          {
            id: "em_ja_11",
            category: "transit",
            target: "すみません、道に迷いました。中心部へ行く電車は何番線ですか？",
            pron: "すみません、みち に まよいました · sumimasen, michi ni mayoimashita. ちゅうしんぶ へ いく でんしゃ は なんばんせん です か · chūshinbu e iku densha wa nanbansen desu ka?",
            meaning: {
              "zh-TW": "不好意思，我迷路了，請問開往市中心的電車是在幾號月台？",
              en: "Excuse me, I'm lost. Which platform is the train to the city centre?",
              es: "Disculpe, me he perdido. ¿En qué andén sale el tren hacia el centro?",
              nl: "Pardon, ik ben verdwaald. Vanaf welk perron vertrekt de trein naar het centrum?"
            },
            tip: {
              "zh-TW": "東京與大阪大型車站出口極多，先確認「東口 / 西口 / 南口 / 北口」再出發，可省下大量繞路時間。",
              en: "Major stations like Shinjuku or Umeda have dozens of exits—always check East/West/North/South exit names.",
              es: "Las grandes estaciones tienen decenas de salidas; confirma siempre qué salida (Este/Oeste/Norte/Sur) necesitas.",
              nl: "Grote stations hebben tientallen uitgangen; controleer altijd eerst de juiste windrichting-uitgang."
            }
          },
          {
            id: "em_ja_12",
            category: "transit",
            target: "ICカードが改札でエラーになります。残高や精算を確認していただけますか？",
            pron: "あいしーかーど が かいさつ で えらー に なります · aishī kādo ga kaisatsu de erā ni narimasu. ざんだか や せいさん を かくにん して いただけます か · zandaka ya seisan o kakunin shite itadakemasu ka?",
            meaning: {
              "zh-TW": "我的交通 IC 卡在閘門顯示錯誤，請問能幫我確認餘額或補票嗎？",
              en: "My IC transit card gives an error at the gate. Could you check my balance or fare adjustment?",
              es: "Mi tarjeta IC da error en el torno. ¿Podría revisar el saldo o el ajuste de tarifa?",
              nl: "Mijn IC-kaart geeft een foutmelding bij het poortje. Kunt u het saldo of de nabetaling nakijken?"
            },
            tip: {
              "zh-TW": "拿著 Suica / PASMO / ICOCA 直接走到閘門最側邊的有窗站務室即可處理，餘額不足也可用「精算機」補差額。",
              en: "Bring your Suica/PASMO/ICOCA to the manned window by the gates, or top up at a Fare Adjustment machine.",
              es: "Acude con tu Suica/PASMO/ICOCA a la ventanilla junto a los tornos o usa la máquina de ajuste de tarifa.",
              nl: "Ga met je Suica/PASMO/ICOCA naar het bemande loket bij de poortjes of gebruik de nabetalingsautomaat."
            }
          },
          {
            id: "em_ja_13",
            category: "dining",
            target: "ピーナッツ・ナッツ類・甲殻類に重いアレルギーがあります。微量でも入れないでください。",
            pron: "ぴーなっつ・なっつるい・こうかくるい に おもい あれるぎー が あります · pīnattsu, nattsurui, kōkakurui ni omoi arerugī ga arimasu. びりょう でも いれないで ください · biryō demo irenaide kudasai.",
            meaning: {
              "zh-TW": "我對花生、堅果類與蝦蟹甲殼類有嚴重過敏，請連微量都不要加入。",
              en: "I have a severe allergy to peanuts, tree nuts, and shellfish. Please do not include even trace amounts.",
              es: "Tengo alergia grave a cacahuetes, frutos secos y marisco. Por favor, ni siquiera trazas.",
              nl: "Ik ben ernstig allergisch voor pinda's, noten en schaaldieren. Gebruik alstublieft zelfs geen sporen."
            },
            tip: {
              "zh-TW": "日本料理高湯（dashi）常含柴魚或蝦蟹萃取物，建議把這張卡片直接拿給店員看最保險。",
              en: "Japanese broths ('dashi') often use fish or shellfish extracts—show this card directly to restaurant staff.",
              es: "Los caldos japoneses («dashi») suelen llevar extractos marinos; muestra esta tarjeta directamente al personal.",
              nl: "Japanse bouillon ('dashi') bevat vaak vis- of schaaldierextract; laat deze kaart direct aan de bediening zien."
            }
          },
          {
            id: "em_ja_14",
            category: "dining",
            target: "肉・豚肉・アルコールは食べられません。この料理に入っていますか？",
            pron: "にく・ぶたにく・あるこーる は たべられません · niku, butaniku, arukōru wa taberaremasen. この りょうり に はいっています か · kono ryōri ni haitte imasu ka?",
            meaning: {
              "zh-TW": "我不吃肉類、豬肉與酒精，請問這道料理裡有加這些成分嗎？",
              en: "I cannot eat meat, pork, or alcohol. Are any of those in this dish?",
              es: "No puedo comer carne, cerdo ni alcohol. ¿Lleva alguno de ellos este plato?",
              nl: "Ik eet geen vlees, varkensvlees of alcohol. Zit een daarvan in dit gerecht?"
            },
            tip: {
              "zh-TW": "日本醬汁與味醂（mirin）常含微量酒精，拉麵湯頭也常使用豚骨或雞骨熬煮，點餐前宜先確認。",
              en: "Japanese sauces and mirin often contain alcohol, and ramen broths use pork/chicken stock—ask before ordering.",
              es: "El mirin y muchas salsas contienen alcohol y los caldos de ramen llevan cerdo o pollo; pregunta antes.",
              nl: "Mirin en sauzen bevatten vaak alcohol en ramenbouillon bevat vaak varkens- of kippenbouillon."
            }
          },
          {
            id: "em_ja_15",
            category: "dining",
            target: "別々でお会計できますか？領収書もお願いします。",
            pron: "べつべつ で おかいけい できます か · betsubetsu de okaikei dekimasu ka? りょうしゅうしょ も おねがいします · ryōshūsho mo onegaishimasu.",
            meaning: {
              "zh-TW": "請問可以分開結帳嗎？另外也請給我一張收據。",
              en: "Can we pay separately? And may I have a receipt too, please?",
              es: "¿Podemos pagar por separado? También necesito un recibo, por favor.",
              nl: "Kunnen we apart betalen? En mag ik alstublieft ook een bon?"
            },
            tip: {
              "zh-TW": "日本許多居酒屋或拉麵店尖峰時段不方便分帳，但可請一人先付；另日本沒有給小費的習慣。",
              en: "Some busy izakayas prefer one bill per table; never leave tips in Japan—service is already included.",
              es: "Algunos izakayas prefieren un solo pago por mesa; en Japón nunca se deja propina.",
              nl: "Drukke izakaya's rekenen vaak liever per tafel af; in Japan geef je geen fooi."
            }
          }
        ]
      },
      de: {
        hotlines: [
          { num: "112", label: { "zh-TW": "急救・消防（歐盟通用）", en: "Ambulance & Fire (EU)", es: "Ambulancia y Bomberos (UE)", nl: "Ambulance & Brandweer (EU)" } },
          { num: "110", label: { "zh-TW": "德國警察報案專線", en: "Police Emergency", es: "Policía (Emergencias)", nl: "Politie (Noodnummer)" } },
          { num: "116 117", label: { "zh-TW": "非危急值班醫師專線", en: "On-Call Doctor (Non-Emergency)", es: "Médico de guardia (no urgente)", nl: "Huisartsenwachtdienst (geen spoed)" } }
        ],
        cards: [
          {
            id: "em_de_01",
            category: "medical",
            target: "Ich brauche einen Arzt, ich habe hohes Fieber und eine Reisekrankenversicherung.",
            pron: "/ɪç ˈbʁaʊ̯.xə ˈaɪ̯.nən aːɐ̯t͡st | ɪç ˈhaː.bə ˈhoː.əs ˈfiː.bɐ ʊnt ˈaɪ̯.nə ˈʁaɪ̯.zəˌkʁaŋ.kən.fɛɐ̯ˌzɪ.çə.ʁʊŋ/",
            meaning: {
              "zh-TW": "我需要看醫生，我發高燒了，而且我有旅遊醫療保險。",
              en: "I need a doctor, I have a high fever and travel health insurance.",
              es: "Necesito un médico, tengo fiebre alta y seguro médico de viaje.",
              nl: "Ik heb een arts nodig, ik heb hoge koorts en een reisverzekering."
            },
            tip: {
              "zh-TW": "非危及生命但診所已關門時撥打 116 117 查詢值班診所（Bereitschaftspraxis），並攜帶護照與保單。",
              en: "For urgent non-emergencies after hours, call 116 117 for an on-call clinic ('Bereitschaftspraxis').",
              es: "Fuera de horario médico (sin riesgo vital), llama al 116 117 para ubicar una clínica de guardia.",
              nl: "Bel buiten openingstijden 116 117 voor de dichtstbijzijnde huisartsenpost ('Bereitschaftspraxis')."
            }
          },
          {
            id: "em_de_02",
            category: "medical",
            target: "Ich habe starke Halsschmerzen und Bauchschmerzen; was empfehlen Sie in der Apotheke?",
            pron: "/ɪç ˈhaː.bə ˈʃtaʁ.kə ˈhals.ʃmɛʁ.t͡sən ʊnt ˈbaʊ̯x.ʃmɛʁ.t͡sən | vas ɛmˈpfeː.lən ziː ɪn deːɐ̯ apoˈteː.kə/",
            meaning: {
              "zh-TW": "我喉嚨很痛而且胃痛，請問藥局推薦什麼成藥？",
              en: "I have severe throat and stomach pain; what do you recommend at the pharmacy?",
              es: "Tengo fuerte dolor de garganta y estómago; ¿qué recomienda en la farmacia?",
              nl: "Ik heb erge keel- en buikpijn; wat raadt u aan bij de apotheek?"
            },
            tip: {
              "zh-TW": "德國連一般止痛藥也只能在紅字 A 招牌的藥局（Apotheke）購買，夜間或週日可搜尋「Notdienstapotheke」。",
              en: "Even basic painkillers are only sold at red-'A' pharmacies ('Apotheke'); search 'Notdienstapotheke' on Sundays.",
              es: "Incluso los analgésicos se venden solo en «Apotheke» (signo A rojo); en domingo busca «Notdienstapotheke».",
              nl: "Zelfs pijnstillers koop je alleen bij de 'Apotheke' (rode A); op zondag ga je naar de 'Notdienstapotheke'."
            }
          },
          {
            id: "em_de_03",
            category: "medical",
            target: "Bitte helfen Sie mir! Ich bekomme schlecht Luft, rufen Sie bitte einen Krankenwagen!",
            pron: "/ˈbɪ.tə ˈhɛl.fən ziː miːɐ̯ | ɪç bəˈkɔ.mə ʃlɛçt lʊft | ˈʁuː.fən ziː ˈbɪ.tə ˈaɪ̯.nən ˈkʁaŋ.kənˌvaː.ɡən/",
            meaning: {
              "zh-TW": "請幫幫我！我呼吸困難，請幫我叫救護車！",
              en: "Please help me! I can't breathe well, please call an ambulance!",
              es: "¡Ayúdeme, por favor! Me falta el aire, ¡llame a una ambulancia!",
              nl: "Help mij alstublieft! Ik krijg weinig lucht, bel alstublieft een ambulance!"
            },
            tip: {
              "zh-TW": "立刻撥打 112 並說明地點（Wo?）與狀況（Was?），德國醫院急診室標示為「Notaufnahme」。",
              en: "Dial 112 immediately and state location ('Wo?') and symptoms ('Was?'); hospital ER is 'Notaufnahme'.",
              es: "Marca 112 e indica ubicación («Wo?») y síntomas («Was?»); urgencias en hospitales es «Notaufnahme».",
              nl: "Bel direct 112 en geef eerst je locatie door; de spoedeisende hulp in het ziekenhuis heet 'Notaufnahme'."
            }
          },
          {
            id: "em_de_04",
            category: "police",
            target: "Mein Reisepass und mein Portemonnaie wurden gestohlen; ich möchte eine Anzeige erstatten.",
            pron: "/maɪ̯n ˈʁaɪ̯.zə.pas ʊnt maɪ̯n pɔʁt.mɔˈneː ˈvʊʁ.dən ɡəˈʃtoː.lən | ɪç ˈmœç.tə ˈaɪ̯.nə ˈanˌt͡saɪ̯.ɡə ɛɐ̯ˈʃta.tən/",
            meaning: {
              "zh-TW": "我的護照和錢包被偷了，我要正式報案並取得報案證明。",
              en: "My passport and wallet were stolen; I would like to file a police report.",
              es: "Me robaron el pasaporte y la cartera; quiero presentar una denuncia policial.",
              nl: "Mijn paspoort en portemonnee zijn gestolen; ik wil aangifte doen bij de politie."
            },
            tip: {
              "zh-TW": "請務必向警察索取報案證明副本（Anzeigebestätigung）與案件編號（Aktenzeichen），以利補辦證件與理賠。",
              en: "Ask for the confirmation sheet ('Anzeigebestätigung') and case number ('Aktenzeichen') for insurance.",
              es: "Pide el comprobante de denuncia («Anzeigebestätigung») y el número de expediente («Aktenzeichen»).",
              nl: "Vraag om het aangiftebewijs ('Anzeigebestätigung') en dossiernummer ('Aktenzeichen') voor je verzekering."
            }
          },
          {
            id: "em_de_05",
            category: "police",
            target: "Ich habe mein Handy und meine Tasche verloren; wo ist das Fundbüro?",
            pron: "/ɪç ˈhaː.bə maɪ̯n ˈhɛn.di ʊnt ˈmaɪ̯.nə ˈta.ʃə fɛɐ̯ˈloː.ʁən | voː ɪst das ˈfʊnt.byˌʁoː/",
            meaning: {
              "zh-TW": "我弄丟了手機和包包，請問失物招領處在哪裡？",
              en: "I lost my mobile phone and bag; where is the lost and found office?",
              es: "Perdí mi móvil y mi bolso; ¿dónde está la oficina de objetos perdidos?",
              nl: "Ik ben mijn mobiel en tas verloren; waar is het bureau gevonden voorwerpen?"
            },
            tip: {
              "zh-TW": "德語的手機是「Handy」，各城市皆設有「Fundbüro」，若遺失在火車上則上德鐵（bahn.de）Fundservice 登記。",
              en: "In German a mobile phone is 'Handy'; check the city 'Fundbüro' or Deutsche Bahn 'Fundservice' for trains.",
              es: "En alemán el móvil es «Handy»; consulta el «Fundbüro» municipal o el «Fundservice» de Deutsche Bahn.",
              nl: "Een mobiel heet 'Handy' in het Duits; check het lokale 'Fundbüro' of de Deutsche Bahn 'Fundservice'."
            }
          },
          {
            id: "em_de_06",
            category: "police",
            target: "Ich muss dringend meine Botschaft kontaktieren; spricht hier jemand Englisch?",
            pron: "/ɪç mʊs ˈdʁɪŋ.ənt ˈmaɪ̯.nə ˈboːt.ʃaft kɔn.takˈtiː.ʁən | ʃpʁɪçt hiːɐ̯ ˈjeː.mant ˈɛŋ.lɪʃ/",
            meaning: {
              "zh-TW": "我急需聯絡我的大使館或代表處，請問這裡有人會說英語嗎？",
              en: "I urgently need to contact my embassy; does anyone here speak English?",
              es: "Necesito contactar urgentemente con mi embajada; ¿habla alguien inglés aquí?",
              nl: "Ik moet dringend mijn ambassade bereiken; spreekt hier iemand Engels?"
            },
            tip: {
              "zh-TW": "德國聯邦警察（Bundespolizei）主要駐守火車站與機場，外國人求助可明確告知需通知使領館（Botschaft/Konsulat）。",
              en: "Federal police ('Bundespolizei') patrol major train stations and airports; ask to contact your 'Botschaft/Konsulat'.",
              es: "La policía federal («Bundespolizei») está en estaciones y aeropuertos; solicita contactar a tu consulado.",
              nl: "De 'Bundespolizei' is aanwezig op grote stations en luchthavens; vraag contact met je 'Botschaft' of 'Konsulat'."
            }
          },
          {
            id: "em_de_07",
            category: "housing",
            target: "Ich habe mich ausgesperrt und der Schlüssel steckt von innen; ich brauche den Vermieter oder einen Schlüsseldienst.",
            pron: "/ɪç ˈhaː.bə mɪç ˈaʊ̯s.ɡəˌʃpɛʁt ʊnt deːɐ̯ ˈʃlʏ.səl ʃtɛkt fɔn ˈɪ.nən | ɪç ˈbʁaʊ̯.xə deːn fɛɐ̯ˈmiː.tɐ ˈoː.dɐ ˈaɪ̯.nən ˈʃlʏ.səl.diːnst/",
            meaning: {
              "zh-TW": "我把自己鎖在門外而且鑰匙還插在屋裡，我需要聯絡房東或找鎖匠。",
              en: "I locked myself out and the key is stuck inside; I need the landlord or a locksmith.",
              es: "Me quedé fuera con la llave puesta por dentro; necesito al casero o un cerrajero.",
              nl: "Ik heb mezelf buitengesloten en de sleutel zit aan de binnenkant; ik heb de verhuurder of een slotenmaker nodig."
            },
            tip: {
              "zh-TW": "德國大門多為外部無把手的自動鎖門！叫鎖匠（Schlüsseldienst）前務必問明含夜間與交通費的總價（Festpreis）。",
              en: "German apartment doors lock automatically when pulled shut! Demand a fixed total price ('Festpreis') before calling a locksmith.",
              es: "Las puertas alemanas se cierran sin picaporte exterior; exige siempre un precio cerrado («Festpreis») al cerrajero.",
              nl: "Duitse voordeuren vallen direct in het slot! Vraag een 'Schlüsseldienst' altijd vooraf een vaste prijs ('Festpreis')."
            }
          },
          {
            id: "em_de_08",
            category: "housing",
            target: "Es gibt kein warmes Wasser und die Heizung funktioniert nicht; können Sie einen Handwerker schicken?",
            pron: "/ɛs ɡiːpt kaɪ̯n ˈvaʁ.məs ˈva.sɐ ʊnt diː ˈhaɪ̯.t͡sʊŋ fʊŋk.t͡sjoˈniːɐ̯t nɪçt | ˈkœ.nən ziː ˈaɪ̯.nən ˈhant.vɛʁ.kɐ ˈʃɪ.kən/",
            meaning: {
              "zh-TW": "家裡沒有熱水而且暖氣不工作了，請問可以派維修師傅來嗎？",
              en: "There is no hot water and the heating doesn't work; can you send a technician?",
              es: "No hay agua caliente y la calefacción no funciona; ¿puede enviar un técnico?",
              nl: "Er is geen warm water en de verwarming werkt niet; kunt u een monteur sturen?"
            },
            tip: {
              "zh-TW": "向房東（Vermieter）或管理員（Hausmeister）書面報修並記下日期，冬季長期無暖氣在德國依法可主張減租（Mietminderung）。",
              en: "Report heating failures in writing to your landlord ('Vermieter') or caretaker ('Hausmeister') right away.",
              es: "Notifica la avería por escrito al casero («Vermieter») o conserje («Hausmeister») con la fecha.",
              nl: "Meld de storing direct schriftelijk bij de verhuurder ('Vermieter') of huismeester ('Hausmeister')."
            }
          },
          {
            id: "em_de_09",
            category: "housing",
            target: "Unter der Spüle tropft Wasser und wir haben einen Stromausfall in der Wohnung.",
            pron: "/ˈʊn.tɐ deːɐ̯ ˈʃpyː.lə tʁɔpft ˈva.sɐ ʊnt viːɐ̯ ˈhaː.bən ˈaɪ̯.nən ˈʃtʁoːmˌaʊ̯s.fal ɪn deːɐ̯ ˈvoː.nʊŋ/",
            meaning: {
              "zh-TW": "水槽下面在漏水，而且公寓裡現在停電了。",
              en: "Water is leaking under the sink and we have a power outage in the apartment.",
              es: "Gotea agua debajo del fregadero y tenemos un corte de luz en el piso.",
              nl: "Er druppelt water onder de gootsteen en we hebben een stroomstoring in het appartement."
            },
            tip: {
              "zh-TW": "先關閉總水閥（Hauptwasserhahn）再檢查配電箱（Sicherungskasten）；若涉及整棟大樓緊急狀況請聯繫 Hausverwaltung。",
              en: "Shut off the main valve ('Hauptwasserhahn') and check the fuse box ('Sicherungskasten'); alert 'Hausverwaltung' if building-wide.",
              es: "Cierra la llave general («Hauptwasserhahn») y revisa el cuadro eléctrico («Sicherungskasten»).",
              nl: "Draai de hoofdkraan ('Hauptwasserhahn') dicht en check de meterkast ('Sicherungskasten')."
            }
          },
          {
            id: "em_de_10",
            category: "transit",
            target: "Wegen einer Verspätung habe ich den letzten Zug verpasst; gibt es eine Alternative?",
            pron: "/ˈveː.ɡən ˈaɪ̯.nɐ fɛɐ̯ˈʃpɛː.tʊŋ ˈhaː.bə ɪç deːn ˈlɛt͡s.tən t͡suːk fɛɐ̯ˈpast | ɡiːpt ɛs ˈaɪ̯.nə al.tɛɐ̯.naˈtiː.və/",
            meaning: {
              "zh-TW": "因為列車誤點我錯過了末班車，請問還有什麼替代方案？",
              en: "Because of a delay I missed the last train; is there an alternative?",
              es: "Por un retraso perdí el último tren; ¿hay alguna alternativa para llegar?",
              nl: "Door een vertraging heb ik de laatste trein gemist; is er een alternatief?"
            },
            tip: {
              "zh-TW": "搭德鐵（DB）若預期延誤超過 20 分鐘即解除車次綁定（Zugbindung aufgehoben）；錯過末班車至 DB Information 申請計程車券或飯店。",
              en: "With DB, a 20+ min expected delay lifts train binding; if stranded overnight, visit DB Information for a taxi/hotel voucher.",
              es: "En Deutsche Bahn, más de 20 min de retraso liberan el billete; si pierdes el último tren, pide bono en DB Information.",
              nl: "Bij DB vervalt treinbinding vanaf 20 min verwachte vertraging; ga bij stranden naar DB Information voor een taxi- of hotelvoucher."
            }
          },
          {
            id: "em_de_11",
            category: "transit",
            target: "Entschuldigung, ich habe mich verlaufen; von welchem Gleis fährt der Zug ins Zentrum?",
            pron: "/ɛntˈʃʊl.dɪ.ɡʊŋ | ɪç ˈhaː.bə mɪç fɛɐ̯ˈlaʊ̯.fən | fɔn ˈvɛl.çəm ɡlaɪ̯s fɛːɐ̯t deːɐ̯ t͡suːk ɪns ˈt͡sɛn.tʁʊm/",
            meaning: {
              "zh-TW": "不好意思，我迷路了，請問開往市中心的火車在第幾月台？",
              en: "Excuse me, I'm lost; which platform does the train to the city centre leave from?",
              es: "Disculpe, me he perdido; ¿desde qué vía sale el tren hacia el centro?",
              nl: "Pardon, ik ben verdwaald; van welk spoor vertrekt de trein naar het centrum?"
            },
            tip: {
              "zh-TW": "德國火車常臨時更換月台（Gleiswechsel），上車前務必看月台電子看板並留意 DB Navigator App 推播。",
              en: "Last-minute platform changes ('Gleiswechsel') are common in Germany—watch platform displays and DB Navigator.",
              es: "Los cambios de vía («Gleiswechsel») de última hora son frecuentes; revisa pantallas y la app DB Navigator.",
              nl: "Spoorwijzigingen ('Gleiswechsel') komen vaak voor; houd de borden en de DB Navigator-app goed in de gaten."
            }
          },
          {
            id: "em_de_12",
            category: "transit",
            target: "Mein Ticket oder mein Deutschlandticket lässt sich nicht scannen; können Sie mir helfen?",
            pron: "/maɪ̯n ˈtɪ.kət ˈoː.dɐ maɪ̯n ˈdɔɪ̯t͡ʃ.lantˌtɪ.kət lɛst zɪç nɪçt ˈskɛ.nən | ˈkœ.nən ziː miːɐ̯ ˈhɛl.fən/",
            meaning: {
              "zh-TW": "我的車票或德國月票無法掃描，請問可以幫我處理嗎？",
              en: "My ticket or Deutschlandticket won't scan; could you please help me?",
              es: "Mi billete o Deutschlandticket no se puede escanear; ¿puede ayudarme?",
              nl: "Mijn kaartje of Deutschlandticket kan niet worden gescand; kunt u mij helpen?"
            },
            tip: {
              "zh-TW": "搭乘區域交通使用 Deutschlandticket 需同時攜帶附照片身分證件（護照）；紙本單程票上車前記得先打卡（Entwerten）！",
              en: "Carry photo ID with your Deutschlandticket, and remember to stamp ('entwerten') paper tickets before boarding.",
              es: "Lleva documento con foto junto al Deutschlandticket y recuerda validar («entwerten») los billetes en papel.",
              nl: "Neem altijd een legitimatiebewijs mee bij het Deutschlandticket en vergeet papieren kaartjes niet te stempelen ('entwerten')."
            }
          },
          {
            id: "em_de_13",
            category: "dining",
            target: "Ich habe eine schwere Allergie gegen Erdnüsse, Nüsse und Schalentiere; bitte auch keine Spuren.",
            pron: "/ɪç ˈhaː.bə ˈaɪ̯.nə ˈʃveː.ʁə alɛʁˈɡiː ˈɡeː.ɡən ˈeːɐ̯tˌnʏ.sə | ˈnʏ.sə ʊnt ˈʃaː.lənˌtiː.ʁə | ˈbɪ.tə aʊ̯x ˈkaɪ̯.nə ˈʃpuː.ʁən/",
            meaning: {
              "zh-TW": "我對花生、堅果和甲殼類海鮮有嚴重過敏，請務必連微量殘留都不要有。",
              en: "I have a severe allergy to peanuts, tree nuts, and shellfish; please no traces either.",
              es: "Tengo alergia grave a cacahuetes, frutos secos y marisco; por favor, ni siquiera trazas.",
              nl: "Ik heb een ernstige allergie voor pinda's, noten en schaaldieren; alstublieft ook geen sporen."
            },
            tip: {
              "zh-TW": "德國菜單旁常以字母標註 14 種法定過敏原（Allergene），點餐前可請服務生提供「Allergenekarte」。",
              en: "German menus use letter codes for the 14 EU allergens; ask your server for the 'Allergenekarte'.",
              es: "Las cartas alemanas usan letras para los 14 alérgenos; pide la «Allergenekarte» antes de ordenar.",
              nl: "Duitse menukaarten gebruiken lettercodes voor allergenen; vraag gerust om de 'Allergenekarte'."
            }
          },
          {
            id: "em_de_14",
            category: "dining",
            target: "Ich esse kein Fleisch, kein Schweinefleisch und keinen Alkohol; ist davon etwas in diesem Gericht?",
            pron: "/ɪç ˈɛ.sə kaɪ̯n flaɪ̯ʃ | kaɪ̯n ˈʃvaɪ̯.nə.flaɪ̯ʃ ʊnt ˈkaɪ̯.nən ˈal.ko.hoːl | ɪst daˈfɔn ˈɛt.vas ɪn ˈdiː.zəm ɡəˈʁɪçt/",
            meaning: {
              "zh-TW": "我不吃肉類、豬肉與酒精，請問這道菜裡面有這些成分嗎？",
              en: "I don't eat meat, pork, or alcohol; is any of that in this dish?",
              es: "No como carne, cerdo ni alcohol; ¿contiene este plato alguno de esos ingredientes?",
              nl: "Ik eet geen vlees, varkensvlees of alcohol; zit daar iets van in dit gerecht?"
            },
            tip: {
              "zh-TW": "德國傳統料理常含豬肉（Schwein）、培根（Speck）或葡萄酒醬汁，點餐前確認「vegetarisch / vegan / alkoholfrei」最安心。",
              en: "Traditional German dishes often contain pork ('Schwein'), bacon ('Speck'), or wine sauces—always double-check.",
              es: "La cocina alemana tradicional suele llevar cerdo («Schwein»), beicon («Speck») o salsa con vino; conviene preguntar.",
              nl: "Traditionele Duitse gerechten bevatten vaak varkensvlees ('Schwein'), spek of wijnsaus; vraag het altijd na."
            }
          },
          {
            id: "em_de_15",
            category: "dining",
            target: "Können wir getrennt zahlen? Ich brauche außerdem eine Quittung, bitte.",
            pron: "/ˈkœ.nən viːɐ̯ ɡəˈtʁɛnt ˈt͡saː.lən | ɪç ˈbʁaʊ̯.xə ˈaʊ̯.sɐ.deːm ˈaɪ̯.nə ˈkvɪ.tʊŋ ˈbɪ.tə/",
            meaning: {
              "zh-TW": "請問我們可以分開結帳嗎？另外請給我一張收據。",
              en: "Can we pay separately? I also need a receipt, please.",
              es: "¿Podemos pagar por separado? Además necesito un recibo, por favor.",
              nl: "Kunnen we apart betalen? Ik heb daarnaast graag een bon alstublieft."
            },
            tip: {
              "zh-TW": "德國服務生結帳時常直接問「Zusammen oder getrennt?」（一起還是分開），另許多小店僅收現金（Nur Barzahlung），隨身務必帶歐元現鈔！",
              en: "Servers routinely ask 'Zusammen oder getrennt?' (together/separate); many cafes are cash-only ('Nur Barzahlung').",
              es: "Es normal que pregunten «Zusammen oder getrennt?»; muchos locales solo aceptan efectivo («Nur Barzahlung»).",
              nl: "Obers vragen vaak 'Zusammen oder getrennt?'; neem altijd contant geld mee want veel zaken zijn 'Nur Barzahlung'."
            }
          }
        ]
      }
    }
  };
})();
