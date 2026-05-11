export const TOPICS = [
  // Week 1: Foundations
  {
    id: "basics-1",
    title: { en: "Greetings", zh: "问候", lo: "ການທັກທາຍ", th: "การทักทาย", ja: "挨拶", fr: "Salutations" },
    description: { en: "Hello, goodbye, please, thank you", zh: "你好，再见，请，谢谢", lo: "ສະບາຍດີ, ລາກ່ອນ, ຂໍໂທດ, ຂອບໃຈ", th: "สวัสดี, ลาก่อน, ได้โปรด, ขอบคุณ", ja: "こんにちは, さようなら, お願い, ありがとう", fr: "Bonjour, au revoir, s'il vous plaît, merci" },
    icon: "👋",
    words: ["hello", "thankyou", "yes", "no", "goodbye", "sorry", "please", "welcome", "excuse", "pardon"],
    sentences: [
      "Hello!",
      "Thank you very much.",
      "Yes, please.",
      "No, thank you.",
      "Goodbye!",
    ],
  },
  {
    id: "basics-2",
    title: { en: "Introductions", zh: "介绍", lo: "ການແນະນໍາ", th: "การแนะนำ", ja: "自己紹介", fr: "Présentations" },
    description: { en: "My name is, nice to meet you", zh: "我的名字是，很高兴见到你", lo: "ຊື່ຂ້ອຍແມ່ນ, ຍິນດີທີ່ໄດ້ຮູ້ຈັກ", th: "ฉันชื่อ, ยินดีที่ได้รู้จัก", ja: "私の名前は, はじめまして", fr: "Je m'appelle, enchanté" },
    icon: "🤝",
    words: ["name", "nice", "meet", "friend", "you", "i", "am", "are", "from", "live"],
    sentences: [
      "My name is...",
      "Nice to meet you.",
      "What is your name?",
      "I am from here.",
      "Where do you live?",
    ],
  },

  // Week 2: Daily Life
  {
    id: "food-1",
    title: { en: "Food Basics", zh: "食物基础", lo: "ອາຫານພື້ນຖານ", th: "พื้นฐานอาหาร", ja: "食事の基本", fr: "Nourriture de base" },
    description: { en: "Water, rice, eat, drink", zh: "水，米饭，吃，喝", lo: "ນ້ຳ, ເຂົ້າ, ກິນ, ດື່ມ", th: "น้ำ, ข้าว, กิน, ดื่ม", ja: "水, ご飯, 食べる, 飲む", fr: "Eau, riz, manger, boire" },
    icon: "🥤",
    words: ["water", "rice", "eat", "drink", "delicious", "hungry", "thirsty", "hot", "cold", "sweet"],
    sentences: [
      "I want water.",
      "The rice is good.",
      "I want to eat.",
      "I want to drink.",
      "It's delicious!",
    ],
  },
  {
    id: "food-2",
    title: { en: "Restaurant", zh: "餐厅", lo: "ຮ້ານອາຫານ", th: "ร้านอาหาร", ja: "レストラン", fr: "Restaurant" },
    description: { en: "Ordering food and paying", zh: "点餐和付款", lo: "ສັ່ງອາຫານແລະຈ່າຍເງິນ", th: "สั่งอาหารและจ่ายเงิน", ja: "注文と支払い", fr: "Commander et payer" },
    icon: "🍽️",
    words: ["menu", "order", "bill", "restaurant", "table", "waiter", "chef", "plate", "fork", "spoon"],
    sentences: [
      "Show me the menu.",
      "I want to order.",
      "Where is the bill?",
      "This restaurant is good.",
      "The food is ready.",
    ],
  },
  {
    id: "time-1",
    title: { en: "Daily Time", zh: "日常时间", lo: "ເວລາປະຈໍາວັນ", th: "เวลาประจำวัน", ja: "日常の時間", fr: "Temps Quotidien" },
    description: { en: "Morning, afternoon, evening", zh: "早上，下午，晚上", lo: "ຕອນເຊົ້າ, ຕອນບ່າຍ, ຕອນແລງ", th: "เช้า, บ่าย, เย็น", ja: "朝, 午後, 夕方", fr: "Matin, après-midi, soir" },
    icon: "🌅",
    words: ["morning", "afternoon", "evening", "today", "tomorrow", "yesterday", "night", "day", "time", "now"],
    sentences: [
      "Good morning!",
      "Good afternoon.",
      "Good evening.",
      "What day is today?",
      "See you tomorrow.",
    ],
  },
  {
    id: "time-2",
    title: { en: "Time Expressions", zh: "时间表达", lo: "ການບອກເວລາ", th: "การบอกเวลา", ja: "時間の表現", fr: "Expressions de temps" },
    description: { en: "Days of the week basics", zh: "星期几基础", lo: "ພື້ນຖານວັນໃນອາທິດ", th: "พื้นฐานวันในสัปดาห์", ja: "曜日の基本", fr: "Jours de la semaine" },
    icon: "📅",
    words: ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday", "week", "weekend", "month"],
    sentences: [
      "Today is Monday.",
      "Tomorrow is Tuesday.",
      "Saturday is weekend.",
      "Sunday is holiday.",
      "One week.",
    ],
  },

  // Week 3: People & Places
  {
    id: "family-1",
    title: { en: "Family Members", zh: "家庭成员", lo: "ສະມາຊິກຄອບຄົວ", th: "สมาชิกครอบครัว", ja: "家族", fr: "Membres de la famille" },
    description: { en: "Mother, father, siblings", zh: "母亲，父亲，兄弟姐妹", lo: "ແມ່, ພໍ່, ອ້າຍເອື້ອຍນ້ອງ", th: "แม่, พ่อ, พี่น้อง", ja: "母, 父, 兄弟姉妹", fr: "Mère, père, frères et soeurs" },
    icon: "👨‍👩‍👧",
    words: ["mother", "father", "brother", "sister", "grandmother", "son", "daughter", "child", "baby", "family"],
    sentences: [
      "This is my mother.",
      "My father is here.",
      "I have one brother.",
      "My sister is nice.",
      "My grandmother cooks well.",
    ],
  },
  {
    id: "family-2",
    title: { en: "Extended Family", zh: "大家庭", lo: "ຄອບຄົວໃຫຍ່", th: "ครอบครัวใหญ่", ja: "親戚", fr: "Famille élargie" },
    description: { en: "Aunts, uncles, cousins", zh: "阿姨，叔叔，表亲", lo: "ປ້າ, ລຸງ, ລູກພີ່ນ້ອງ", th: "ป้า, ลุง, ลูกพี่ลูกน้อง", ja: "おば, おじ, いとこ", fr: "Tantes, oncles, cousins" },
    icon: "👪",
    words: ["grandfather", "aunt", "uncle", "cousin", "parents", "grandparents", "nephew", "niece", "husband", "wife"],
    sentences: [
      "My grandfather is old.",
      "This is my aunt.",
      "My uncle works here.",
      "My cousin studies.",
      "My parents love me.",
    ],
  },
  {
    id: "travel-1",
    title: { en: "Getting Around", zh: "出行", lo: "ການເດີນທາງ", th: "การเดินทาง", ja: "移動", fr: "Se déplacer" },
    description: { en: "Go, where, directions", zh: "去，哪里，方向", lo: "ໄປ, ຢູ່ໃສ, ທິດທາງ", th: "ไป, ที่ไหน, ทิศทาง", ja: "行く, どこ, 方向", fr: "Aller, où, directions" },
    icon: "🚶",
    words: ["go", "where", "left", "right", "straight", "here", "there", "near", "far", "direction"],
    sentences: [
      "Where do you go?",
      "Go straight.",
      "Turn left.",
      "Turn right.",
      "Which way to go?",
    ],
  },
  {
    id: "travel-2",
    title: { en: "Transportation", zh: "交通工具", lo: "ການຂົນສົ່ງ", th: "การขนส่ง", ja: "交通手段", fr: "Transport" },
    description: { en: "Bus, taxi, hotel, ticket", zh: "公交车，出租车，酒店，票", lo: "ລົດເມ, ແທັກຊີ, ໂຮງແຮມ, ປີ້", th: "รถเมล์, แท็กซี่, โรงแรม, ตั๋ว", ja: "バス, タクシー, ホテル, 切符", fr: "Bus, taxi, hôtel, billet" },
    icon: "🚕",
    words: ["bus", "taxi", "train", "airport", "ticket", "car", "bicycle", "walk", "ride", "station"],
    sentences: [
      "Take the bus.",
      "Call a taxi.",
      "The train is late.",
      "Go to airport.",
      "Buy a ticket.",
    ],
  },

  // Week 4: Numbers, Colors & Feelings
  {
    id: "numbers-1",
    title: { en: "Numbers 1-5", zh: "数字 1-5", lo: "ຕົວເລກ 1-5", th: "ตัวเลข 1-5", ja: "数字 1-5", fr: "Chiffres 1-5" },
    description: { en: "Counting basics", zh: "计数基础", lo: "ພື້ນຖານການນັບ", th: "พื้นฐานการนับ", ja: "数の基本", fr: "Compter (base)" },
    icon: "1️⃣",
    words: ["one", "two", "three", "four", "five", "number", "count", "how", "much", "price"],
    sentences: [
      "I have one book.",
      "Two people.",
      "Count to three.",
      "Four chairs.",
      "Five fingers.",
    ],
  },
  {
    id: "numbers-2",
    title: { en: "Numbers 6-10", zh: "数字 6-10", lo: "ຕົວເລກ 6-10", th: "ตัวเลข 6-10", ja: "数字 6-10", fr: "Chiffres 6-10" },
    description: { en: "More counting", zh: "更多计数", lo: "ການນັບເພີ່ມເຕີມ", th: "การนับเพิ่มเติม", ja: "もっと数える", fr: "Compter plus" },
    icon: "🔟",
    words: ["six", "seven", "eight", "nine", "ten", "eleven", "twelve", "hundred", "thousand", "zero"],
    sentences: [
      "Six apples.",
      "Seven days.",
      "Eight hours.",
      "Nine months.",
      "Ten years.",
    ],
  },
  {
    id: "colors-1",
    title: { en: "Basic Colors", zh: "基本颜色", lo: "ສີພື້ນຖານ", th: "สีพื้นฐาน", ja: "基本の色", fr: "Couleurs de base" },
    description: { en: "Red, blue, green, yellow", zh: "红，蓝，绿，黄", lo: "ແດງ, ຟ້າ, ຂຽວ, ເຫຼືອງ", th: "แดง, น้ำเงิน, เขียว, เหลือง", ja: "赤, 青, 緑, 黄色", fr: "Rouge, bleu, vert, jaune" },
    icon: "🎨",
    words: ["red", "blue", "green", "yellow", "black", "color", "bright", "dark", "light", "shade"],
    sentences: [
      "The apple is red.",
      "The sky is blue.",
      "The grass is green.",
      "The sun is yellow.",
      "The cat is black.",
    ],
  },
  {
    id: "colors-2",
    title: { en: "More Colors", zh: "更多颜色", lo: "ສີເພີ່ມເຕີມ", th: "สีเพิ่มเติม", ja: "その他の色", fr: "Plus de couleurs" },
    description: { en: "White, brown, purple, orange", zh: "白，棕，紫，橙", lo: "ຂາວ, ນ້ຳຕານ, ມ່ວງ, ສົ້ມ", th: "ขาว, น้ำตาล, ม่วง, ส้ม", ja: "白, 茶色, 紫, オレンジ", fr: "Blanc, marron, violet, orange" },
    icon: "🖌️",
    words: ["white", "brown", "purple", "orange", "pink", "gray", "gold", "silver", "rainbow", "beautiful"],
    sentences: [
      "Snow is white.",
      "The bear is brown.",
      "The flower is purple.",
      "Orange juice.",
      "Pink dress.",
    ],
  },
  {
    id: "emotions-1",
    title: { en: "Feelings", zh: "感觉", lo: "ຄວາມຮູ້ສຶກ", th: "ความรู้สึก", ja: "感情", fr: "Sentiments" },
    description: { en: "Happy, sad, angry, tired", zh: "快乐，悲伤，生气，累", lo: "ດີໃຈ, ເສຍໃຈ, ໂມໂຫ, ເມື່ອຍ", th: "มีความสุข, เศร้า, โกรธ, เหนื่อย", ja: "幸せ, 悲しい, 怒る, 疲れた", fr: "Heureux, triste, en colère, fatigué" },
    icon: "😊",
    words: ["happy", "sad", "angry", "tired", "excited", "good", "bad", "love", "like", "feel"],
    sentences: [
      "I am happy.",
      "She is sad.",
      "He is angry.",
      "I am tired.",
      "We are excited.",
    ],
  },
  {
    id: "emotions-2",
    title: { en: "More Emotions", zh: "更多情绪", lo: "ອາລົມເພີ່ມເຕີມ", th: "อารมณ์เพิ่มเติม", ja: "その他の感情", fr: "Plus d'émotions" },
    description: { en: "Surprised, scared, hungry", zh: "惊讶，害怕，饿", lo: "ປະຫລາດໃຈ, ຢ້ານ, ຫິວ", th: "ประหลาดใจ, กลัว, หิว", ja: "驚く, 怖い, お腹が空いた", fr: "Surpris, effrayé, faim" },
    icon: "😮",
    words: ["surprised", "scared", "sick", "well", "worried", "bored", "nervous", "proud", "shy", "calm"],
    sentences: [
      "I am surprised.",
      "The child is scared.",
      "I feel sick.",
      "Are you well?",
      "Don't worry.",
    ],
  },

  // Week 5: Review & Advanced Basics
  {
    id: "review-1",
    title: { en: "Week 1-2 Review", zh: "第1-2周复习", lo: "ທົບທວນອາທິດ 1-2", th: "ทบทวนสัปดาห์ที่ 1-2", ja: "第1-2週の復習", fr: "Révision Semaine 1-2" },
    description: { en: "Greetings, food, time review", zh: "问候，食物，时间复习", lo: "ທັກທາຍ, ອາຫານ, ເວລາ", th: "ทักทาย, อาหาร, เวลา", ja: "挨拶, 食事, 時間", fr: "Salutations, nourriture, heure" },
    icon: "📚",
    words: ["hello", "water", "morning", "thankyou", "rice", "yes", "no", "goodbye", "eat", "drink"],
    sentences: [
      "Hello, good morning!",
      "I want water.",
      "Thank you for rice.",
      "Good afternoon!",
      "See you later!",
    ],
  },
  {
    id: "review-2",
    title: { en: "Week 3-4 Review", zh: "第3-4周复习", lo: "ທົບທວນອາທິດ 3-4", th: "ทบทวนสัปดาห์ที่ 3-4", ja: "第3-4週の復習", fr: "Révision Semaine 3-4" },
    description: { en: "Family, travel, numbers, colors", zh: "家庭，旅行，数字，颜色", lo: "ຄອບຄົວ, ການເດີນທາງ, ຕົວເລກ, ສີ", th: "ครอบครัว, การเดินทาง, ตัวเลข, สี", ja: "家族, 旅行, 数字, 色", fr: "Famille, voyage, chiffres, couleurs" },
    icon: "🔄",
    words: ["mother", "go", "one", "red", "father", "where", "two", "blue", "happy", "nice"],
    sentences: [
      "My mother is here.",
      "Where are you going?",
      "One red apple.",
      "My father works.",
      "Go to school.",
    ],
  },
];

export const DICTIONARY = {
  // Basics
  hello: { en: "Hello", zh: "你好 (Nǐ hǎo)", lo: "ສະບາຍດີ (Sabaidee)", th: "สวัสดี (Sawasdee)", ja: "こんにちは (Konnichiwa)", fr: "Bonjour", image: "👋" },
  thankyou: { en: "Thank you", zh: "谢谢 (Xièxiè)", lo: "ຂອບໃຈ (Khob Chai)", th: "ขอบคุณ (Khob Khun)", ja: "ありがとう (Arigatou)", fr: "Merci", image: "🙏" },
  yes: { en: "Yes", zh: "是 (Shì)", lo: "ແມ່ນ (Maen)", th: "ใช่ (Chai)", ja: "はい (Hai)", fr: "Oui", image: "✅" },
  no: { en: "No", zh: "不 (Bù)", lo: "ບໍ່ (Bor)", th: "ไม่ (Mai)", ja: "いいえ (Iie)", fr: "Non", image: "❌" },
  goodbye: { en: "Goodbye", zh: "再见 (Zàijiàn)", lo: "ລາກ່ອນ (La Korn)", th: "ลาก่อน (La Korn)", ja: "さようなら (Sayounara)", fr: "Au revoir", image: "🙋‍♂️" },

  // Food
  water: { en: "Water", zh: "水 (Shuǐ)", lo: "ນ້ຳ (Nam)", th: "น้ำ (Nam)", ja: "水 (Mizu)", fr: "Eau", image: "🥤" },
  rice: { en: "Rice", zh: "米饭 (Mǐfàn)", lo: "ເຂົ້າ (Khao)", th: "ข้าว (Khao)", ja: "ご飯 (Gohan)", fr: "Riz", image: "🍚" },
  eat: { en: "Eat", zh: "吃 (Chī)", lo: "ກິນ (Kin)", th: "กิน (Kin)", ja: "食べる (Taberu)", fr: "Manger", image: "🍽️" },
  drink: { en: "Drink", zh: "喝 (Hē)", lo: "ດື່ມ (Deum)", th: "ดื่ม (Deum)", ja: "飲む (Nomu)", fr: "Boire", image: "🥤" },
  delicious: { en: "Delicious", zh: "好 (Hǎo chī)", lo: "ແຊບ (Saep)", th: "อร่อย (Aroi)", ja: "美味しい (Oishii)", fr: "Délicieux", image: "😋" },

  // Travel
  go: { en: "Go", zh: "去 (Qù)", lo: "ໄປ (Pai)", th: "ไป (Pai)", ja: "行く (Iku)", fr: "Aller", image: "🚶" },
  where: { en: "Where", zh: "哪里 (Nǎlǐ)", lo: "ຢູ່ໃສ (Yuu Sai)", th: "ที่ไหน (Tee Nai)", ja: "どこ (Doko)", fr: "Où", image: "🗺️" },
  bathroom: { en: "Bathroom", zh: "洗手间 (Xǐshǒujiān)", lo: "ຫ້ອງນ້ຳ (Hong Nam)", th: "ห้องน้ำ (Hong Nam)", ja: "トイレ (Toire)", fr: "Toilettes", image: "🚻" },
  hotel: { en: "Hotel", zh: "酒店 (Jiǔdiàn)", lo: "ໂຮງແຮມ (Hong Haem)", th: "โรงแรม (Rong Raem)", ja: "ホテル (Hoteru)", fr: "Hôtel", image: "🏨" },
  ticket: { en: "Ticket", zh: "票 (Piào)", lo: "ປີ້ (Pee)", th: "ตั๋ว (Tua)", ja: "切符 (Kippu)", fr: "Billet", image: "🎫" },

  // Family
  mother: { en: "Mother", zh: "妈妈 (Māmā)", lo: "ແມ່ (Mae)", th: "แม่ (Mae)", ja: "母 (Haha)", fr: "Mère", image: "👩" },
  father: { en: "Father", zh: "爸爸 (Bàba)", lo: "ປະປາ (Papa)", th: "พ่อ (Por)", ja: "父 (Chichi)", fr: "Père", image: "👨" },
  brother: { en: "Brother", zh: "哥哥 (Gēgē)", lo: "ອ້າຍຊາຍ (Aai Chai)", th: "พี่ชาย (Pee Chai)", ja: "兄弟 (Kyoudai)", fr: "Frère", image: "👦" },
  sister: { en: "Sister", zh: "姐姐 (Jiějiě)", lo: "ອ້າຍຍິງ (Aai Ying)", th: "พี่สาว (Pee Sao)", ja: "姉妹 (Shimai)", fr: "Soeur", image: "👧" },
  grandmother: { en: "Grandmother", zh: "奶奶 (Nǎinai)", lo: "ຍ່າຍ (Yai)", th: "ยาย (Yai)", ja: "祖母 (Sobo)", fr: "Grand-mère", image: "👵" },

  // Numbers
  one: { en: "One", zh: "一 (Yī)", lo: "ນຶ່ງ (Neung)", th: "หนึ่ง (Neung)", ja: "一 (Ichi)", fr: "Un", image: "1️⃣" },
  two: { en: "Two", zh: "二 (Èr)", lo: "ສອງ (Song)", th: "สอง (Song)", ja: "二 (Ni)", fr: "Deux", image: "2️⃣" },
  three: { en: "Three", zh: "三 (Sān)", lo: "ສາມ (Sam)", th: "สาม (Sam)", ja: "三 (San)", fr: "Trois", image: "3️⃣" },
  four: { en: "Four", zh: "四 (Sì)", lo: "ສີ່ (See)", th: "สี่ (See)", ja: "四 (Yon)", fr: "Quatre", image: "4️⃣" },
  five: { en: "Five", zh: "五 (Wǔ)", lo: "ຫ້າ (Ha)", th: "ห้า (Ha)", ja: "五 (Go)", fr: "Cinq", image: "5️⃣" },

  // Colors
  red: { en: "Red", zh: "红色 (Hóngsè)", lo: "ສີແດງ (See Daeng)", th: "สีแดง (See Daeng)", ja: "赤 (Aka)", fr: "Rouge", image: "🔴" },
  blue: { en: "Blue", zh: "蓝色 (Lánsè)", lo: "ສີຟ້າ (See Fah)", th: "สีน้ำเงิน (See Nam Ngern)", ja: "青 (Ao)", fr: "Bleu", image: "🔵" },
  green: { en: "Green", zh: "绿色 (Lǜsè)", lo: "ສີຂຽວ (See Khieo)", th: "สีเขียว (See Khieo)", ja: "緑 (Midori)", fr: "Vert", image: "🟢" },
  yellow: { en: "Yellow", zh: "黄色 (Huángsè)", lo: "ສີເຫຼືອງ (See Leuang)", th: "สีเหลือง (See Lueang)", ja: "黄色 (Kiiro)", fr: "Jaune", image: "🟡" },
  black: { en: "Black", zh: "黑色 (Hēisè)", lo: "ສີດຳ (See Dam)", th: "สีดำ (See Dam)", ja: "黒 (Kuro)", fr: "Noir", image: "⚫" },

  // Time
  morning: { en: "Morning", zh: "早上 (Zǎoshang)", lo: "ຕອນເຊົ້າ (Ton Sao)", th: "ตอนเช้า (Ton Chao)", ja: "朝 (Asa)", fr: "Matin", image: "🌅" },
  afternoon: { en: "Afternoon", zh: "下午 (Xiàwǔ)", lo: "ຕອນທ່ຽງ (Ton Tiang)", th: "ตอนบ่าย (Ton Bai)", ja: "午後 (Gogo)", fr: "Après-midi", image: "☀️" },
  evening: { en: "Evening", zh: "晚上 (Wǎnshang)", lo: "ຕອນແລງ (Ton Laeng)", th: "ตอนเย็น (Ton Yen)", ja: "夕方 (Yuugata)", fr: "Soir", image: "🌆" },
  today: { en: "Today", zh: "今天 (Jīntiān)", lo: "ມື້ນີ້ (Mue Nee)", th: "วันนี้ (Wan Nee)", ja: "今日 (Kyou)", fr: "Aujourd'hui", image: "📅" },
  tomorrow: { en: "Tomorrow", zh: "明天 (Míngtiān)", lo: "ມື້ອື່ນ (Mue Eun)", th: "พรุ่งนี้ (Prung Nee)", ja: "明日 (Ashita)", fr: "Demain", image: "📆" },

  // Emotions
  happy: { en: "Happy", zh: "开心 (Kāixīn)", lo: "ດີໃຈ (Dee Jai)", th: "มีความสุข (Mee Khwam Suk)", ja: "幸せ (Shiawase)", fr: "Heureux", image: "😊" },
  sad: { en: "Sad", zh: "难过 (Nánguò)", lo: "ເສຍໃຈ (Sia Jai)", th: "เศร้า (Sao)", ja: "悲しい (Kanashii)", fr: "Triste", image: "😢" },
  angry: { en: "Angry", zh: "生气 (Shēngqì)", lo: "ໂທດ (Tor)", th: "โกรธ (Krot)", ja: "怒る (Okoru)", fr: "En colère", image: "😠" },
  tired: { en: "Tired", zh: "累 (Lèi)", lo: "ເລີຍ (Loei)", th: "เหนื่อย (Nueay)", ja: "疲れた (Tsukareta)", fr: "Fatigué", image: "😴" },
  excited: { en: "Excited", zh: "兴奋 (Xīngfèn)", lo: "ຕື່ນເຕັ້ນ (Teun Ten)", th: "ตื่นเต้น (Teun Ten)", ja: "興奮 (Koufun)", fr: "Excité", image: "🤩" },

  // Additional
  name: { en: "Name", zh: "名字 (Míngzi)", lo: "ຊື່ (Sue)", th: "ชื่อ (Chue)", ja: "名前 (Namae)", fr: "Nom", image: "📝" },
  nice: { en: "Nice", zh: "好 (Hǎo)", lo: "ດີ (Dee)", th: "ดี (Dee)", ja: "良い (Yoi)", fr: "Bien", image: "😊" },
  meet: { en: "Meet", zh: "见面 (Jiànmiàn)", lo: "ພົບ (Pob)", th: "พบ (Pob)", ja: "会う (Au)", fr: "Rencontrer", image: "🤝" },
  friend: { en: "Friend", zh: "朋友 (Péngyǒu)", lo: "ເພື່ອນ (Puean)", th: "เพื่อน (Puean)", ja: "友達 (Tomodachi)", fr: "Ami", image: "👫" },
  sorry: { en: "Sorry", zh: "对不起 (Duìbuqǐ)", lo: "ຂໍໂທດ (Kor Tor)", th: "ขอโทษ (Kor Tor)", ja: "ごめん (Gomen)", fr: "Désolé", image: "😔" },
  menu: { en: "Menu", zh: "菜单 (Càidān)", lo: "ເມນູ (Menu)", th: "เมนู (Menu)", ja: "メニュー (Menyuu)", fr: "Menu", image: "📋" },
  order: { en: "Order", zh: "点菜 (Diǎncài)", lo: "ສັ່ງ (Sang)", th: "สั่ง (Sang)", ja: "注文 (Chuumon)", fr: "Commander", image: "📝" },
  bill: { en: "Bill", zh: "账单 (Zhàngdān)", lo: "ບິນ (Bin)", th: "บิล (Bin)", ja: "お会計 (Okaikei)", fr: "Addition", image: "💰" },
  restaurant: { en: "Restaurant", zh: "餐厅 (Cāntīng)", lo: "ຮ້ານອາຫານ (Han Ahan)", th: "ร้านอาหาร (Ran Ahan)", ja: "レストラン (Resutoran)", fr: "Restaurant", image: "🍽️" },
  hungry: { en: "Hungry", zh: "饿 (È)", lo: "ຫິວ (Hiu)", th: "หิว (Hiu)", ja: "空腹 (Kuufuku)", fr: "Faim", image: "🍽️" },
  monday: { en: "Monday", zh: "星期一 (Xīngqīyī)", lo: "ວັນຈັນ (Wan Chan)", th: "วันจันทร์ (Wan Chan)", ja: "月曜日 (Getsuyoubi)", fr: "Lundi", image: "📅" },
  tuesday: { en: "Tuesday", zh: "星期二 (Xīngqī'èr)", lo: "ວັນອັງຄານ (Wan Ang Khan)", th: "วันอังคาร (Wan Ang Khan)", ja: "火曜日 (Kayoubi)", fr: "Mardi", image: "📅" },
  saturday: { en: "Saturday", zh: "星期六 (Xīngqīliù)", lo: "ວັນເສົາ (Wan Sao)", th: "วันเสาร์ (Wan Sao)", ja: "土曜日 (Doyoubi)", fr: "Samedi", image: "📅" },
  sunday: { en: "Sunday", zh: "星期日 (Xīngqīrì)", lo: "ວັນອາທິດ (Wan Atit)", th: "วันอาทิตย์ (Wan Atit)", ja: "日曜日 (Nichiyoubi)", fr: "Dimanche", image: "📅" },
  week: { en: "Week", zh: "星期 (Xīngqī)", lo: "ອາທິດ (Atit)", th: "สัปดาห์ (Sapda)", ja: "週 (Shuu)", fr: "Semaine", image: "📅" },
  grandfather: { en: "Grandfather", zh: "爷爷 (Yéyé)", lo: "ປູ່ (Poo)", th: "ปู่ (Poo)", ja: "祖父 (Sofu)", fr: "Grand-père", image: "👴" },
  aunt: { en: "Aunt", zh: "阿姨 (Āyí)", lo: "ອ້າຍ (Ai)", th: "อา (A)", ja: "おば (Oba)", fr: "Tante", image: "👩" },
  uncle: { en: "Uncle", zh: "叔叔 (Shūshu)", lo: "ລຸງ (Loong)", th: "ลุง (Loong)", ja: "おじ (Oji)", fr: "Oncle", image: "👨" },
  cousin: { en: "Cousin", zh: "堂兄妹 (Tángxiōngmèi)", lo: "ລູກເພິ່ນ (Look Pheen)", th: "ลูกพี่ลูกน้อง (Look Pee Look Nong)", ja: "いとこ (Itoko)", fr: "Cousin", image: "👶" },
  parents: { en: "Parents", zh: "父母 (Fùmǔ)", lo: "ພໍ່ແມ່ (Por Mae)", th: "พ่อแม่ (Por Mae)", ja: "両親 (Ryoushin)", fr: "Parents", image: "👨‍👩‍👧" },
  left: { en: "Left", zh: "左 (Zuǒ)", lo: "ຊ້າຍ (Sai)", th: "ซ้าย (Sai)", ja: "左 (Hidari)", fr: "Gauche", image: "⬅️" },
  right: { en: "Right", zh: "右 (Yòu)", lo: "ຂວາ (Khwa)", th: "ขวา (Khwa)", ja: "右 (Migi)", fr: "Droite", image: "➡️" },
  straight: { en: "Straight", zh: "直 (Zhí)", lo: "ຕະຫຼອດ (Ta Lot)", th: "ตรง (Trong)", ja: "直進 (Chokushin)", fr: "Tout droit", image: "⬆️" },
  bus: { en: "Bus", zh: "公共汽车 (Gōnggòngqìchē)", lo: "ລົດເມ (Lot Me)", th: "รถเมล์ (Rot Me)", ja: "バス (Basu)", fr: "Bus", image: "🚌" },
  taxi: { en: "Taxi", zh: "出租车 (Chūzūchē)", lo: "ແທັກຊີ (Taxi)", th: "แท็กซี่ (Taxi)", ja: "タクシー (Takushii)", fr: "Taxi", image: "🚕" },
  train: { en: "Train", zh: "火车 (Huǒchē)", lo: "ລົດໄຟ (Lot Fai)", th: "รถไฟ (Rot Fai)", ja: "電車 (Densha)", fr: "Train", image: "🚂" },
  airport: { en: "Airport", zh: "机场 (Jīchǎng)", lo: "ສະໜາມບິນ (Sanam Bin)", th: "สนามบิน (Sanam Bin)", ja: "空港 (Kuukou)", fr: "Aéroport", image: "✈️" },
  six: { en: "Six", zh: "六 (Liù)", lo: "ຫົກ (Hok)", th: "หก (Hok)", ja: "六 (Roku)", fr: "Six", image: "6️⃣" },
  seven: { en: "Seven", zh: "七 (Qī)", lo: "ເຈັດ (Jet)", th: "เจ็ด (Jet)", ja: "七 (Nana)", fr: "Sept", image: "7️⃣" },
  eight: { en: "Eight", zh: "八 (Bā)", lo: "ແປດ (Paed)", th: "แปด (Paed)", ja: "八 (Hachi)", fr: "Huit", image: "8️⃣" },
  nine: { en: "Nine", zh: "九 (Jiǔ)", lo: "ເກົ້າ (Kao)", th: "เก้า (Kao)", ja: "九 (Kyuu)", fr: "Neuf", image: "9️⃣" },
  ten: { en: "Ten", zh: "十 (Shí)", lo: "ສິບ (Sip)", th: "สิบ (Sip)", ja: "十 (Juu)", fr: "Dix", image: "🔟" },
  white: { en: "White", zh: "白色 (Báisè)", lo: "ສີຂາວ (See Khao)", th: "สีขาว (See Khao)", ja: "白 (Shiro)", fr: "Blanc", image: "⚪" },
  brown: { en: "Brown", zh: "棕色 (Zōngsè)", lo: "ສີນ້ຳຕານ (See Nam Tan)", th: "สีน้ำตาล (See Nam Tan)", ja: "茶色 (Chairo)", fr: "Marron", image: "🤎" },
  purple: { en: "Purple", zh: "紫色 (Zǐsè)", lo: "ສີມ່ວງ (See Muang)", th: "สีม่วง (See Muang)", ja: "紫 (Murasaki)", fr: "Violet", image: "🟣" },
  orange: { en: "Orange", zh: "橙色 (Chéngsè)", lo: "ສີສົ້ມ (See Som)", th: "สีส้ม (See Som)", ja: "オレンジ (Orenji)", fr: "Orange", image: "🟠" },
  pink: { en: "Pink", zh: "粉红 (Fěnhóng)", lo: "ສີບົວ (See Bua)", th: "สีชมพู (See Chompoo)", ja: "ピンク (Pinku)", fr: "Rose", image: "🌸" },
  surprised: { en: "Surprised", zh: "兴奋 (Xīngfèn)", lo: "ຕື່ນເຕັ້ນ (Teun Ten)", th: "ประหลาดใจ (Pralat Jai)", ja: "驚く (Odoroku)", fr: "Surpris", image: "😮" },
  scared: { en: "Scared", zh: "害怕 (Hàipà)", lo: "ຢ້ານ (Yan)", th: "กลัว (Klua)", ja: "怖い (Kowai)", fr: "Effrayé", image: "😱" },
  thirsty: { en: "Thirsty", zh: "渴 (Kě)", lo: "ຫິວນ້ຳ (Hiu Nam)", th: "กระหาย (Krahai)", ja: "喉が乾く (Nodo ga kawaku)", fr: "Soif", image: "🥤" },
  sleepy: { en: "Sleepy", zh: "困 (Kùn)", lo: "ນອນ (Non)", th: "ง่วง (Nguang)", ja: "眠い (Nemui)", fr: "Endormi", image: "😴" },

  // Additional Food
  food: { en: "Food", zh: "食物 (Shíwù)", lo: "ອາຫານ (Ahan)", th: "อาหาร (Ahan)", ja: "食べ物 (Tabemono)", fr: "Nourriture", image: "🍱" },
  breakfast: { en: "Breakfast", zh: "早餐 (Zǎocān)", lo: "ອາຫານເຊົ້າ (Ahan Sao)", th: "อาหารเช้า (Ahan Chao)", ja: "朝食 (Choushoku)", fr: "Petit-déjeuner", image: "🍳" },
  dinner: { en: "Dinner", zh: "晚餐 (Wǎncān)", lo: "ອາຫານແລງ (Ahan Laeng)", th: "อาหารเย็น (Ahan Yen)", ja: "夕食 (Yuushoku)", fr: "Dîner", image: "🍽️" },

  // Additional Time
  yesterday: { en: "Yesterday", zh: "昨天 (Zuótiān)", lo: "ມື້ວານ (Mue Wan)", th: "เมื่อวาน (Muea Wan)", ja: "昨日 (Kinou)", fr: "Hier", image: "📅" },
  night: { en: "Night", zh: "晚上 (Wǎnshang)", lo: "ກາງຄືນ (Kang Khuen)", th: "กลางคืน (Klang Khuen)", ja: "夜 (Yoru)", fr: "Nuit", image: "🌙" },
  day: { en: "Day", zh: "天 (Tiān)", lo: "ມື້ (Mue)", th: "วัน (Wan)", ja: "日 (Hi)", fr: "Jour", image: "☀️" },
  time: { en: "Time", zh: "时间 (Shíjiān)", lo: "ເວລາ (Wela)", th: "เวลา (Wela)", ja: "時間 (Jikan)", fr: "Temps", image: "⏰" },
  now: { en: "Now", zh: "现在 (Xiànzài)", lo: "ດຽວນີ້ (Diao Nee)", th: "ตอนนี้ (Ton Nee)", ja: "今 (Ima)", fr: "Maintenant", image: "⏱️" },
  wednesday: { en: "Wednesday", zh: "星期三 (Xīngqīsān)", lo: "ວັນພຸດ (Wan Phut)", th: "วันพุธ (Wan Phut)", ja: "水曜日 (Suiyoubi)", fr: "Mercredi", image: "📅" },
  thursday: { en: "Thursday", zh: "星期四 (Xīngqīsì)", lo: "ວັນພະຫັດ (Wan Phahat)", th: "วันพฤหัสบดี (Wan Pharuehat)", ja: "木曜日 (Mokuyoubi)", fr: "Jeudi", image: "📅" },
  friday: { en: "Friday", zh: "星期五 (Xīngqīwǔ)", lo: "ວັນສຸກ (Wan Suk)", th: "วันศุกร์ (Wan Suk)", ja: "金曜日 (Kinyoubi)", fr: "Vendredi", image: "📅" },
  weekend: { en: "Weekend", zh: "周末 (Zhōumò)", lo: "ສຸດສັບດາ (Sut Sapda)", th: "สุดสัปดาห์ (Sut Sapda)", ja: "週末 (Shuumatsu)", fr: "Week-end", image: "🎉" },

  // Additional Family
  son: { en: "Son", zh: "儿子 (Érzi)", lo: "ລູກຊາຍ (Look Chai)", th: "ลูกชาย (Look Chai)", ja: "息子 (Musuko)", fr: "Fils", image: "👦" },
  daughter: { en: "Daughter", zh: "女儿 (Nǚ'ér)", lo: "ລູກສາວ (Look Sao)", th: "ลูกสาว (Look Sao)", ja: "娘 (Musume)", fr: "Fille", image: "👧" },
  child: { en: "Child", zh: "孩子 (Háizi)", lo: "ເດັກ (Dek)", th: "เด็ก (Dek)", ja: "子供 (Kodomo)", fr: "Enfant", image: "👶" },
  baby: { en: "Baby", zh: "婴儿 (Yīng'ér)", lo: "ເດັກນ້ອຍ (Dek Noi)", th: "ทารก (Tarok)", ja: "赤ちゃん (Akachan)", fr: "Bébé", image: "👶" },
  family: { en: "Family", zh: "家庭 (Jiātíng)", lo: "ຄອບຄົວ (Khop Khua)", th: "ครอบครัว (Khrop Khrua)", ja: "家族 (Kazoku)", fr: "Famille", image: "👨‍👩‍👧‍👦" },
  nephew: { en: "Nephew", zh: "侄子 (Zhízi)", lo: "ລູກຫລານຊາຍ (Look Lan Chai)", th: "หลานชาย (Lan Chai)", ja: "甥 (Oi)", fr: "Neveu", image: "👦" },
  niece: { en: "Niece", zh: "侄女 (Zhínǚ)", lo: "ລູກຫລານສາວ (Look Lan Sao)", th: "หลานสาว (Lan Sao)", ja: "姪 (Mei)", fr: "Nièce", image: "👧" },
  husband: { en: "Husband", zh: "丈夫 (Zhàngfu)", lo: "ຜົວ (Phua)", th: "สามี (Samee)", ja: "夫 (Otto)", fr: "Mari", image: "👨" },
  wife: { en: "Wife", zh: "妻子 (Qīzi)", lo: "ເມຍ (Mia)", th: "ภรรยา (Phanraya)", ja: "妻 (Tsuma)", fr: "Femme", image: "👩" },

  // Additional Direction
  here: { en: "Here", zh: "这里 (Zhèlǐ)", lo: "ທີ່ນີ້ (Tee Nee)", th: "ที่นี่ (Tee Nee)", ja: "ここ (Koko)", fr: "Ici", image: "📍" },
  there: { en: "There", zh: "那里 (Nàlǐ)", lo: "ທີ່ນັ້ນ (Tee Nan)", th: "ที่นั่น (Tee Nan)", ja: "そこ (Soko)", fr: "Là", image: "👉" },
  near: { en: "Near", zh: "近 (Jìn)", lo: "ໃກ້ (Kai)", th: "ใกล้ (Klai)", ja: "近い (Chikai)", fr: "Près", image: "📏" },
  far: { en: "Far", zh: "远 (Yuǎn)", lo: "ໄກ (Kai)", th: "ไกล (Klai)", ja: "遠い (Tooi)", fr: "Loin", image: "🛣️" },
  direction: { en: "Direction", zh: "方向 (Fāngxiàng)", lo: "ທິດທາງ (Thit Thang)", th: "ทิศทาง (Thit Thang)", ja: "方向 (Houkou)", fr: "Direction", image: "🧭" },

  // Additional Transportation
  car: { en: "Car", zh: "汽车 (Qìchē)", lo: "ລົດ (Lot)", th: "รถยนต์ (Rot Yon)", ja: "車 (Kuruma)", fr: "Voiture", image: "🚗" },
  bicycle: { en: "Bicycle", zh: "自行车 (Zìxíngchē)", lo: "ລົດຖີບ (Lot Thip)", th: "จักรยาน (Jakkrayan)", ja: "自転車 (Jitensha)", fr: "Vélo", image: "🚲" },
  walk: { en: "Walk", zh: "走 (Zǒu)", lo: "ຍ່າງ (Yang)", th: "เดิน (Dern)", ja: "歩く (Aruku)", fr: "Marcher", image: "🚶" },
  ride: { en: "Ride", zh: "骑 (Qí)", lo: "ຂີ່ (Khee)", th: "ขี่ (Khee)", ja: "乗る (Noru)", fr: "Monter", image: "🏇" },
  station: { en: "Station", zh: "车站 (Chēzhàn)", lo: "ສະຖານີ (Sathani)", th: "สถานี (Sathani)", ja: "駅 (Eki)", fr: "Gare", image: "🚉" },

  // Additional Numbers
  number: { en: "Number", zh: "数字 (Shùzì)", lo: "ຕົວເລກ (Tua Lek)", th: "ตัวเลข (Tua Lek)", ja: "数字 (Suuji)", fr: "Nombre", image: "🔢" },
  count: { en: "Count", zh: "数 (Shǔ)", lo: "ນັບ (Nap)", th: "นับ (Nap)", ja: "数える (Kazoeru)", fr: "Compter", image: "🔢" },
  many: { en: "Many", zh: "很多 (Hěnduō)", lo: "ຫລາຍ (Lai)", th: "มาก (Mak)", ja: "たくさん (Takusan)", fr: "Beaucoup", image: "➕" },
  few: { en: "Few", zh: "少 (Shǎo)", lo: "ໜ້ອຍ (Noi)", th: "น้อย (Noi)", ja: "少し (Sukoshi)", fr: "Peu", image: "➖" },
  some: { en: "Some", zh: "一些 (Yīxiē)", lo: "ບາງ (Bang)", th: "บาง (Bang)", ja: "いくつか (Ikutsuka)", fr: "Quelques", image: "🔢" },
  all: { en: "All", zh: "全部 (Quánbù)", lo: "ທັງໝົດ (Tang Mot)", th: "ทั้งหมด (Tang Mot)", ja: "全部 (Zenbu)", fr: "Tout", image: "💯" },
  zero: { en: "Zero", zh: "零 (Líng)", lo: "ສູນ (Soon)", th: "ศูนย์ (Soon)", ja: "零 (Rei)", fr: "Zéro", image: "0️⃣" },

  // Additional Colors
  color: { en: "Color", zh: "颜色 (Yánsè)", lo: "ສີ (See)", th: "สี (See)", ja: "色 (Iro)", fr: "Couleur", image: "🎨" },
  bright: { en: "Bright", zh: "明亮 (Míngliàng)", lo: "ສະຫວ່າງ (Sawang)", th: "สว่าง (Sawang)", ja: "明るい (Akarui)", fr: "Brillant", image: "💡" },
  dark: { en: "Dark", zh: "黑暗 (Hēi'àn)", lo: "ມືດ (Meut)", th: "มืด (Meut)", ja: "暗い (Kurai)", fr: "Sombre", image: "🌑" },
  light: { en: "Light", zh: "浅 (Qiǎn)", lo: "ອ່ອນ (On)", th: "อ่อน (On)", ja: "薄い (Usui)", fr: "Clair", image: "✨" },
  rainbow: { en: "Rainbow", zh: "彩虹 (Cǎihóng)", lo: "ຮຸ້ງ (Hung)", th: "รุ้ง (Rung)", ja: "虹 (Niji)", fr: "Arc-en-ciel", image: "🌈" },
  gray: { en: "Gray", zh: "灰色 (Huīsè)", lo: "ສີເທົາ (See Thao)", th: "สีเทา (See Thao)", ja: "灰色 (Haiiro)", fr: "Gris", image: "⚫" },
  gold: { en: "Gold", zh: "金色 (Jīnsè)", lo: "ສີຄຳ (See Kham)", th: "สีทอง (See Thong)", ja: "金色 (Kin'iro)", fr: "Or", image: "🟡" },
  silver: { en: "Silver", zh: "银色 (Yínsè)", lo: "ສີເງິນ (See Ngern)", th: "สีเงิน (See Ngern)", ja: "銀色 (Gin'iro)", fr: "Argent", image: "⚪" },
  beautiful: { en: "Beautiful", zh: "美丽 (Měilì)", lo: "ສວຍ (Suay)", th: "สวย (Suay)", ja: "美しい (Utsukushii)", fr: "Beau", image: "🌸" },

  // Additional Emotions
  good: { en: "Good", zh: "好 (Hǎo)", lo: "ດີ (Dee)", th: "ดี (Dee)", ja: "良い (Yoi)", fr: "Bon", image: "👍" },
  bad: { en: "Bad", zh: "坏 (Huài)", lo: "ບໍ່ດີ (Bor Dee)", th: "ไม่ดี (Mai Dee)", ja: "悪い (Warui)", fr: "Mauvais", image: "👎" },
  love: { en: "Love", zh: "爱 (Ài)", lo: "ຮັກ (Hak)", th: "รัก (Rak)", ja: "愛 (Ai)", fr: "Amour", image: "❤️" },
  like: { en: "Like", zh: "喜欢 (Xǐhuān)", lo: "ມັກ (Mak)", th: "ชอบ (Chop)", ja: "好き (Suki)", fr: "Aimer", image: "👍" },
  feel: { en: "Feel", zh: "感觉 (Gǎnjué)", lo: "ຮູ້ສຶກ (Hoo Seuk)", th: "รู้สึก (Roo Seuk)", ja: "感じる (Kanjiru)", fr: "Sentir", image: "💭" },
  sick: { en: "Sick", zh: "生病 (Shēngbìng)", lo: "ເຈັບ (Jep)", th: "ป่วย (Puay)", ja: "病気 (Byouki)", fr: "Malade", image: "🤒" },
  well: { en: "Well", zh: "健康 (Jiànkāng)", lo: "ສະບາຍດີ (Sabaidee)", th: "สบายดี (Sabai Dee)", ja: "元気 (Genki)", fr: "Bien", image: "😊" },
  worried: { en: "Worried", zh: "担心 (Dānxīn)", lo: "ກັງວົນ (Kang Won)", th: "กังวล (Kang Won)", ja: "心配 (Shinpai)", fr: "Inquiet", image: "😟" },

  // Additional Basic Words
  please: { en: "Please", zh: "请 (Qǐng)", lo: "ກະລຸນາ (Karuna)", th: "ได้โปรด (Dai Prod)", ja: "お願いします (Onegaishimasu)", fr: "S'il vous plaît", image: "🤲" },
  welcome: { en: "Welcome", zh: "欢迎 (Huānyíng)", lo: "ຍິນດີຕ້ອນຮັບ (Yin Dee Ton Hap)", th: "ยินดีต้อนรับ (Yin Dee Ton Rap)", ja: "ようこそ (Youkoso)", fr: "Bienvenue", image: "🤗" },
  how: { en: "How", zh: "怎么 (Zěnme)", lo: "ແນວໃດ (Naeo Dai)", th: "อย่างไร (Yang Rai)", ja: "どう (Dou)", fr: "Comment", image: "❓" },
  fine: { en: "Fine", zh: "好 (Hǎo)", lo: "ສະບາຍດີ (Sabaidee)", th: "สบายดี (Sabai Dee)", ja: "元気 (Genki)", fr: "Bien", image: "👌" },
  you: { en: "You", zh: "你 (Nǐ)", lo: "ເຈົ້າ (Jao)", th: "คุณ (Khun)", ja: "あなた (Anata)", fr: "Vous", image: "👤" },

  // Additional Restaurant
  table: { en: "Table", zh: "桌子 (Zhuōzi)", lo: "ໂຕະ (To)", th: "โต๊ะ (To)", ja: "テーブル (Teeburu)", fr: "Table", image: "🪑" },
  waiter: { en: "Waiter", zh: "服务员 (Fúwùyuán)", lo: "ພະນັກງານ (Phanakgan)", th: "พนักงานเสิร์ฟ (Phanakgan Serf)", ja: "ウェイター (Weitaa)", fr: "Serveur", image: "🧑‍🍳" },
  lunch: { en: "Lunch", zh: "午餐 (Wǔcān)", lo: "ອາຫານທ່ຽງ (Ahan Tiang)", th: "อาหารกลางวัน (Ahan Klang Wan)", ja: "昼食 (Chuushoku)", fr: "Déjeuner", image: "🍱" },

  // Additional Numbers
  much: { en: "Much", zh: "多少 (Duōshǎo)", lo: "ຫລາຍ (Lai)", th: "มาก (Mak)", ja: "たくさん (Takusan)", fr: "Beaucoup", image: "💰" },
  price: { en: "Price", zh: "价格 (Jiàgé)", lo: "ລາຄາ (Lakha)", th: "ราคา (Rakha)", ja: "値段 (Nedan)", fr: "Prix", image: "💵" },
  eleven: { en: "Eleven", zh: "十一 (Shíyī)", lo: "ສິບເອັດ (Sip Et)", th: "สิบเอ็ด (Sip Et)", ja: "十一 (Juuichi)", fr: "Onze", image: "1️⃣1️⃣" },
  twelve: { en: "Twelve", zh: "十二 (Shí'èr)", lo: "ສິບສອງ (Sip Song)", th: "สิบสอง (Sip Song)", ja: "十二 (Juuni)", fr: "Douze", image: "1️⃣2️⃣" },
  hundred: { en: "Hundred", zh: "百 (Bǎi)", lo: "ຮ້ອຍ (Hoi)", th: "ร้อย (Roi)", ja: "百 (Hyaku)", fr: "Cent", image: "💯" },
  thousand: { en: "Thousand", zh: "千 (Qiān)", lo: "ພັນ (Phan)", th: "พัน (Phan)", ja: "千 (Sen)", fr: "Mille", image: "🔢" },

  // Additional Colors
  shade: { en: "Shade", zh: "阴影 (Yīnyǐng)", lo: "ເງົາ (Ngao)", th: "เงา (Ngao)", ja: "影 (Kage)", fr: "Ombre", image: "🌓" },

  // Additional Emotions
  bored: { en: "Bored", zh: "无聊 (Wúliáo)", lo: "ເບື່ອ (Buea)", th: "เบื่อ (Buea)", ja: "退屈 (Taikutsu)", fr: "Ennuyé", image: "😑" },
  nervous: { en: "Nervous", zh: "紧张 (Jǐnzhāng)", lo: "ກັງວົນ (Kang Won)", th: "ประหม่า (Pramam)", ja: "緊張 (Kinchou)", fr: "Nerveux", image: "😰" },
  proud: { en: "Proud", zh: "骄傲 (Jiāo'ào)", lo: "ພູມໃຈ (Phoom Jai)", th: "ภูมิใจ (Phoom Jai)", ja: "誇り (Hokori)", fr: "Fier", image: "😌" },
  shy: { en: "Shy", zh: "害羞 (Hàixiū)", lo: "ອາຍ (Ai)", th: "ขี้อาย (Khee Ai)", ja: "恥ずかしい (Hazukashii)", fr: "Timide", image: "😳" },
  calm: { en: "Calm", zh: "平静 (Píngjìng)", lo: "ສະຫງົບ (Sangop)", th: "สงบ (Sangop)", ja: "落ち着いた (Ochitsuita)", fr: "Calme", image: "😌" },

  // Additional Greetings
  excuse: { en: "Excuse me", zh: "打扰一下 (Dǎrǎo yīxià)", lo: "ຂໍໂທດ (Kor Tor)", th: "ขอโทษ (Kor Tor)", ja: "すみません (Sumimasen)", fr: "Excusez-moi", image: "🙋" },
  pardon: { en: "Pardon", zh: "对不起 (Duìbuqǐ)", lo: "ຂໍອະໄພ (Kor Aphai)", th: "ขออภัย (Kor Aphai)", ja: "ごめんなさい (Gomen'nasai)", fr: "Pardon", image: "👂" },

  // Additional Introductions
  i: { en: "I", zh: "我 (Wǒ)", lo: "ຂ້ອຍ (Khoi)", th: "ฉัน (Chan)", ja: "私 (Watashi)", fr: "Je", image: "👤" },
  am: { en: "Am", zh: "是 (Shì)", lo: "ແມ່ນ (Maen)", th: "เป็น (Pen)", ja: "です (Desu)", fr: "Suis", image: "✓" },
  are: { en: "Are", zh: "是 (Shì)", lo: "ແມ່ນ (Maen)", th: "เป็น (Pen)", ja: "です (Desu)", fr: "Êtes", image: "✓" },
  from: { en: "From", zh: "从 (Cóng)", lo: "ຈາກ (Jak)", th: "จาก (Jak)", ja: "から (Kara)", fr: "De", image: "📍" },
  live: { en: "Live", zh: "住 (Zhù)", lo: "ຢູ່ (Yuu)", th: "อยู่ (Yuu)", ja: "住む (Sumu)", fr: "Habiter", image: "🏠" },

  // Additional Food
  hot: { en: "Hot", zh: "热 (Rè)", lo: "ຮ້ອນ (Hon)", th: "ร้อน (Ron)", ja: "熱い (Atsui)", fr: "Chaud", image: "🔥" },
  cold: { en: "Cold", zh: "冷 (Lěng)", lo: "ເຢັນ (Yen)", th: "เย็น (Yen)", ja: "冷たい (Tsumetai)", fr: "Froid", image: "❄️" },
  sweet: { en: "Sweet", zh: "甜 (Tián)", lo: "ຫວານ (Wan)", th: "หวาน (Wan)", ja: "甘い (Amai)", fr: "Sucré", image: "🍬" },

  // Additional Restaurant
  chef: { en: "Chef", zh: "厨师 (Chúshī)", lo: "ພໍ່ຄົວ (Por Khua)", th: "พ่อครัว (Por Khrua)", ja: "シェフ (Shefu)", fr: "Chef", image: "👨‍🍳" },
  plate: { en: "Plate", zh: "盘子 (Pánzi)", lo: "ຈານ (Jan)", th: "จาน (Jan)", ja: "皿 (Sara)", fr: "Assiette", image: "🍽️" },
  fork: { en: "Fork", zh: "叉子 (Chāzi)", lo: "ສ້ອມ (Som)", th: "ส้อม (Som)", ja: "フォーク (Fooku)", fr: "Fourchette", image: "🍴" },
  spoon: { en: "Spoon", zh: "勺子 (Sháozi)", lo: "ບ່ວງ (Buang)", th: "ช้อน (Chon)", ja: "スプーン (Supuun)", fr: "Cuillère", image: "🥄" },

  // Additional Time
  month: { en: "Month", zh: "月 (Yuè)", lo: "ເດືອນ (Duean)", th: "เดือน (Duean)", ja: "月 (Tsuki)", fr: "Mois", image: "📅" },

  // Additional Family
  grandparents: { en: "Grandparents", zh: "祖父母 (Zǔfùmǔ)", lo: "ປູ່ຍ່າ (Poo Ya)", th: "ปู่ย่า (Poo Ya)", ja: "祖父母 (Sofubo)", fr: "Grands-parents", image: "👴👵" },
};

export const getLessonContent = (topicId, motherLang, targetLang) => {
  const topic = TOPICS.find(t => t.id === topicId);
  if (!topic) return [];

  return topic.words.map(key => {
    const entry = DICTIONARY[key];
    if (!entry) return null;

    return {
      id: key,
      term: entry[targetLang] || entry.en,
      translation: entry[motherLang] || entry.en,
      image: entry.image
    };
  }).filter(Boolean);
};

