/* 321聖經講義 · 記在心裡（mem321.js，民數記）
   把「讀過」變成「記住」：每章一頁記憶練習（一句帶走、三字訣、一幅畫面、闔上回想、對我說話、今天就做、講給一個人），
   再加首頁的「今日複習」——到期的卡片隔 1、3、7、21、60 天各回想一次，答得好間隔拉長，忘了就從頭來。
   資料只存在這支手機（S.mem）。與主程式共用 $、esc、S、save、toast、R、go、render、meta、speak；題目沿用 assess321.js 的 PHP_ASSESS。 */
const MEM_IV = [1, 3, 7, 21, 60];          /* 第幾次答對之後，隔幾天再複習 */
const MEM_MAX = 12;                         /* 一天最多幾張，約三分鐘 */
const MEM_BANK = {
  1: { ask: ["要數點的是哪些人？",3,3], cloze: ["招聚全會眾","述說自己的家譜"],
       keys: [["數","按家室、宗族、人名，數點從二十歲以外能出去打仗的","1:2–3"],["首","每個支派有一位族長，幫助摩西和亞倫","1:4–16"],["別","利未支派不在數點之內，另有職分","1:47–54"]],
       pic: "曠野裡，一排排帳棚；一位老人拿著長長的名冊，一個一個叫著名字，每個被叫到的人都抬起頭。" },
  2: { ask: ["以色列人要怎樣安營？",2,2], cloze: ["利未營","各歸本纛"],
       keys: [["圍","各歸自己的纛下，對著會幕的四圍安營","2:1–2"],["中","會幕與利未營在諸營中間","2:17"],["序","各按本位，各歸本纛，有次序地安營起行","2:34"]],
       pic: "從空中看下去：十二個支派的帳棚圍成四方，中間一座帳幕，上面有雲柱。" },
  3: { ask: ["神為甚麼說凡頭生的是他的？",13,13], cloze: ["頭生的","分別為聖"],
       keys: [["選","神從以色列人中揀選利未人歸他","3:5–12"],["代","利未人代替以色列人一切頭生的","3:12–13"],["守","利未人看守會幕與器具，各族有各族的職分","3:21–39"]],
       pic: "一個長子站在人群中，被一隻手輕輕拉出來；神的手把一位利未人放在他的位置上。" },
  4: { ask: ["哥轄的子孫抬聖物時，不可怎樣，免得怎樣？",15,15], cloze: ["至聖物","不致死亡"],
       keys: [["抬","各族的利未人，各有所當辦的、所當抬的","4:4–33"],["蓋","亞倫和他兒子先遮蓋聖物，才可以抬","4:5–15"],["活","各按所派的工作，好使他們活著，不致死亡","4:19–20"]],
       pic: "一排人抬著會幕的各樣器具，在曠野上緩緩前行；每個人的肩上，都有一件不同的東西。" },
  5: { ask: ["犯了罪的人要怎樣做？",7,7], cloze: ["承認所犯的罪","五分之一"],
       keys: [["營","使污穢的人出到營外，因為營是神所住的","5:1–4"],["認","犯了罪，要承認所犯的罪","5:5–7"],["賠","如數賠還，另外加上五分之一","5:7–10"]],
       pic: "營地中央是一座帳幕，一個人站在門口，把一包東西雙手遞給對面的人，兩人的眼神平和。" },
  6: { ask: ["祭司為以色列人祝福的第三句話是甚麼？",26,26], cloze: ["仰臉","平安"],
       keys: [["離","拿細耳人許願離俗歸耶和華","6:1–21"],["福","願耶和華賜福給你，保護你，賜恩給你","6:22–25"],["平","願耶和華向你仰臉，賜你平安","6:26–27"]],
       pic: "一位祭司舉起雙手，光從他的手上落在一個低著頭的人身上；那個人慢慢抬起頭，面露平安。" },
  7: { ask: ["摩西進會幕時，聽見耶和華的聲音是從哪裡來的？",89,89], cloze: ["施恩座","二基路伯"],
       keys: [["獻","各族的首領都來奉獻，每天一位","7:1–11"],["車","六輛車、十二隻牛，幫助利未人搬運會幕","7:3–9"],["聲","施恩座上，有與摩西說話的聲音","7:89"]],
       pic: "十二位首領排成一列，輪流走到壇前；每個人手裡都捧著同樣的供物，笑得一樣平靜。" },
  8: { ask: ["點燈的時候，七盞燈要怎樣？",2,2], cloze: ["七盞燈","發光"],
       keys: [["燈","七盞燈，向燈臺前面發光","8:1–4"],["潔","潔淨利未人，奉給耶和華","8:5–22"],["賞","利未人是神賞賜給亞倫和他兒子的，在會幕中辦事","8:19–22"]],
       pic: "一座金燈臺，七盞燈同時向前發光；一束光照在前面的路上，路上有人正在向前走。" },
  9: { ask: ["雲彩收上去和停住的時候，以色列人要怎樣？",17,17], cloze: ["遵耶和華的吩咐","起行"],
       keys: [["節","按所定的日期守逾越節，不能守的要補守","9:1–14"],["雲","雲彩遮蓋帳幕，夜間形狀如火","9:15–16"],["隨","雲彩停就安營，雲彩起就起行","9:17–23"]],
       pic: "曠野中，一朵雲停在帳幕上方；底下一整營的人都靜靜坐著，沒有人收拾行李。" },
  10: { ask: ["約櫃往前行的時候，摩西說了甚麼？",35,35], cloze: ["求你興起","仇敵四散"],
       keys: [["號","兩枝銀號，招聚會眾，叫眾營起行","10:1–10"],["行","雲彩收上去，以色列人離開西奈，往前行","10:11–28"],["求","約櫃往前行時，摩西說：耶和華啊，求你興起","10:33–36"]],
       pic: "兩枝銀號在晨光中閃亮；一群人隨著號聲，拔起帳棚，約櫃在最前面，引路。" },
  11: { ask: ["摩西對約書亞說，他盼望耶和華的百姓怎樣？",29,29], cloze: ["受感說話","他的靈"],
       keys: [["怨","百姓發怨言，嫌棄嗎哪，貪慾埃及的食物","11:1–6"],["擔","摩西獨自擔當不起，神揀選七十位長老分擔","11:10–17"],["靈","惟願耶和華的百姓都受感說話","11:24–29"]],
       pic: "一個疲倦的人彎著腰扛著重擔，七十雙手從四面伸過來，一起把擔子抬起；上空，有一道光落下。" },
  12: { ask: ["米利暗長了大痲瘋，摩西怎樣向耶和華說？",13,13], cloze: ["哀求","醫治"],
       keys: [["謗","米利暗和亞倫毀謗摩西","12:1–2"],["謙","摩西為人極其謙和，勝過世上的眾人","12:3–8"],["醫","摩西哀求神醫治米利暗","12:13–15"]],
       pic: "一個人在營外跪下為另一個人禱告，另一個人遠遠站在營外，低著頭；雲彩緩緩地落在兩人之間。" },
  13: { ask: ["迦勒在摩西面前怎麼說？",30,30], cloze: ["立刻上去","足能得勝"],
       keys: [["探","每支派打發一位首領，窺探神所賜的迦南地","13:1–20"],["果","果然是流奶與蜜之地，也帶回了果子","13:21–27"],["蚱","報惡信的人說，自己就如蚱蜢一樣","13:28–33"]],
       pic: "十二個人站在山頭，十個人縮著肩膀望著巨大的影子，兩個人抬著一掛沉甸甸的葡萄，笑著指向前方。" },
  14: { ask: ["神怎樣說迦勒？",24,24], cloze: ["另有一個心志","專一跟從我"],
       keys: [["怨","全會眾喧嚷哭號，想要回埃及去","14:1–4"],["志","迦勒另有一個心志，專一跟從神","14:6–9、24"],["赦","神不輕易發怒，有豐盛的慈愛，赦免罪孽","14:17–20"]],
       pic: "一大群人轉身往回走，只有兩個人站在原地，望著前方；他們頭上有雲彩的光。" },
  15: { ask: ["佩帶這繸子，好叫他們怎樣？",39,39], cloze: ["領出來","作你們的神"],
       keys: [["馨","到了所賜的地，要獻馨香之祭","15:1–13"],["一","外人和本地人，歸一例","15:14–16"],["繸","衣服邊上做繸子，看見就記念遵行命令","15:37–41"]],
       pic: "一件衣服的邊上，繫著一條藍色的細帶；一個人低頭看見，忽然想起了神所吩咐的話。" },
  16: { ask: ["摩西、亞倫俯伏在地，向神說甚麼？",22,22], cloze: ["活人死人中間","瘟疫就止住"],
       keys: [["擅","可拉一黨說摩西、亞倫擅自專權","16:1–3"],["伏","摩西聽見就俯伏在地，把事情交給耶和華","16:4、22"],["攔","亞倫拿香爐站在活人死人中間，瘟疫就止住","16:46–48"]],
       pic: "一位祭司手持冒煙的香爐，站在倒下的人和活著的人之間；香煙升起，一道無形的牆擋住了災難。" },
  17: { ask: ["第二天，摩西進法櫃的帳幕，看見亞倫的杖怎樣？",8,8], cloze: ["發了芽","結了熟杏"],
       keys: [["杖","每支派一根杖，共十二根，寫上名字","17:1–7"],["芽","亞倫的杖發了芽，開了花，結了熟杏","17:8–9"],["止","怨言止息，杖留在法櫃前作記號","17:10–13"]],
       pic: "一根枯木杖放在法櫃前；第二天早晨，杖上冒出了嫩芽，開了小花，掛著熟透的杏。" },
  18: { ask: ["神對亞倫說，他的分和產業是甚麼？",20,20], cloze: ["你的分","你的產業"],
       keys: [["守","祭司和利未人要看守聖所和壇","18:1–7"],["賞","服事神的職任是神給的賞賜","18:6–7"],["分","神自己就是他們的分，是他們的產業","18:20–24"]],
       pic: "一位祭司張開空空的雙手，手裡沒有田地，也沒有錢財；神的手覆在他的手上，光照在他的臉上。" },
  19: { ask: ["潔淨的人要在哪些日子，把水灑在不潔淨的人身上？",19,19], cloze: ["第三天和第七天","成為潔淨"],
       keys: [["牛","牽一隻純紅、沒有殘疾的母牛，在營外焚燒","19:1–10"],["水","收起灰，調做除污穢的水","19:9、17"],["潔","第三天和第七天灑水，第七天就潔淨","19:11–19"]],
       pic: "一個人手拿牛膝草，蘸著清水，輕輕灑在另一個人的身上；遠處的營外，有一縷白煙升起。" },
  20: { ask: ["神說摩西、亞倫不得領會眾進入所賜的地，因為甚麼？",12,12], cloze: ["不信我","尊我為聖"],
       keys: [["渴","會眾沒有水喝，攻擊摩西、亞倫","20:1–5"],["擊","神吩咐對磐石說話，摩西卻用杖擊打磐石兩下","20:8–11"],["信","不信我，不在以色列人眼前尊我為聖","20:12–13"]],
       pic: "一塊磐石，水從裂縫中湧出來；站在旁邊的人，手裡握著杖，臉上有疲倦，也有掙扎。" },
  21: { ask: ["凡被蛇咬的，一望這銅蛇會怎樣？",9,9], cloze: ["銅蛇","一望"],
       keys: [["怨","百姓因路難行，煩躁怨讟神和摩西","21:4–5"],["蛇","火蛇咬人，摩西製造銅蛇掛在杆子上","21:6–9"],["望","凡被咬的，一望這銅蛇就活了","21:8–9"]],
       pic: "一根高高的杆子，上頭掛著一條銅蛇；地上被咬的人，一個接一個抬起頭，臉上透出生氣。" },
  22: { ask: ["神對巴蘭說，不可同巴勒的人去，也不可咒詛，為甚麼？",12,12], cloze: ["不可咒詛","蒙福的"],
       keys: [["咒","摩押王巴勒請巴蘭來咒詛以色列人","22:1–6"],["金","巴蘭說，就是將滿屋的金銀給我，也不得越過耶和華的命","22:7–20"],["驢","耶和華叫驢開口，使巴蘭看見路上的使者","22:21–35"]],
       pic: "一頭驢停在狹路上，不肯往前；騎驢的人舉著杖，前面站著一位手持刀的光明使者，只有驢看見了。" },
  23: { ask: ["神與人有甚麼不同？",19,19], cloze: ["和他同在","歡呼王"],
       keys: [["祝","巴蘭三次被請咒詛，卻說我奉命祝福","23:7–12、20"],["信","神非人，必不致說謊，也不致後悔","23:19"],["同","耶和華他的神和他同在","23:21"]],
       pic: "一位先知站在山頂，伸出的手本想咒詛，卻停在半空中；山下的帳棚營地，一片安穩。" },
  24: { ask: ["巴蘭說，有甚麼要出於雅各，興於以色列？",17,17], cloze: ["有星要出於雅各","有杖要興於以色列"],
       keys: [["華","雅各的帳棚何等華美，以色列的帳幕何其華麗","24:1–7"],["福","凡給你祝福的，願他蒙福","24:9"],["星","有星要出於雅各，有杖要興於以色列","24:17–19"]],
       pic: "夜空中有一顆特別明亮的星，照在曠野上一片安靜的帳棚之上；有一根王杖的影子，在星光下升起。" },
  25: { ask: ["神賜給非尼哈的約是甚麼？",12,12], cloze: ["平安的約","賜給他"],
       keys: [["亂","百姓在什亭與摩押女子行淫亂","25:1–2"],["忌","非尼哈為神有忌邪的心，為以色列人贖罪","25:7–13"],["約","神賜他平安的約，作永遠當祭司職任的約","25:12–13"]],
       pic: "一條分岔的路，一邊是燈火通明的帳棚，一邊是安靜的聖幕；一個人手握著杖，站在兩條路之間，望著聖幕的方向。" },
  26: { ask: ["被數的舊一代中，除了誰以外，連一個人也沒有存留？",65,65], cloze: ["迦勒","約書亞"],
       keys: [["數","在摩押平原，重新數點從二十歲以外能出去打仗的","26:1–4"],["地","按人數、拈鬮，分地為業","26:52–56"],["存","除了迦勒和約書亞，舊一代連一個人也沒有存留","26:64–65"]],
       pic: "兩個白髮的人站在新一代的年輕人中間，手拉著手；背後是曠野，前面是一條通向河對岸的路。" },
  27: { ask: ["耶和華怎樣說西羅非哈的女兒？",7,7], cloze: ["心中有聖靈","按手"],
       keys: [["女","西羅非哈的五個女兒，前來求父親的產業","27:1–4"],["產","耶和華說說得有理，把地分給她們為業","27:5–11"],["繼","摩西為會眾求牧人，約書亞被按手承接","27:15–23"]],
       pic: "五位女子站在會幕門口，輪流說話；一位老人在旁邊安靜聽著，最後雙手按在一位年輕人的頭上。" },
  28: { ask: ["常獻的燔祭，早晨和黃昏各獻多少？",4,4], cloze: ["早晨","黃昏"],
       keys: [["日","每日早晨一隻、黃昏一隻，是常獻的燔祭","28:1–8"],["安","安息日要獻兩隻羊羔","28:9–10"],["月","每月朔和節期，都要按日期獻給神","28:11–31"]],
       pic: "日出和日落之時，壇上各有一縷煙升起；兩股煙連成一條弧線，像一座橋跨過一整天。" },
  29: { ask: ["七月初一日要守為甚麼日子？",1,1], cloze: ["七月初一日","吹角"],
       keys: [["角","七月初一日，當守為吹角的日子","29:1–6"],["苦","七月初十日，要刻苦己心，甚麼工都不可做","29:7–11"],["棚","七月十五日起，要向耶和華守節七日","29:12–38"]],
       pic: "號角聲在山谷間迴盪；人們放下手中的工作，抬起頭來，望著天空。" },
  30: { ask: ["人若向耶和華許願或起誓，要怎樣？",2,2], cloze: ["不可食言","一切話行"],
       keys: [["願","人向耶和華許願或起誓","30:1–2"],["約","要約束自己，不可食言","30:2"],["行","必要按口中所出的一切話行","30:2"]],
       pic: "一個人把手放在胸前，口裡說出一句話；那句話化作一條細線，從他的口中連到他的手上，穩穩地做完一件事。" },
  31: { ask: ["軍長們報告，他們權下的兵怎樣？",49,49], cloze: ["計算總數","不短少一人"],
       keys: [["派","每支派打發一千人，照神的吩咐出去","31:1–6"],["潔","凡殺了人、摸了被殺的，要潔淨自己","31:19–24"],["獻","軍長們獻上金器，為生命贖罪","31:48–54"]],
       pic: "一排士兵站在營外，逐一點名，一個都沒有少；千夫長雙手捧著金器，走向會幕。" },
  32: { ask: ["摩西質問迦得子孫和呂便子孫甚麼？",6,6], cloze: ["弟兄去打仗","坐在這裡"],
       keys: [["牧","呂便、迦得的牲畜很多，看上了基列地","32:1–5"],["弟","你們的弟兄去打仗，你們竟坐在這裡嗎","32:6–15"],["行","在耶和華面前帶著兵器，與弟兄一同過河","32:16–32"]],
       pic: "河邊，兩個支派的人放下羊鞭，拿起兵器，與另外的支派一同走向對岸；身後留下羊群與家人在遠處守候。" },
  33: { ask: ["誰遵著耶和華的吩咐，記載以色列人所行的路程？",2,2], cloze: ["遵著","路程"],
       keys: [["記","摩西遵著耶和華的吩咐，記載所行的路程","33:1–2"],["程","從蘭塞起行，一站一站，直到何珥山","33:3–39"],["望","來到摩押平原，約旦河邊，望著應許之地","33:48–50"]],
       pic: "一幅長長的卷軸，上面畫著一站一站的帳棚，從左到右，最後一站，是河的對岸。" },
  34: { ask: ["這四圍的邊界以內，要作甚麼？",12,12], cloze: ["四圍的邊界","你們的地"],
       keys: [["界","迦南地有四境的邊界","34:1–12"],["分","拈鬮，分給九個半支派為業","34:13–15"],["首","每支派一位首領，幫助以利亞撒和約書亞分地","34:16–29"]],
       pic: "一張手繪的地圖，四邊畫著海、河、山、曠野；中間的土地被分成十二塊，每一塊上都有一個名字。" },
  35: { ask: ["神為甚麼說不可玷污所住之地？",34,34], cloze: ["玷污所住之地","住在以色列人中間"],
       keys: [["城","從所得為業的地中，給利未人城邑和郊野","35:1–8"],["逃","六座逃城，使誤殺人的可以逃到那裡，等候審判","35:9–15"],["潔","不可玷污所住之地，因為耶和華住在他們中間","35:33–34"]],
       pic: "一座城門敞開著，有人氣喘吁吁地跑進來；門口站著一位老人，伸手扶住他，城牆上寫著：逃城。" },
  36: { ask: ["西羅非哈的眾女兒怎樣行？",10,10], cloze: ["怎樣吩咐摩西","就怎樣行"],
       keys: [["嫁","女兒可以隨意嫁人，只是要嫁同宗支派的人","36:1–6"],["守","以色列人要各守各祖宗支派的產業","36:7–9"],["行","耶和華怎樣吩咐，她們就怎樣行","36:10–13"]],
       pic: "五位女子並肩站著，同時向前跨出一步；她們腳前的土地上，寫著一個家族的名字。" }
};
const MEM_TIPS = [
  ['闔上再想', '讀十遍不如闔上課文想一遍。想不起來也沒關係，「用力想」的那一下，正是記憶在生根。'],
  ['隔幾天再想', '剛讀完的一兩天忘得最快。在快忘未忘的時候拉回來一次，就能記得更久，所以複習要隔 1、3、7、21、60 天。'],
  ['少就是多', '一章只帶走一句金句、三個字。抓得住的，才帶得走。'],
  ['配一幅畫面', '文字加上畫面，記憶就多一個把手。想到那個畫面，經文就跟著回來。'],
  ['連到自己', '問一句「這跟我有甚麼關係」。與自己生命有關的，心會自動留下來。'],
  ['講給一個人', '能講給別人聽，才是真的懂了。講的時候，自己記得最牢。'],
  ['睡前三十秒', '睡前把金句在心裡過一遍，睡著的時候，大腦會替你把它存好。']
];

function memRoot(){ S.mem = S.mem || {}; S.mem.cards = S.mem.cards || {}; S.mem.ch = S.mem.ch || {}; S.mem.streak = S.mem.streak || { d:'', n:0 }; return S.mem; }
function memCh(n){ const r = memRoot(); return r.ch[n] = r.ch[n] || { rec:'', when:'', act:'', on:false }; }
function memDay(off){ const d = new Date(); d.setDate(d.getDate() + (off || 0)); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function memDiff(a, b){ const p = s => { const x = s.split('-'); return Date.UTC(+x[0], +x[1] - 1, +x[2]); }; return Math.round((p(a) - p(b)) / 86400000); }
function memRef(n){ return String(meta(n).mv.r).replace(/(\d+)--(\d+)/g,function(m,a,b){return a===b?a:a+'\u2013'+b;}).replace(/^民/, '民數記 '); }
function memAskRef(n){ const k = MEM_BANK[n].ask; return '民數記 ' + n + ':' + k[1] + (k[2] > k[1] ? '–' + k[2] : ''); }
function memAskTxt(n){ const k = MEM_BANK[n].ask, t = D.txt[n] || []; return t.slice(k[1] - 1, k[2]).join(''); }   /* 答案直接取經文（和合本），不另外改寫 */
function memAskHtml(n){ return `<p style="margin:0">「${esc(memAskTxt(n))}」</p><p class="muted sm" style="margin:6px 0 0">${esc(memAskRef(n))}</p>`; }
function memQuiz(n){ try { return (PHP_ASSESS[n] && PHP_ASSESS[n].quiz) || []; } catch(e){ return []; } }
function memBlank(n){ let t = meta(n).mv.t; MEM_BANK[n].cloze.forEach(w => { t = t.replace(w, '\u0001' + w + '\u0002'); }); return t; }
function memClozeHtml(n, open){
  const ref = memRef(n), i = ref.lastIndexOf(' '), bk = ref.slice(0, i), cv = ref.slice(i + 1);   /* 章節也要記：出處一起挖空 */
  return esc(memBlank(n)).replace(/\u0001([^\u0002]*)\u0002/g, (m, w) => open ? `<b class="mem-hit">${w}</b>` : `<span class="mem-gap">${'＿'.repeat(Math.max(2, w.length))}</span>`)
    + `<span class="mem-ref">${esc(bk)} ${open ? `<b class="mem-hit">${esc(cv)}</b>` : '<span class="mem-gap">＿:＿</span>'}</span>`;
}
function memVerseHtml(n){ return `${esc(meta(n).mv.t)}<span class="mem-ref">${esc(memRef(n))}</span>`; }

/* ---------- 卡片 ---------- */
function memIds(n){ const a = ['v', 'r', 'k', 'w']; memQuiz(n).forEach((q, i) => a.push('q' + i)); return a.map(x => n + '.' + x); }
function memCard(id){
  const p = id.split('.'), n = +p[0], k = p[1], b = MEM_BANK[n], m = meta(n);
  if (k === 'v') return { n, kind:'self', tag:'金句', q:`第 ${n} 章的金句怎麼說？連章節一起背出來。`, hint:memClozeHtml(n, false), a:`<p class="mem-verse">${esc(m.mv.t)}</p><p class="muted sm">${esc(memRef(n))}</p>` };
  if (k === 'r') return { n, kind:'self', tag:'章節', q:`「${m.mv.t}」這句話在聖經哪一卷、第幾章第幾節？`, a:`<p class="mem-verse">${esc(memRef(n))}</p>` };
  if (k === 'k') return { n, kind:'self', tag:'三字訣', q:`第 ${n} 章的三個字是哪三個？各代表甚麼？`, a:b.keys.map(x => `<p style="margin:8px 0"><b class="mem-key">${x[0]}</b>　${esc(x[1])}<span class="muted sm">（${x[2]}）</span></p>`).join('') };
  if (k === 'w') return { n, kind:'self', tag:'經文回想', q:b.ask[0] + '（第 ' + n + ' 章）', a:memAskHtml(n) };
  const q = memQuiz(n)[+k.slice(1)]; if (!q) return null;
  return { n, kind:'mc', tag:'回想題', q:q.q, o:q.o, ans:q.a, a:`<p>${esc(q.e)}</p>` };
}
function memSync(){ const r = memRoot(); let ch = 0; Object.keys(r.ch).forEach(n => { if (r.ch[n].on && MEM_BANK[n]) memIds(+n).forEach(id => { if (!r.cards[id]){ r.cards[id] = { lv:0, due:memDay(1), n:0 }; ch = 1; } }); }); if (ch) save(); }
function memDue(){ const t = memDay(), c = memRoot().cards; return Object.keys(c).filter(id => c[id].due <= t && memCard(id)); }
function memNext(){ const c = memRoot().cards; let d = ''; Object.keys(c).forEach(id => { if (!d || c[id].due < d) d = c[id].due; }); return d; }
function memDoneToday(){ return memRoot().streak.d === memDay(); }
function memOn(n){
  const r = memRoot(), st = memCh(n); if (st.on) return;
  st.on = true; st.onDate = memDay();
  memIds(n).forEach(id => { if (!r.cards[id]) r.cards[id] = { lv:0, due:memDay(1), n:0 }; });
  save(); toast('已加入複習，明天開始'); render();
}
function memGrade(id, g){   /* g：2 記得　1 模糊　0 忘了 */
  const c = memRoot().cards[id]; if (!c) return;
  c.n = (c.n || 0) + 1; c.last = memDay();
  if (g === 2){ c.due = memDay(MEM_IV[Math.min(c.lv, MEM_IV.length - 1)]); c.lv = Math.min(c.lv + 1, MEM_IV.length); }
  else if (g === 1){ c.due = memDay(1); }
  else { c.lv = 0; c.due = memDay(1); }
  save();
}

/* ---------- 每章的「記憶」分頁 ---------- */
let MEM_TMR = 0;
function memFlush(){
  const root = $('#mem'); if (!root) return; const st = memCh(+root.getAttribute('data-n'));
  ['rec', 'when', 'act'].forEach(k => { const e = root.querySelector('[data-mf="' + k + '"]'); if (e) st[k] = e.value; });
}
function memInput(){ clearTimeout(MEM_TMR); MEM_TMR = setTimeout(() => { memFlush(); save(); }, 350); }
function memShow(btn){ const box = btn.parentNode.querySelector('.mem-ans'); if (box){ box.style.display = 'block'; btn.style.display = 'none'; } }
function memCloze(n){   /* 遮幾個字 →（看答案）整句顯示 →（再全部遮起來）整句遮住 →（看答案）整句顯示 … */
  const el = $('#mem-cz'); if (!el) return; const open = el.getAttribute('data-open') === '1';
  if (open){ el.setAttribute('data-open', '2'); el.classList.add('hid'); $('#mem-czb').textContent = '看答案'; }
  else { el.setAttribute('data-open', '1'); el.classList.remove('hid'); el.innerHTML = memClozeHtml(n, true); $('#mem-czb').textContent = '再全部遮起來'; }
}
function memHide(el){ el.classList.toggle('hid'); }   /* 點金句：整句遮住／恢復 */
function memSay(n){ const m = meta(n); try { speak(m.mv.t + '。' + memRef(n), '本章金句'); } catch(e){} }
function memShareText(n){
  const m = meta(n), b = MEM_BANK[n], st = memCh(n);
  let t = `【民數記 第 ${n} 章　${m.t}】\n「${m.mv.t}」（${memRef(n)}）\n三個字：${b.keys.map(x => x[0] + '—' + x[1]).join('；')}\n`;
  if (st.rec.trim()) t += `我的領受：${st.rec.trim()}\n`;
  if (st.when.trim() || st.act.trim()) t += `今天就做：${st.when.trim() || '＿＿'}的時候，我要${st.act.trim() || '＿＿'}。\n`;
  t += '—— 321民數記講義';
  try { if (S.set.sc && typeof toSC === 'function') t = toSC(t); } catch(e){}
  return t;
}
async function memShare(n){
  memFlush(); save(); const text = memShareText(n);
  if (navigator.share){ try { await navigator.share({ text:text }); return; } catch(e){ if (e && e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(text); toast('已複製，貼給你想分享的那一位'); return; } catch(e){}
  prompt('請複製下面的內容', text);
}
function cMem(n){
  const b = MEM_BANK[n]; if (!b) return '';
  const m = meta(n), st = memCh(n), ask = (q, a) => `<div class="mem-q"><p><b>${q}</b></p><button class="btn" onclick="memShow(this)">想好了，看答案</button><div class="mem-ans mem-tap" onclick="memHide(this)">${a}</div></div>`;
  let h = `<div id="mem" data-n="${n}">`;
  h += `<div class="card mem-c"><p class="eyebrow">一　一句帶走</p>
    <p class="mem-verse mem-tap" onclick="memHide(this)">${memVerseHtml(n)}</p>
    <p class="muted sm" style="margin:4px 0 12px">點一下，金句和章節就一起遮住，試著連章節背出來；再點一下恢復。</p>
    <p class="muted" style="margin:0 0 6px">遮住幾個字和章節，先在心裡補上，再看答案：</p>
    <p class="mem-verse mem-tap" id="mem-cz" data-open="0" onclick="memCloze(${n})">${memClozeHtml(n, false)}</p>
    <div class="row"><button class="btn" id="mem-czb" onclick="memCloze(${n})">看答案</button><button class="btn" onclick="memSay(${n})">🔊 聽金句</button></div></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">二　三字訣</p><p class="mem-keys">${b.keys.map(x => `<b class="mem-key">${x[0]}</b>`).join('<span class="muted">、</span>')}</p>
    <p class="muted" style="margin:0 0 4px">先想每個字代表甚麼，再點開。點答案可以再遮住。</p>
    ${b.keys.map(x => `<div class="mem-q" style="margin-top:8px"><button class="btn" onclick="memShow(this)"><b>${x[0]}</b>　是甚麼？</button><div class="mem-ans mem-tap" onclick="memHide(this)"><b class="mem-key">${x[0]}</b>　${esc(x[1])}<span class="muted sm">（${x[2]}）</span></div></div>`).join('')}</div>`;
  h += `<div class="card mem-c"><p class="eyebrow">三　一幅畫面</p><p style="margin:0">${esc(b.pic)}</p><p class="muted sm" style="margin:10px 0 0">閉上眼睛，把這幅畫面在心裡看一遍。</p></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">四　闔上回想</p><p class="muted" style="margin:0 0 4px">不翻課文，先說出來（說出聲音更好），再看答案。想不起來也沒關係。</p>
    <p class="muted sm" style="margin:0 0 4px">看過答案後，點一下答案就遮住，默想、說出來；再點一下，對照自己說的對不對。</p>
    ${ask('1　' + esc(b.ask[0]), memAskHtml(n))}
    ${ask('2　用自己的話說：這一章最重要的一件事是甚麼？', esc(m.truth).replace(/\n/g, '<br><br>'))}
    ${ask('3　這一章要我這一週做甚麼？', esc(m.prac.main))}</div>`;
  h += `<div class="card mem-c"><p class="eyebrow">五　對我說話</p><p class="muted" style="margin:0 0 8px">這一章，神對我說了甚麼？寫一句就好。</p>
    <textarea class="mem-in" rows="3" data-mf="rec" oninput="memInput()" placeholder="這一章，我最大的領受是……">${esc(st.rec)}</textarea></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">六　今天就做</p><p class="muted" style="margin:0 0 8px">講好時間和地方，就容易做到。</p>
    <p style="margin:0 0 6px">今天</p><input class="mem-in" data-mf="when" oninput="memInput()" placeholder="例如：晚飯後、開會前" value="${esc(st.when)}">
    <p style="margin:10px 0 6px">的時候，我要</p><input class="mem-in" data-mf="act" oninput="memInput()" placeholder="例如：向太太說一句感謝" value="${esc(st.act)}"></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">七　講給一個人</p><p class="muted" style="margin:0 0 10px">把金句、三個字和你的領受，傳給你的「2」或小家。講過一次，自己記得最牢。</p>
    <button class="btn" onclick="memShare(${n})">分享這一章</button></div>`;
  h += `<div class="card mem-c mem-go"><p class="eyebrow">八　隔幾天再想一次</p>`
    + (st.on ? `<p style="margin:0 0 10px">✓ 這一章已加入複習。到期的卡片會出現在首頁「今日複習」。</p><button class="btn" onclick="go('today')">回首頁</button>`
             : `<p style="margin:0 0 10px">把這一章加入「今日複習」：明天、第 3 天、第 7 天、第 21 天、兩個月後，各回想一次，每次約三分鐘。</p><button class="btn pri" onclick="memOn(${n})">加入每日複習</button>`)
    + `<p class="muted sm" style="margin:12px 0 0">睡前三十秒：今晚睡前，把金句在心裡過一遍。</p></div>`;
  h += `<details class="card mem-c"><summary><b>為甚麼這樣記得住？七個要訣</b></summary>${MEM_TIPS.map((t, i) => `<p style="margin:10px 0 0"><b>${i + 1}　${t[0]}</b><br><span class="muted">${t[1]}</span></p>`).join('')}
    <p class="muted sm" style="margin:12px 0 0">方法只是鬆土澆水，叫真理生根結果的是聖靈。「我將你的話藏在心裡，免得我得罪你。」（詩篇 119:11）</p></details>`;
  return h + '</div>';
}
/* 講義分頁最後的提要卡 */
function memTeaser(n){
  const b = MEM_BANK[n]; if (!b) return '';
  const m = meta(n);
  return `<div class="card mem-c" style="margin-top:18px"><p class="eyebrow">記在心裡</p>
    <p class="mem-verse mem-tap" onclick="memHide(this)">${memVerseHtml(n)}</p><p class="muted sm" style="margin:4px 0 10px">點金句可連章節一起遮住／恢復</p>
    <p style="margin:0 0 12px">三個字：${b.keys.map(x => `<b class="mem-key">${x[0]}</b>`).join('、')}</p>
    <button class="btn pri" onclick="go('course',${n},'mem')">做這一課的記憶練習</button>
    <p class="muted sm" style="margin:10px 0 0">讀完先別走：闔上課文想一遍，比再讀一遍記得更久。</p></div>`;
}
/* 首頁的「今日複習」 */
function memHome(){
  memSync(); const r = memRoot(), total = Object.keys(r.cards).length;
  if (!total) return `<div class="card mem-c mem-home"><p class="eyebrow">今日複習</p><p style="margin:0 0 10px">讀過容易忘。讀完一章，到那一章的「記憶」分頁做一次練習，再加入複習，真理就一步步存在心裡。</p><button class="btn" onclick="go('course',${S.last || 1},'mem')">看第 ${S.last || 1} 章的記憶練習</button></div>`;
  const due = memDue().length, sk = r.streak.n && memDiff(memDay(), r.streak.d) <= 1 ? r.streak.n : 0;
  if (due) return `<div class="card mem-c mem-home"><p class="eyebrow">今日複習</p><p style="margin:0 0 10px">今天有 <b class="mem-key">${Math.min(due, MEM_MAX)}</b> 張卡片到期，約三分鐘。${sk ? `已連續 ${sk} 天。` : ''}</p><button class="btn pri" onclick="memOpen()">開始複習</button></div>`;
  const nx = memNext(), dd = nx ? memDiff(nx, memDay()) : 0;
  return `<div class="card mem-c mem-home"><p class="eyebrow">今日複習</p><p style="margin:0">${memDoneToday() ? '✓ 今天的複習做完了。' : '今天沒有到期的卡片。'}${sk ? `已連續 ${sk} 天。` : ''}${nx ? `下一次：${dd <= 1 ? '明天' : dd + ' 天後'}。` : ''}</p></div>`;
}

/* ---------- 複習畫面（蓋在最上層） ---------- */
let MEM_Q = [], MEM_I = 0, MEM_ST = { ok:0, all:0 }, MEM_AGAIN = {};
function memOpen(){
  let q = memDue(); if (!q.length){ toast('今天沒有到期的卡片'); return; }
  for (let i = q.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); const t = q[i]; q[i] = q[j]; q[j] = t; }   /* 不同章混著複習 */
  MEM_Q = q.slice(0, MEM_MAX); MEM_I = 0; MEM_ST = { ok:0, all:0 }; MEM_AGAIN = {};
  let ov = $('#mem-ov'); if (!ov){ ov = document.createElement('div'); ov.id = 'mem-ov'; document.body.appendChild(ov); }
  document.documentElement.style.overflow = 'hidden'; memDraw();
}
function memClose(){ const ov = $('#mem-ov'); if (ov) ov.remove(); document.documentElement.style.overflow = ''; render(); }
function memDraw(){
  const ov = $('#mem-ov'); if (!ov) return;
  if (MEM_I >= MEM_Q.length) return memFinish();
  const id = MEM_Q[MEM_I], c = memCard(id);
  let h = `<div class="mem-top"><span>今日複習　${MEM_I + 1} / ${MEM_Q.length}</span><button class="btn" onclick="memClose()">關閉</button></div>
    <div class="mem-body"><p class="eyebrow">第 ${c.n} 章 · ${c.tag}</p><p class="mem-ques">${esc(c.q)}</p>`;
  if (c.kind === 'mc'){
    const od = c.o.map((o, j) => j); for (let i = od.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); const t = od[i]; od[i] = od[j]; od[j] = t; }   /* 選項每次換位置，免得只記住「第幾個」 */
    h += od.map(j => `<button class="mem-opt" data-j="${j}" onclick="memPick(${j})">${esc(c.o[j])}</button>`).join('') + `<div class="mem-ans" id="mem-a"></div>`;
  } else {
    h += (c.hint ? `<p class="mem-verse" style="opacity:.75">${c.hint}</p>` : '')
      + `<p class="muted">先在心裡（或開口）回答，再看答案。</p><button class="btn pri mem-wide" id="mem-sb" onclick="memReveal()">看答案</button>
      <div class="mem-ans" id="mem-a">${c.a}<p style="margin:16px 0 8px"><b>你記得多少？</b></p>
      <div class="mem-gr"><button class="btn" onclick="memAns(0)">忘了</button><button class="btn" onclick="memAns(1)">模糊</button><button class="btn pri" onclick="memAns(2)">記得</button></div></div>`;
  }
  ov.innerHTML = h + '</div>'; ov.scrollTop = 0;
}
function memReveal(){ $('#mem-a').style.display = 'block'; $('#mem-sb').style.display = 'none'; }
function memPick(j){
  const c = memCard(MEM_Q[MEM_I]), ok = j === c.ans, box = $('#mem-a'); if (box.getAttribute('data-done')) return; box.setAttribute('data-done', '1');
  document.querySelectorAll('#mem-ov .mem-opt').forEach(b => { const k = +b.getAttribute('data-j'); b.disabled = true; if (k === c.ans) b.classList.add('ok'); else if (k === j) b.classList.add('no'); });
  box.innerHTML = `<p><b>${ok ? '答對了。' : '再記一次：'}</b></p>${c.a}<button class="btn pri mem-wide" onclick="memAns(${ok ? 2 : 0})">下一張</button>`; box.style.display = 'block';
}
function memAns(g){
  const id = MEM_Q[MEM_I];
  if (!MEM_AGAIN[id]){ memGrade(id, g); MEM_ST.all++; if (g === 2) MEM_ST.ok++; if (g === 0){ MEM_AGAIN[id] = 1; MEM_Q.push(id); } }   /* 忘了的，這一輪最後再看一次（不重複計分） */
  MEM_I++; memDraw();
}
function memFinish(){
  const r = memRoot(), t = memDay();
  if (r.streak.d !== t){ r.streak.n = (r.streak.d && memDiff(t, r.streak.d) === 1) ? r.streak.n + 1 : 1; r.streak.d = t; save(); }
  const nx = memNext(), dd = nx ? memDiff(nx, t) : 0, left = memDue().length;
  $('#mem-ov').innerHTML = `<div class="mem-top"><span>今日複習</span><button class="btn" onclick="memClose()">關閉</button></div>
    <div class="mem-body" style="text-align:center"><p style="font-size:44px;margin:26px 0 6px">✓</p><p class="mem-ques">今天的複習做完了</p>
    <p>${MEM_ST.all} 張裡記得 ${MEM_ST.ok} 張。${r.streak.n > 1 ? `已連續 ${r.streak.n} 天。` : ''}</p>
    <p class="muted">${left ? `還有 ${left} 張到期，可以明天再做。` : (nx ? `下一次複習：${dd <= 1 ? '明天' : dd + ' 天後'}。` : '')}</p>
    <p class="muted" style="margin:22px 0">「我將你的話藏在心裡，免得我得罪你。」（詩篇 119:11）</p>
    <button class="btn pri mem-wide" onclick="memClose()">完成</button></div>`;
}

(function(){
  const st = document.createElement('style'); st.id = 'mem321-css';
  st.textContent = `.mem-c{margin-top:14px;font-size:18px;line-height:1.75}.mem-c .eyebrow{margin:0 0 8px}
.mem-verse{font-size:21px;line-height:1.7;font-weight:700;margin:0}.mem-tap{cursor:pointer;border-radius:8px;-webkit-tap-highlight-color:transparent}.mem-tap.hid{color:transparent;background:repeating-linear-gradient(135deg,var(--line) 0 8px,var(--paper) 8px 16px);user-select:none;-webkit-user-select:none}
.mem-ref{display:block;font-size:.78em;font-weight:400;color:var(--dusk);margin-top:2px}.mem-tap.hid *{color:transparent!important;text-decoration-color:transparent!important}
.mem-gap{letter-spacing:1px;color:var(--brass)}.mem-hit{color:var(--pine);text-decoration:underline}
.mem-keys{font-size:30px;margin:0 0 6px}.mem-key{color:var(--pine);font-size:1.12em}
.mem-q{margin-top:12px}.mem-q p{margin:0 0 8px}.mem-ans{display:none;margin-top:10px;padding:12px 14px;border-radius:12px;border:1px solid var(--line);background:var(--paper)}
.mem-in{width:100%;box-sizing:border-box;font:inherit;font-size:18px;padding:11px 12px;border-radius:12px;border:1px solid var(--line);background:var(--paper);color:var(--ink)}
.mem-c .btn,.mem-top .btn,#mem-ov .btn{font-size:17px;padding:11px 16px}.mem-home{border-left:5px solid var(--brass)}.mem-go{border-left:5px solid var(--pine)}
details.mem-c summary{cursor:pointer}
#mem-ov{position:fixed;inset:0;z-index:9000;background:var(--paper);color:var(--ink);overflow:auto;-webkit-overflow-scrolling:touch;font-size:19px;line-height:1.75}
.mem-top{position:sticky;top:0;display:flex;justify-content:space-between;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top)) 16px 10px;background:var(--paper);border-bottom:1px solid var(--line);font-weight:700}
.mem-body{max-width:640px;margin:0 auto;padding:18px 16px calc(40px + env(safe-area-inset-bottom))}.mem-ques{font-size:22px;font-weight:700;line-height:1.6;margin:6px 0 16px}
.mem-opt{display:block;width:100%;box-sizing:border-box;text-align:left;font:inherit;font-size:19px;line-height:1.6;padding:13px 14px;margin:10px 0;border-radius:14px;border:1.5px solid var(--line);background:var(--card);color:var(--ink)}
.mem-opt.ok{border-color:var(--pine);background:color-mix(in srgb,var(--pine) 16%,var(--card))}.mem-opt.no{border-color:var(--clay);background:color-mix(in srgb,var(--clay) 16%,var(--card))}
.mem-wide{display:block;width:100%;margin-top:16px}.mem-gr{display:flex;gap:10px}.mem-gr .btn{flex:1 1 0;padding:14px 6px}`;
  document.head.appendChild(st);
  /* 本檔比主程式晚載入：首頁已經畫過一次，補畫一次讓「今日複習」出現 */
  try { if (typeof render === 'function' && typeof R !== 'undefined' && R && R.tab === 'today' && S.set.role) render(); } catch(e){}
})();

/* 生態系（due1231）：把各張卡的到期日統計放到共用的地方（eco321.due），空中團契首頁「接著上次」才知道這一卷今天有幾張要複習 */
function memEcoPub(){ try { const id = window.ECO321_ME || location.pathname.split('/').filter(Boolean)[0] || ''; if (!id) return; const c = memRoot().cards, by = {}; let n = 0; Object.keys(c).forEach(k => { if (c[k] && c[k].due){ by[c[k].due] = (by[c[k].due] || 0) + 1; n++; } }); const o = JSON.parse(localStorage.getItem('eco321.due') || '{}'); if (n) o[id] = by; else delete o[id]; localStorage.setItem('eco321.due', JSON.stringify(o)); } catch(e){} }
try { setTimeout(memEcoPub, 1500); document.addEventListener('visibilitychange', memEcoPub); window.addEventListener('pagehide', memEcoPub); } catch(e){}
