/* Huh?! Japan — shared content data (rude checker, phrases, search index) */
window.HUH = window.HUH || {};

HUH.rude = [
  { id: "phone-train", c: "Trains", q: "Talking on the phone on the train", v: "avoid", a: "Phone calls on trains are a big no. Set your phone to silent (locals call it 'manner mode') and text instead. If you must take a call, get off at the next station." },
  { id: "chat-train", c: "Trains", q: "Chatting with friends on the train", v: "depends", a: "Quiet conversation is fine. Loud talking and laughing gets looks, especially on busy commuter trains. Keep your voice low." },
  { id: "eat-train", c: "Trains", q: "Eating on the train", v: "depends", a: "On the shinkansen and long-distance trains, eating is totally normal. Station bento (ekiben) are part of the fun. On local and commuter trains, people generally don't eat." },
  { id: "priority-seats", c: "Trains", q: "Sitting in priority seats", v: "depends", a: "If the train is empty, it's fine. Give up the seat right away for elderly people, pregnant people, people with disabilities or anyone with small kids." },
  { id: "escalator", c: "Trains", q: "Standing on the right side of the escalator", v: "depends", a: "It depends on the city. In Tokyo, people usually stand on the left. In Osaka, they usually stand on the right. Just copy the people in front of you." },
  { id: "slurping", c: "Food", q: "Slurping noodles", v: "ok", a: "Go for it. Slurping ramen, soba and udon is normal and nobody will think twice about it." },
  { id: "chopsticks-upright", c: "Food", q: "Sticking chopsticks upright in rice", v: "avoid", a: "This is how rice is offered to the dead at funerals, so it feels very wrong at the table. Rest your chopsticks on the holder or across your bowl." },
  { id: "chopsticks-pass", c: "Food", q: "Passing food from chopsticks to chopsticks", v: "avoid", a: "This is also linked to funerals. If you want to share, put the food on the other person's plate instead." },
  { id: "eat-walking", c: "Food", q: "Eating while walking", v: "depends", a: "In many places it's frowned upon, and some tourist areas ask visitors not to. At festival stalls and food streets, eating near the stall is fine. When in doubt, stand to the side and finish first." },
  { id: "itadakimasu", c: "Food", q: "Saying 'itadakimasu' before eating", v: "ok", a: "It's appreciated. Locals say it before every meal, and 'gochisōsama deshita' after. Staff love it when visitors do it." },
  { id: "leftovers", c: "Food", q: "Leaving food on your plate", v: "depends", a: "Finishing your food is seen as polite, but leaving a little isn't a disaster. Try not to order more than you can eat." },
  { id: "pour-own", c: "Food", q: "Pouring your own drink", v: "depends", a: "With friends, nobody cares. At a more formal dinner or with older people, people pour for each other, so fill others' glasses and let them fill yours." },
  { id: "tipping", c: "Money", q: "Leaving a tip", v: "avoid", a: "Tipping isn't part of the culture in Japan. Staff may chase you down to give the money back. Good service is already included in the price." },
  { id: "cash-tray", c: "Money", q: "Handing cash directly to the cashier", v: "depends", a: "If there's a small tray at the register, put your money and card in the tray instead. The change will come back on it too." },
  { id: "tattoos", c: "Onsen", q: "Going into an onsen with tattoos", v: "depends", a: "Many onsen and public baths still don't allow tattoos. Some are tattoo-friendly, and some allow small tattoos covered with a sticker. Check the onsen's rules before you go." },
  { id: "wash-first", c: "Onsen", q: "Getting into the bath before washing", v: "avoid", a: "Always wash your whole body at the shower stations first, then get into the bath. The bath water is shared, so it has to stay clean." },
  { id: "towel", c: "Onsen", q: "Putting your towel in the bath water", v: "avoid", a: "Keep your small towel out of the water. Most people fold it and put it on their head or on the edge of the bath." },
  { id: "shoes", c: "Everyday", q: "Wearing shoes inside a home", v: "avoid", a: "Take your shoes off at the entrance (genkan) of homes, ryokan and some restaurants and temples. If you see a step up or slippers, that's your sign." },
  { id: "trash", c: "Everyday", q: "Throwing trash on the street", v: "avoid", a: "Trash cans are rare in Japan, but streets are still clean because people carry their trash home. Keep a small bag with you. Konbini often have bins for their own customers." },
  { id: "mask", c: "Everyday", q: "Wearing a mask when you're sick", v: "ok", a: "It's considerate and very common. Many people wear a mask when they have a cold, so nobody will think it's strange." },
  { id: "nose", c: "Everyday", q: "Blowing your nose in public", v: "depends", a: "Doing it quietly and discreetly is fine. Loud nose-blowing at a restaurant table is frowned upon. Step away or go to the restroom." },
  { id: "pointing", c: "Everyday", q: "Pointing at people", v: "avoid", a: "Pointing your finger at someone can feel rude. Use an open hand to gesture instead. Pointing at a menu item is totally fine." },
  { id: "queue", c: "Everyday", q: "Cutting in line", v: "avoid", a: "People line up for everything in Japan: trains, buses, elevators, popular restaurants. Find the end of the line and wait your turn." },
  { id: "geiko-photos", c: "Everyday", q: "Taking photos of geiko and maiko in Kyoto", v: "avoid", a: "Don't chase or photograph them without asking. In parts of Gion, photos on private lanes are banned and there are signs about it. Respect their space." },
  { id: "walking-phone", c: "Trains", q: "Looking at your phone while walking in a station", v: "depends", a: "Lots of people do it, but stations put up signs asking you not to, because it causes collisions in crowds. If you need your map, step to the side first." },
  { id: "suitcase-rush", c: "Trains", q: "Taking a big suitcase on a rush-hour train", v: "avoid", a: "Commuter trains from about 7:30 to 9:30am are packed, and a big suitcase takes the space of two people. Travel outside rush hour if you can. On the Tokaido, Sanyo and Kyushu shinkansen, very large bags need a seat with a luggage space booked in advance." },
  { id: "backpack", c: "Trains", q: "Wearing your backpack on a crowded train", v: "avoid", a: "Take it off. Hold it in front of you, or put it on the rack above the seats. Locals do this without thinking about it." },
  { id: "women-only", c: "Trains", q: "Getting on a women-only car as a man", v: "avoid", a: "Some lines have women-only cars during rush hour, marked with pink signs on the platform and the train. Kids, and people with disabilities and their helpers, can usually ride too. Outside the posted hours, anyone can ride." },
  { id: "taxi-door", c: "Everyday", q: "Opening the taxi door yourself", v: "avoid", a: "Most taxi doors in Japan open and close automatically. Wait for the driver to open it, and don't slam it shut when you get out." },
  { id: "temple-quiet", c: "Temples", q: "Talking loudly at a temple or shrine", v: "avoid", a: "These are places of worship, not just sightseeing spots. Keep your voice down, especially inside the halls." },
  { id: "purify", c: "Temples", q: "Skipping the hand-washing at a shrine", v: "depends", a: "Nobody will stop you, but rinsing your hands (and mouth, if you like) at the water basin by the entrance is a nice gesture. Use the ladle, and never drink straight from it." },
  { id: "temple-photos", c: "Temples", q: "Taking photos inside a temple hall", v: "depends", a: "Outside is almost always fine. Inside halls, photos are often banned, especially of Buddha statues. Look for a no-camera sign, or ask." },
  { id: "doggy-bag", c: "Food", q: "Asking to take leftovers home", v: "depends", a: "Many restaurants say no because of food safety rules, especially for raw fish. Some places are fine with it. Ask politely, and don't push if they say no." },
  { id: "pda", c: "Everyday", q: "Kissing your partner in public", v: "depends", a: "Holding hands is totally normal. Kissing and big displays of affection in public get looks, so keep it low-key." },
  { id: "bowing", c: "Everyday", q: "Bowing as a foreigner", v: "ok", a: "Go for it. A small nod or bow when you say thank you or hello is appreciated. Nobody expects a perfect bow from visitors." },
  { id: "save-seat", c: "Food", q: "Leaving your bag on a seat to save it", v: "ok", a: "It's common at cafes and food courts. People often leave a bag or umbrella to hold a seat while they order, and other people will respect it." }
];

HUH.phrases = [
  { id: "sumimasen", c: "Basics", r: "Sumimasen", jp: "すみません", en: "Excuse me / Sorry", note: "Your all-purpose word: calling staff, getting past people, small apologies." },
  { id: "arigato", c: "Basics", r: "Arigatō gozaimasu", jp: "ありがとう|ございます", en: "Thank you very much" },
  { id: "daijobu", c: "Basics", r: "Daijōbu desu", jp: "大丈夫です", en: "I'm OK / No, thank you", note: "Handy when you want to politely say no, like when asked if you need a bag." },
  { id: "english-ok", c: "Basics", r: "Eigo wa daijōbu desu ka?", jp: "英語は|大丈夫ですか？", en: "Is English OK?" },
  { id: "wakarimasen", c: "Basics", r: "Wakarimasen", jp: "わかりません", en: "I don't understand" },
  { id: "kore", c: "Restaurant", r: "Kore kudasai", jp: "これ|ください", en: "This one, please", note: "Point at the menu while you say it." },
  { id: "futari", c: "Restaurant", r: "Futari desu", jp: "2人です", en: "Two people, please", note: "Show fingers for the number of people in your group." },
  { id: "toriaezu", c: "Restaurant", r: "Toriaezu nama de", jp: "とりあえず|生で", en: "A draft beer to start, please", note: "The classic first order at an izakaya." },
  { id: "kanpai", c: "Restaurant", r: "Kanpai!", jp: "乾杯！", en: "Cheers!" },
  { id: "okaikei", c: "Restaurant", r: "Okaikei onegaishimasu", jp: "お会計|お願いします", en: "The bill, please" },
  { id: "card-ok", c: "Restaurant", r: "Kādo wa tsukaemasu ka?", jp: "カードは|使えますか？", en: "Can I pay by card?" },
  { id: "vegetarian", c: "Restaurant", r: "Bejitarian desu", jp: "ベジタリアンです", en: "I'm vegetarian" },
  { id: "no-meat", c: "Restaurant", r: "Niku to sakana ga taberaremasen", jp: "肉と魚が|食べられません", en: "I can't eat meat or fish", note: "Fish stock (dashi) is in many dishes, so it helps to mention fish too." },
  { id: "toilet", c: "Getting around", r: "Toire wa doko desu ka?", jp: "トイレは|どこですか？", en: "Where is the toilet?" },
  { id: "station", c: "Getting around", r: "Eki wa doko desu ka?", jp: "駅は|どこですか？", en: "Where is the station?" },
  { id: "this-train", c: "Getting around", r: "Kono densha wa koko ni ikimasu ka?", jp: "この電車は|ここに|行きますか？", en: "Does this train go here?", note: "Point at the station name on your map." },
  { id: "taxi-here", c: "Getting around", r: "Koko made onegaishimasu", jp: "ここまで|お願いします", en: "Please take me here", note: "For taxis. Show the address on your phone." },
  { id: "ikura", c: "Shopping", r: "Ikura desu ka?", jp: "いくらですか？", en: "How much is it?" },
  { id: "no-bag", c: "Shopping", r: "Fukuro wa iranai desu", jp: "袋は|いらないです", en: "I don't need a bag" },
  { id: "heat", c: "Shopping", r: "Atatamete kudasai", jp: "温めて|ください", en: "Please heat it up", note: "At the konbini, for bento and other food." },
  { id: "tax-free", c: "Shopping", r: "Menzei dekimasu ka?", jp: "免税|できますか？", en: "Can I shop tax-free?", note: "Bring your passport." },
  { id: "help", c: "Emergency", r: "Tasukete!", jp: "助けて！", en: "Help!" },
  { id: "ambulance", c: "Emergency", r: "Kyūkyūsha o yonde kudasai", jp: "救急車を|呼んで|ください", en: "Please call an ambulance", note: "In Japan, dial 119 for an ambulance or fire, and 110 for the police." },
  { id: "hospital", c: "Emergency", r: "Byōin wa doko desu ka?", jp: "病院は|どこですか？", en: "Where is a hospital?" },
  { id: "lost", c: "Emergency", r: "Michi ni mayoimashita", jp: "道に|迷いました", en: "I'm lost" },
  { id: "passport", c: "Emergency", r: "Pasupōto o nakushimashita", jp: "パスポートを|なくしました", en: "I lost my passport" }
];

HUH.guides = [
  { id: "izakaya", url: "/izakaya/", title: "Izakaya 101: 5 rules no one tells you", tag: "Food & drink", desc: "Otōshi, 'sumimasen', nomihōdai and how to pay, without the awkward moments.", mins: 6, keys: "izakaya bar pub drinking beer tip tipping otoshi nomihodai all you can drink bill pay order food" },
  { id: "trains", url: "/trains/", title: "Train manners in Japan: the quiet rules", tag: "Getting around", desc: "Phone calls, priority seats, rush hour, backpacks and which side of the escalator to stand on.", mins: 7, keys: "train trains subway metro station rush hour phone call quiet priority seat escalator backpack suica pasmo ic card last train women only car" },
  { id: "konbini", url: "/konbini/", title: "Konbini survival guide", tag: "Shopping", desc: "How to pay, why staff ask about heating your food, and the hacks locals use every day.", mins: 8, keys: "konbini convenience store 7-eleven lawson familymart onigiri bento heat microwave pay cash card atm bag coffee trash toilet limited edition seasonal new snacks fried chicken famichiki oden nikuman dessert anime collab ichiban kuji" },
  { id: "new-rules-2026", url: "/new-rules-2026/", title: "New in 2026: taxes, fees and fines", tag: "Money & rules", desc: "The ¥3,000 departure tax, dual pricing, Kyoto's hotel tax and Shibuya's littering fine.", mins: 5, keys: "2026 new rules departure tax sayonara tax visa fee jesta dual pricing two prices himeji castle kyoto bus nijo hotel tax accommodation tax shibuya littering fine trash budget cost" },
  { id: "dont-be-that-tourist", url: "/dont-be-that-tourist/", title: "Don't be that tourist: 9 things locals wish you knew", tag: "Manners", desc: "Photos in the street, filming strangers, chasing maiko, no-shows and the easy fix for each.", mins: 6, keys: "bad tourist annoying manners photo street filming video tiktok private road gion geisha maiko loud noise trash suitcase luggage no show reservation booking cancel line queue" },
  { id: "onsen", url: "/onsen/", title: "Onsen for first-timers", tag: "Onsen", desc: "Washing, towels, tattoos and the rules everyone follows without saying a word.", mins: 6, keys: "onsen hot spring bath sento naked wash towel tattoo tattoos private bath kashikiri ryokan noren men women" },
  { id: "trash", url: "/trash/", title: "Where are the trash cans?!", tag: "Everyday", desc: "Why bins are rare in Japan, where to find one and the local carry-a-bag trick.", mins: 5, keys: "trash garbage rubbish bin bins trash can recycling sort sorting burnable plastic bottle can vending machine litter" },
  { id: "getting-around", url: "/getting-around/", title: "Getting around: JR, subways and buses", tag: "Getting around", desc: "Train companies, IC cards, changing lines, exits, the JR Pass and how buses work.", mins: 7, keys: "getting around transport jr subway metro toei private railway ic card suica welcome suica pasmo icoca transfer exit platform jr pass rail pass shinkansen bus fare" },
  { id: "paying", url: "/paying/", title: "Paying in Japan: cash, cards and tax-free", tag: "Money", desc: "When you need cash, ATMs, cards and phones, no tipping and the new tax refund system.", mins: 6, keys: "pay paying money cash card credit card atm 7-eleven seven bank apple pay ic card tip tipping tray tax free tax refund shopping customs" },
  { id: "where-to-stay", url: "/where-to-stay/", title: "Where to stay: hotel, ryokan or capsule?", tag: "Sleep", desc: "Small rooms, bed sizes, check-in, ryokan prices, hotel tax and which stay fits you.", mins: 7, keys: "hotel ryokan capsule hostel airbnb stay sleep room bed semi-double twin check-in checkout passport pajamas yukata futon tatami tax luggage love hotel" },
  { id: "where-to-stay-in-tokyo", url: "/where-to-stay-in-tokyo/", title: "Where to stay in Tokyo for the first time", tag: "Sleep", desc: "Five areas compared, airport times and a 3-question area picker.", mins: 6, keys: "tokyo hotel area neighborhood ueno asakusa shinjuku shibuya tokyo station first time narita haneda where to stay" },
  { id: "kamakura", url: "/kamakura/", title: "Kamakura day trip from Tokyo", tag: "Day trips", desc: "Train prices, the Enoden pass, crowds, soba and the best stop for sunset.", mins: 6, keys: "kamakura enoden enoshima day trip great buddha daibutsu hase shichirigahama sunset beach soba slam dunk crossing aobuta bunny girl senpai fujisawa odakyu pass" },
  { id: "shrine", url: "/shrine/", title: "How to visit a shrine in Japan", tag: "Manners", desc: "Washing your hands, two bows, two claps, the coin and how to read your omikuji.", mins: 5, keys: "shrine temple jinja torii pray bow clap temizu wash hands omikuji fortune daikichi omamori charm ema coin 5 yen hatsumode new year meiji jingu" }
];

HUH.soon = [
  { title: "Train manners in Japan", tag: "Getting around", desc: "Phone calls, priority seats, rush hour and which side of the escalator to stand on." },
  { title: "Konbini survival guide", tag: "Shopping", desc: "How to pay, what to buy, and why the staff ask if you want it warmed up." },
  { title: "Onsen for first-timers", tag: "Onsen", desc: "Washing, towels, tattoos and the rules everyone follows without saying a word." },
  { title: "Where are the trash cans?!", tag: "Everyday", desc: "Why bins are rare in Japan and what locals do with their trash." },
  { title: "Paying in Japan", tag: "Money", desc: "Cash, cards, IC cards and the little tray at the register." }
];

/* Search index: guides, tools, rude items, phrases */
HUH.searchIndex = function () {
  const out = [];
  HUH.guides.forEach(g => out.push({ type: "Guide", title: g.title, url: g.url, text: g.desc + " " + g.keys }));
  out.push({ type: "Tool", title: "Is this rude in Japan? checker", url: "/is-this-rude/", text: "etiquette manners rude polite checker" });
  out.push({ type: "Tool", title: "Survival phrases: show to staff", url: "/phrases/", text: "japanese phrases words language speak show staff" });
  out.push({ type: "Tool", title: "Allergy & diet card", url: "/food-cards/", text: "allergy allergies diet vegetarian vegan halal gluten free celiac no pork egg milk dairy wheat peanut nuts shrimp shellfish fish sesame soy card restaurant food" });
  out.push({ type: "Tool", title: "Sign decoder", url: "/signs/", text: "sign signs kanji read meaning station exit entrance gate toilet button bidet flush trash label menu open closed cash only" });
  out.push({ type: "Tool", title: "Is the JR Pass worth it? Calculator", url: "/jr-pass-calculator/", text: "jr pass japan rail pass calculator worth it shinkansen bullet train price cost ticket" });
  out.push({ type: "Tool", title: "Japan trip checklist", url: "/checklist/", text: "checklist packing before trip prepare visa visit japan web esim insurance ic card cash" });
  HUH.rude.forEach(r => out.push({ type: "Is this rude?", title: r.q, url: "/is-this-rude/#" + r.id, text: r.c + " " + r.a }));
  HUH.phrases.forEach(p => out.push({ type: "Phrase", title: p.en + " — " + p.r, url: "/phrases/#" + p.id, text: p.c + " " + p.jp.replace(/\|/g, "") + " " + (p.note || "") }));
  return out;
};
