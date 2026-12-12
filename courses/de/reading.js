(function () {
  window.CoursePacks = window.CoursePacks || {};
  window.CoursePacks["de"] = Object.assign(window.CoursePacks["de"] || {}, {
    readingPassages: [
      {
        id: "rd_de_a1_baeckerei",
        level: "A1",
        icon: "🥨",
        nativeTitle: "Sonntagmorgen in der Bäckerei",
        title: {
          "zh-TW": "週日早晨的德國麵包店",
          en: "Sunday Morning at the Bakery",
          es: "Domingo por la mañana en la panadería",
          nl: "Zondagochtend bij de bakker"
        },
        summary: {
          "zh-TW": "體驗德國週日早上的必備日常：超市全關門，但街角麵包店香氣四溢！學會點麵包捲、認識瓶罐押金（Pfand）與現金付款文化。",
          en: "Experience a classic German Sunday morning: supermarkets are closed, but the corner bakery is open! Learn to order Brötchen, handle Pfand bottle deposits, and pay in cash.",
          es: "Vive un clásico domingo por la mañana en Alemania: los supermercados cierran, ¡pero la panadería de la esquina abre! Aprende a pedir Brötchen, entender el Pfand y pagar en efectivo.",
          nl: "Beleef een klassieke Duitse zondagochtend: supermarkten zijn dicht, maar de bakker op de hoek is open! Leer Brötchen bestellen, Pfand (statiegeld) begrijpen en contant betalen."
        },
        sentences: [
          {
            para: 1,
            text: "Am Sonntagmorgen sind fast alle Supermärkte in Deutschland geschlossen.",
            trans: {
              "zh-TW": "星期日早上，德國幾乎所有的超市都沒開門。",
              en: "On Sunday morning almost all supermarkets in Germany are closed.",
              es: "El domingo por la mañana casi todos los supermercados en Alemania están cerrados.",
              nl: "Op zondagochtend zijn bijna alle supermarkten in Duitsland gesloten."
            },
            chunks: [
              {
                src: "Am Sonntagmorgen",
                meaning: {
                  "zh-TW": "在星期日早上（am = an dem）",
                  en: "On Sunday morning (am = an dem)",
                  es: "El domingo por la mañana (am = an dem)",
                  nl: "Op zondagochtend (dagen/dagdelen met 'am')"
                }
              },
              {
                src: "fast alle Supermärkte",
                meaning: {
                  "zh-TW": "幾乎所有的超市",
                  en: "almost all supermarkets",
                  es: "casi todos los supermercados",
                  nl: "bijna alle supermarkten"
                }
              },
              {
                src: "sind ... geschlossen",
                meaning: {
                  "zh-TW": "是關門的／打烊的",
                  en: "are closed",
                  es: "están cerrados",
                  nl: "zijn gesloten"
                }
              }
            ],
            note: {
              "zh-TW": "德國有嚴格的「週日安息法」（Sonntagsruhe），週日超市幾乎全面休息，但麵包店通常會在早上營業。",
              en: "Germany has strict Sunday quiet laws (Sonntagsruhe): supermarkets stay closed, while bakeries are allowed to open in the morning.",
              es: "Alemania tiene leyes estrictas de descanso dominical (Sonntagsruhe): los supermercados cierran, pero las panaderías abren por la mañana.",
              nl: "Duitsland kent strikte zondagsrust (Sonntagsruhe): supermarkten zijn dicht, maar bakkers mogen 's ochtends open zijn."
            }
          },
          {
            para: 1,
            text: "Zum Glück öffnet die kleine Bäckerei an der Ecke schon um sieben Uhr.",
            trans: {
              "zh-TW": "幸好街角那家小麵包店七點就開門了。",
              en: "Luckily, the small bakery on the corner already opens at seven o’clock.",
              es: "Por suerte, la pequeña panadería de la esquina ya abre a las siete en punto.",
              nl: "Gelukkig gaat de kleine bakkerij op de hoek al om zeven uur open."
            },
            chunks: [
              {
                src: "Zum Glück",
                meaning: {
                  "zh-TW": "幸好、幸運的是",
                  en: "Luckily / Fortunately",
                  es: "Por suerte / Afortunadamente",
                  nl: "Gelukkig"
                }
              },
              {
                src: "öffnet die kleine Bäckerei",
                meaning: {
                  "zh-TW": "那家小麵包店開門（V2 倒裝！）",
                  en: "the small bakery opens (V2 inversion!)",
                  es: "abre la pequeña panadería (¡inversión V2!)",
                  nl: "opent de kleine bakkerij (V2-inversie!)"
                }
              },
              {
                src: "an der Ecke",
                meaning: {
                  "zh-TW": "在街角（die Ecke 與格 → der Ecke）",
                  en: "on the corner (dative: die Ecke → der Ecke)",
                  es: "en la esquina (dativo: die Ecke → der Ecke)",
                  nl: "op de hoek (datief: die Ecke → der Ecke)"
                }
              }
            ],
            note: {
              "zh-TW": "句首放了「Zum Glück」之後，動詞「öffnet」必須緊接在第二順位（V2 規則），主詞「die kleine Bäckerei」移到動詞後面。",
              en: "Starting with 'Zum Glück' puts the conjugated verb 'öffnet' in position 2 (V2 rule), shifting the subject right after it.",
              es: "Al empezar con «Zum Glück», el verbo conjugado «öffnet» pasa a la segunda posición (regla V2), seguido del sujeto.",
              nl: "Net als in het Nederlands krijg je na 'Zum Glück' inversie: het werkwoord 'öffnet' staat altijd op plek 2."
            }
          },
          {
            para: 1,
            text: "Schon vor der Tür riecht es herrlich nach warmen Brötchen und frischem Kaffee.",
            trans: {
              "zh-TW": "人在門外就已經聞到溫熱小圓麵包和新鮮咖啡的迷人香氣。",
              en: "Even outside the door it smells wonderful—of warm bread rolls and fresh coffee.",
              es: "Ya desde fuera de la puerta huele de maravilla a panecillos calientes y café recién hecho.",
              nl: "Al voor de deur ruikt het heerlijk naar warme broodjes en verse koffie."
            },
            chunks: [
              {
                src: "vor der Tür",
                meaning: {
                  "zh-TW": "在門前／門外",
                  en: "outside / in front of the door",
                  es: "delante de la puerta",
                  nl: "voor de deur"
                }
              },
              {
                src: "riecht es herrlich nach",
                meaning: {
                  "zh-TW": "聞起來有……的迷人香氣（riechen nach + 與格）",
                  en: "it smells wonderful of (riechen nach + dative)",
                  es: "huele de maravilla a (riechen nach + dativo)",
                  nl: "ruikt het heerlijk naar (riechen nach + datief)"
                }
              },
              {
                src: "warmen Brötchen",
                meaning: {
                  "zh-TW": "溫熱的德式小圓麵包",
                  en: "warm bread rolls",
                  es: "panecillos calientes",
                  nl: "warme broodjes"
                }
              }
            ],
            note: {
              "zh-TW": "「riechen nach」表示「聞起來有……的味道」，固定搭配第三格（與格），所以是「warmen Brötchen」和「frischem Kaffee」。",
              en: "'riechen nach' (to smell of) always takes the dative case: 'nach warmen Brötchen' (plural) and 'nach frischem Kaffee' (masculine).",
              es: "«riechen nach» (oler a) siempre rige dativo: «nach warmen Brötchen» (plural) y «nach frischem Kaffee» (masculino).",
              nl: "'riechen nach' krijgt altijd de datief: 'nach warmen Brötchen' (meervoud) en 'nach frischem Kaffee' (mannelijk)."
            }
          },
          {
            para: 1,
            text: "Viele Nachbarn stehen in einer kurzen Schlange und warten ruhig auf ihr Frühstück.",
            trans: {
              "zh-TW": "許多鄰居排成一條短短的隊伍，安靜地等待著他們的早餐。",
              en: "Many neighbors stand in a short line and wait calmly for their breakfast.",
              es: "Muchos vecinos hacen una pequeña cola y esperan tranquilamente su desayuno.",
              nl: "Veel buren staan in een korte rij en wachten rustig op hun ontbijt."
            },
            chunks: [
              {
                src: "in einer kurzen Schlange",
                meaning: {
                  "zh-TW": "排成一條短隊伍（die Schlange 也指隊伍）",
                  en: "in a short queue/line (die Schlange = snake / line)",
                  es: "en una cola corta (die Schlange = serpiente / fila)",
                  nl: "in een korte rij (die Schlange = rij)"
                }
              },
              {
                src: "warten ... auf ihr Frühstück",
                meaning: {
                  "zh-TW": "等待他們的早餐（warten auf + 受格）",
                  en: "wait for their breakfast (warten auf + accusative)",
                  es: "esperan su desayuno (warten auf + acusativo)",
                  nl: "wachten op hun ontbijt (warten auf + accusatief)"
                }
              }
            ],
            note: {
              "zh-TW": "「die Schlange」除了是「蛇」，也是日常說「排隊」的常用詞（Schlange stehen）。「warten auf」則固定搭配受格。",
              en: "'die Schlange' means both 'snake' and 'queue/line' ('in einer Schlange stehen'). 'warten auf' always takes the accusative.",
              es: "«die Schlange» significa tanto «serpiente» como «cola/fila». «warten auf» siempre va con acusativo.",
              nl: "'die Schlange' betekent zowel slang als wachtrij. 'warten auf' (wachten op) krijgt altijd de accusatief."
            }
          },
          {
            para: 2,
            text: "Als ich an der Reihe bin, grüße ich freundlich mit „Guten Morgen!“.",
            trans: {
              "zh-TW": "輪到我的時候，我親切地用「早安！」打招呼。",
              en: "When it is my turn, I greet them warmly with 'Good morning!'.",
              es: "Cuando me toca el turno, saludo amablemente con «¡Buenos días!».",
              nl: "Als ik aan de beurt ben, groet ik vriendelijk met 'Guten Morgen!'."
            },
            chunks: [
              {
                src: "Als ich an der Reihe bin",
                meaning: {
                  "zh-TW": "當輪到我的時候（an der Reihe sein）",
                  en: "When it is my turn (an der Reihe sein)",
                  es: "Cuando me toca el turno (an der Reihe sein)",
                  nl: "Als ik aan de beurt ben (an der Reihe sein)"
                }
              },
              {
                src: "grüße ich freundlich",
                meaning: {
                  "zh-TW": "我親切地打招呼",
                  en: "I greet warmly/friendly",
                  es: "saludo amablemente",
                  nl: "groet ik vriendelijk"
                }
              }
            ],
            note: {
              "zh-TW": "「an der Reihe sein」（輪到某人）是逛商店和麵包店必學片語；口語中也常說「Ich bin dran」。",
              en: "'an der Reihe sein' (to be next in line / one's turn) is essential in shops; colloquially you'll also hear 'Ich bin dran'.",
              es: "«an der Reihe sein» (ser el turno de alguien) es esencial en tiendas; coloquialmente también se dice «Ich bin dran».",
              nl: "'an der Reihe sein' betekent 'aan de beurt zijn'; in spreektaal hoor je ook vaak 'Ich bin dran'."
            }
          },
          {
            para: 2,
            text: "Ich bestelle zwei Vollkornbrötchen, eine Laugenbrezel und einen Kaffee zum Mitnehmen.",
            trans: {
              "zh-TW": "我點了兩個全麥小圓麵包、一個德國結麵包，以及一杯外帶咖啡。",
              en: "I order two whole-grain rolls, a pretzel, and a coffee to go.",
              es: "Pido dos panecillos integrales, un pretzel y un café para llevar.",
              nl: "Ik bestel twee volkorenbroodjes, een krakeling (Laugenbrezel) en een koffie om mee te nemen."
            },
            chunks: [
              {
                src: "zwei Vollkornbrötchen",
                meaning: {
                  "zh-TW": "兩個全麥小圓麵包",
                  en: "two whole-grain rolls",
                  es: "dos panecillos integrales",
                  nl: "twee volkorenbroodjes"
                }
              },
              {
                src: "eine Laugenbrezel",
                meaning: {
                  "zh-TW": "一個德式鹼水結麵包（die Brezel）",
                  en: "a lye pretzel (die Brezel)",
                  es: "un pretzel de lejía (die Brezel)",
                  nl: "een Duitse zoute krakeling (die Brezel)"
                }
              },
              {
                src: "einen Kaffee zum Mitnehmen",
                meaning: {
                  "zh-TW": "一杯外帶咖啡（der Kaffee 受格 → einen Kaffee）",
                  en: "a coffee to go (accusative: der → einen)",
                  es: "un café para llevar (acusativo: der → einen)",
                  nl: "een koffie om mee te nemen (accusatief: der → einen)"
                }
              }
            ],
            note: {
              "zh-TW": "注意受格變化！陽性名詞「der Kaffee」當作受詞時，不定冠詞變成「einen Kaffee」，而陰性「eine Brezel」保持不變。",
              en: "Watch the accusative case! Masculine 'der Kaffee' becomes 'einen Kaffee' as direct object, while feminine 'eine Brezel' stays unchanged.",
              es: "¡Fíjate en el acusativo! El masculino «der Kaffee» cambia a «einen Kaffee» como objeto directo, mientras que el femenino «eine Brezel» no cambia.",
              nl: "Let op de accusatief: mannelijk 'der Kaffee' wordt 'einen Kaffee', terwijl vrouwelijk 'eine Brezel' gelijk blijft."
            }
          },
          {
            para: 2,
            text: "Aus dem Kühlschrank nehme ich noch eine kleine Flasche Apfelschorle.",
            trans: {
              "zh-TW": "我還從冷藏櫃裡拿了一小瓶氣泡蘋果汁。",
              en: "From the fridge I also grab a small bottle of apple spritzer.",
              es: "De la nevera cojo además una botellita de Apfelschorle (zumo de manzana con agua con gas).",
              nl: "Uit de koelkast pak ik ook nog een klein flesje Apfelschorle."
            },
            chunks: [
              {
                src: "Aus dem Kühlschrank",
                meaning: {
                  "zh-TW": "從冷藏櫃／冰箱裡（aus + 與格）",
                  en: "From the fridge (aus + dative)",
                  es: "De la nevera (aus + dativo)",
                  nl: "Uit de koelkast (aus + datief)"
                }
              },
              {
                src: "eine kleine Flasche Apfelschorle",
                meaning: {
                  "zh-TW": "一小瓶氣泡蘋果汁（蘋果汁加氣泡水）",
                  en: "a small bottle of apple spritzer",
                  es: "una botellita de Apfelschorle",
                  nl: "een klein flesje appelsap met bruiswater"
                }
              }
            ],
            note: {
              "zh-TW": "「Apfelschorle」（蘋果汁混合氣泡水）是德國國民飲料，在麵包店和餐廳幾乎隨處可見！",
              en: "'Apfelschorle' (apple juice mixed with sparkling water) is a beloved everyday German drink sold in nearly every bakery and café.",
              es: "La «Apfelschorle» (zumo de manzana con agua con gas) es una bebida cotidiana muy popular en toda Alemania.",
              nl: "'Apfelschorle' (appelsap met bruiswater) is een echte Duitse klassieker die je overal kunt kopen."
            }
          },
          {
            para: 2,
            text: "Auf der Flasche sind 25 Cent Pfand, deshalb bringe ich sie später zum Supermarkt zurück.",
            trans: {
              "zh-TW": "這瓶飲料有 25 歐分的瓶罐押金，所以我之後會拿回超市退還。",
              en: "There is a 25-cent deposit on the bottle, so I will return it to the supermarket later.",
              es: "La botella tiene 25 céntimos de depósito (Pfand), por eso la devolveré más tarde al supermercado.",
              nl: "Op het flesje zit 25 cent statiegeld (Pfand), daarom breng ik het later terug naar de supermarkt."
            },
            chunks: [
              {
                src: "25 Cent Pfand",
                meaning: {
                  "zh-TW": "25 歐分瓶罐押金（das Pfand）",
                  en: "25 cents bottle deposit (das Pfand)",
                  es: "25 céntimos de depósito (das Pfand)",
                  nl: "25 cent statiegeld (das Pfand)"
                }
              },
              {
                src: "deshalb bringe ich sie ... zurück",
                meaning: {
                  "zh-TW": "因此我把它拿回去（zurückbringen 可分動詞）",
                  en: "therefore I bring it back (separable zurückbringen)",
                  es: "por eso la devuelvo (verbo separable zurückbringen)",
                  nl: "daarom breng ik het terug (scheidbaar: zurückbringen)"
                }
              }
            ],
            note: {
              "zh-TW": "德國的回收押金制度（Pfandsystem）：塑膠瓶通常 25 歐分，玻璃啤酒瓶 8 歐分，空瓶可投入任何超市的 Pfandautomat 換回現金抵用券。",
              en: "In Germany's Pfand system, most single-use plastic bottles carry a €0.25 deposit; return them to any supermarket Pfandautomat for a refund voucher.",
              es: "En el sistema Pfand alemán, la mayoría de botellas de plástico llevan 0,25 € de depósito; se devuelven en las máquinas de cualquier supermercado.",
              nl: "Het Duitse Pfandsystem lijkt op Nederlands statiegeld: op de meeste plastic flesjes zit €0,25, terug te brengen bij elke supermarkt."
            }
          },
          {
            para: 3,
            text: "An der Kasse sehe ich ein kleines Schild: „Kartenzahlung erst ab zehn Euro“.",
            trans: {
              "zh-TW": "在收銀台前，我看到一個小告示牌寫著：「滿十歐元才可刷卡」。",
              en: "At the register I see a small sign: 'Card payment only from ten euros'.",
              es: "En la caja veo un pequeño cartel: «Pago con tarjeta solo a partir de diez euros».",
              nl: "Bij de kassa zie ik een klein bordje: 'Pinnen pas vanaf tien euro'."
            },
            chunks: [
              {
                src: "An der Kasse",
                meaning: {
                  "zh-TW": "在收銀台",
                  en: "At the checkout / register",
                  es: "En la caja",
                  nl: "Bij de kassa"
                }
              },
              {
                src: "Kartenzahlung erst ab zehn Euro",
                meaning: {
                  "zh-TW": "滿十歐元以上才提供刷卡",
                  en: "Card payment only from €10 and up",
                  es: "Pago con tarjeta solo a partir de 10 €",
                  nl: "Betalen met pinpas pas vanaf 10 euro"
                }
              }
            ],
            note: {
              "zh-TW": "德國許多小麵包店、咖啡廳或市集仍偏好現金（「Nur Bares ist Wahres」），出門隨身帶點現金在德國打工度假非常重要！",
              en: "Many small German bakeries and cafés still prefer cash or set card minimums—always carry some euros in cash during your Working Holiday!",
              es: "Muchas panaderías y cafeterías pequeñas en Alemania aún prefieren efectivo o fijan mínimos para tarjeta: lleva siempre algo de efectivo.",
              nl: "Anders dan in Nederland hebben veel kleine Duitse bakkers een pinminimum of accepteren ze alleen contant geld (Bargeld)!"
            }
          },
          {
            para: 3,
            text: "Mein Einkauf kostet 7,40 Euro, also bezahle ich bar mit einem Zehn-Euro-Schein.",
            trans: {
              "zh-TW": "我買的東西總共 7.40 歐元，所以我拿一張十歐元紙鈔付現。",
              en: "My purchase costs €7.40, so I pay in cash with a ten-euro bill.",
              es: "Mi compra cuesta 7,40 euros, así que pago en efectivo con un billete de diez euros.",
              nl: "Mijn aankoop kost €7,40, dus betaal ik contant met een briefje van tien euro."
            },
            chunks: [
              {
                src: "bezahle ich bar",
                meaning: {
                  "zh-TW": "我付現金（bar bezahlen）",
                  en: "I pay in cash (bar bezahlen)",
                  es: "pago en efectivo (bar bezahlen)",
                  nl: "betaal ik contant (bar bezahlen)"
                }
              },
              {
                src: "mit einem Zehn-Euro-Schein",
                meaning: {
                  "zh-TW": "用一張十歐元紙鈔（der Schein = 紙鈔）",
                  en: "with a ten-euro note (der Schein = banknote)",
                  es: "con un billete de diez euros (der Schein = billete)",
                  nl: "met een briefje van tien euro (der Schein = bankbiljet)"
                }
              }
            ],
            note: {
              "zh-TW": "「bar bezahlen」是「付現」，相對的是「mit Karte bezahlen」（刷卡）；紙鈔叫「der Schein」，硬幣則叫「die Münze」或統稱「Kleingeld」（零錢）。",
              en: "'bar bezahlen' = pay in cash vs. 'mit Karte bezahlen' = pay by card. A banknote is 'der Schein', while coins/change are 'Kleingeld'.",
              es: "«bar bezahlen» = pagar en efectivo frente a «mit Karte bezahlen» = pagar con tarjeta. «der Schein» es billete y «Kleingeld» es suelto/monedas.",
              nl: "'bar bezahlen' = contant betalen, 'mit Karte bezahlen' = pinnen. 'der Schein' is een biljet en 'Kleingeld' is muntgeld."
            }
          },
          {
            para: 3,
            text: "Die Verkäuferin gibt mir das Wechselgeld, wünscht mir einen schönen Sonntag, und ich genieße mein Frühstück im Park.",
            trans: {
              "zh-TW": "女店員把找零遞給我，祝我週日愉快，而我則在公園裡享用我的早餐。",
              en: "The saleswoman hands me my change, wishes me a lovely Sunday, and I enjoy my breakfast in the park.",
              es: "La dependienta me da el cambio, me desea un feliz domingo y yo disfruto mi desayuno en el parque.",
              nl: "De verkoopster geeft me het wisselgeld, wenst me een fijne zondag en ik geniet van mijn ontbijt in het park."
            },
            chunks: [
              {
                src: "gibt mir das Wechselgeld",
                meaning: {
                  "zh-TW": "給我找零（das Wechselgeld）",
                  en: "gives me the change (das Wechselgeld)",
                  es: "me da el cambio (das Wechselgeld)",
                  nl: "geeft mij het wisselgeld"
                }
              },
              {
                src: "wünscht mir einen schönen Sonntag",
                meaning: {
                  "zh-TW": "祝我週日愉快",
                  en: "wishes me a lovely Sunday",
                  es: "me desea un feliz domingo",
                  nl: "wenst mij een fijne zondag"
                }
              },
              {
                src: "genieße mein Frühstück im Park",
                meaning: {
                  "zh-TW": "在公園享用我的早餐",
                  en: "enjoy my breakfast in the park",
                  es: "disfruto mi desayuno en el parque",
                  nl: "geniet van mijn ontbijt in het park"
                }
              }
            ],
            note: {
              "zh-TW": "「geben」（給）和「wünschen」（祝願）都接雙受詞：人用與格（mir），物用受格（das Wechselgeld / einen schönen Sonntag）。",
              en: "Both 'geben' (give) and 'wünschen' (wish) take a dative recipient ('mir') plus an accusative thing ('das Wechselgeld', 'einen schönen Sonntag').",
              es: "Tanto «geben» (dar) como «wünschen» (desear) llevan dativo para la persona («mir») y acusativo para la cosa («einen schönen Sonntag»).",
              nl: "Zowel 'geben' als 'wünschen' krijgen een meewerkend voorwerp in de datief ('mir') en een lijdend voorwerp in de accusatief ('einen schönen Sonntag')."
            }
          }
        ],
        cloze: {
          parts: [
            "Am Sonntagmorgen sind fast alle Supermärkte in Deutschland ",
            ". Zum Glück ",
            " die kleine Bäckerei an der Ecke schon um sieben Uhr. Vor der Tür riecht es herrlich ",
            " warmen Brötchen.\n\nAls ich an der Reihe bin, bestelle ich zwei Vollkornbrötchen und ",
            " Kaffee zum Mitnehmen. Auf der Flasche Apfelschorle sind 25 Cent ",
            ", deshalb bringe ich sie später ",
            ".\n\nAn der Kasse steht: „Kartenzahlung erst ab zehn Euro.“ Also bezahle ich ",
            " und die Verkäuferin gibt ",
            " das Wechselgeld."
          ],
          blanks: [
            {
              answer: "geschlossen",
              options: ["offen", "geschlossen", "fertig", "frei"],
              explain: {
                "zh-TW": "德國週日超市多半歇業，使用「geschlossen」（關閉的）。",
                en: "German supermarkets are closed on Sundays: 'geschlossen'.",
                es: "Los supermercados alemanes cierran los domingos: «geschlossen».",
                nl: "Duitse supermarkten zijn op zondag gesloten: 'geschlossen'."
              }
            },
            {
              answer: "öffnet",
              options: ["öffnen", "öffne", "öffnet", "geöffnet"],
              explain: {
                "zh-TW": "主詞「die kleine Bäckerei」是第三人稱單數，動詞變化為「öffnet」。",
                en: "Third-person singular subject 'die kleine Bäckerei' takes 'öffnet'.",
                es: "El sujeto en 3.ª persona singular «die kleine Bäckerei» lleva «öffnet».",
                nl: "Derde persoon enkelvoud ('die kleine Bäckerei') krijgt 'öffnet'."
              }
            },
            {
              answer: "nach",
              options: ["von", "mit", "für", "nach"],
              explain: {
                "zh-TW": "固定動詞搭配「riechen nach」表示「聞起來有……的味道」。",
                en: "Fixed verb-preposition pair: 'riechen nach' (to smell of).",
                es: "Combinación fija: «riechen nach» (oler a).",
                nl: "Vaste combinatie: 'riechen nach' (ruiken naar)."
              }
            },
            {
              answer: "einen",
              options: ["ein", "einen", "eine", "einem"],
              explain: {
                "zh-TW": "「der Kaffee」是陽性名詞，當作 bestelle 的直接受詞要用受格「einen」。",
                en: "'der Kaffee' is masculine; as direct object (accusative) it takes 'einen'.",
                es: "«der Kaffee» es masculino; en acusativo (objeto directo) lleva «einen».",
                nl: "'der Kaffee' is mannelijk; in de accusatief (lijdend voorwerp) wordt het 'einen'."
              }
            },
            {
              answer: "Pfand",
              options: ["Geld", "Kasse", "Pfand", "Preis"],
              explain: {
                "zh-TW": "「das Pfand」指德國飲料瓶罐的回收押金。",
                en: "'das Pfand' is Germany's refundable bottle deposit.",
                es: "«das Pfand» es el depósito reembolsable de las botellas en Alemania.",
                nl: "'das Pfand' is het Duitse woord voor statiegeld."
              }
            },
            {
              answer: "zurück",
              options: ["weg", "zurück", "mit", "auf"],
              explain: {
                "zh-TW": "可分動詞「zurückbringen」（拿回去、退還）的前綴「zurück」放在句尾。",
                en: "Separable verb 'zurückbringen' (bring back) sends 'zurück' to the end.",
                es: "El verbo separable «zurückbringen» (devolver) manda «zurück» al final.",
                nl: "Scheidbaar werkwoord 'zurückbringen' zet 'zurück' aan het einde van de zin."
              }
            },
            {
              answer: "bar",
              options: ["bar", "kalt", "schnell", "frei"],
              explain: {
                "zh-TW": "「bar bezahlen」是「付現金」的固定說法。",
                en: "'bar bezahlen' is the fixed expression for paying in cash.",
                es: "«bar bezahlen» es la expresión fija para pagar en efectivo.",
                nl: "'bar bezahlen' is de vaste uitdrukking voor contant betalen."
              }
            },
            {
              answer: "mir",
              options: ["mich", "ich", "mein", "mir"],
              explain: {
                "zh-TW": "「geben」的接收者必須用與格，因此「ich」變成「mir」。",
                en: "The recipient of 'geben' takes the dative case: 'mir'.",
                es: "El destinatario de «geben» va en dativo: «mir».",
                nl: "De ontvanger bij 'geben' staat in de datief: 'mir'."
              }
            }
          ]
        },
        comprehension: [
          {
            prompt: {
              "zh-TW": "為什麼主角星期日早上要去街角麵包店買早餐？",
              en: "Why does the narrator go to the corner bakery on Sunday morning?",
              es: "¿Por qué va el narrador a la panadería de la esquina el domingo por la mañana?",
              nl: "Waarom gaat de verteller op zondagochtend naar de bakker op de hoek?"
            },
            options: [
              {
                "zh-TW": "因為德國週日幾乎所有超市都沒開，但麵包店七點就開門",
                en: "Because almost all supermarkets are closed on Sundays, while the bakery opens at 7",
                es: "Porque casi todos los supermercados cierran los domingos, pero la panadería abre a las 7",
                nl: "Omdat bijna alle supermarkten op zondag dicht zijn, maar de bakker al om 7 uur opent"
              },
              {
                "zh-TW": "因為麵包店這天所有麵包免費贈送",
                en: "Because the bakery gives away bread for free on Sundays",
                es: "Porque la panadería regala pan gratis los domingos",
                nl: "Omdat de bakker op zondag gratis brood uitdeelt"
              },
              {
                "zh-TW": "因為主角家裡沒有水可以泡茶",
                en: "Because the narrator has no water at home",
                es: "Porque el narrador no tiene agua en casa",
                nl: "Omdat de verteller thuis geen water heeft"
              },
              {
                "zh-TW": "因為主角要去麵包店面試工作",
                en: "Because the narrator has a job interview at the bakery",
                es: "Porque el narrador tiene una entrevista de trabajo allí",
                nl: "Omdat de verteller daar een sollicitatiegesprek heeft"
              }
            ],
            answer: 0,
            evidence: "Am Sonntagmorgen sind fast alle Supermärkte in Deutschland geschlossen.",
            explain: {
              "zh-TW": "第一段說明週日幾乎所有超市都關閉，幸好街角麵包店七點就開門。",
              en: "Paragraph 1 explains that almost all supermarkets are closed on Sundays, while the corner bakery opens at 7 a.m.",
              es: "El párrafo 1 explica que casi todos los supermercados cierran los domingos, pero la panadería abre a las siete.",
              nl: "Alinea 1 legt uit dat bijna alle supermarkten dicht zijn, maar de bakker op de hoek al om zeven uur open is."
            }
          },
          {
            prompt: {
              "zh-TW": "主角在櫃檯點了哪些東西（不含冷藏櫃飲料）？",
              en: "What does the narrator order at the counter (before grabbing the bottle)?",
              es: "¿Qué pide el narrador en el mostrador (antes de coger la botella)?",
              nl: "Wat bestelt de verteller aan de toonbank (vóór het flesje)?"
            },
            options: [
              {
                "zh-TW": "一塊蛋糕和兩杯茶",
                en: "A slice of cake and two teas",
                es: "Un trozo de tarta y dos tés",
                nl: "Een stuk taart en twee koppen thee"
              },
              {
                "zh-TW": "兩個全麥小圓麵包、一個鹼水結麵包和一杯外帶咖啡",
                en: "Two whole-grain rolls, a pretzel, and a coffee to go",
                es: "Dos panecillos integrales, un pretzel y un café para llevar",
                nl: "Twee volkorenbroodjes, een Laugenbrezel en een koffie om mee te nemen"
              },
              {
                "zh-TW": "三個可頌和一杯熱巧克力",
                en: "Three croissants and a hot chocolate",
                es: "Tres cruasanes y un chocolate caliente",
                nl: "Drie croissants en een warme chocolademelk"
              },
              {
                "zh-TW": "一條白吐司和一罐果醬",
                en: "A loaf of white bread and a jar of jam",
                es: "Una barra de pan blanco y un tarro de mermelada",
                nl: "Een heel witbrood en een pot jam"
              }
            ],
            answer: 1,
            evidence: "Ich bestelle zwei Vollkornbrötchen, eine Laugenbrezel und einen Kaffee zum Mitnehmen.",
            explain: {
              "zh-TW": "第二段明確列出：zwei Vollkornbrötchen、eine Laugenbrezel、einen Kaffee zum Mitnehmen。",
              en: "Paragraph 2 lists two whole-grain rolls, one pretzel, and one coffee to go.",
              es: "El párrafo 2 menciona dos panecillos integrales, un pretzel y un café para llevar.",
              nl: "Alinea 2 noemt twee volkorenbroodjes, een Laugenbrezel en een koffie om mee te nemen."
            }
          },
          {
            prompt: {
              "zh-TW": "主角之後為什麼要把氣泡蘋果汁的空瓶拿回超市？",
              en: "Why will the narrator take the empty Apfelschorle bottle back to the supermarket later?",
              es: "¿Por qué devolverá el narrador la botella vacía de Apfelschorle al supermercado más tarde?",
              nl: "Waarom brengt de verteller het lege flesje Apfelschorle later terug naar de supermarkt?"
            },
            options: [
              {
                "zh-TW": "因為飲料過期了",
                en: "Because the drink was expired",
                es: "Porque la bebida estaba caducada",
                nl: "Omdat het drankje over de datum was"
              },
              {
                "zh-TW": "因為麵包店不收空瓶",
                en: "Because bakeries forbid drinks",
                es: "Porque las panaderías prohíben las bebidas",
                nl: "Omdat bakkers geen drankjes verkopen"
              },
              {
                "zh-TW": "因為瓶子上有 25 歐分的回收押金（Pfand）",
                en: "Because there is a 25-cent bottle deposit (Pfand) on it",
                es: "Porque la botella tiene 25 céntimos de depósito (Pfand)",
                nl: "Omdat er 25 cent statiegeld (Pfand) op het flesje zit"
              },
              {
                "zh-TW": "因為想換成別種口味",
                en: "Because they want to exchange it for another flavor",
                es: "Porque quiere cambiarla por otro sabor",
                nl: "Omdat hij een andere smaak wil ruilen"
              }
            ],
            answer: 2,
            evidence: "Auf der Flasche sind 25 Cent Pfand, deshalb bringe ich sie später zum Supermarkt zurück.",
            explain: {
              "zh-TW": "第二段指出瓶身含 25 歐分 Pfand（瓶罐押金），所以之後會拿回超市退瓶。",
              en: "Paragraph 2 says there is 25 cents of Pfand on the bottle, so they will return it to a supermarket.",
              es: "El párrafo 2 indica que la botella tiene 25 céntimos de Pfand y por eso la devolverá.",
              nl: "In alinea 2 staat dat er 25 cent Pfand op het flesje zit."
            }
          },
          {
            prompt: {
              "zh-TW": "主角為什麼最後用現金付款，而不是刷卡？",
              en: "Why does the narrator end up paying in cash instead of by card?",
              es: "¿Por qué acaba pagando en efectivo en lugar de con tarjeta?",
              nl: "Waarom betaalt de verteller uiteindelijk contant in plaats van met de pinpas?"
            },
            options: [
              {
                "zh-TW": "因為忘記帶銀行卡出門",
                en: "Because they forgot their bank card at home",
                es: "Porque se dejó la tarjeta bancaria en casa",
                nl: "Omdat hij zijn bankpas thuis is vergeten"
              },
              {
                "zh-TW": "因為刷卡機故障了",
                en: "Because the card terminal is broken",
                es: "Porque el datáfono está estropeado",
                nl: "Omdat het pinapparaat kapot is"
              },
              {
                "zh-TW": "因為現金付款有九折優惠",
                en: "Because cash payment gives a 10% discount",
                es: "Porque pagar en efectivo tiene un 10 % de descuento",
                nl: "Omdat contant betalen 10% korting geeft"
              },
              {
                "zh-TW": "因為滿十歐元才可刷卡，而消費總額只有 7.40 歐元",
                en: "Because card payment starts at €10 and the total is only €7.40",
                es: "Porque el pago con tarjeta es solo a partir de 10 € y el total es de 7,40 €",
                nl: "Omdat pinnen pas vanaf 10 euro kan en het totaal maar €7,40 is"
              }
            ],
            answer: 3,
            evidence: "An der Kasse sehe ich ein kleines Schild: „Kartenzahlung erst ab zehn Euro“.",
            explain: {
              "zh-TW": "第三段告示牌寫明「滿十歐元才可刷卡」，而總價為 7.40 歐元，所以付現。",
              en: "Paragraph 3 shows the sign requiring €10 minimum for card payment, while the bill is €7.40.",
              es: "El párrafo 3 indica el mínimo de 10 € para tarjeta, mientras la compra cuesta 7,40 €.",
              nl: "Alinea 3 vermeldt het pinminimum van €10, terwijl het bedrag €7,40 is."
            }
          },
          {
            prompt: {
              "zh-TW": "第三段中的「das Wechselgeld」是什麼意思？",
              en: "What does 'das Wechselgeld' mean in Paragraph 3?",
              es: "¿Qué significa «das Wechselgeld» en el párrafo 3?",
              nl: "Wat betekent 'das Wechselgeld' in alinea 3?"
            },
            options: [
              {
                "zh-TW": "找零",
                en: "Change (money returned after paying)",
                es: "El cambio (dinero devuelto tras pagar)",
                nl: "Het wisselgeld"
              },
              {
                "zh-TW": "小費",
                en: "Tip / gratuity",
                es: "La propina",
                nl: "De fooi"
              },
              {
                "zh-TW": "收據",
                en: "Receipt",
                es: "El recibo / ticket",
                nl: "Het bonnetje"
              },
              {
                "zh-TW": "押金",
                en: "Deposit",
                es: "El depósito",
                nl: "Het statiegeld"
              }
            ],
            answer: 0,
            evidence: "Die Verkäuferin gibt mir das Wechselgeld, wünscht mir einen schönen Sonntag, und ich genieße mein Frühstück im Park.",
            explain: {
              "zh-TW": "主角拿十歐元紙鈔付 7.40 歐元，店員找回來的錢就是「das Wechselgeld」（找零）。",
              en: "Paying €7.40 with a €10 bill means the cashier returns 'das Wechselgeld' (your change).",
              es: "Al pagar 7,40 € con un billete de 10 €, la dependienta devuelve «das Wechselgeld» (el cambio).",
              nl: "Als je €7,40 betaalt met een briefje van €10, krijg je 'das Wechselgeld' (wisselgeld) terug."
            }
          },
          {
            prompt: {
              "zh-TW": "買完早餐之後，主角在哪裡享用這頓週日早餐？",
              en: "Where does the narrator enjoy their Sunday breakfast after leaving the bakery?",
              es: "¿Dónde disfruta el narrador su desayuno dominical tras salir de la panadería?",
              nl: "Waar geniet de verteller na het afrekenen van het ontbijt?"
            },
            options: [
              {
                "zh-TW": "在麵包店內的座位區",
                en: "Inside the bakery seating area",
                es: "En las mesas dentro de la panadería",
                nl: "Binnen aan een tafeltje in de bakkerij"
              },
              {
                "zh-TW": "在公園裡",
                en: "In the park",
                es: "En el parque",
                nl: "In het park"
              },
              {
                "zh-TW": "在回家的公車上",
                en: "On the bus home",
                es: "En el autobús de vuelta a casa",
                nl: "In de bus op weg naar huis"
              },
              {
                "zh-TW": "在鄰居家裡",
                en: "At a neighbor’s apartment",
                es: "En casa de un vecino",
                nl: "Bij de buren thuis"
              }
            ],
            answer: 1,
            evidence: "und ich genieße mein Frühstück im Park.",
            explain: {
              "zh-TW": "最後一句提到主角在公園裡享用早餐（「im Park」）。",
              en: "The closing sentence says the narrator enjoys breakfast in the park ('im Park').",
              es: "La última frase dice que disfruta del desayuno en el parque («im Park»).",
              nl: "De laatste zin zegt dat de verteller van het ontbijt geniet in het park ('im Park')."
            }
          }
        ]
      },
      {
        id: "rd_de_a2_bahn",
        level: "A2",
        icon: "🚆",
        nativeTitle: "Mit dem Deutschlandticket durch Deutschland",
        title: {
          "zh-TW": "拿著德國月票搭區間車旅行",
          en: "Across Germany with the Deutschlandticket",
          es: "Por Alemania con el Deutschlandticket",
          nl: "Met het Deutschlandticket door Duitsland"
        },
        summary: {
          "zh-TW": "帶著打工度假神卡 Deutschlandticket 展開週末小旅行！學會在火車站應對誤點（Verspätung）、月台變更（Gleiswechsel）與驚險轉車（Umsteigen）。",
          en: "Take a weekend trip with the essential Deutschlandticket! Learn how to handle regional train delays (Verspätung), platform changes, and tight transfers (Umsteigen).",
          es: "Haz una escapada de fin de semana con el imprescindible Deutschlandticket. Aprende a manejar retrasos (Verspätung), cambios de vía y transbordos (Umsteigen).",
          nl: "Maak een weekendtrip met het onmisbare Deutschlandticket! Leer omgaan met treinvertragingen (Verspätung), spoorwijzigingen en krappe overstappen (Umsteigen)."
        },
        sentences: [
          {
            para: 1,
            text: "Seit meinem ersten Monat in Deutschland habe ich das Deutschlandticket auf meinem Handy.",
            trans: {
              "zh-TW": "從我來德國的第一個月起，我的手機裡就一直有德國交通月票（Deutschlandticket）。",
              en: "Since my first month in Germany, I have had the Deutschlandticket on my phone.",
              es: "Desde mi primer mes en Alemania tengo el Deutschlandticket en mi móvil.",
              nl: "Sinds mijn eerste maand in Duitsland heb ik het Deutschlandticket op mijn telefoon."
            },
            chunks: [
              {
                src: "Seit meinem ersten Monat",
                meaning: {
                  "zh-TW": "自從我的第一個月以來（seit + 與格）",
                  en: "Since my first month (seit + dative)",
                  es: "Desde mi primer mes (seit + dativo)",
                  nl: "Sinds mijn eerste maand (seit + datief)"
                }
              },
              {
                src: "auf meinem Handy",
                meaning: {
                  "zh-TW": "在我的手機裡（das Handy = 手機）",
                  en: "on my mobile phone (das Handy)",
                  es: "en mi teléfono móvil (das Handy)",
                  nl: "op mijn mobiele telefoon (das Handy)"
                }
              }
            ],
            note: {
              "zh-TW": "德語的「das Handy」指的就是「手機」，是一個著名的假朋友（不是英文的 handy）！搭配「seit」表示從過去持續到現在，動詞用現在式。",
              en: "'das Handy' means 'mobile phone' in German (a classic false friend!), and 'seit' + present tense expresses duration up to now.",
              es: "«das Handy» significa «teléfono móvil» en alemán, y «seit» + presente expresa una acción que continúa hasta hoy.",
              nl: "'das Handy' betekent in het Duits 'mobiele telefoon' (geen 'handig'!), en na 'seit' gebruik je net als bij 'sinds' de tegenwoordige tijd."
            }
          },
          {
            para: 1,
            text: "Damit kann ich im ganzen Land alle Busse, Straßenbahnen und Regionalzüge nutzen.",
            trans: {
              "zh-TW": "有了這張票，我可以在全德國搭乘所有公車、路面電車和區間火車。",
              en: "With it I can use all buses, trams, and regional trains across the whole country.",
              es: "Con él puedo usar todos los autobuses, tranvías y trenes regionales en todo el país.",
              nl: "Daarmee kan ik in het hele land alle bussen, trams en regionale treinen gebruiken."
            },
            chunks: [
              {
                src: "Damit kann ich ... nutzen",
                meaning: {
                  "zh-TW": "用它我可以搭乘／使用（情態動詞 + 句尾原形）",
                  en: "With it I can use (modal verb + infinitive at end)",
                  es: "Con él puedo usar (verbo modal + infinitivo al final)",
                  nl: "Daarmee kan ik gebruiken (modaal werkwoord + infinitief achteraan)"
                }
              },
              {
                src: "alle Busse, Straßenbahnen und Regionalzüge",
                meaning: {
                  "zh-TW": "所有公車、輕軌電車和區間火車",
                  en: "all buses, trams, and regional trains",
                  es: "todos los autobuses, tranvías y trenes regionales",
                  nl: "alle bussen, trams en regionale treinen"
                }
              }
            ],
            note: {
              "zh-TW": "「damit」指代前一句提到的事物（這張月票），情態動詞「kann」佔據第二順位，原形動詞「nutzen」則放在句尾形成動詞框（Satzklammer）。",
              en: "'damit' refers back to the ticket, while 'kann ... nutzen' forms the classic German verb bracket (Satzklammer).",
              es: "«damit» retoma el abono mencionado, y «kann ... nutzen» forma el clásico paréntesis verbal alemán (Satzklammer).",
              nl: "'damit' verwijst terug naar het ticket; 'kann ... nutzen' vormt de bekende werkwoordtang (Satzklammer)."
            }
          },
          {
            para: 1,
            text: "Nur schnelle Fernzüge wie der ICE oder der IC sind leider nicht inklusive.",
            trans: {
              "zh-TW": "可惜像 ICE 或 IC 這種高速長途列車並不包含在內。",
              en: "Only fast long-distance trains like the ICE or IC are unfortunately not included.",
              es: "Solo los trenes rápidos de larga distancia como el ICE o el IC lamentablemente no están incluidos.",
              nl: "Alleen snelle langeafstandstreinen zoals de ICE of IC zijn helaas niet inbegrepen."
            },
            chunks: [
              {
                src: "schnelle Fernzüge",
                meaning: {
                  "zh-TW": "高速長途列車（der Fernzug）",
                  en: "fast long-distance trains (der Fernzug)",
                  es: "trenes rápidos de larga distancia",
                  nl: "snelle langeafstandstreinen"
                }
              },
              {
                src: "nicht inklusive",
                meaning: {
                  "zh-TW": "不包含在內",
                  en: "not included",
                  es: "no incluidos",
                  nl: "niet inbegrepen"
                }
              }
            ],
            note: {
              "zh-TW": "搭乘 Deutschlandticket 務必認明「Nahverkehr」（RE、RB、S-Bahn、U-Bahn、Bus），誤上 ICE/IC/EC 會被視為逃票罰款 60 歐元！",
              en: "Always check that your train is regional (RE, RB, S-Bahn)—boarding an ICE/IC with only a Deutschlandticket counts as fare evasion!",
              es: "Comprueba siempre que sea transporte regional (RE, RB, S-Bahn); subir a un ICE o IC con el Deutschlandticket conlleva multa.",
              nl: "Check altijd of het om regionaal vervoer gaat (RE, RB, S-Bahn): instappen in een ICE of IC met alleen het Deutschlandticket levert een boete op!"
            }
          },
          {
            para: 1,
            text: "Am Samstagmorgen fahre ich mit dem Regionalexpress von Berlin nach Leipzig, um dort Freunde zu besuchen.",
            trans: {
              "zh-TW": "星期六早上，我搭區間快車從柏林前往萊比錫，去那裡拜訪朋友。",
              en: "On Saturday morning I take the regional express from Berlin to Leipzig in order to visit friends there.",
              es: "El sábado por la mañana tomo el tren regional exprés de Berlín a Leipzig para visitar a unos amigos allí.",
              nl: "Op zaterdagochtend reis ik met de Regionalexpress van Berlijn naar Leipzig om daar vrienden te bezoeken."
            },
            chunks: [
              {
                src: "mit dem Regionalexpress",
                meaning: {
                  "zh-TW": "搭乘區間快車（RE）",
                  en: "by regional express (RE)",
                  es: "en tren regional exprés (RE)",
                  nl: "met de regionale sneltrein (RE)"
                }
              },
              {
                src: "um dort Freunde zu besuchen",
                meaning: {
                  "zh-TW": "為了去那裡拜訪朋友（um ... zu 表目的）",
                  en: "in order to visit friends there (um ... zu)",
                  es: "para visitar amigos allí (um ... zu)",
                  nl: "om daar vrienden te bezoeken (um ... zu)"
                }
              }
            ],
            note: {
              "zh-TW": "「um ... zu + 原形動詞」用來表達「為了……」，當主句與子句主詞相同時非常實用！",
              en: "'um ... zu + infinitive' means 'in order to' whenever the subject of both clauses is the same.",
              es: "«um ... zu + infinitivo» significa «para» cuando el sujeto de ambas partes es el mismo.",
              nl: "'um ... zu + infinitief' werkt precies zoals het Nederlandse 'om ... te' om een doel aan te geven."
            }
          },
          {
            para: 2,
            text: "Am Hauptbahnhof schaue ich auf die große Anzeigetafel, aber plötzlich blinkt eine rote Meldung.",
            trans: {
              "zh-TW": "在中央車站我抬頭看著大電子看板，卻突然跳出一則紅色的通知。",
              en: "At the main station I look up at the big departure board, but suddenly a red notice flashes.",
              es: "En la estación central miro el gran panel de salidas, pero de repente parpadea un aviso en rojo.",
              nl: "Op het centraal station kijk ik op het grote vertrekbord, maar plotseling knippert er een rode melding."
            },
            chunks: [
              {
                src: "Am Hauptbahnhof",
                meaning: {
                  "zh-TW": "在中央火車站（常見縮寫 Hbf）",
                  en: "At the main train station (abbreviated Hbf)",
                  es: "En la estación central (abreviado Hbf)",
                  nl: "Op het centraal station (afgekort Hbf)"
                }
              },
              {
                src: "die große Anzeigetafel",
                meaning: {
                  "zh-TW": "大型電子時刻看板",
                  en: "the big departure display board",
                  es: "el gran panel de información",
                  nl: "het grote vertrekbord"
                }
              }
            ],
            note: {
              "zh-TW": "德國車站名後常看到「Hbf」，就是「Hauptbahnhof」（中央火車站）的縮寫。",
              en: "On signs and apps you will constantly see 'Hbf'—the standard abbreviation for 'Hauptbahnhof' (main station).",
              es: "En carteles y apps verás constantemente «Hbf», la abreviatura oficial de «Hauptbahnhof» (estación central).",
              nl: "Op borden en in apps zie je steeds 'Hbf': de vaste afkorting voor 'Hauptbahnhof' (centraal station)."
            }
          },
          {
            para: 2,
            text: "Mein Zug hat zwanzig Minuten Verspätung, weil auf der Strecke noch Bauarbeiten sind.",
            trans: {
              "zh-TW": "我的火車誤點了二十分鐘，因為這條路線上還有施工工程。",
              en: "My train is twenty minutes delayed because there is still construction work on the track.",
              es: "Mi tren tiene veinte minutos de retraso porque todavía hay obras en la vía.",
              nl: "Mijn trein heeft twintig minuten vertraging, omdat er op het traject nog werkzaamheden zijn."
            },
            chunks: [
              {
                src: "hat zwanzig Minuten Verspätung",
                meaning: {
                  "zh-TW": "誤點了二十分鐘（Verspätung haben）",
                  en: "is 20 minutes late (Verspätung haben)",
                  es: "lleva 20 minutos de retraso (Verspätung haben)",
                  nl: "heeft 20 minuten vertraging (Verspätung haben)"
                }
              },
              {
                src: "weil auf der Strecke noch Bauarbeiten sind",
                meaning: {
                  "zh-TW": "因為路線上還有施工（weil 子句動詞移至句尾！）",
                  en: "because there are still track works (weil kicks verb to end!)",
                  es: "porque aún hay obras en la vía (¡weil manda el verbo al final!)",
                  nl: "omdat er nog werkzaamheden zijn (bijzin met 'weil': werkwoord achteraan!)"
                }
              }
            ],
            note: {
              "zh-TW": "「weil」（因為）是從屬連接詞，會把變化動詞（sind）一路推到子句的最尾端。",
              en: "Subordinating conjunction 'weil' (because) always pushes the conjugated verb ('sind') to the very end of the clause.",
              es: "La conjunción subordinante «weil» (porque) envía siempre el verbo conjugado («sind») al final de la oración.",
              nl: "Na het voegwoord 'weil' (omdat) gaat het vervoegde werkwoord ('sind') altijd helemaal naar achteren."
            }
          },
          {
            para: 2,
            text: "Außerdem kommt eine Lautsprecherdurchsage: Der Zug fährt heute ausnahmsweise von Gleis 7 ab.",
            trans: {
              "zh-TW": "此外還傳來一則廣播通知：這班列車今天破例改由第 7 月台發車。",
              en: "On top of that, a loudspeaker announcement comes on: today the train exceptionally departs from platform 7.",
              es: "Además suena un aviso por megafonía: el tren sale hoy excepcionalmente desde la vía 7.",
              nl: "Bovendien klinkt er een omroepbericht: de trein vertrekt vandaag bij uitzondering van spoor 7."
            },
            chunks: [
              {
                src: "eine Lautsprecherdurchsage",
                meaning: {
                  "zh-TW": "一則廣播通知",
                  en: "a loudspeaker announcement",
                  es: "un anuncio por megafonía",
                  nl: "een omroepbericht"
                }
              },
              {
                src: "fährt ... von Gleis 7 ab",
                meaning: {
                  "zh-TW": "從第 7 月台發車（abfahren 可分動詞）",
                  en: "departs from platform 7 (separable abfahren)",
                  es: "sale de la vía 7 (verbo separable abfahren)",
                  nl: "vertrekt van spoor 7 (scheidbaar: abfahren)"
                }
              }
            ],
            note: {
              "zh-TW": "搭德鐵（Deutsche Bahn）一定要會聽「Gleis」（月台）和「abfahren」（發車），因為臨時換月台（Gleiswechsel）很常見！",
              en: "Listen closely for 'Gleis' (platform) and 'abfahren' (depart) on Deutsche Bahn—last-minute platform changes are famous in Germany!",
              es: "Presta atención a «Gleis» (vía/andén) y «abfahren» (salir): los cambios de vía de última hora son muy conocidos en Alemania.",
              nl: "Let op stations altijd op 'Gleis' (spoor) en 'abfahren' (vertrekken): een plotselinge Gleiswechsel komt bij de DB vaak voor!"
            }
          },
          {
            para: 2,
            text: "Ich öffne schnell die DB-Navigator-App und prüfe, ob ich in Wittenberg noch umsteigen kann.",
            trans: {
              "zh-TW": "我立刻打開 DB Navigator App，確認自己在維滕貝格還來不來得及轉車。",
              en: "I quickly open the DB Navigator app and check whether I can still transfer in Wittenberg.",
              es: "Abro rápido la app DB Navigator y compruebo si todavía podré hacer transbordo en Wittenberg.",
              nl: "Ik open snel de DB-Navigator-app en controleer of ik in Wittenberg nog kan overstappen."
            },
            chunks: [
              {
                src: "prüfe, ob ich ... umsteigen kann",
                meaning: {
                  "zh-TW": "確認我是否能轉車（ob 引導間接問句）",
                  en: "check whether I can transfer ('ob' indirect question)",
                  es: "compruebo si puedo hacer transbordo (pregunta indirecta con «ob»)",
                  nl: "controleer of ik kan overstappen ('ob' = of)"
                }
              },
              {
                src: "umsteigen",
                meaning: {
                  "zh-TW": "轉車、換乘",
                  en: "to transfer / change trains",
                  es: "hacer transbordo / cambiar de tren",
                  nl: "overstappen"
                }
              }
            ],
            note: {
              "zh-TW": "「ob」相當於英文的 whether/if，用來引導是非疑問的子句，同樣會把動詞組「umsteigen kann」推到句尾。",
              en: "'ob' means 'whether/if' for indirect yes-no questions and sends the verb cluster ('umsteigen kann') to the end.",
              es: "«ob» equivale a «si» en preguntas indirectas y envía los verbos («umsteigen kann») al final de la oración.",
              nl: "'ob' betekent 'of' in indirecte vragen en zet de werkwoorden ('umsteigen kann') aan het einde."
            }
          },
          {
            para: 3,
            text: "Im Zug frage ich die Zugbegleiterin, und sie sagt freundlich, dass der Anschlusszug fünf Minuten wartet.",
            trans: {
              "zh-TW": "在火車上我詢問列車長，她親切地告訴我銜接列車會多等五分鐘。",
              en: "On the train I ask the conductor, and she kindly says that the connecting train is waiting five minutes.",
              es: "En el tren pregunto a la revisora y me dice amablemente que el tren de enlace esperará cinco minutos.",
              nl: "In de trein vraag ik het aan de conductrice, en ze zegt vriendelijk dat de aansluitende trein vijf minuten wacht."
            },
            chunks: [
              {
                src: "die Zugbegleiterin",
                meaning: {
                  "zh-TW": "女性列車長／查票員",
                  en: "the (female) train conductor",
                  es: "la revisora del tren",
                  nl: "de conductrice"
                }
              },
              {
                src: "dass der Anschlusszug fünf Minuten wartet",
                meaning: {
                  "zh-TW": "銜接列車會等五分鐘（der Anschlusszug）",
                  en: "that the connecting train waits five minutes",
                  es: "que el tren de enlace espera cinco minutos",
                  nl: "dat de aansluitende trein vijf minuten wacht"
                }
              }
            ],
            note: {
              "zh-TW": "火車誤點時，主動請列車長（Zugbegleiter/in）通報「Anschlusszug」（銜接班次），有時真的能請下一班車稍微等一下！",
              en: "When your train runs late, politely ask the conductor about your 'Anschlusszug' (connecting train)—sometimes they radio ahead to hold it!",
              es: "Si tu tren va con retraso, pregunta al revisor por tu «Anschlusszug» (tren de enlace): a veces avisan para que espere unos minutos.",
              nl: "Vraag bij vertraging gerust de 'Zugbegleiter(in)' naar je 'Anschlusszug': soms wacht de aansluiting een paar minuten."
            }
          },
          {
            para: 3,
            text: "In Wittenberg renne ich mit meinem Rucksack über die Treppe und erreiche den zweiten Zug gerade noch rechtzeitig.",
            trans: {
              "zh-TW": "到了維滕貝格，我揹著後背包跑過樓梯，千鈞一髮地趕上了第二班火車。",
              en: "In Wittenberg I sprint across the stairs with my backpack and catch the second train just in time.",
              es: "En Wittenberg subo corriendo las escaleras con mi mochila y alcanzo el segundo tren justo a tiempo.",
              nl: "In Wittenberg ren ik met mijn rugzak de trap op en haal ik de tweede trein nog maar net op tijd."
            },
            chunks: [
              {
                src: "mit meinem Rucksack",
                meaning: {
                  "zh-TW": "揹著我的後背包（mit + 與格）",
                  en: "with my backpack (mit + dative)",
                  es: "con mi mochila (mit + dativo)",
                  nl: "met mijn rugzak (mit + datief)"
                }
              },
              {
                src: "gerade noch rechtzeitig",
                meaning: {
                  "zh-TW": "剛剛好及時、千鈞一髮",
                  en: "just barely in time",
                  es: "justo a tiempo / por los pelos",
                  nl: "nog maar net op tijd"
                }
              }
            ],
            note: {
              "zh-TW": "「erreichen」意思是「趕上（交通工具）／抵達」，搭配「gerade noch rechtzeitig」非常生動地描繪出壓線衝上車的瞬間。",
              en: "'einen Zug erreichen' means 'to catch/make a train', and 'gerade noch rechtzeitig' captures that 'just in the nick of time' relief!",
              es: "«einen Zug erreichen» es «coger/alcanzar un tren», y «gerade noch rechtzeitig» expresa ese alivio de llegar por los pelos.",
              nl: "'einen Zug erreichen' betekent een trein halen, en 'gerade noch rechtzeitig' is 'nog maar net op tijd'."
            }
          },
          {
            para: 3,
            text: "Am Fenster trinke ich meinen Tee, sehe grüne Felder vorbeiziehen und freue mich trotz kleiner Verspätung auf das Wochenende.",
            trans: {
              "zh-TW": "坐在窗邊我喝著茶，看著翠綠的田野從窗外掠過，雖然有點小誤點，我依然滿心期待這個週末。",
              en: "By the window I drink my tea, watch green fields glide past, and look forward to the weekend despite the small delay.",
              es: "Junto a la ventana bebo mi té, veo pasar campos verdes y espero con ilusión el fin de semana a pesar del pequeño retraso.",
              nl: "Bij het raam drink ik mijn thee, zie ik groene velden voorbijglijden en verheug ik me ondanks de kleine vertraging op het weekend."
            },
            chunks: [
              {
                src: "freue mich ... auf das Wochenende",
                meaning: {
                  "zh-TW": "期待這個週末（sich freuen auf + 受格）",
                  en: "look forward to the weekend (sich freuen auf)",
                  es: "espero con ilusión el fin de semana (sich freuen auf)",
                  nl: "verheug me op het weekend (sich freuen auf)"
                }
              },
              {
                src: "trotz kleiner Verspätung",
                meaning: {
                  "zh-TW": "儘管有小誤點（trotz + 屬格）",
                  en: "despite a small delay (trotz + genitive)",
                  es: "a pesar de un pequeño retraso (trotz + genitivo)",
                  nl: "ondanks een kleine vertraging (trotz + genitief)"
                }
              }
            ],
            note: {
              "zh-TW": "區分「sich freuen auf」（期待未來的事）和「sich freuen über」（對已經發生或眼前的事感到開心），這是 A2–B1 必考重點！",
              en: "Key contrast: 'sich freuen AUF' = look forward to something in the future; 'sich freuen ÜBER' = be happy about something happening now or already done.",
              es: "Contraste clave: «sich freuen AUF» = tener ilusión por algo futuro; «sich freuen ÜBER» = alegrarse por algo presente o pasado.",
              nl: "Belangrijk verschil: 'sich freuen AUF' = zich verheugen op iets toekomstigs; 'sich freuen ÜBER' = blij zijn met iets dat al gebeurt of gebeurd is."
            }
          }
        ],
        cloze: {
          parts: [
            "Seit meinem ersten Monat habe ich das Deutschlandticket auf meinem ",
            ". Damit kann ich alle Busse und Regionalzüge nutzen, ",
            " schnelle Fernzüge wie der ICE sind nicht inklusive.\n\nAm Hauptbahnhof hat mein Zug zwanzig Minuten ",
            ", ",
            " auf der Strecke Bauarbeiten sind. Heute fährt der Zug ausnahmsweise von ",
            " 7 ab. Ich prüfe in der App, ",
            " ich noch umsteigen kann.\n\nDie Zugbegleiterin sagt, ",
            " der Anschlusszug kurz wartet. Ich erreiche den Zug rechtzeitig und freue mich ",
            " das Wochenende."
          ],
          blanks: [
            {
              answer: "Handy",
              options: ["Handy", "Tisch", "Gleis", "Feld"],
              explain: {
                "zh-TW": "德國月票多以電子票形式存在手機（das Handy）中。",
                en: "The Deutschlandticket is usually carried digitally on your phone ('Handy').",
                es: "El Deutschlandticket suele llevarse de forma digital en el móvil («Handy»).",
                nl: "Het Deutschlandticket staat meestal digitaal op je mobiel ('Handy')."
              }
            },
            {
              answer: "aber",
              options: ["weil", "aber", "dass", "ob"],
              explain: {
                "zh-TW": "這裡表轉折且後方維持正常語序（動詞 sind 在第二位），應選「aber」。",
                en: "Contrast with normal main-clause word order takes 'aber' (but).",
                es: "Contraste con orden normal de oración principal: «aber» (pero).",
                nl: "Tegenstelling met normale woordvolgorde krijgt 'aber' (maar)."
              }
            },
            {
              answer: "Verspätung",
              options: ["Ankunft", "Reise", "Verspätung", "Stunde"],
              explain: {
                "zh-TW": "「Verspätung haben」是「誤點」的固定說法。",
                en: "'Verspätung haben' means 'to be delayed'.",
                es: "«Verspätung haben» significa «llevar retraso».",
                nl: "'Verspätung haben' betekent 'vertraging hebben'."
              }
            },
            {
              answer: "weil",
              options: ["und", "oder", "denn", "weil"],
              explain: {
                "zh-TW": "子句末尾有動詞「sind」，需要從屬連接詞「weil」（「denn」不會把動詞移到句尾）。",
                en: "Because 'sind' is at the end of the clause, you need subordinating 'weil' (not 'denn').",
                es: "Como «sind» está al final de la oración, hace falta la subordinante «weil» (no «denn»).",
                nl: "Omdat 'sind' achteraan staat, moet je het onderschikkende voegwoord 'weil' gebruiken (niet 'denn')."
              }
            },
            {
              answer: "Gleis",
              options: ["Gleis", "Bus", "Haus", "Ticket"],
              explain: {
                "zh-TW": "火車月台／軌道稱為「das Gleis」。",
                en: "A train platform/track in German is 'das Gleis'.",
                es: "La vía o andén del tren en alemán es «das Gleis».",
                nl: "Een treinspoor heet in het Duits 'das Gleis'."
              }
            },
            {
              answer: "ob",
              options: ["was", "ob", "wer", "wohin"],
              explain: {
                "zh-TW": "「檢查是否……」用「ob」引導是非間接問句。",
                en: "'ob' introduces an indirect yes/no question ('whether I can still transfer').",
                es: "«ob» introduce preguntas indirectas de sí/no («si todavía puedo hacer transbordo»).",
                nl: "'ob' leidt indirecte ja/nee-vragen in ('of ik nog kan overstappen')."
              }
            },
            {
              answer: "dass",
              options: ["als", "wenn", "dass", "wie"],
              explain: {
                "zh-TW": "「她說（那件事是）……」用「dass」引導名詞子句。",
                en: "'sagen, dass...' introduces a reported statement ('says that...').",
                es: "«sagen, dass...» introduce una afirmación en estilo indirecto («dice que...»).",
                nl: "'sagen, dass...' betekent 'zeggen dat...'."
              }
            },
            {
              answer: "auf",
              options: ["an", "mit", "für", "auf"],
              explain: {
                "zh-TW": "期待未來的週末用固定搭配「sich freuen auf」。",
                en: "Looking forward to something future uses 'sich freuen auf'.",
                es: "Esperar algo futuro con ilusión usa «sich freuen auf».",
                nl: "Zich verheugen op iets toekomstigs is 'sich freuen auf'."
              }
            }
          ]
        },
        comprehension: [
          {
            prompt: {
              "zh-TW": "關於 Deutschlandticket，下列哪一項敘述是正確的？",
              en: "Which statement about the Deutschlandticket is true according to the text?",
              es: "¿Qué afirmación sobre el Deutschlandticket es cierta según el texto?",
              nl: "Welke uitspraak over het Deutschlandticket klopt volgens de tekst?"
            },
            options: [
              {
                "zh-TW": "可以搭全德國的公車、電車和區間火車，但不包含 ICE 和 IC",
                en: "It covers buses, trams, and regional trains nationwide, but not ICE or IC",
                es: "Cubre autobuses, tranvías y trenes regionales en todo el país, pero no ICE ni IC",
                nl: "Het geldt voor bussen, trams en regionale treinen in heel Duitsland, maar niet voor ICE of IC"
              },
              {
                "zh-TW": "只能在柏林市區內使用",
                en: "It can only be used inside Berlin",
                es: "Solo puede usarse dentro de Berlín",
                nl: "Het is alleen geldig binnen Berlijn"
              },
              {
                "zh-TW": "包含全德國所有高速 ICE 列車",
                en: "It includes all high-speed ICE trains across Germany",
                es: "Incluye todos los trenes de alta velocidad ICE",
                nl: "Het is inclusief alle hogesnelheidstreinen (ICE)"
              },
              {
                "zh-TW": "只能在週末購買與使用",
                en: "It is only valid on weekends",
                es: "Solo es válido los fines de semana",
                nl: "Het is alleen in het weekend geldig"
              }
            ],
            answer: 0,
            evidence: "Nur schnelle Fernzüge wie der ICE oder der IC sind leider nicht inklusive.",
            explain: {
              "zh-TW": "第一段說明可搭全國公車、電車與區間列車，唯獨 ICE、IC 等長途快車不含在內。",
              en: "Paragraph 1 states it covers all local/regional transport nationwide, excluding fast long-distance ICE/IC trains.",
              es: "El párrafo 1 indica que cubre el transporte regional y urbano, excluyendo los trenes ICE e IC.",
              nl: "Alinea 1 legt uit dat het voor al het regionale vervoer geldt, maar niet voor ICE of IC."
            }
          },
          {
            prompt: {
              "zh-TW": "主角這次搭火車從柏林去萊比錫的目的是什麼？",
              en: "Why is the narrator traveling from Berlin to Leipzig?",
              es: "¿Por qué viaja el narrador de Berlín a Leipzig?",
              nl: "Waarom reist de verteller van Berlijn naar Leipzig?"
            },
            options: [
              {
                "zh-TW": "去簽新的租屋合約",
                en: "To sign a new apartment contract",
                es: "Para firmar un nuevo contrato de alquiler",
                nl: "Om een nieuw huurcontract te tekenen"
              },
              {
                "zh-TW": "去拜訪當地的朋友",
                en: "To visit friends there",
                es: "Para visitar a unos amigos allí",
                nl: "Om daar vrienden te bezoeken"
              },
              {
                "zh-TW": "去參加德語檢定考試",
                en: "To take a German language exam",
                es: "Para hacer un examen de alemán",
                nl: "Om een Duits taalexamen te doen"
              },
              {
                "zh-TW": "去萊比錫出差開會",
                en: "For a business meeting in Leipzig",
                es: "Por una reunión de trabajo en Leipzig",
                nl: "Voor een zakelijke vergadering in Leipzig"
              }
            ],
            answer: 1,
            evidence: "Am Samstagmorgen fahre ich mit dem Regionalexpress von Berlin nach Leipzig, um dort Freunde zu besuchen.",
            explain: {
              "zh-TW": "第一段最後一句寫著「um dort Freunde zu besuchen」（為了去那裡拜訪朋友）。",
              en: "The last sentence of Paragraph 1 states 'um dort Freunde zu besuchen' (in order to visit friends there).",
              es: "La última frase del párrafo 1 dice «um dort Freunde zu besuchen» (para visitar amigos allí).",
              nl: "De laatste zin van alinea 1 vermeldt 'um dort Freunde zu besuchen'."
            }
          },
          {
            prompt: {
              "zh-TW": "這班火車為什麼會誤點二十分鐘？",
              en: "Why is the train twenty minutes late?",
              es: "¿Por qué lleva el tren veinte minutos de retraso?",
              nl: "Waarom heeft de trein twintig minuten vertraging?"
            },
            options: [
              {
                "zh-TW": "因為大雪導致鐵軌結冰",
                en: "Because heavy snow froze the tracks",
                es: "Porque la nieve congeló las vías",
                nl: "Omdat de sporen door sneeuw zijn bevroren"
              },
              {
                "zh-TW": "因為車站停電",
                en: "Because of a power outage at the station",
                es: "Por un corte de luz en la estación",
                nl: "Door een stroomstoring op het station"
              },
              {
                "zh-TW": "因為這條鐵道路線上還有施工工程",
                en: "Because there is still construction work on the line",
                es: "Porque todavía hay obras en la vía",
                nl: "Omdat er nog werkzaamheden op het traject zijn"
              },
              {
                "zh-TW": "因為司機還在等待乘客上車",
                en: "Because the driver is waiting for late passengers",
                es: "Porque el conductor espera a pasajeros rezagados",
                nl: "Omdat de machinist wacht op late passagiers"
              }
            ],
            answer: 2,
            evidence: "Mein Zug hat zwanzig Minuten Verspätung, weil auf der Strecke noch Bauarbeiten sind.",
            explain: {
              "zh-TW": "第二段明確指出原因是「weil auf der Strecke noch Bauarbeiten sind」（路線上有施工）。",
              en: "Paragraph 2 gives the reason: 'Bauarbeiten' (construction works) on the line.",
              es: "El párrafo 2 indica la causa: «Bauarbeiten» (obras) en la vía.",
              nl: "Alinea 2 noemt 'Bauarbeiten' (werkzaamheden) op het traject als reden."
            }
          },
          {
            prompt: {
              "zh-TW": "車站的廣播通知了什麼重要資訊？",
              en: "What important information does the station loudspeaker announce?",
              es: "¿Qué información importante anuncia la megafonía de la estación?",
              nl: "Welke belangrijke informatie meldt het omroepbericht op het station?"
            },
            options: [
              {
                "zh-TW": "該班火車已經完全取消",
                en: "The train has been completely canceled",
                es: "El tren ha sido cancelado por completo",
                nl: "De trein is volledig uitgevallen"
              },
              {
                "zh-TW": "乘客必須改搭接駁公車",
                en: "Passengers must take a replacement bus",
                es: "Los pasajeros deben tomar un autobús sustitutivo",
                nl: "Reizigers moeten overstappen op een vervangende bus"
              },
              {
                "zh-TW": "車上不提供免費 Wi-Fi",
                en: "Free Wi-Fi is unavailable on board",
                es: "No hay wifi gratis a bordo",
                nl: "Er is geen gratis wifi in de trein"
              },
              {
                "zh-TW": "這班車今天破例改由第 7 月台發車",
                en: "The train is exceptionally departing from platform 7 today",
                es: "El tren sale hoy excepcionalmente desde la vía 7",
                nl: "De trein vertrekt vandaag bij uitzondering van spoor 7"
              }
            ],
            answer: 3,
            evidence: "Der Zug fährt heute ausnahmsweise von Gleis 7 ab.",
            explain: {
              "zh-TW": "廣播通知火車今天破例改由 Gleis 7（第 7 月台）發車。",
              en: "The announcement states the train exceptionally departs from Gleis 7 (platform 7).",
              es: "El aviso informa de que el tren sale hoy excepcionalmente desde la vía 7.",
              nl: "Het omroepbericht meldt dat de trein vandaag bij uitzondering van spoor 7 vertrekt."
            }
          },
          {
            prompt: {
              "zh-TW": "列車長給了主角什麼好消息？",
              en: "What reassuring news does the train conductor give the narrator?",
              es: "¿Qué buena noticia le da la revisora al narrador?",
              nl: "Welk geruststellend nieuws geeft de conductrice aan de verteller?"
            },
            options: [
              {
                "zh-TW": "銜接列車會多等五分鐘",
                en: "The connecting train will wait five minutes",
                es: "El tren de enlace esperará cinco minutos",
                nl: "De aansluitende trein wacht vijf minuten"
              },
              {
                "zh-TW": "可以免費升級搭乘 ICE 頭等艙",
                en: "They can upgrade to ICE first class for free",
                es: "Puede cambiar gratis a primera clase del ICE",
                nl: "Hij mag gratis overstappen naar de eerste klas van de ICE"
              },
              {
                "zh-TW": "火車會直接開往萊比錫不用轉車",
                en: "The train will go straight to Leipzig with no transfer",
                es: "El tren irá directo a Leipzig sin transbordo",
                nl: "De trein rijdt direct door naar Leipzig zonder overstap"
              },
              {
                "zh-TW": "可以獲得全額車票退款",
                en: "They will receive a full ticket refund",
                es: "Recibirá un reembolso completo del billete",
                nl: "Hij krijgt het hele ticketbedrag terug"
              }
            ],
            answer: 0,
            evidence: "sie sagt freundlich, dass der Anschlusszug fünf Minuten wartet.",
            explain: {
              "zh-TW": "第三段第一句提到列車長說「der Anschlusszug fünf Minuten wartet」（銜接列車會等五分鐘）。",
              en: "Paragraph 3 states the conductor says the connecting train ('Anschlusszug') will wait five minutes.",
              es: "El párrafo 3 señala que la revisora confirma que el tren de enlace esperará cinco minutos.",
              nl: "In alinea 3 zegt de conductrice dat de aansluitende trein vijf minuten wacht."
            }
          },
          {
            prompt: {
              "zh-TW": "主角最後的心情如何？",
              en: "How does the narrator feel by the end of the journey?",
              es: "¿Cómo se siente el narrador al final del trayecto?",
              nl: "Hoe voelt de verteller zich aan het einde van het verhaal?"
            },
            options: [
              {
                "zh-TW": "非常生氣，決定取消整個週末行程",
                en: "Furious and ready to cancel the whole weekend",
                es: "Furioso y decidido a cancelar el fin de semana",
                nl: "Woedend en van plan het hele weekend af te zeggen"
              },
              {
                "zh-TW": "雖然有小誤點，但趕上車後仍輕鬆愜意並期待週末",
                en: "Relaxed after catching the train and looking forward to the weekend despite the delay",
                es: "Relajado tras alcanzar el tren y con ilusión por el fin de semana pese al retraso",
                nl: "Ontspannen na de gehaalde overstap en verheugd op het weekend ondanks de vertraging"
              },
              {
                "zh-TW": "後悔買了 Deutschlandticket",
                en: "Regretful about buying the Deutschlandticket",
                es: "Arrepentido de haber comprado el Deutschlandticket",
                nl: "Spijtig dat hij het Deutschlandticket heeft gekocht"
              },
              {
                "zh-TW": "因為錯過轉車而困在維滕貝格",
                en: "Stranded in Wittenberg after missing the transfer",
                es: "Atrapado en Wittenberg por perder el transbordo",
                nl: "Gestrand in Wittenberg na een gemiste overstap"
              }
            ],
            answer: 1,
            evidence: "und freue mich trotz kleiner Verspätung auf das Wochenende.",
            explain: {
              "zh-TW": "最後一句描寫主角在窗邊喝茶看風景，即使有小誤點依然期待週末。",
              en: "The final sentence shows them drinking tea by the window and looking forward to the weekend despite the brief delay.",
              es: "La última frase lo muestra bebiendo té junto a la ventana y con ilusión por el fin de semana pese al retraso.",
              nl: "De laatste zin laat zien dat hij thee drinkt bij het raam en zich ondanks de kleine vertraging verheugt op het weekend."
            }
          }
        ]
      },
      {
        id: "rd_de_b1_wg",
        level: "B1",
        icon: "🏠",
        nativeTitle: "Auf der Suche nach einer WG in Berlin",
        title: {
          "zh-TW": "在柏林尋找合租公寓（WG）",
          en: "House-Hunting for a WG in Berlin",
          es: "En busca de un piso compartido (WG) en Berlín",
          nl: "Op zoek naar een WG (woongroep) in Berlijn"
        },
        summary: {
          "zh-TW": "柏林找房大作戰！從寫出吸睛的 WG-Gesucht 自我介紹、參加合租室友面試（WG-Casting），到確認暖租（Warmmiete）與入籍登記證明（Wohnungsgeberbestätigung）。",
          en: "Survive the Berlin flat-share hunt! From writing standout WG-Gesucht messages and navigating a WG-Casting to checking Warmmiete and securing your Anmeldung paperwork.",
          es: "Sobrevive a la búsqueda de habitación en Berlín: redactar mensajes en WG-Gesucht, superar un WG-Casting, entender la Warmmiete y asegurar el empadronamiento (Anmeldung).",
          nl: "Overleef de zoektocht naar een kamer in Berlijn: berichten op WG-Gesucht, een WG-Casting (hospiteren), Warmmiete checken en de cruciale Anmeldung regelen."
        },
        sentences: [
          {
            para: 1,
            text: "Als ich mit meinem Working-Holiday-Visum nach Berlin zog, merkte ich schnell, wie schwierig die Wohnungssuche ist.",
            trans: {
              "zh-TW": "當我拿著打工度假簽證搬到柏林時，我很快就體會到找房子有多麼困難。",
              en: "When I moved to Berlin on my Working Holiday visa, I quickly noticed how difficult apartment hunting is.",
              es: "Cuando me mudé a Berlín con mi visado Working Holiday, noté enseguida lo difícil que es buscar piso.",
              nl: "Toen ik met mijn Working-Holiday-visum naar Berlijn verhuisde, merkte ik al snel hoe lastig het zoeken naar een woning is."
            },
            chunks: [
              {
                src: "Als ich ... nach Berlin zog",
                meaning: {
                  "zh-TW": "當我搬去柏林時（過去單次事件用 als + 過去式）",
                  en: "When I moved to Berlin (one-time past event: als + Präteritum)",
                  es: "Cuando me mudé a Berlín (hecho único pasado: als + pretérito)",
                  nl: "Toen ik naar Berlijn verhuisde (eenmalig verleden: als + Präteritum)"
                }
              },
              {
                src: "wie schwierig die Wohnungssuche ist",
                meaning: {
                  "zh-TW": "找房有多麼困難（die Wohnungssuche）",
                  en: "how difficult flat-hunting is",
                  es: "lo difícil que es la búsqueda de vivienda",
                  nl: "hoe moeilijk de zoektocht naar een woning is"
                }
              }
            ],
            note: {
              "zh-TW": "表示「過去發生過一次的『當……時』」，德語一律用「als」（絕不用 wenn）；動詞「ziehen」（搬家）的過去式是「zog」。",
              en: "Use 'als' (never 'wenn') for a single completed event in the past. 'ziehen' (to move house) has the irregular past stem 'zog'.",
              es: "Usa «als» (nunca «wenn») para un hecho puntual en el pasado. «ziehen» (mudarse) tiene el pretérito irregular «zog».",
              nl: "Gebruik 'als' (het Nederlandse 'toen') voor een eenmalige gebeurtenis in het verleden; 'ziehen' (verhuizen) wordt 'zog'."
            }
          },
          {
            para: 1,
            text: "Auf Online-Portalen wie WG-Gesucht bekommen beliebte Zimmer oft innerhalb weniger Stunden über hundert Nachrichten.",
            trans: {
              "zh-TW": "在像是 WG-Gesucht 這樣的租屋平台上，熱門房間往往在短短幾小時內就會收到超過一百封訊息。",
              en: "On online portals like WG-Gesucht, popular rooms often receive over a hundred messages within a few hours.",
              es: "En portales como WG-Gesucht, las habitaciones populares suelen recibir más de cien mensajes en pocas horas.",
              nl: "Op websites zoals WG-Gesucht krijgen populaire kamers vaak binnen enkele uren meer dan honderd berichten."
            },
            chunks: [
              {
                src: "innerhalb weniger Stunden",
                meaning: {
                  "zh-TW": "在短短幾小時內（innerhalb + 屬格）",
                  en: "within a few hours (innerhalb + genitive)",
                  es: "en pocas horas (innerhalb + genitivo)",
                  nl: "binnen enkele uren (innerhalb + genitief)"
                }
              },
              {
                src: "über hundert Nachrichten",
                meaning: {
                  "zh-TW": "超過一百則訊息",
                  en: "over a hundred messages",
                  es: "más de cien mensajes",
                  nl: "meer dan honderd berichten"
                }
              }
            ],
            note: {
              "zh-TW": "介系詞「innerhalb」（在……之內）搭配第二格（屬格），「wenige Stunden」因此變為「weniger Stunden」。",
              en: "Preposition 'innerhalb' (within) governs the genitive case: 'wenige Stunden' → 'weniger Stunden'.",
              es: "La preposición «innerhalb» (dentro de) rige genitivo: «wenige Stunden» → «weniger Stunden».",
              nl: "Het voorzetsel 'innerhalb' (binnen) krijgt de genitief: 'wenige Stunden' wordt 'weniger Stunden'."
            }
          },
          {
            para: 1,
            text: "Deshalb schrieb ich keine kurzen Standardtexte, sondern stellte mich persönlich vor und ging auf die Anzeige ein.",
            trans: {
              "zh-TW": "因此我沒有寄簡短的罐頭訊息，而是真誠地自我介紹，並且針對租屋貼文的內容一一回應。",
              en: "Therefore I didn’t write short generic templates, but instead introduced myself personally and responded to details in the listing.",
              es: "Por eso no escribí textos genéricos cortos, sino que me presenté personalmente y respondí a los detalles del anuncio.",
              nl: "Daarom schreef ik geen korte standaardteksten, maar stelde ik me persoonlijk voor en ging ik op de advertentie in."
            },
            chunks: [
              {
                src: "nicht/keine ..., sondern ...",
                meaning: {
                  "zh-TW": "不是……，而是……（強對比結構）",
                  en: "not ..., but rather ... (strong correction)",
                  es: "no ..., sino ... (contraste directo)",
                  nl: "geen ..., maar juist ... (sterk contrast)"
                }
              },
              {
                src: "ging auf die Anzeige ein",
                meaning: {
                  "zh-TW": "針對貼文內容回應（eingehen auf + 受格）",
                  en: "addressed / responded to the ad (eingehen auf)",
                  es: "respondí a los detalles del anuncio (eingehen auf)",
                  nl: "ging in op de advertentie (eingehen auf)"
                }
              }
            ],
            note: {
              "zh-TW": "否定前項並修正為後項時，德語必須用「sondern」（而不是 aber）：「keine Standardtexte, sondern stellte mich persönlich vor」。",
              en: "After a negation that corrects an idea ('not A, but B'), German requires 'sondern' rather than 'aber'.",
              es: "Tras una negación que corrige una idea («no A, sino B»), el alemán exige «sondern» en lugar de «aber».",
              nl: "Na een ontkenning met tegenstelling ('geen A, maar B') gebruikt het Duits 'sondern' in plaats van 'aber'."
            }
          },
          {
            para: 2,
            text: "Nach zwei Wochen wurde ich endlich zu einem WG-Casting in einer Altbauwohnung in Neukölln eingeladen.",
            trans: {
              "zh-TW": "過了兩週後，我終於受邀前往新克爾恩區一間老建築公寓參加室友面試（WG-Casting）。",
              en: "After two weeks I was finally invited to a flat-share interview (WG-Casting) in a classic pre-war apartment in Neukölln.",
              es: "Tras dos semanas, por fin me invitaron a un WG-Casting en un piso antiguo (Altbau) en Neukölln.",
              nl: "Na twee weken werd ik eindelijk uitgenodigd voor een WG-Casting (hospiteeravond) in een oudbouwwoning in Neukölln."
            },
            chunks: [
              {
                src: "wurde ich ... eingeladen",
                meaning: {
                  "zh-TW": "我被邀請了（過去被動式：wurde + 過去分詞）",
                  en: "I was invited (past passive: wurde + Partizip II)",
                  es: "fui invitado (pasiva en pasado: wurde + participio)",
                  nl: "werd ik uitgenodigd (verleden tijd passief: wurde + voltooid deelwoord)"
                }
              },
              {
                src: "in einer Altbauwohnung",
                meaning: {
                  "zh-TW": "在一間歐式老建築公寓裡（挑高天花板、木地板）",
                  en: "in a historic pre-war apartment (Altbau)",
                  es: "en un piso de edificio antiguo (Altbau)",
                  nl: "in een karakteristieke oudbouwwoning (Altbau)"
                }
              }
            ],
            note: {
              "zh-TW": "「WG-Casting」是德國合租文化的核心：現任室友會邀請候選人到家裡聊天，看看彼此生活習慣和個性合不合得來。",
              en: "A 'WG-Casting' is Germany's flatmate interview—current tenants chat with applicants over tea or beer to see if their lifestyles click.",
              es: "El «WG-Casting» es la entrevista con los compañeros de piso actuales para comprobar si encajáis en el día a día.",
              nl: "Een 'WG-Casting' is de Duitse variant van hospiteren: de huisgenoten kijken of er een persoonlijke klik is."
            }
          },
          {
            para: 2,
            text: "Bei einer Tasse Tee in der Küche sprachen wir über unseren Alltag, Musikgeschmack und den gemeinsamen Putzplan.",
            trans: {
              "zh-TW": "在廚房喝著一杯茶時，我們聊起了各自的日常生活、音樂品味，以及共同的打掃輪值表。",
              en: "Over a cup of tea in the kitchen we talked about our daily routines, taste in music, and the shared cleaning schedule.",
              es: "Con una taza de té en la cocina hablamos de nuestra rutina diaria, gustos musicales y el horario común de limpieza.",
              nl: "Met een kop thee in de keuken spraken we over ons dagelijks leven, muzieksmaak en het gezamenlijke schoonmaakrooster."
            },
            chunks: [
              {
                src: "Bei einer Tasse Tee",
                meaning: {
                  "zh-TW": "一邊喝著茶（bei + 與格表伴隨情境）",
                  en: "Over a cup of tea (bei + dative)",
                  es: "Con / tomando una taza de té (bei + dativo)",
                  nl: "Bij een kop thee (bei + datief)"
                }
              },
              {
                src: "den gemeinsamen Putzplan",
                meaning: {
                  "zh-TW": "共同的打掃輪值表（der Putzplan）",
                  en: "the shared cleaning rota (der Putzplan)",
                  es: "el calendario de limpieza compartido (der Putzplan)",
                  nl: "het gezamenlijke schoonmaakrooster (der Putzplan)"
                }
              }
            ],
            note: {
              "zh-TW": "「der Putzplan」（打掃輪值表）幾乎是每個德國 WG 必聊的話題，用來明確分配每週誰負責清潔廚房、浴室和走廊。",
              en: "'der Putzplan' (cleaning schedule) is a staple of German WG life—expect it to come up in almost every casting!",
              es: "«der Putzplan» (plan de limpieza) es un clásico absoluto de las WGs alemanas; casi siempre sale en la entrevista.",
              nl: "'der Putzplan' (schoonmaakrooster) is een vast onderdeel van het Duitse WG-leven en komt bij bijna elke casting ter sprake."
            }
          },
          {
            para: 2,
            text: "Die Stimmung war so entspannt, dass wir fast eine ganze Stunde miteinander plauderten.",
            trans: {
              "zh-TW": "氣氛輕鬆到我們不知不覺就聊了將近整整一個小時。",
              en: "The atmosphere was so relaxed that we chatted with one another for almost a whole hour.",
              es: "El ambiente era tan relajado que estuvimos charlando entre nosotros casi una hora entera.",
              nl: "De sfeer was zo ontspannen dat we bijna een heel uur met elkaar kletsten."
            },
            chunks: [
              {
                src: "so entspannt, dass ...",
                meaning: {
                  "zh-TW": "如此輕鬆，以至於……（so ..., dass 結果子句）",
                  en: "so relaxed that ... (result clause)",
                  es: "tan relajado que ... (oración consecutiva)",
                  nl: "zo ontspannen dat ... (gevolgzin)"
                }
              },
              {
                src: "miteinander plauderten",
                meaning: {
                  "zh-TW": "彼此輕鬆閒聊",
                  en: "chatted with each other",
                  es: "charlamos entre nosotros",
                  nl: "met elkaar kletsten"
                }
              }
            ],
            note: {
              "zh-TW": "「so + 形容詞, dass ...」是非常實用的 B1 結果子句句型，能讓敘述更有層次感。",
              en: "'so + adjective, dass ...' is a versatile B1 result-clause pattern that makes storytelling flow naturally.",
              es: "«so + adjetivo, dass ...» es una estructura consecutiva clave de B1 que da naturalidad al relato.",
              nl: "'so + bijvoeglijk naamwoord, dass ...' is een handige B1-structuur voor gevolgzinnen."
            }
          },
          {
            para: 3,
            text: "Danach klärten wir die wichtigsten Formalitäten, vor allem den Unterschied zwischen Kaltmiete und Warmmiete.",
            trans: {
              "zh-TW": "接著我們確認了最重要的正式細節，尤其是冷租（Kaltmiete）和暖租（Warmmiete）的差別。",
              en: "Afterwards we clarified the key practicalities, especially the difference between base rent (Kaltmiete) and total rent (Warmmiete).",
              es: "Después aclaramos los trámites más importantes, sobre todo la diferencia entre alquiler frío (Kaltmiete) y caliente (Warmmiete).",
              nl: "Daarna bespraken we de belangrijkste praktische zaken, vooral het verschil tussen Kaltmiete en Warmmiete."
            },
            chunks: [
              {
                src: "klärten wir die wichtigsten Formalitäten",
                meaning: {
                  "zh-TW": "我們釐清了最重要的正式手續／細節",
                  en: "we clarified the most important formalities",
                  es: "aclaramos las formalidades más importantes",
                  nl: "bespraken/helderden we de belangrijkste formaliteiten op"
                }
              },
              {
                src: "Kaltmiete und Warmmiete",
                meaning: {
                  "zh-TW": "冷租（純房租）與暖租（含暖氣及雜費）",
                  en: "base rent vs. rent including heating & utilities",
                  es: "alquiler base frente a alquiler con calefacción y gastos",
                  nl: "kale huur en huur inclusief stook- en servicekosten"
                }
              }
            ],
            note: {
              "zh-TW": "德國租屋必懂：「Kaltmiete」是不含水電暖氣的純房租；「Warmmiete」則包含暖氣與大樓管理雜費（Nebenkosten），但網路和電費有時需另計！",
              en: "'Kaltmiete' is base rent only; 'Warmmiete' adds heating and building utilities (Nebenkosten)—still double-check if electricity and Wi-Fi are included!",
              es: "«Kaltmiete» es el alquiler base; «Warmmiete» suma calefacción y gastos comunes (Nebenkosten). ¡Comprueba aparte luz e internet!",
              nl: "'Kaltmiete' is kale huur; 'Warmmiete' is inclusief verwarming en servicekosten (Nebenkosten). Check altijd apart of stroom en wifi erbij zitten!"
            }
          },
          {
            para: 3,
            text: "In der Warmmiete waren Heizung, Strom und WLAN enthalten, und die Kaution betrug zwei Monatsmieten.",
            trans: {
              "zh-TW": "暖租裡已經包含暖氣、電費和無線網路，而押金是兩個月的房租。",
              en: "Heating, electricity, and Wi-Fi were included in the Warmmiete, and the security deposit came to two months’ rent.",
              es: "En la Warmmiete estaban incluidos la calefacción, la electricidad y el wifi, y la fianza equivalía a dos meses de alquiler.",
              nl: "In de Warmmiete zaten verwarming, stroom en wifi inbegrepen, en de borg (Kaution) bedroeg twee maanden huur."
            },
            chunks: [
              {
                src: "waren ... enthalten",
                meaning: {
                  "zh-TW": "包含在內",
                  en: "were included",
                  es: "estaban incluidos",
                  nl: "zaten inbegrepen"
                }
              },
              {
                src: "die Kaution betrug zwei Monatsmieten",
                meaning: {
                  "zh-TW": "押金為兩個月房租（betragen = 總計達……）",
                  en: "the deposit amounted to two months’ rent (betragen)",
                  es: "la fianza ascendía a dos mensualidades (betragen)",
                  nl: "de borg bedroeg twee maanden huur (betragen)"
                }
              }
            ],
            note: {
              "zh-TW": "「betragen」（過去式 betrug）是合約和正式德語中表示「金額為……」的高級動詞，常與 Kaution（押金）和 Miete（房租）搭配。",
              en: "'betragen' (past: 'betrug') is the formal verb for 'to amount to'—very common in German rental contracts.",
              es: "«betragen» (pretérito «betrug») es el verbo formal para «ascender a», muy habitual en contratos de alquiler.",
              nl: "'betragen' (verleden tijd: 'betrug') is net als het Nederlandse 'bedragen' het officiële woord voor bedragen in contracten."
            }
          },
          {
            para: 3,
            text: "Am allerwichtigsten war mir jedoch die Frage, ob eine offizielle Anmeldung beim Bürgeramt möglich ist.",
            trans: {
              "zh-TW": "不過對我來說最最關鍵的問題，是這間房能否在市民局（Bürgeramt）辦理正式戶籍登記（Anmeldung）。",
              en: "Most important of all to me, however, was the question of whether an official registration (Anmeldung) at the Bürgeramt is possible.",
              es: "Sin embargo, lo más importante para mí era saber si es posible el empadronamiento oficial (Anmeldung) en el Bürgeramt.",
              nl: "Het allerbelangrijkste voor mij was echter de vraag of een officiële inschrijving (Anmeldung) bij het Bürgeramt mogelijk is."
            },
            chunks: [
              {
                src: "Am allerwichtigsten",
                meaning: {
                  "zh-TW": "最最關鍵的（強化最高級 aller-）",
                  en: "Most important of all (intensified superlative)",
                  es: "Lo más importante de todo (superlativo reforzado)",
                  nl: "Het allerbelangrijkste (versterkte overtreffende trap)"
                }
              },
              {
                src: "eine offizielle Anmeldung beim Bürgeramt",
                meaning: {
                  "zh-TW": "在市民局辦理正式入籍／地址登記",
                  en: "an official address registration at the citizens’ office",
                  es: "un empadronamiento oficial en la oficina ciudadana",
                  nl: "een officiële inschrijving bij de gemeente (Bürgeramt)"
                }
              }
            ],
            note: {
              "zh-TW": "在德國打工度假沒有「Anmeldung」（入籍登記）就無法取得稅號（Steuer-ID）與銀行開戶！找 WG 時千萬別租不能做 Anmeldung 的非法二房東轉租。",
              en: "Without 'Anmeldung' you cannot receive your German Tax ID (Steuer-ID) or open many bank accounts—always verify it is allowed before signing!",
              es: "Sin «Anmeldung» no puedes obtener tu número fiscal (Steuer-ID) ni abrir muchas cuentas bancarias: ¡confírmalo siempre antes de firmar!",
              nl: "Zonder 'Anmeldung' krijg je geen Duits belastingnummer (Steuer-ID) en kun je vaak geen bankrekening openen—controleer dit altijd vooraf!"
            }
          },
          {
            para: 4,
            text: "Schon am nächsten Abend erhielt ich die erlösende Nachricht: „Wenn du möchtest, ist das Zimmer deins!“",
            trans: {
              "zh-TW": "就在隔天晚上，我收到了令人鬆一口氣的好消息：「如果你願意的話，這間房就是你的了！」",
              en: "Already the very next evening I received the relieving message: 'If you want it, the room is yours!'",
              es: "Ya la noche siguiente recibí el esperado mensaje: «Si quieres, ¡la habitación es tuya!».",
              nl: "Al de volgende avond ontving ik het verlossende bericht: 'Als je wilt, is de kamer van jou!'"
            },
            chunks: [
              {
                src: "die erlösende Nachricht",
                meaning: {
                  "zh-TW": "令人如釋重負的好消息",
                  en: "the relieving / long-awaited message",
                  es: "el mensaje liberador / tan esperado",
                  nl: "het verlossende bericht"
                }
              },
              {
                src: "ist das Zimmer deins",
                meaning: {
                  "zh-TW": "這間房就是你的了（所有格代名詞）",
                  en: "the room is yours (possessive pronoun)",
                  es: "la habitación es tuya (pronombre posesivo)",
                  nl: "is de kamer van jou (bezittelijk voornaamwoord)"
                }
              }
            ],
            note: {
              "zh-TW": "「das Zimmer」是中性名詞，獨立使用的所有格代名詞因此為「deins」（你的），就像「meins」（我的）。",
              en: "Because 'das Zimmer' is neuter, the standalone possessive pronoun is 'deins' (yours), parallel to 'meins' (mine).",
              es: "Como «das Zimmer» es neutro, el pronombre posesivo independiente es «deins» (tuya), igual que «meins» (mía).",
              nl: "Omdat 'das Zimmer' onzijdig is, wordt het zelfstandig bezittelijk voornaamwoord 'deins' (van jou)."
            }
          },
          {
            para: 4,
            text: "Gleich bei der Schlüsselübergabe unterschrieb die Vermieterin meine Wohnungsgeberbestätigung für den Termin beim Amt.",
            trans: {
              "zh-TW": "就在交鑰匙的當下，房東太太就幫我簽好了去市民局預約要用的「房東入住證明」（Wohnungsgeberbestätigung）。",
              en: "Right at the key handover, the landlady signed my landlord confirmation (Wohnungsgeberbestätigung) for my appointment at the office.",
              es: "Justo en la entrega de llaves, la casera firmó mi certificado de alojamiento (Wohnungsgeberbestätigung) para la cita en el registro.",
              nl: "Direct bij de sleuteloverdracht ondertekende de verhuurster mijn verhuurdersverklaring (Wohnungsgeberbestätigung) voor de afspraak bij de gemeente."
            },
            chunks: [
              {
                src: "bei der Schlüsselübergabe",
                meaning: {
                  "zh-TW": "在交鑰匙時（die Schlüsselübergabe）",
                  en: "at the key handover",
                  es: "en la entrega de llaves",
                  nl: "bij de sleuteloverdracht"
                }
              },
              {
                src: "Wohnungsgeberbestätigung",
                meaning: {
                  "zh-TW": "房東入住證明（辦理 Anmeldung 的必備文件）",
                  en: "landlord’s confirmation of residence",
                  es: "certificado del arrendador para empadronarse",
                  nl: "verhuurdersverklaring voor inschrijving"
                }
              }
            ],
            note: {
              "zh-TW": "別被超長德語複合字嚇到！拆開來看：「Wohnungs-geber-bestätigung」= 房屋 + 提供者 + 確認書，也就是辦戶籍登記必帶的房東證明。",
              en: "Don't fear long German compounds! Break it down: Wohnung (flat) + Geber (provider/landlord) + Bestätigung (confirmation).",
              es: "No temas las palabras compuestas: Wohnung (vivienda) + Geber (quien la cede) + Bestätigung (confirmación).",
              nl: "Breek lange Duitse samenstellingen op: Wohnung (woning) + Geber (verstrekker) + Bestätigung (bevestiging)."
            }
          },
          {
            para: 4,
            text: "Obwohl die Suche anfangs anstrengend war, fühle ich mich in meiner neuen WG endlich richtig angekommen.",
            trans: {
              "zh-TW": "雖然一開始找房非常折騰，但在我的新合租公寓裡，我終於真心覺得自己在德國安頓下來了。",
              en: "Although the search was exhausting at first, in my new flat-share I finally feel truly settled.",
              es: "Aunque al principio la búsqueda fue agotadora, en mi nuevo piso compartido por fin me siento verdaderamente asentado.",
              nl: "Hoewel de zoektocht in het begin vermoeiend was, voel ik me in mijn nieuwe WG eindelijk echt thuis en geland."
            },
            chunks: [
              {
                src: "Obwohl die Suche anfangs anstrengend war",
                meaning: {
                  "zh-TW": "雖然找房一開始很累人（obwohl 讓步子句）",
                  en: "Although the search was exhausting at first",
                  es: "Aunque la búsqueda fue agotadora al principio",
                  nl: "Hoewel de zoektocht eerst vermoeiend was"
                }
              },
              {
                src: "fühle ich mich ... richtig angekommen",
                meaning: {
                  "zh-TW": "我覺得自己真正安頓下來了",
                  en: "I feel truly settled / arrived",
                  es: "me siento verdaderamente asentado",
                  nl: "voel ik me echt geland / aangekomen"
                }
              }
            ],
            note: {
              "zh-TW": "「angekommen sein / sich angekommen fühlen」在德語中不只是抵達某地，更指心理上真正融入、安頓下來的歸屬感。",
              en: "'sich angekommen fühlen' goes beyond physical arrival—it expresses that deep emotional sense of finally belonging in a new city.",
              es: "«sich angekommen fühlen» va más allá de llegar físicamente: expresa el sentimiento de pertenencia y estabilidad en una nueva ciudad.",
              nl: "'sich angekommen fühlen' betekent meer dan alleen fysiek aankomen: het drukt uit dat je je echt gesetteld voelt."
            }
          }
        ],
        cloze: {
          parts: [
            "",
            " ich mit meinem Visum nach Berlin zog, merkte ich, wie schwierig die Wohnungssuche ist. Ich schrieb keine kurzen Standardtexte, ",
            " stellte mich persönlich vor.\n\nNach zwei Wochen ",
            " ich zu einem WG-Casting eingeladen. Die Stimmung war ",
            " entspannt, dass wir fast eine Stunde plauderten.\n\nDanach klärten wir den Unterschied zwischen Kaltmiete und ",
            ". Am wichtigsten war mir die Frage, ",
            " eine Anmeldung beim Bürgeramt möglich ist.\n\nBei der Schlüsselübergabe unterschrieb die Vermieterin meine Wohnungsgeberbestätigung. ",
            " die Suche anstrengend war, fühle ich ",
            " endlich angekommen."
          ],
          blanks: [
            {
              answer: "Als",
              options: ["Wenn", "Als", "Wann", "Weil"],
              explain: {
                "zh-TW": "描述過去單次發生的「當……時」，一律使用「Als」。",
                en: "A single completed event in the past always takes 'Als' (not 'Wenn').",
                es: "Un hecho único en el pasado exige siempre «Als» (no «Wenn»).",
                nl: "Een eenmalige gebeurtenis in het verleden krijgt altijd 'Als' (toen)."
              }
            },
            {
              answer: "sondern",
              options: ["aber", "denn", "sondern", "oder"],
              explain: {
                "zh-TW": "「不是 A，而是 B」的修正對比必須用「sondern」。",
                en: "Correcting a negative ('not A, but rather B') requires 'sondern'.",
                es: "Tras negación con corrección («no A, sino B») se usa «sondern».",
                nl: "Na een ontkenning met tegenstelling gebruik je 'sondern'."
              }
            },
            {
              answer: "wurde",
              options: ["war", "hatte", "bin", "wurde"],
              explain: {
                "zh-TW": "過去式動態被動（被邀請）由「wurde + eingeladen」構成。",
                en: "Past-tense action passive ('was invited') uses 'wurde + Partizip II'.",
                es: "La voz pasiva de proceso en pasado («fui invitado») usa «wurde + participio».",
                nl: "De verleden tijd van de lijdende vorm gebruikt 'wurde + voltooid deelwoord'."
              }
            },
            {
              answer: "so",
              options: ["so", "wie", "als", "zu"],
              explain: {
                "zh-TW": "結果子句結構為「so + 形容詞, dass ...」。",
                en: "Result clauses follow the pair 'so + adjective, dass ...'.",
                es: "Las oraciones consecutivas siguen el par «so + adjetivo, dass ...».",
                nl: "Gevolgzinnen gebruiken de vaste combinatie 'so ..., dass ...'."
              }
            },
            {
              answer: "Warmmiete",
              options: ["Kaution", "Warmmiete", "Anzeige", "Küche"],
              explain: {
                "zh-TW": "與「Kaltmiete」（冷租）相對的是含暖氣與雜費的「Warmmiete」（暖租）。",
                en: "'Warmmiete' (rent with heating/utilities) is the counterpart to 'Kaltmiete'.",
                es: "«Warmmiete» (alquiler con gastos) es la contraparte de «Kaltmiete».",
                nl: "'Warmmiete' is de tegenhanger van 'Kaltmiete'."
              }
            },
            {
              answer: "ob",
              options: ["dass", "weil", "ob", "damit"],
              explain: {
                "zh-TW": "「die Frage, ob ...」表示「是否……的問題」。",
                en: "'die Frage, ob ...' means 'the question whether ...'.",
                es: "«die Frage, ob ...» significa «la cuestión de si ...».",
                nl: "'die Frage, ob ...' betekent 'de vraag of ...'."
              }
            },
            {
              answer: "Obwohl",
              options: ["Weil", "Obwohl", "Damit", "Deshalb"],
              explain: {
                "zh-TW": "「雖然……但是……」的讓步子句使用「Obwohl」。",
                en: "'Obwohl' introduces a concession ('Although the search was exhausting...').",
                es: "«Obwohl» introduce una concesión («Aunque la búsqueda fue agotadora...»).",
                nl: "'Obwohl' betekent 'hoewel' en leidt een toegevende bijzin in."
              }
            },
            {
              answer: "mich",
              options: ["mir", "ich", "mein", "mich"],
              explain: {
                "zh-TW": "反身動詞「sich fühlen」搭配受格反身代名詞，第一人稱是「mich」。",
                en: "Reflexive verb 'sich fühlen' takes the accusative reflexive pronoun: 'mich'.",
                es: "El verbo reflexivo «sich fühlen» lleva pronombre reflexivo en acusativo: «mich».",
                nl: "Het wederkerende werkwoord 'sich fühlen' krijgt in de accusatief 'mich'."
              }
            }
          ]
        },
        comprehension: [
          {
            prompt: {
              "zh-TW": "主角如何讓自己的租屋訊息在眾多競爭者中脫穎而出？",
              en: "How did the narrator make their room inquiry stand out among over a hundred messages?",
              es: "¿Cómo logró el narrador que su mensaje destacara entre más de cien solicitudes?",
              nl: "Hoe liet de verteller zijn bericht opvallen tussen meer dan honderd reacties?"
            },
            options: [
              {
                "zh-TW": "主動提出多付兩倍押金",
                en: "By offering to pay double the deposit",
                es: "Ofreciendo pagar el doble de fianza",
                nl: "Door dubbele borg aan te bieden"
              },
              {
                "zh-TW": "不寫罐頭訊息，而是真誠自我介紹並針對貼文細節回應",
                en: "By avoiding generic templates, introducing themselves personally, and responding to the listing",
                es: "Evitando textos genéricos, presentándose personalmente y respondiendo a los detalles del anuncio",
                nl: "Door geen standaardtekst te sturen, zich persoonlijk voor te stellen en op de advertentie in te gaan"
              },
              {
                "zh-TW": "直接去敲門要求看房",
                en: "By knocking on the door unannounced",
                es: "Llamando a la puerta sin avisar",
                nl: "Door onaangekondigd aan te bellen"
              },
              {
                "zh-TW": "請房仲公司代為簽約",
                en: "By hiring a luxury real estate agent",
                es: "Contratando una agencia inmobiliaria de lujo",
                nl: "Door een makelaar in te schakelen"
              }
            ],
            answer: 1,
            evidence: "Deshalb schrieb ich keine kurzen Standardtexte, sondern stellte mich persönlich vor und ging auf die Anzeige ein.",
            explain: {
              "zh-TW": "第一段最後一句說明主角避免罐頭訊息，用心寫個人介紹並回應貼文內容。",
              en: "Paragraph 1 explains they skipped generic templates, introduced themselves personally, and addressed the listing.",
              es: "El párrafo 1 señala que evitó textos genéricos y respondió a los detalles del anuncio.",
              nl: "Alinea 1 zegt dat hij geen standaardteksten schreef, maar zich persoonlijk voorstelde en inging op de advertentie."
            }
          },
          {
            prompt: {
              "zh-TW": "在 Neukölln 的 WG-Casting 中，大家喝茶時聊了什麼？",
              en: "What did they talk about over tea during the WG-Casting in Neukölln?",
              es: "¿De qué hablaron mientras tomaban té durante el WG-Casting en Neukölln?",
              nl: "Waarover spraken ze tijdens de WG-Casting in Neukölln bij een kop thee?"
            },
            options: [
              {
                "zh-TW": "日常生活、音樂品味以及共同的打掃輪值表",
                en: "Daily routines, taste in music, and the shared cleaning schedule",
                es: "Rutina diaria, gustos musicales y el horario común de limpieza",
                nl: "Dagelijks leven, muzieksmaak en het gezamenlijke schoonmaakrooster"
              },
              {
                "zh-TW": "德國歷史與政治選舉",
                en: "German history and political elections",
                es: "Historia alemana y elecciones políticas",
                nl: "Duitse geschiedenis en verkiezingen"
              },
              {
                "zh-TW": "銀行貸款與買房投資",
                en: "Bank loans and real estate investment",
                es: "Préstamos bancarios e inversión inmobiliaria",
                nl: "Bankleningen en vastgoedinvesteringen"
              },
              {
                "zh-TW": "如何重新粉刷整棟建築的外牆",
                en: "How to repaint the whole building’s exterior",
                es: "Cómo repintar toda la fachada del edificio",
                nl: "Hoe ze de hele gevel opnieuw konden schilderen"
              }
            ],
            answer: 0,
            evidence: "Bei einer Tasse Tee in der Küche sprachen wir über unseren Alltag, Musikgeschmack und den gemeinsamen Putzplan.",
            explain: {
              "zh-TW": "第二段列出他們聊了日常生活（Alltag）、音樂品味（Musikgeschmack）與打掃輪值表（Putzplan）。",
              en: "Paragraph 2 mentions daily life, music taste, and the shared cleaning rota ('Putzplan').",
              es: "El párrafo 2 menciona la rutina diaria, los gustos musicales y el «Putzplan».",
              nl: "Alinea 2 noemt het dagelijks leven, muzieksmaak en het schoonmaakrooster ('Putzplan')."
            }
          },
          {
            prompt: {
              "zh-TW": "這間 WG 的「Warmmiete」（暖租）包含哪些費用？",
              en: "What is included in this WG’s Warmmiete?",
              es: "¿Qué gastos están incluidos en la Warmmiete de esta WG?",
              nl: "Wat zit er inbegrepen bij de Warmmiete van deze WG?"
            },
            options: [
              {
                "zh-TW": "只包含純房租，其他全部另算",
                en: "Only base rent; everything else is extra",
                es: "Solo el alquiler base; todo lo demás va aparte",
                nl: "Alleen de kale huur; de rest komt er los bij"
              },
              {
                "zh-TW": "只包含暖氣，不含電費與網路",
                en: "Only heating, excluding electricity and Wi-Fi",
                es: "Solo calefacción, sin luz ni wifi",
                nl: "Alleen verwarming, zonder stroom en wifi"
              },
              {
                "zh-TW": "包含暖氣、電費與無線網路（WLAN）",
                en: "Heating, electricity, and Wi-Fi",
                es: "Calefacción, electricidad y wifi",
                nl: "Verwarming, stroom en wifi (WLAN)"
              },
              {
                "zh-TW": "包含三餐伙食與每週洗衣服務",
                en: "Daily meals and weekly laundry service",
                es: "Comidas diarias y servicio semanal de lavandería",
                nl: "Dagelijkse maaltijden en wekelijkse wasservice"
              }
            ],
            answer: 2,
            evidence: "In der Warmmiete waren Heizung, Strom und WLAN enthalten, und die Kaution betrug zwei Monatsmieten.",
            explain: {
              "zh-TW": "第三段明確說明暖租內含 Heizung（暖氣）、Strom（電費）和 WLAN（無線網路）。",
              en: "Paragraph 3 specifies that heating, electricity, and Wi-Fi were included in the Warmmiete.",
              es: "El párrafo 3 especifica que calefacción, electricidad y wifi estaban incluidos.",
              nl: "Alinea 3 vermeldt dat verwarming, stroom en wifi bij de Warmmiete waren inbegrepen."
            }
          },
          {
            prompt: {
              "zh-TW": "對主角而言，整個租屋條件中最關鍵的一點是什麼？",
              en: "What was the single most important requirement for the narrator?",
              es: "¿Cuál era el requisito más importante de todos para el narrador?",
              nl: "Wat was voor de verteller de allerbelangrijkste voorwaarde?"
            },
            options: [
              {
                "zh-TW": "房間必須面向南方且有陽台",
                en: "Having a south-facing room with a balcony",
                es: "Tener una habitación orientada al sur con balcón",
                nl: "Een kamer op het zuiden met een balkon"
              },
              {
                "zh-TW": "大樓裡必須設有電梯和健身房",
                en: "Having an elevator and gym in the building",
                es: "Que el edificio tuviera ascensor y gimnasio",
                nl: "Een lift en sportschool in het gebouw"
              },
              {
                "zh-TW": "押金必須低於一百歐元",
                en: "A deposit under 100 euros",
                es: "Una fianza inferior a 100 euros",
                nl: "Een borg onder de 100 euro"
              },
              {
                "zh-TW": "能否在市民局（Bürgeramt）辦理正式入籍登記（Anmeldung）",
                en: "Whether official address registration (Anmeldung) at the Bürgeramt is possible",
                es: "Si es posible el empadronamiento oficial (Anmeldung) en el Bürgeramt",
                nl: "Of een officiële inschrijving (Anmeldung) bij het Bürgeramt mogelijk is"
              }
            ],
            answer: 3,
            evidence: "Am allerwichtigsten war mir jedoch die Frage, ob eine offizielle Anmeldung beim Bürgeramt möglich ist.",
            explain: {
              "zh-TW": "第三段最後一句強調「Am allerwichtigsten」（最最關鍵的）就是能否辦理正式 Anmeldung。",
              en: "Paragraph 3 emphasizes that official Anmeldung at the Bürgeramt was 'am allerwichtigsten' (most important of all).",
              es: "El párrafo 3 destaca que el empadronamiento oficial era «am allerwichtigsten» (lo más importante de todo).",
              nl: "Alinea 3 benadrukt dat de officiële Anmeldung het allerbelangrijkst was."
            }
          },
          {
            prompt: {
              "zh-TW": "房東太太在交鑰匙（Schlüsselübergabe）時幫主角做了什麼？",
              en: "What did the landlady do for the narrator at the key handover?",
              es: "¿Qué hizo la casera por el narrador en la entrega de llaves?",
              nl: "Wat deed de verhuurster voor de verteller bij de sleuteloverdracht?"
            },
            options: [
              {
                "zh-TW": "簽署了去市民局辦理登記所需的房東入住證明（Wohnungsgeberbestätigung）",
                en: "Signed the landlord confirmation (Wohnungsgeberbestätigung) needed for the office appointment",
                es: "Firmó el certificado del arrendador (Wohnungsgeberbestätigung) para la cita en el registro",
                nl: "Ondertekende de verhuurdersverklaring (Wohnungsgeberbestätigung) voor de afspraak bij de gemeente"
              },
              {
                "zh-TW": "免除了第一個月的房租",
                en: "Waived the first month’s rent",
                es: "Perdonó el primer mes de alquiler",
                nl: "Schold de eerste maand huur kwijt"
              },
              {
                "zh-TW": "送給主角一台二手腳踏車",
                en: "Gave the narrator a second-hand bicycle",
                es: "Le regaló una bicicleta de segunda mano",
                nl: "Gaf de verteller een tweedehands fiets"
              },
              {
                "zh-TW": "親自開車送主角去市民局排隊",
                en: "Drove the narrator to the Bürgeramt personally",
                es: "Llevó al narrador en coche al Bürgeramt",
                nl: "Reed de verteller zelf met de auto naar het Bürgeramt"
              }
            ],
            answer: 0,
            evidence: "Gleich bei der Schlüsselübergabe unterschrieb die Vermieterin meine Wohnungsgeberbestätigung für den Termin beim Amt.",
            explain: {
              "zh-TW": "第四段說明房東太太立刻在交鑰匙時簽妥了 Wohnungsgeberbestätigung。",
              en: "Paragraph 4 states the landlady signed the Wohnungsgeberbestätigung right at the key handover.",
              es: "El párrafo 4 indica que la casera firmó la Wohnungsgeberbestätigung en la misma entrega de llaves.",
              nl: "Alinea 4 vermeldt dat de verhuurster direct bij de sleuteloverdracht de Wohnungsgeberbestätigung ondertekende."
            }
          },
          {
            prompt: {
              "zh-TW": "這間 WG 的押金（Kaution）是多少？",
              en: "How much was the security deposit (Kaution) for the room?",
              es: "¿A cuánto ascendía la fianza (Kaution) de la habitación?",
              nl: "Hoe hoog was de borg (Kaution) voor de kamer?"
            },
            options: [
              {
                "zh-TW": "不需要任何押金",
                en: "No deposit was required",
                es: "No hacía falta fianza",
                nl: "Er was geen borg nodig"
              },
              {
                "zh-TW": "兩個月的房租",
                en: "Two months’ rent",
                es: "Dos mensualidades de alquiler",
                nl: "Twee maanden huur"
              },
              {
                "zh-TW": "半年的房租",
                en: "Six months’ rent",
                es: "Seis meses de alquiler",
                nl: "Zes maanden huur"
              },
              {
                "zh-TW": "固定五十歐元",
                en: "A flat 50 euros",
                es: "Cincuenta euros fijos",
                nl: "Een vast bedrag van vijftig euro"
              }
            ],
            answer: 1,
            evidence: "und die Kaution betrug zwei Monatsmieten.",
            explain: {
              "zh-TW": "第三段第二句寫明「die Kaution betrug zwei Monatsmieten」（押金為兩個月房租）。",
              en: "Paragraph 3 states 'die Kaution betrug zwei Monatsmieten' (two months' rent).",
              es: "El párrafo 3 indica que la fianza era de «zwei Monatsmieten» (dos meses de alquiler).",
              nl: "Alinea 3 vermeldt dat de borg twee maanden huur ('zwei Monatsmieten') bedroeg."
            }
          }
        ]
      },
      {
        id: "rd_de_b2_feierabend",
        level: "B2",
        icon: "💼",
        nativeTitle: "Feierabend, Direktheit und Arbeitskultur",
        title: {
          "zh-TW": "下班界線、直率溝通與德國職場文化",
          en: "Feierabend, Directness, and German Work Culture",
          es: "Feierabend, franqueza y cultura laboral alemana",
          nl: "Feierabend, directheid en Duitse werkcultuur"
        },
        summary: {
          "zh-TW": "深入理解德國職場最關鍵的三大潛規則：神聖不可侵犯的下班時間（Feierabend）、稱謂禮儀（Sie vs. du），以及不繞彎子的直率回饋（Direktheit）與安靜時段（Ruhezeit）。",
          en: "Decode three pillars of German workplace culture: the sacred boundary of Feierabend, navigating Sie vs. du, direct factual feedback without sugarcoating, and respecting Ruhezeit.",
          es: "Comprende tres pilares de la cultura laboral alemana: el límite sagrado del Feierabend, el trato de Sie frente a du, el feedback directo sin rodeos y el respeto por la Ruhezeit.",
          nl: "Doorgrond drie pijlers van de Duitse werkcultuur: de heilige grens van Feierabend, het gebruik van Sie versus du, zakelijke directheid en het respecteren van de Ruhezeit."
        },
        sentences: [
          {
            para: 1,
            text: "Wer zum ersten Mal in einem deutschen Unternehmen arbeitet, bemerkt sofort, wie streng Beruf und Privatleben voneinander getrennt werden.",
            trans: {
              "zh-TW": "第一次在德國企業工作的人，會立刻注意到職場與私生活被劃分得多麼壁壘分明。",
              en: "Anyone working in a German company for the first time immediately notices how strictly professional and private life are kept separate.",
              es: "Quien trabaja por primera vez en una empresa alemana nota de inmediato lo estrictamente que se separan la vida laboral y la privada.",
              nl: "Wie voor het eerst bij een Duits bedrijf werkt, merkt direct hoe strikt werk en privé van elkaar gescheiden worden."
            },
            chunks: [
              {
                src: "Wer zum ersten Mal ... arbeitet",
                meaning: {
                  "zh-TW": "凡是第一次……工作的人（泛指關係子句 Wer...）",
                  en: "Whoever works for the first time... (generalizing 'Wer')",
                  es: "Quien trabaja por primera vez... (relativo generalizador «Wer»)",
                  nl: "Wie voor het eerst werkt... (algemene betrekkelijke bijzin met 'Wer')"
                }
              },
              {
                src: "voneinander getrennt werden",
                meaning: {
                  "zh-TW": "彼此被分隔開來（現在被動式）",
                  en: "are separated from one another (present passive)",
                  es: "se separan entre sí (pasiva en presente)",
                  nl: "van elkaar gescheiden worden (passief)"
                }
              }
            ],
            note: {
              "zh-TW": "B2 常見的「Wer ..., (der) ...」結構用來表達「凡是……的人」，簡潔又具議論色彩。",
              en: "The generalizing 'Wer ..., (der) ...' construction ('Whoever / Anyone who...') is a hallmark of polished B2 German prose.",
              es: "La construcción «Wer ..., (der) ...» («Quien...») es un recurso muy elegante y típico del alemán B2.",
              nl: "De constructie 'Wer ..., (der) ...' ('Wie...') is kenmerkend voor verzorgd Duits op B2-niveau."
            }
          },
          {
            para: 1,
            text: "Während der Arbeitszeit wird konzentriert und effizient gearbeitet, doch punkt achtzehn Uhr beginnt der heilige Feierabend.",
            trans: {
              "zh-TW": "上班時間裡大家專注而高效率地工作，但一到傍晚六點整，神聖不可侵犯的下班時光（Feierabend）就正式開始。",
              en: "During working hours people work with focus and efficiency, yet at six o’clock sharp the sacred Feierabend begins.",
              es: "Durante la jornada laboral se trabaja con concentración y eficiencia, pero a las seis en punto comienza el sagrado Feierabend.",
              nl: "Tijdens werktijd wordt er geconcentreerd en efficiënt gewerkt, maar stipt om zes uur begint de heilige Feierabend."
            },
            chunks: [
              {
                src: "wird konzentriert und effizient gearbeitet",
                meaning: {
                  "zh-TW": "人們專注且高效率地工作（無人稱被動式）",
                  en: "work is carried out with focus and efficiency (impersonal passive)",
                  es: "se trabaja con concentración y eficiencia (pasiva impersonal)",
                  nl: "wordt er geconcentreerd en efficiënt gewerkt (onpersoonlijk passief)"
                }
              },
              {
                src: "punkt achtzehn Uhr",
                meaning: {
                  "zh-TW": "傍晚六點整／準時十八點",
                  en: "at six o’clock on the dot",
                  es: "a las seis en punto",
                  nl: "stipt om zes uur"
                }
              }
            ],
            note: {
              "zh-TW": "當時間狀語位於句首時，無人稱被動式會省略形式主詞「es」：「Während der Arbeitszeit wird ... gearbeitet」。",
              en: "In an impersonal passive, dummy 'es' disappears whenever another element ('Während der Arbeitszeit') occupies position 1.",
              es: "En la pasiva impersonal, el «es» desaparece cuando otro elemento ocupa la primera posición.",
              nl: "In een onpersoonlijke passieve zin vervalt 'es' zodra een ander zinsdeel vooraan staat (vergelijk Nederlands 'er')."
            }
          },
          {
            para: 1,
            text: "Wer dann noch dienstliche E-Mails beantwortet, gilt keineswegs automatisch als fleißiger, sondern eher als schlecht organisiert.",
            trans: {
              "zh-TW": "如果那時候還在回覆公事電子郵件，絕對不會自動被視為更勤奮，反而常被認為是時間管理不佳。",
              en: "Anyone still answering work emails then is by no means automatically seen as harder-working, but rather as poorly organized.",
              es: "Quien sigue respondiendo correos de trabajo a esa hora no pasa automáticamente por más trabajador, sino más bien por mal organizado.",
              nl: "Wie dan nog zakelijke e-mails beantwoordt, geldt allerminst automatisch als ijveriger, maar eerder als slecht georganiseerd."
            },
            chunks: [
              {
                src: "gilt keineswegs als ...",
                meaning: {
                  "zh-TW": "絕不被視為……（gelten als + 強否定 keineswegs）",
                  en: "is by no means regarded as ... (gelten als)",
                  es: "en absoluto se considera como ... (gelten als)",
                  nl: "geldt allerminst als ... (gelten als)"
                }
              },
              {
                src: "sondern eher als schlecht organisiert",
                meaning: {
                  "zh-TW": "反而更像是組織規劃不佳",
                  en: "but rather as poorly organized",
                  es: "sino más bien como mal organizado",
                  nl: "maar eerder als slecht georganiseerd"
                }
              }
            ],
            note: {
              "zh-TW": "「gelten als」（被視為／被看作）加上「keineswegs」（絕非）是 B2 寫作與閱讀中非常有說服力的表達組合。",
              en: "'gelten als' (to be considered as) paired with 'keineswegs' (by no means) is a sharp B2 way to debunk a stereotype.",
              es: "«gelten als» (ser considerado como) junto a «keineswegs» (en absoluto) es una expresión B2 muy precisa.",
              nl: "'gelten als' (gelden als) met 'keineswegs' (geenszins) is een krachtige B2-combinatie."
            }
          },
          {
            para: 2,
            text: "Auch die Wahl zwischen „Sie“ und „du“ folgt im Berufsalltag ungeschriebenen, aber klaren Regeln.",
            trans: {
              "zh-TW": "就連敬稱「Sie」與平稱「du」之間的選擇，在職場日常中也遵循著不成文卻十分清晰的規矩。",
              en: "Even the choice between formal 'Sie' and informal 'du' follows unwritten yet clear rules in everyday work life.",
              es: "Incluso la elección entre «Sie» y «du» sigue en la vida laboral reglas no escritas pero muy claras.",
              nl: "Ook de keuze tussen 'Sie' en 'du' volgt op de werkvloer ongeschreven maar duidelijke regels."
            },
            chunks: [
              {
                src: "folgt ... ungeschriebenen, aber klaren Regeln",
                meaning: {
                  "zh-TW": "遵循不成文卻明確的規則（folgen + 與格）",
                  en: "follows unwritten yet clear rules (folgen + dative)",
                  es: "sigue reglas no escritas pero claras (folgen + dativo)",
                  nl: "volgt ongeschreven maar duidelijke regels (folgen + datief)"
                }
              }
            ],
            note: {
              "zh-TW": "記得動詞「folgen」永遠支配第三格（與格），所以複數名詞「Regeln」前的形容詞字尾一律為「-en」（ungeschriebenen, klaren Regeln）。",
              en: "Remember 'folgen' always takes the dative case, giving plural adjectives the '-en' ending: 'ungeschriebenen, klaren Regeln'.",
              es: "Recuerda que «folgen» siempre rige dativo, por lo que los adjetivos en plural terminan en «-en».",
              nl: "'folgen' krijgt altijd de datief, waardoor bijvoeglijke naamwoorden in het meervoud op '-en' eindigen."
            }
          },
          {
            para: 2,
            text: "Während man sich in jungen Berliner Start-ups meist sofort duzt, wartet man in traditionelleren Betrieben darauf, dass die ranghöhere Person das Du anbietet.",
            trans: {
              "zh-TW": "雖然在年輕的柏林新創公司裡大家通常一開始就互稱 du，但在較傳統的企業裡，必須等職位或資歷較高的一方主動提議改用 du。",
              en: "While people in young Berlin start-ups usually use 'du' right away, in more traditional firms you wait for the more senior person to offer the 'du'.",
              es: "Mientras que en las jóvenes start-ups berlinesas suelen tutearse de inmediato, en empresas más tradicionales se espera a que la persona de mayor rango ofrezca el «du».",
              nl: "Terwijl men elkaar in jonge Berlijnse start-ups meestal direct tutoyeert (duzt), wacht men in traditionelere bedrijven tot de hogergeplaatste het 'du' aanbiedt."
            },
            chunks: [
              {
                src: "sich ... sofort duzt",
                meaning: {
                  "zh-TW": "立刻互稱 du（sich duzen）",
                  en: "use 'du' with each other right away (sich duzen)",
                  es: "se tutean de inmediato (sich duzen)",
                  nl: "elkaar direct tutoyeren (sich duzen)"
                }
              },
              {
                src: "das Du anbietet",
                meaning: {
                  "zh-TW": "主動提議改用 du 稱呼",
                  en: "offers to switch to informal 'du'",
                  es: "ofrece pasar al tuteo («du»)",
                  nl: "het tutoyeren ('das Du') aanbiedt"
                }
              }
            ],
            note: {
              "zh-TW": "德語有專屬動詞「duzen」（稱呼 du）與「siezen」（稱呼 Sie）。在德國傳統職場，由資深或高階者主動「das Du anbieten」是基本禮節！",
              en: "German has dedicated verbs 'duzen' (use du) and 'siezen' (use Sie). In traditional companies, never initiate 'du' with a senior colleague—wait for them to offer it.",
              es: "El alemán tiene los verbos «duzen» (tutear) y «siezen» (tratar de usted). En empresas clásicas, siempre ofrece el «du» la persona de mayor rango o edad.",
              nl: "Anders dan in Nederland blijft 'siezen' in traditionele Duitse bedrijven heel gebruikelijk; wacht altijd tot de oudere of hogergeplaatste 'das Du anbietet'!"
            }
          },
          {
            para: 2,
            text: "Diese Höflichkeitsdistanz schafft keinen Abstand aus Kälte, sondern markiert professionellen Respekt.",
            trans: {
              "zh-TW": "這種禮貌上的距離並不是出於冷漠，而是代表專業上的尊重。",
              en: "This polite distance does not create aloofness out of coldness, but signals professional respect.",
              es: "Esta distancia cortés no nace de la frialdad, sino que marca un respeto profesional.",
              nl: "Deze beleefde afstand schept geen kilheid, maar markeert professioneel respect."
            },
            chunks: [
              {
                src: "Diese Höflichkeitsdistanz",
                meaning: {
                  "zh-TW": "這種禮貌的距離感",
                  en: "This polite distance",
                  es: "Esta distancia cortés",
                  nl: "Deze beleefde afstand"
                }
              },
              {
                src: "markiert professionellen Respekt",
                meaning: {
                  "zh-TW": "標誌著專業上的尊重",
                  en: "signals professional respect",
                  es: "marca respeto profesional",
                  nl: "markeert professioneel respect"
                }
              }
            ],
            note: {
              "zh-TW": "對從小習慣親切稱呼或荷蘭式「je/jij」文化的人來說，德國的「Sie」剛開始可能顯得疏離，但其實它保護了職場界線與相互尊重。",
              en: "For newcomers from more informal cultures, German 'Sie' can feel chilly at first—yet locals view it as a sign of mutual respect, not coldness.",
              es: "Para quienes vienen de culturas más informales, el «Sie» puede parecer distante al principio, pero en Alemania expresa respeto mutuo.",
              nl: "Voor Nederlanders voelt 'Sie' soms formeel of kil, maar in Duitsland is het juist een teken van wederzijds respect."
            }
          },
          {
            para: 3,
            text: "Ebenso gewöhnungsbedürftig wirkt für viele Neuankömmlinge die berühmte deutsche Direktheit bei Rückmeldungen.",
            trans: {
              "zh-TW": "對許多初來乍到的人來說，同樣需要時間適應的，還有德國人在給予回饋時出了名的直率。",
              en: "Equally taking some getting used to for many newcomers is the famous German directness when giving feedback.",
              es: "Igual de difícil de asimilar al principio para muchos recién llegados resulta la famosa franqueza alemana al dar comentarios.",
              nl: "Net zo wennen voor veel nieuwkomers is de beroemde Duitse directheid bij feedback."
            },
            chunks: [
              {
                src: "gewöhnungsbedürftig",
                meaning: {
                  "zh-TW": "需要時間適應的（超道地 B2 形容詞！）",
                  en: "taking some getting used to",
                  es: "que requiere un tiempo de adaptación",
                  nl: "even wennen / gewenning vergend"
                }
              },
              {
                src: "bei Rückmeldungen",
                meaning: {
                  "zh-TW": "在給予回饋／反饋意見時（die Rückmeldung）",
                  en: "when giving feedback (die Rückmeldung)",
                  es: "al dar retroalimentación / feedback",
                  nl: "bij feedback / terugkoppeling"
                }
              }
            ],
            note: {
              "zh-TW": "「gewöhnungsbedürftig」（需要適應的）是德語母語者超愛的精準形容詞，用於客觀描述文化衝擊或陌生習慣時特別自然。",
              en: "'gewöhnungsbedürftig' (literally 'in need of getting used to') is a wonderfully idiomatic B2 word for describing cultural surprises.",
              es: "«gewöhnungsbedürftig» (literalmente «que necesita acostumbramiento») es un adjetivo B2 muy idiomático para choques culturales.",
              nl: "'gewöhnungsbedürftig' is een heel typisch Duits woord voor iets waar je echt even aan moet wennen."
            }
          },
          {
            para: 3,
            text: "Wenn ein Bericht Fehler enthält, wird dies sachlich und ohne lange Umschweife angesprochen, statt Kritik hinter höflichen Floskeln zu verstecken.",
            trans: {
              "zh-TW": "如果一份報告裡有錯誤，大家會就事論事、不繞彎子地直接提出，而不會把批評藏在客套話背後。",
              en: "When a report contains errors, this is addressed matter-of-factly and without beating around the bush, instead of hiding criticism behind polite platitudes.",
              es: "Si un informe contiene errores, se señala con objetividad y sin rodeos, en lugar de ocultar la crítica tras fórmulas corteses.",
              nl: "Als een rapport fouten bevat, wordt dit zakelijk en zonder omwegen besproken, in plaats van kritiek achter beleefde beleefdheidsfrasen te verbergen."
            },
            chunks: [
              {
                src: "sachlich und ohne lange Umschweife",
                meaning: {
                  "zh-TW": "就事論事且不拐彎抹角",
                  en: "matter-of-factly and without beating around the bush",
                  es: "con objetividad y sin largos rodeos",
                  nl: "zakelijk en zonder lange omwegen"
                }
              },
              {
                src: "statt Kritik ... zu verstecken",
                meaning: {
                  "zh-TW": "而不是把批評藏起來（statt ... zu + 原形）",
                  en: "instead of hiding criticism (statt ... zu + infinitive)",
                  es: "en lugar de ocultar la crítica (statt ... zu + infinitivo)",
                  nl: "in plaats van kritiek te verbergen (statt ... zu + infinitief)"
                }
              }
            ],
            note: {
              "zh-TW": "「statt ... zu + 原形動詞」（而不是做……）是 B2 必備句型；「sachlich」（客觀就事論事的）則是理解德國溝通的核心關鍵字。",
              en: "'statt ... zu + infinitive' (instead of doing...) pairs naturally with 'sachlich' (objective/factual), the cornerstone of German workplace communication.",
              es: "«statt ... zu + infinitivo» (en lugar de...) y «sachlich» (objetivo/centrado en los hechos) son pilares del alemán profesional B2.",
              nl: "'statt ... zu + infinitief' ('in plaats van te') en 'sachlich' (zakelijk) zijn kernbegrippen op B2-niveau."
            }
          },
          {
            para: 3,
            text: "Hätte ich das von Anfang an gewusst, hätte ich die offenen Hinweise meiner Teamleiterin niemals persönlich genommen.",
            trans: {
              "zh-TW": "如果我一開始就知道這一點，我就絕不會把團隊主管的坦率提醒往心裡去了。",
              en: "Had I known that from the very beginning, I would never have taken my team leader’s candid remarks personally.",
              es: "De haberlo sabido desde el principio, jamás me habría tomado como algo personal las observaciones francas de mi jefa de equipo.",
              nl: "Had ik dat vanaf het begin geweten, dan had ik de open opmerkingen van mijn teamleidster nooit persoonlijk opgevat."
            },
            chunks: [
              {
                src: "Hätte ich das ... gewusst",
                meaning: {
                  "zh-TW": "如果我早知道的話（無 wenn 的過去虛擬式倒裝！）",
                  en: "Had I known that (Konjunktiv II Vergangenheit without 'wenn'!)",
                  es: "Si hubiera sabido eso (inversión de Konjunktiv II sin «wenn»)",
                  nl: "Had ik dat geweten (irrealis in het verleden zonder 'wenn')"
                }
              },
              {
                src: "niemals persönlich genommen",
                meaning: {
                  "zh-TW": "絕不會當作針對個人／往心裡去",
                  en: "never taken personally",
                  es: "jamás tomado como algo personal",
                  nl: "nooit persoonlijk opgevat"
                }
              }
            ],
            note: {
              "zh-TW": "省略「wenn」並將虛擬式助動詞「Hätte」放在句首，是極為優雅的 B2 假設句寫法，表達與過去事實相反的領悟！",
              en: "Omitting 'wenn' and fronting 'Hätte' ('Hätte ich ... gewusst, hätte ich ...') is an elegant B2 counterfactual past conditional.",
              es: "Omitir «wenn» y adelantar «Hätte» («Hätte ich ... gewusst») forma un condicional pasado irreal muy elegante de nivel B2.",
              nl: "Zonder 'wenn' met 'Hätte' vooraan werkt precies zoals het Nederlandse 'Had ik dat geweten, dan had ik...'."
            }
          },
          {
            para: 4,
            text: "Dieses Bedürfnis nach Verlässlichkeit zeigt sich übrigens auch nach Feierabend, etwa bei der gesetzlichen Ruhezeit ab 22 Uhr und an Sonntagen.",
            trans: {
              "zh-TW": "順帶一提，這種對可靠秩序的重視在下班後同樣隨處可見，例如晚上十點以後和週日的法定安靜時段（Ruhezeit）。",
              en: "Incidentally, this need for predictability also shows after work, for instance in the statutory quiet hours from 10 p.m. and on Sundays.",
              es: "Por cierto, esta necesidad de fiabilidad también se refleja tras la jornada, por ejemplo en las horas legales de silencio (Ruhezeit) a partir de las 22:00 y los domingos.",
              nl: "Die behoefte aan duidelijkheid en betrouwbaarheid zie je overigens ook na werktijd, bijvoorbeeld bij de wettelijke rusttijden (Ruhezeit) vanaf 22 uur en op zondagen."
            },
            chunks: [
              {
                src: "Dieses Bedürfnis nach Verlässlichkeit",
                meaning: {
                  "zh-TW": "這種對可靠性／明確規範的需求",
                  en: "This need for reliability / predictability",
                  es: "Esta necesidad de fiabilidad",
                  nl: "Deze behoefte aan betrouwbaarheid"
                }
              },
              {
                src: "bei der gesetzlichen Ruhezeit",
                meaning: {
                  "zh-TW": "在法定安靜時段（晚上十點至隔早六點及週日）",
                  en: "in the legal quiet hours (Ruhezeit)",
                  es: "en el horario legal de silencio (Ruhezeit)",
                  nl: "bij de wettelijke rusttijden (Ruhezeit)"
                }
              }
            ],
            note: {
              "zh-TW": "在德國租屋生活務必記住「Ruhezeit」：週一到週六 22:00–06:00 與週日全天避免吸塵、倒玻璃瓶或開大聲派對，否則鄰居真的會提醒你！",
              en: "In German apartments, respect 'Ruhezeit' (typically 10 p.m.–6 a.m. and all day Sunday)—avoid vacuuming, drilling, or glass recycling then!",
              es: "En los pisos alemanes respeta la «Ruhezeit» (de 22:00 a 6:00 y todo el domingo): evita pasar la aspiradora o tirar vidrio al contenedor.",
              nl: "Respecteer in Duitse appartementen de 'Ruhezeit' (22:00–06:00 en de hele zondag): niet stofzuigen, boren of glas in de glasbak gooien!"
            }
          },
          {
            para: 4,
            text: "Je länger ich hier lebe, desto mehr schätze ich diese klaren Grenzen, weil sie echte Erholung ermöglichen.",
            trans: {
              "zh-TW": "我在這裡住得越久，就越欣賞這些明確的界線，因為它們讓人得以真正放鬆充電。",
              en: "The longer I live here, the more I appreciate these clear boundaries, because they make genuine rest possible.",
              es: "Cuanto más tiempo vivo aquí, más valoro estos límites claros, porque permiten un descanso auténtico.",
              nl: "Hoe langer ik hier woon, hoe meer ik deze duidelijke grenzen waardeer, omdat ze echte ontspanning mogelijk maken."
            },
            chunks: [
              {
                src: "Je länger ..., desto mehr ...",
                meaning: {
                  "zh-TW": "越……，就越……（je + 動詞在尾，desto + 動詞緊隨）",
                  en: "The longer ..., the more ... (classic B2 correlative!)",
                  es: "Cuanto más tiempo ..., más ... (estructura correlativa B2)",
                  nl: "Hoe langer ..., hoe meer ... (correlatieve B2-constructie)"
                }
              },
              {
                src: "echte Erholung ermöglichen",
                meaning: {
                  "zh-TW": "使真正的休養生息成為可能",
                  en: "enable genuine rest and recovery",
                  es: "permiten un descanso verdadero",
                  nl: "echte ontspanning mogelijk maken"
                }
              }
            ],
            note: {
              "zh-TW": "「Je ..., desto ...」語序必考：je 子句的動詞在句尾（Je länger ich hier lebe），而 desto 後面緊接比較級與動詞（desto mehr schätze ich）。",
              en: "Watch the word order in 'Je ..., desto ...': verb at the end in the 'je'-clause ('lebe'), verb right after the comparative in the 'desto'-clause ('desto mehr schätze ich').",
              es: "Atención al orden en «Je ..., desto ...»: verbo al final con «je» («lebe») y verbo justo tras el comparativo con «desto» («desto mehr schätze ich»).",
              nl: "Let op de woordvolgorde bij 'Je ..., desto ...': in de je-zin staat het werkwoord achteraan ('lebe'), en in de desto-zin direct na de vergrotende trap ('desto mehr schätze ich')."
            }
          },
          {
            para: 4,
            text: "Denn wenn alle wissen, woran sie sind, entsteht im Team langfristig ein bemerkenswert hohes Maß an Vertrauen.",
            trans: {
              "zh-TW": "因為當每個人都清楚彼此的立場與期待時，團隊裡長遠下來就會建立起令人讚嘆的高度信任。",
              en: "For when everyone knows where they stand, a remarkably high level of trust develops in the team over the long run.",
              es: "Porque cuando todos saben a qué atenerse, a largo plazo surge en el equipo un nivel de confianza notablemente alto.",
              nl: "Want als iedereen precies weet waar hij aan toe is, ontstaat er in het team op de lange termijn een opmerkelijk hoog niveau van vertrouwen."
            },
            chunks: [
              {
                src: "woran sie sind",
                meaning: {
                  "zh-TW": "清楚自己處於什麼立場／彼此心照不宣（wissen, woran man ist）",
                  en: "know where they stand (wissen, woran man ist)",
                  es: "saben a qué atenerse (wissen, woran man ist)",
                  nl: "weten waar ze aan toe zijn (wissen, woran man ist)"
                }
              },
              {
                src: "ein bemerkenswert hohes Maß an Vertrauen",
                meaning: {
                  "zh-TW": "令人讚嘆的高度信任",
                  en: "a remarkably high degree of trust",
                  es: "un grado de confianza notablemente alto",
                  nl: "een opmerkelijk hoge mate van vertrouwen"
                }
              }
            ],
            note: {
              "zh-TW": "慣用語「wissen, woran man ist」意思是「清楚狀況／知道對方真實想法，不用猜來猜去」，完美總結了德國直率文化的價值！",
              en: "The idiom 'wissen, woran man ist' (to know where one stands—no guessing games!) neatly captures why Germans value directness.",
              es: "La expresión «wissen, woran man ist» (saber a qué atenerse, sin adivinanzas) resume por qué en Alemania se valora la franqueza.",
              nl: "De uitdrukking 'wissen, woran man ist' (weten waar je aan toe bent) vat de kracht van Duitse duidelijkheid perfect samen."
            }
          }
        ],
        cloze: {
          parts: [
            "",
            " zum ersten Mal in Deutschland arbeitet, bemerkt sofort die klare Trennung von Beruf und Privatleben. Während der Arbeitszeit ",
            " effizient gearbeitet, doch ab 18 Uhr beginnt der Feierabend.\n\nIn traditionelleren Betrieben wartet man darauf, dass die ranghöhere Person das Du ",
            ". Ebenso wirkt die deutsche Direktheit anfangs gewöhnungsbedürftig: Fehler werden sachlich angesprochen, ",
            " Kritik hinter Floskeln zu verstecken.\n\n",
            " ich das früher gewusst, hätte ich Hinweise niemals persönlich genommen. Auch nach Feierabend achtet man auf die gesetzliche ",
            ".\n\nJe länger ich hier lebe, ",
            " mehr schätze ich diese Grenzen. Wenn alle wissen, ",
            " sie sind, entsteht langfristig großes Vertrauen."
          ],
          blanks: [
            {
              answer: "Wer",
              options: ["Wer", "Was", "Wie", "Wo"],
              explain: {
                "zh-TW": "泛指「凡是……的人」，使用關係代名詞「Wer」。",
                en: "Generalizing 'Whoever / Anyone who...' takes 'Wer'.",
                es: "El relativo generalizador «Quien...» usa «Wer».",
                nl: "Algemeen 'Wie...' wordt vertaald met 'Wer'."
              }
            },
            {
              answer: "wird",
              options: ["ist", "hat", "wird", "kann"],
              explain: {
                "zh-TW": "現在動態被動式（無人稱被動）由助動詞「wird」加過去分詞「gearbeitet」構成。",
                en: "Present action passive uses 'wird + Partizip II' ('wird gearbeitet').",
                es: "La pasiva de proceso en presente usa «wird + participio».",
                nl: "De onpersoonlijke lijdende vorm gebruikt 'wird + voltooid deelwoord'."
              }
            },
            {
              answer: "anbietet",
              options: ["nimmt", "anbietet", "fragt", "stellt"],
              explain: {
                "zh-TW": "固定搭配「das Du anbieten」意為「主動提議互稱 du」；在 dass 子句中可分動詞合併書寫。",
                en: "Fixed idiom 'das Du anbieten' (offer informal 'du'); separable prefix stays attached in a 'dass'-clause.",
                es: "Expresión fija «das Du anbieten» (ofrecer el tuteo); en oración con «dass» no se separa.",
                nl: "Vaste uitdrukking 'das Du anbieten'; in een dass-bijzin blijft het werkwoord aan elkaar."
              }
            },
            {
              answer: "statt",
              options: ["um", "ohne", "damit", "statt"],
              explain: {
                "zh-TW": "「statt ... zu + 原形動詞」表示「而不是做……」。",
                en: "'statt ... zu + infinitive' means 'instead of doing...'.",
                es: "«statt ... zu + infinitivo» significa «en lugar de...».",
                nl: "'statt ... zu + infinitief' betekent 'in plaats van te...'."
              }
            },
            {
              answer: "Hätte",
              options: ["Habe", "Hatte", "Hätte", "Wäre"],
              explain: {
                "zh-TW": "與過去事實相反的虛擬式（搭配 wissen → gewusst），必須用「Hätte」。",
                en: "Past counterfactual conditional with 'gewusst' uses Konjunktiv II 'Hätte'.",
                es: "El condicional pasado irreal con «gewusst» usa Konjunktiv II «Hätte».",
                nl: "De irrealis in het verleden bij 'gewusst' gebruikt Konjunktiv II 'Hätte'."
              }
            },
            {
              answer: "Ruhezeit",
              options: ["Arbeitszeit", "Ruhezeit", "Mahlzeit", "Freizeit"],
              explain: {
                "zh-TW": "晚上十點後及週日的法定安靜時段稱為「die Ruhezeit」。",
                en: "Legal quiet hours at night and on Sundays are called 'die Ruhezeit'.",
                es: "El horario legal de silencio nocturno y dominical se llama «die Ruhezeit».",
                nl: "De wettelijke rusttijden heten in het Duits 'die Ruhezeit'."
              }
            },
            {
              answer: "desto",
              options: ["als", "wie", "so", "desto"],
              explain: {
                "zh-TW": "固定成對連接詞「Je ..., desto ...」（越……就越……）。",
                en: "Fixed correlative pair: 'Je ..., desto ...' ('The longer ..., the more ...').",
                es: "Par correlativo fijo: «Je ..., desto ...» («Cuanto más ..., más ...»).",
                nl: "Vaste combinatie: 'Je ..., desto ...' ('Hoe ..., hoe ...')."
              }
            },
            {
              answer: "woran",
              options: ["woran", "womit", "wofür", "wohin"],
              explain: {
                "zh-TW": "慣用語「wissen, woran man ist」表示「清楚彼此立場與狀況」。",
                en: "Fixed idiom: 'wissen, woran man ist' (to know where one stands).",
                es: "Modismo fijo: «wissen, woran man ist» (saber a qué atenerse).",
                nl: "Vaste uitdrukking: 'wissen, woran man ist' (weten waar je aan toe bent)."
              }
            }
          ]
        },
        comprehension: [
          {
            prompt: {
              "zh-TW": "根據第一段，德國職場對下班後還回公事信件的人通常有什麼看法？",
              en: "According to Paragraph 1, how are people who still answer work emails after Feierabend often viewed?",
              es: "Según el párrafo 1, ¿cómo suele verse a quien sigue contestando correos de trabajo tras el Feierabend?",
              nl: "Hoe wordt volgens alinea 1 vaak gekeken naar iemand die na Feierabend nog werkmail beantwoordt?"
            },
            options: [
              {
                "zh-TW": "未必被看成更勤奮，反而常被視為時間管理或組織能力不佳",
                en: "Not automatically as harder-working, but rather as poorly organized",
                es: "No necesariamente más trabajador, sino más bien mal organizado",
                nl: "Niet automatisch als ijveriger, maar eerder als slecht georganiseerd"
              },
              {
                "zh-TW": "一定會立刻獲得升遷與加薪",
                en: "Guaranteed an immediate promotion and raise",
                es: "Con ascenso y aumento de sueldo garantizados",
                nl: "Zeker van een directe promotie en salarisverhoging"
              },
              {
                "zh-TW": "被視為每個團隊都必須效法的模範員工",
                en: "As the role model every team must copy",
                es: "Como el modelo que todo equipo debe imitar",
                nl: "Als het rolmodel dat elk team moet volgen"
              },
              {
                "zh-TW": "會被主管要求週末也繼續加班",
                en: "Asked by managers to work weekends too",
                es: "Los jefes le piden trabajar también los fines de semana",
                nl: "Door managers gevraagd ook in het weekend te werken"
              }
            ],
            answer: 0,
            evidence: "Wer dann noch dienstliche E-Mails beantwortet, gilt keineswegs automatisch als fleißiger, sondern eher als schlecht organisiert.",
            explain: {
              "zh-TW": "第一段最後一句明確指出，下班後回信未必顯得勤奮，反而常被認為缺乏組織規劃。",
              en: "Paragraph 1 explicitly states answering work emails after hours is seen as poor organization rather than extra diligence.",
              es: "El párrafo 1 señala que contestar correos tras el horario laboral suele verse como mala organización, no mayor diligencia.",
              nl: "Alinea 1 stelt duidelijk dat doorwerken na werktijd eerder als slecht georganiseerd geldt dan als ijverig."
            }
          },
          {
            prompt: {
              "zh-TW": "在較傳統的德國公司中，通常由誰主動提議從「Sie」改稱「du」？",
              en: "In more traditional German companies, who is expected to offer switching from 'Sie' to 'du'?",
              es: "En empresas alemanas más tradicionales, ¿quién suele ofrecer el paso de «Sie» a «du»?",
              nl: "Wie biedt in traditionelere Duitse bedrijven doorgaans aan om over te stappen van 'Sie' op 'du'?"
            },
            options: [
              {
                "zh-TW": "剛報到的實習生或新人",
                en: "The newly arrived intern or junior employee",
                es: "El becario o empleado recién llegado",
                nl: "De pas begonnen stagiair of nieuwkomer"
              },
              {
                "zh-TW": "職位或資歷較高的一方",
                en: "The more senior or higher-ranking person",
                es: "La persona de mayor rango",
                nl: "De hogergeplaatste of oudere persoon"
              },
              {
                "zh-TW": "外部的客戶或訪客",
                en: "External clients or visitors",
                es: "Los clientes o visitantes externos",
                nl: "Externe klanten of bezoekers"
              },
              {
                "zh-TW": "所有人必須在簽合約時抽籤決定",
                en: "Everyone decides by drawing lots upon signing",
                es: "Se decide por sorteo al firmar el contrato",
                nl: "Iedereen loot bij het tekenen van het contract"
              }
            ],
            answer: 1,
            evidence: "wartet man in traditionelleren Betrieben darauf, dass die ranghöhere Person das Du anbietet.",
            explain: {
              "zh-TW": "第二段說明在傳統企業裡，要等「die ranghöhere Person」（職階較高者）主動提議改用 du。",
              en: "Paragraph 2 explains you wait for 'die ranghöhere Person' (the higher-ranking person) to offer the 'du'.",
              es: "El párrafo 2 indica que se espera a que «die ranghöhere Person» (la persona de mayor rango) ofrezca el «du».",
              nl: "Alinea 2 legt uit dat de hogergeplaatste ('die ranghöhere Person') het 'du' aanbiedt."
            }
          },
          {
            prompt: {
              "zh-TW": "文章如何解讀德國職場的直率批評（Direktheit）？",
              en: "How does the article interpret direct criticism in the German workplace?",
              es: "¿Cómo interpreta el artículo la crítica directa en el entorno laboral alemán?",
              nl: "Hoe duidt het artikel directe kritiek op de Duitse werkvloer?"
            },
            options: [
              {
                "zh-TW": "它代表主管對新人懷有個人敵意",
                en: "It shows personal hostility toward newcomers",
                es: "Demuestra hostilidad personal hacia los recién llegados",
                nl: "Het toont persoonlijke vijandigheid tegenover nieuwkomers"
              },
              {
                "zh-TW": "它是因為德國人不知道如何用客套話",
                en: "It happens only because Germans lack polite vocabulary",
                es: "Ocurre solo porque el alemán carece de fórmulas corteses",
                nl: "Het komt alleen omdat het Duits geen beleefde woorden kent"
              },
              {
                "zh-TW": "它是就事論事、不拐彎抹角的提醒，並非針對個人攻擊",
                en: "It is factual, straightforward input rather than a personal attack",
                es: "Es una observación objetiva y sin rodeos, no un ataque personal",
                nl: "Het is zakelijke feedback zonder omwegen, niet persoonlijk bedoeld"
              },
              {
                "zh-TW": "只有在離職面談時才會出現直率回饋",
                en: "Direct feedback only happens during exit interviews",
                es: "El feedback directo solo aparece en entrevistas de salida",
                nl: "Directe feedback komt alleen voor bij exitgesprekken"
              }
            ],
            answer: 2,
            evidence: "Wenn ein Bericht Fehler enthält, wird dies sachlich und ohne lange Umschweife angesprochen, statt Kritik hinter höflichen Floskeln zu verstecken.",
            explain: {
              "zh-TW": "第三段指出錯誤會被客觀直接提出，主角後來領悟到絕不該把這當作針對個人。",
              en: "Paragraph 3 explains errors are pointed out factually without sugarcoating, and the narrator realizes it shouldn't be taken personally.",
              es: "El párrafo 3 explica que los errores se señalan con objetividad y sin rodeos, y no deben tomarse como algo personal.",
              nl: "Alinea 3 legt uit dat fouten zakelijk worden benoemd en dat je zulke opmerkingen niet persoonlijk moet opvatten."
            }
          },
          {
            prompt: {
              "zh-TW": "第四段提到的「gesetzliche Ruhezeit」通常適用於什麼時候？",
              en: "When does the statutory 'Ruhezeit' mentioned in Paragraph 4 apply?",
              es: "¿Cuándo se aplica la «Ruhezeit» legal mencionada en el párrafo 4?",
              nl: "Wanneer geldt de wettelijke 'Ruhezeit' uit alinea 4?"
            },
            options: [
              {
                "zh-TW": "每天上午九點到十二點",
                en: "Every day from 9 a.m. to noon",
                es: "Todos los días de 9:00 a 12:00",
                nl: "Elke dag van 9 tot 12 uur"
              },
              {
                "zh-TW": "只有國定假日的下午兩點",
                en: "Only at 2 p.m. on public holidays",
                es: "Solo a las 14:00 en días festivos",
                nl: "Alleen om 14 uur op feestdagen"
              },
              {
                "zh-TW": "僅限公司午休時間",
                en: "Only during office lunch breaks",
                es: "Solo durante la pausa del almuerzo en la oficina",
                nl: "Alleen tijdens de lunchpauze op kantoor"
              },
              {
                "zh-TW": "晚上十點以後以及星期日",
                en: "From 10 p.m. onward and on Sundays",
                es: "A partir de las 22:00 y los domingos",
                nl: "Vanaf 22 uur 's avonds en op zondagen"
              }
            ],
            answer: 3,
            evidence: "etwa bei der gesetzlichen Ruhezeit ab 22 Uhr und an Sonntagen.",
            explain: {
              "zh-TW": "第四段明確提到法定安靜時段為「ab 22 Uhr und an Sonntagen」（晚間十點起及週日）。",
              en: "Paragraph 4 explicitly specifies 'ab 22 Uhr und an Sonntagen' (from 10 p.m. and on Sundays).",
              es: "El párrafo 4 especifica explícitamente «ab 22 Uhr und an Sonntagen».",
              nl: "Alinea 4 noemt letterlijk 'ab 22 Uhr und an Sonntagen'."
            }
          },
          {
            prompt: {
              "zh-TW": "根據最後一段，為什麼作者在德國住得越久就越欣賞這些界線？",
              en: "According to the final paragraph, why does the narrator appreciate these boundaries more over time?",
              es: "Según el último párrafo, ¿por qué valora cada vez más estos límites el narrador?",
              nl: "Waarom waardeert de verteller deze duidelijke grenzen volgens de laatste alinea steeds meer?"
            },
            options: [
              {
                "zh-TW": "因為明確的界線能讓人真正休息，長期也能建立高度的團隊信任",
                en: "Because clear boundaries allow genuine rest and build strong long-term trust in the team",
                es: "Porque permiten un descanso real y generan gran confianza a largo plazo en el equipo",
                nl: "Omdat ze echte ontspanning mogelijk maken en op lange termijn veel vertrouwen opbouwen"
              },
              {
                "zh-TW": "因為這樣就完全不需要和同事說話",
                en: "Because it means never having to speak with colleagues",
                es: "Porque así no hace falta hablar nunca con los compañeros",
                nl: "Omdat je daardoor nooit met collega's hoeft te praten"
              },
              {
                "zh-TW": "因為德國公司每天只工作四小時",
                en: "Because German companies only work four hours a day",
                es: "Porque en Alemania solo se trabajan cuatro horas al día",
                nl: "Omdat Duitse bedrijven maar vier uur per dag werken"
              },
              {
                "zh-TW": "因為規則越少越好管理",
                en: "Because having zero rules makes life simpler",
                es: "Porque no tener reglas simplifica la vida",
                nl: "Omdat het ontbreken van regels het leven makkelijker maakt"
              }
            ],
            answer: 0,
            evidence: "Je länger ich hier lebe, desto mehr schätze ich diese klaren Grenzen, weil sie echte Erholung ermöglichen.",
            explain: {
              "zh-TW": "第四段結尾指出這些清晰界線不僅促成真正休息（echte Erholung），也讓團隊建立高度信任（hohes Maß an Vertrauen）。",
              en: "The closing sentences explain that clear boundaries enable real rest and foster deep long-term team trust.",
              es: "Las frases finales explican que estos límites permiten un descanso real y construyen una gran confianza en el equipo.",
              nl: "De slotzinnen leggen uit dat duidelijke grenzen echte ontspanning mogelijk maken en op termijn sterk vertrouwen scheppen."
            }
          },
          {
            prompt: {
              "zh-TW": "文中的慣用語「wissen, woran man ist」最接近下列哪一個意思？",
              en: "Which meaning best matches the idiom 'wissen, woran man ist' in the final sentence?",
              es: "¿Qué significado corresponde mejor al modismo «wissen, woran man ist» en la última frase?",
              nl: "Welke betekenis past het best bij de uitdrukking 'wissen, woran man ist' in de laatste zin?"
            },
            options: [
              {
                "zh-TW": "知道公司附近的公車站牌在哪裡",
                en: "Knowing where the nearest bus stop is",
                es: "Saber dónde está la parada de autobús más cercana",
                nl: "Weten waar de dichtstbijzijnde bushalte is"
              },
              {
                "zh-TW": "清楚自己所處的立場與對方的真實想法，不用猜疑",
                en: "Knowing clearly where you stand with others without guessing",
                es: "Saber claramente a qué atenerse con los demás sin conjeturas",
                nl: "Duidelijk weten waar je aan toe bent zonder te hoeven gissen"
              },
              {
                "zh-TW": "記得每週的會議室編號",
                en: "Remembering the weekly meeting room number",
                es: "Recordar el número de la sala de reuniones",
                nl: "Het nummer van de vergaderzaal onthouden"
              },
              {
                "zh-TW": "掌握所有同事的私人住址",
                en: "Knowing every colleague’s home address",
                es: "Conocer la dirección privada de todos los compañeros",
                nl: "Het privéadres van alle collega's kennen"
              }
            ],
            answer: 1,
            evidence: "Denn wenn alle wissen, woran sie sind, entsteht im Team langfristig ein bemerkenswert hohes Maß an Vertrauen.",
            explain: {
              "zh-TW": "「wissen, woran man ist」意思是「心裡有底、清楚彼此立場」，這正是直率溝通能建立信任的原因。",
              en: "'wissen, woran man ist' means knowing clearly where you stand—eliminating guesswork and building trust.",
              es: "«wissen, woran man ist» significa saber a qué atenerse, eliminando dudas y creando confianza.",
              nl: "'wissen, woran man ist' betekent precies weten waar je aan toe bent, wat vertrouwen opbouwt."
            }
          }
        ]
      }
    ]
  });
})();
