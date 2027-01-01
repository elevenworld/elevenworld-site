window.ELEVEN_DATA.life = {
  topics: {
    taiji: { zh: "内功太极", en: "Internal tai chi" },
    brush: { zh: "书法", en: "Calligraphy" },
    changes: { zh: "易经", en: "I Ching" },
    dharma: { zh: "佛学", en: "Buddhist studies" }
  },
  path(note) {
    return `#/life/${note.topic}/${note.slug}`;
  },
  sections(note, lang) {
    const local = note[lang];
    const parts = local.sections ?? [{ paragraphs: local.paragraphs }];
    const label = local.sections ? (lang === "zh" ? "原文" : "English translation") : (lang === "zh" ? "正文" : "Text");
    return parts.map((part, index) => ({
      id: `note-part-${index + 1}`,
      heading: part.date || label,
      date: part.date,
      paragraphs: part.paragraphs
    }));
  },
  notes: [
    {
      id: "step", topic: "taiji", slug: "taijiquan-lun",
      sources: [
        { zh: "陈微明《太极拳术》，1925 年，第 53–56 页", en: "Chen Weiming, Taijiquan Shu, 1925, pp. 53–56",
          url: "https://upload.wikimedia.org/wikipedia/commons/f/fa/NLC511-027032013013754-17388_%E5%A4%AA%E6%A5%B5%E6%8B%B3%E8%A1%93.pdf#page=126" }
      ],
      zh: {
        title: "太极拳论", credit: "张三丰（传）", lead: "一举动，周身俱要轻灵，尤须贯串。气宜鼓荡，神宜内敛。",
        sections: [
          { paragraphs: [
            "一举动，周身俱要轻灵，尤须贯串。气宜鼓荡，神宜内敛。无使有凸凹处，无使有断续处。",
            "其根在脚，发于腿，主宰于腰，形于手指。由脚而腿而腰，总须完整一气，向前退后，乃得机得势。",
            "有不得机得势处，身便散乱，其病必于腰腿求之。上下前后左右皆然。凡此皆是意，不在外面。有上即有下，有前即有后，有左即有右。",
            "如意要向上，即寓下意。若将物掀起而加以挫之之力，斯其根自断，乃坏之速而无疑。",
            "虚实宜分清楚，一处自有一处虚实，处处总此一虚实。周身节节贯串，无令丝毫间断耳。",
            "长拳者，如长江大海，滔滔不绝也。",
            "十三势者，掤捋挤按、采挒肘靠，此八卦也。进步、退步、右顾、左盼、中定，此五行也。掤捋挤按，即坎离震兑四正方也。采挒肘靠，即乾坤艮巽四斜角也。进退顾盼定，即金木水火土也。"
          ] }
        ]
      },
      en: {
        title: "The Taijiquan Treatise", credit: "Attributed to Zhang Sanfeng",
        lead: "As soon as you move, your whole body must be light and nimble. Above all, every part must be connected. Let the qi surge and the spirit gather within.",
        sections: [
          { paragraphs: [
            "As soon as you move, your whole body must be light and nimble. Above all, every part must be connected. Let the qi surge and the spirit gather within. Allow no protrusions or hollows, no breaks in the flow.",
            "Movement is rooted in the feet, springs from the legs, is governed by the waist, and takes form in the fingers. From the feet through the legs to the waist, all must be one unbroken whole. Only then, advancing or retreating, can you seize the moment and gain the advantage.",
            "Wherever you fail to seize the moment and gain the advantage, the body falls into disarray. Look for the fault in the waist and legs. This holds true for up and down, forward and back, left and right. All of this lies in the intent. It is nowhere to be found in the outward form. Where there is up, there is down. Where there is forward, there is back. Where there is left, there is right.",
            "In the very intent to move upward there must also be the intent to move downward. If you lift something while applying a downward force to it, its root will break of itself, and its collapse will be swift and certain.",
            "Distinguish clearly between empty and full. Each part has its own emptiness and fullness, yet everywhere it is the same emptiness and fullness. Throughout the body, each joint must connect to the next without the slightest break.",
            "Long Boxing is like the Yangtze River and the vast ocean, surging on without cease.",
            "Of the Thirteen Postures, warding off, rolling back, pressing, pushing, plucking, splitting, striking with the elbow, and striking with the shoulder correspond to the Eight Trigrams. Stepping forward, stepping back, looking right, glancing left, and holding the center correspond to the Five Phases. Warding off, rolling back, pressing, and pushing are Kan, Li, Zhen, and Dui, the four cardinal directions. Plucking, splitting, striking with the elbow, and striking with the shoulder are Qian, Kun, Gen, and Xun, the four corners. Advancing, retreating, looking right, glancing left, and holding the center are metal, wood, water, fire, and earth."
          ] }
        ]
      }
    },
    {
      id: "stroke", topic: "brush", slug: "lanting",
      plate: {
        path: "/assets/life/TB-1351_E0110738.jpg",
        preview: "/assets/life/TB-1351_E0110738-detail.webp",
        zh: "《兰亭十三跋》局部，右起第二、三列「人」「往」下的重文符号。",
        en: "Detail from the Thirteen Colophons on the Lanting. The marks below 人 and 往 in the second and third columns from the right indicate repetition."
      },
      sources: [
        { zh: "章字书《兰亭十三跋》作品记与第 4 页释文", en: "Zhangzishu, work notes and transcription of leaf 4" },
        { zh: "原图来自 ColBase 国立文化财机构藏品综合检索系统，东京国立博物馆藏《定武兰亭序》独孤本，TB-1351，E0110738",
          en: "Image from ColBase, National Institutes for Cultural Heritage. Tokyo National Museum, Dugu copy of the Dingwu Lanting, TB-1351, E0110738",
          url: "https://colbase.nich.go.jp/collection_items/tnm/TB-1351" }
      ],
      zh: {
        title: "赵孟頫的第二个「人」写在哪里？",
        credit: "章字书 · 《兰亭十三跋》读帖记",
        lead: "释文上明明写着「人人有之」，回到墨迹里找，却只看见一个舒展开的「人」字。",
        paragraphs: [
          "元代至大三年，赵孟頫乘船北上，途中从独孤长老处得了一本《定武兰亭序》。一个多月里，他在船上把这卷拓本展了又收，陆续写下十三段跋语。今天看到的这页墨迹，纸边还留着火烧的痕迹。",
          "从右边数到第二列。「人」的一撇一捺向两边舒展，正下方落了两个小小的墨点，再往下便是「有」。移到左边一列，「往」的下面也有两点，接着就写「家」。",
          "这是重文符号，提示把前一个字再读一遍。章字书整理释文时，把两处分别录成「人人」和「往往」。念出声来，两个字各占一拍。看纸面，第二拍却轻得多，只用了两点。",
          "临到这里，可以在纸上写两行「人人有之」。一行把两个「人」都写足，另一行照原帖落两点。写到「有」的第一横时，留心笔锋从哪里来，也看看两个「有」各落在纸上的什么地方。",
          "再读赵孟頫说的「书法以用笔为上」，眼前便有了一个很小的例子。单把那个「人」字剪出来，撇捺都在。把它放回这一列，才看见笔是怎样离开它，走到下一个字的。"
        ]
      },
      en: {
        title: "Where did Zhao Mengfu put the second 人?",
        credit: "Zhangzishu · Reading the Thirteen Colophons on the Lanting",
        lead: "The transcription clearly reads 人人有之, “everyone had one.” But in the original handwriting, I can find only one 人, its two strokes spread wide.",
        paragraphs: [
          "In 1310, the third year of the Zhida era of the Yuan dynasty, Zhao Mengfu traveled north by boat. On the way he obtained a rubbing of the Dingwu Lanting Preface from the elder monk Dugu. For over a month he unrolled it and rolled it back up on board, adding thirteen colophons along the way. The edges of this surviving leaf still bear the marks of a fire.",
          "Count two columns from the right. Below the two sweeping strokes of 人 sit two small dots of ink, then 有. One column to the left, another pair of dots follows 往, just before 家.",
          "These two dots tell the reader to repeat the preceding character. In its transcription, Zhangzishu writes out both pairs in full, 人人 and 往往. Read either pair aloud and each character takes one beat. On paper the second beat is much lighter, just two dots.",
          "Try copying 人人有之 twice. Write both instances of 人 in full the first time. On the second pass, follow Zhao and substitute two dots. As you begin the horizontal stroke of 有, notice where the brush has come from and where each 有 lands.",
          "Here is a small example of what Zhao Mengfu meant when he wrote, “In calligraphy, the use of the brush comes first.” Cut out the character 人 and both strokes are there. Put it back in the column and you can see how the brush leaves it and moves on to the next character."
        ]
      }
    },
    {
      id: "timing", topic: "changes", slug: "dui",
      sources: [
        { zh: "Yaomancy 六爻研习 · 酉月辛亥日手动排盘与逐爻推导", en: "Yaomancy · A chart drawn by hand and examined line by line for a Xinhai day in the month of You" },
        { zh: "中国哲学书电子化计划《周易·兑》", en: "Chinese Text Project, Zhouyi, Dui",
          url: "https://ctext.org/book-of-changes/dui/zh" },
        { zh: "中国哲学书电子化计划《增删卜易·元神忌神衰旺章第十》", en: "Chinese Text Project, Zengshan Buyi, chapter 10 on the strength and weakness of the supporting and opposing lines",
          url: "https://ctext.org/wiki.pl?if=gb&res=497805" }
      ],
      zh: {
        title: "读兑卦，和朋友争一处「空」",
        credit: "易经六爻研习 · 《增删卜易》卦例",
        lead: "同一张卦，两个人都看见了「空」。一个人据此质疑，另一个人却从中读出了时间的分寸。",
        paragraphs: [
          { quote: "丽泽，兑。君子以朋友讲习。" },
          "兑卦上下都是泽。《象传》从两泽相连，想到朋友相聚，一起讲论、研习。翻到《增删卜易》里一则兑卦，恰好能看见两个人怎样拿着同一张卦，问到彼此的分歧处。",
          "酉月辛亥日，有人问求财，得兑为泽，初爻、五爻动，变雷水解。把六爻从下往上排开，先找这件事在卦里落在哪里。按六爻的取法，问财就看妻财爻。本卦二爻是妻财卯木，便取它作「用神」。",
          "问卦人有一番道理。酉月，酉金既克卯木，又与卯相冲，叫作月破。辛亥日所在的这一旬，寅、卯又恰好落空。亥水虽能生木，卯木眼下仍有空、破两重难处。再看初爻，巳火逢亥日相冲，变出的寅木也在旬空之中。凭什么还说能见到财？",
          "野鹤老人答道，「神兆机于动」。这卦有两爻动，他的解释落在最底下一爻。初爻巳火发动，化出的寅木也是妻财。依书中这段解释，寅木能生巳火，巳火又能生代表问卦人的世爻未土。寅木眼下落空，恰好解释了为什么此刻还见不到。等到甲寅日，换了新的一旬，寅木出了空。按书中记述，问卦人果然在寅日见了面，得了财。",
          "重读这段问答，最值得留在纸上的，是问卦人那一长串不解。若只抄下末尾的结果，很容易把二爻的卯木和初爻变出的寅木读成同一个「财」。朋友坐在对面，指着卦多问一句「你说的是哪一爻」，两个人才有机会把这一步看清楚。"
        ]
      },
      en: {
        title: "Reading Dui with a friend — what does “empty” mean?",
        credit: "Liu Yao studies · A case from Zengshan Buyi",
        lead: "Two people read the same chart and both see “empty.” One takes it as grounds for doubt. The other sees a clue about timing.",
        paragraphs: [
          { quote: "Lakes joined together form Dui. Thus the exemplary person joins friends in discussion and study." },
          "In Dui, a lake sits above a lake. The Commentary on the Images sees in those adjoining waters a gathering of friends who talk and study together. A case in Zengshan Buyi shows two people reading the same Dui chart and questioning each other until they reach the point where they disagree.",
          "On a Xinhai day in the month of You, someone asked about acquiring money. The first and fifth lines of Dui, Lake over Lake, changed to give Xie, Thunder over Water. Lay out the six lines from the bottom up. Which line represents the question? In Liu Yao, a question about money calls for the Wealth line. Here that is Mao wood on the second line, which we take as the focus of the reading (yongshen).",
          "The questioner had a point. In the month of You, You metal both controls Mao wood and clashes with Mao. This clash is called a monthly break. Yin and Mao both fall in the void of the ten-day cycle that includes the Xinhai day. Although the day’s Hai water can nourish wood, Mao wood faces both the void and the monthly break. On the bottom line, Si fire clashes with the day’s Hai, and the Yin wood it changes into is also in the void. How could anyone still expect the money to come?",
          "Old Man Wild Crane replied, “The clue to the omen lies in movement.” Two lines change, but he focuses on the bottom one. Si fire changes into Yin wood, another Wealth line. As the book explains, Yin wood can nourish Si fire, which in turn nourishes Wei earth on the Shi line representing the questioner. Yin wood is in the void for now. That explains the delay. A new ten-day cycle begins on the Jiayin day, when Yin leaves the void. The book records that the questioner did indeed meet the other person and receive the money on the day of Yin.",
          "Rereading this exchange, what I most want to put on paper is the questioner’s long string of doubts. Copy only the outcome and it is easy to confuse the two instances of Wealth, Mao wood on the second line and Yin wood emerging from the first. A friend across the table points to the chart and asks, “Which line do you mean?” Only then do we have a chance to see this step clearly together."
        ]
      }
    },
    {
      id: "bell", topic: "dharma", slug: "what-is-dharma",
      sources: [
        { zh: "妙喜莲慈《什么是佛法》", en: "Miaoxi Lianci (妙喜莲慈), What Is the Dharma?" }
      ],
      zh: {
        title: "什么是佛法", credit: "妙喜莲慈", lead: "愿信者不迷，清净具足",
        sections: [
          { date: "2022年3月17日 22:07", paragraphs: [
            "愿信者不迷，清净具足",
            "愿信佛者不迷信，相信因缘果报，深信因果法则，愿人人有颗喜悦的心，这些是我用生命换来的一些方法和实践的体悟，愿您能够做回您真正喜悦的自己，了解佛法就是了解生命。",
            "佛法就是借前者古人（修行已经得道成就的圣者）明理和方法，解脱还要靠自己实际行动去修和做到，才能成就佛果。佛说人人具足佛性，人人具有成佛的清净自性，就看自己的方向。",
            "---",
            "在娑婆世界没有什么值得去贪念的，贪来贪去只是多了一些心念上的烦恼，未必真正得到过，得到后也未必真正安心过，得到了安心又何必多一念去抓的心念呢？经常要反问自己，我来到这个世间到底想得到什么？当你吃不上饭的时候想吃饱穿暖，当真正拥有了，你又想得到更多，更多是多少？攀比心和名利开始启动，烦恼更重，这些都是外表光滑做给别人看的，你自己真正踏实过吗？",
            "在这个世间，每个人的福报和德行都不一样。你想和谁攀比？估计您还在半路上就被自己折腾的累死了，这个时候你还想拥有什么？还想得到什么？当自己面临死亡的时候，娑婆世界再华丽也只是做了一场梦而已，也逃不过六道轮回和生老病死各种灾难，早知这样何不早醒，活在当下知足眼前。",
            "---",
            "人真正的享受，不是外在有无多少物质和美丑，而是心安。心安的基础是对人对事诚恳、坦然、和善、知足，不被自己的欲望所主宰，不为得失所主宰，不为别人眼中的美丑善恶所主宰自己的内心世界，不为人情世故所主宰，不为名利所主宰，不为语言文字所主宰，心不被万物所奴隶，只为一颗干干净净的心而做主人，心做万物的主人，不被万物所缠绕。",
            "修行就是不断的释放过去所发生的一切在心里停留的东西，放下一念就通窍一念，执着一念就堵塞一念，通和塞在这里，一念不堵一通百通，万法无非就是同一颗心出，没有第二第三。",
            "读万卷书无非就是把了解他人的习惯用来了解自己，随时了解自己内心的动态才是根本，万卷书表达的依然是让一颗心痛。放下万缘，意识不被纠缠，就是解脱之门。",
            "大道、万法都在自己的内心，一转念之间。修行诵咒念佛的目的是为了转化自己，淡化妄念，让自己的觉醒能够强大，随时看到自己的问题，才能解决问题，这是根本目的。最后才能觉空，万法归一……",
            "所有苦的根源都来自一颗对世间无知的索取之心。"
          ] },
          { date: "2021年3月7日 10:14", paragraphs: [
            "怕自己迷在自己的问题里面不肯出来，是要正视自己的一切问题和被捆绑自己信心的事物。落到实处，佛经是地图，按照地图老老实实的走，总有到的时候，心诚，信诚，愿诚，修行就很快，不管修哪个法门心态，要用金刚经里面的几句话修，再怎么样也不会太差，用无所求、无所得、无所住、无所畏的心态去行，保证不成佛都不可能的。",
            "修行路上不要轻易崇拜任何人，互相尊重就好，还是依佛陀说的，去慢慢一步步的踏踏实实的走吧，走最纯朴的路，用最简单的方式，不要求捷径就不会出错，再怎么也差不了哪里去。",
            "修行离不开生活，离不开觉悟。修行路上不管遇到什么事，多难都要坚持走下去，总会见到阳光的时候。万一不注意掉进坑了，爬起来继续往前走，没有一个修成的是一帆风顺的，也没有一个修成的是在享受中度过的，都是跌跌撞撞过来的，过去就好了。",
            "用无所求，无所得，无所住的，无所惧的心态去修行。不管修哪个法门，不要脱离金刚经的心境去修，行而不迷，才能找到路，迷和悟只在一转念之间，佛魔都是在同一个人产生，成佛道也没有那么容易的，只要大方向对的，告诉自己一定可以的，只是时间的问题，有习气嘛当然很正常，觉知到了也就不存在了。这是给自己一种心力和信心。"
          ] },
          { date: "2020年12月19日 15:17", paragraphs: [
            "当我还没有准备迎接你的来到这个世界上的时候你却悄悄的来了，我知道你来了一定会受是常人无法想象的苦，事实上人的无知会给他人和自己带来痛苦和怨恨。机缘巧合我认识了佛法，认识了真正的自己，走上了解脱的光明大道，原本打算让你和我一起走解脱路，可是命运又一次捉弄了你，你又踏进了暗无天日自己又摆脱不了的深坑，我知道那是你生命最后的归属，以为你很幸福，哪知深坑里埋藏着无数的眼泪和迷茫，我一次次的想拉你回来，可是当我有能力拉你的时候已经来不及了，你只剩下最后一点微弱的呼吸，我开导你让你看看你所经历的，所执着的，你喜欢生活的样子，最后却要了你的命，刹那间你年轻鲜活的生命却变成了一缕青烟，好的就是生命最后时刻你醒悟了，走的那么安详也算是有点安慰了，人生如梦，愿你得到佛力的加持，能够往生阿弥陀佛极乐世界，我很好，不用担心我，从认识佛法走了修行路，明白了因果，我生命从不依赖任何人和任何物，生命变的充实而简单，随缘了业。我们都是来这世界还债的，还完了各自回家吧，只是你没有了肉体换了另外一个方式存在这个空间，摆脱肉体的病痛之苦，好了愿你一路走好。不要害怕，只要你心诚佛菩萨不会舍弃任何一个众生的，光明就在自己的内心",
            "......"
          ] }
        ]
      },
      en: {
        title: "What Is the Dharma?", credit: "Miaoxi Lianci (妙喜莲慈)",
        lead: "May those who have faith be free from delusion and fully endowed with purity.",
        sections: [
          { date: "17 March 2022 22:07", paragraphs: [
            "May those who have faith be free from delusion and fully endowed with purity.",
            "May those who have faith in the Buddha be free from superstition. May they trust in causes, conditions, and the fruits they bear, and have deep faith in the law of cause and effect. May everyone have a joyful heart. These are some of the methods and insights I have gained through practice at the cost of my very life. May you return to your own truly joyful self. To understand the Dharma is to understand life.",
            "Through the Dharma we learn the principles and methods from those who came before us (the sages who attained the Way through practice). For liberation, we must put them into practice ourselves and carry them through. Only then can we attain Buddhahood. The Buddha said that everyone is fully endowed with Buddha-nature. We all have the pure intrinsic nature that enables us to become Buddhas. It depends on the direction we take.",
            "---",
            "There is nothing in this Sahā world worth craving. All that craving only adds to the troubles in your mind. You may never really have gained what you wanted, and even if you did, you may never have been truly at peace. If you have found peace of mind, why entertain even one more thought of grasping? Keep asking yourself, “What exactly did I come into this world to get?” When you have nothing to eat, you want enough food to fill your belly and clothes to keep you warm. Once you have them, you want more. How much more? You start comparing yourself with others and pursuing fame and fortune, and your troubles grow heavier. All that outward polish is for others to see. Have you ever really felt at ease?",
            "In this world, everyone differs in blessings and virtue. Who do you want to measure yourself against? I suspect you will have worn yourself out before you are even halfway there. What will you still want to own then? What will you still want to gain? When you face death, however splendid this Sahā world may be, it will all have been just a dream. You still cannot escape the cycle of rebirth in the six realms or the many ordeals of birth, aging, sickness, and death. Knowing this, why not wake up sooner, live in the present, and be content with what is before you?",
            "---",
            "True enjoyment in life lies in peace of mind. It has nothing to do with how much or how little you own, or with outward beauty or ugliness. Peace of mind rests on being sincere, open, kind, and content in dealing with people and affairs. Do not let your desires rule you. Do not let gain and loss rule you. Do not let other people’s judgments of beauty and ugliness, good and evil, rule your inner world. Do not let social conventions rule you, or fame and fortune, or words, spoken or written. Let nothing enslave your mind. Be master of a mind that is utterly pure. Let the mind be master of all things, entangled in none of them.",
            "To practice is to keep releasing whatever lingers in the mind from all that has happened in the past. Let go of a thought and that thought opens up. Cling to a thought and that thought is blocked. Here is where openness and obstruction lie. When even a single thought is unobstructed, one opening leads to a hundred. All dharmas arise from this one mind. There is no second or third.",
            "To read ten thousand volumes is simply to turn the habit of understanding others toward understanding yourself. What matters most is to know at every moment what is stirring in your own mind. What those ten thousand volumes express still makes a heart ache. Let go of all ties. When consciousness is free of entanglement, this is the gate to liberation.",
            "The Great Way and all dharmas are within your own mind, in the turning of a single thought. The purpose of practicing, reciting mantras, and invoking the Buddha’s name is to transform yourself, quiet delusive thoughts, and strengthen your own awakening so that you can see your problems at any moment. Only then can you resolve them. This is the fundamental purpose. Only then, in the end, can you awaken to emptiness, and all dharmas return to one…",
            "At the root of all suffering is a grasping mind, ignorant of the world."
          ] },
          { date: "7 March 2021 10:14", paragraphs: [
            "If you are afraid of getting lost in your own problems and refusing to come out, you need to face all your problems squarely, along with whatever holds your faith in check. In practical terms, the Buddhist sutras are a map. Follow the map faithfully and you will get there in time. When your heart is sincere, your faith sincere, and your vows sincere, you make rapid progress in your practice. Whatever path you follow, take a few lines from the Diamond Sutra as the basis for your practice, and you cannot go far wrong. Act with a mind that seeks nothing, gains nothing, abides nowhere, and fears nothing. I guarantee that you cannot fail to become a Buddha.",
            "On the path of practice, do not be too quick to idolize anyone. Mutual respect is enough. Let us follow the Buddha’s words and walk slowly and steadily, one step at a time. Take the simplest, most unadorned path and use the simplest means. If you seek no shortcuts, you will make no mistakes. In any case, you cannot go far wrong.",
            "Practice is inseparable from daily life and from awakening. Whatever happens along the way, however hard it gets, keep going. There will come a time when you see the sun. If you aren’t paying attention and fall into a pit, climb out and keep walking. No one who has attained the Way has had a smooth journey. No one has spent it in ease and pleasure. Everyone has stumbled along. Once you are through it, you will be all right.",
            "Practice with a mind that seeks nothing, gains nothing, abides nowhere, and fears nothing. Whatever path you follow, never stray from the state of mind of the Diamond Sutra. Only when you act without delusion can you find the way. Delusion and awakening are only a turn of thought apart. Both Buddha and Māra arise in the same person. Attaining Buddhahood is no easy matter. As long as you are headed in the right direction, tell yourself, “I can do it. It is only a matter of time.” Of course it is quite natural to have habitual tendencies. Once you become aware of them, they cease to exist. This is a way of giving yourself inner strength and confidence."
          ] },
          { date: "19 December 2020 15:17", paragraphs: [
            "You came so quietly, before I was ready to welcome you into this world. I knew that in coming here you were bound to suffer in ways most people could never imagine. In truth, our ignorance brings pain and resentment to others and to ourselves. By a chance turn of events, I came to know the Dharma and my true self, and set out on the bright, broad path to liberation. I had meant for you to walk that path with me, but fate played another trick on you. Once again you stepped into a pit so deep that no daylight reached it, and you could not get out on your own. I knew that was where you would spend the rest of your life. I thought you were happy. How could I have known how many tears and how much bewilderment lay buried in that pit? Time and again I wanted to pull you back, but by the time I could, it was too late. You had only the faintest breath left. I talked to you, trying to help you see what you had been through and what you had clung to. The way of life you loved cost you your life in the end. In an instant your young, vibrant life became a wisp of smoke. Thankfully, in the last moments of your life, you awakened. There was some comfort in seeing you go so peacefully. Life is like a dream. May the Buddha’s power bless you, and may you be reborn in Amitābha Buddha’s Land of Ultimate Bliss. I am well. Don’t worry about me. Since coming to know the Dharma, taking up the path of practice, and understanding cause and effect, I have never depended on anyone or anything. My life has grown full and simple. I go along with conditions as they arise and work out my karma. We all come into this world to repay our debts. Once we have paid them, let us each go home. You are simply without your physical body now, existing in this space in another form, free from the suffering of bodily illness and pain. Well, may your journey be peaceful. Do not be afraid. As long as your heart is sincere, the Buddhas and bodhisattvas will never abandon a single sentient being. The light is in your own heart.",
            "......"
          ] }
        ]
      }
    }
  ]
};
