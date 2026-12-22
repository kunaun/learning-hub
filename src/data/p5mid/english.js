const lessons = [
  {
    title: "Unit 3 Lesson 12: Adverbs",
    summary: "Adverb บอกว่าทำอย่างไร (manner) และบ่อยแค่ไหน (frequency) พร้อมตำแหน่งในประโยค",
    detail: {
      intro: "Adverb (กริยาวิเศษณ์) ช่วยบอกว่าการกระทำเกิดขึ้น 'อย่างไร' หรือ 'บ่อยแค่ไหน' เช่น She sings beautifully. หรือ I always brush my teeth.",
      sections: [
        {
          heading: "Adverbs of manner (บอกลักษณะการกระทำ)",
          body: "ส่วนใหญ่เติม -ly หลัง adjective เช่น quick → quickly, careful → carefully ถ้าลงท้ายด้วย y ให้เปลี่ยน y เป็น i แล้วเติม -ly เช่น happy → happily, easy → easily",
          examples: ["He runs quickly.", "Please write carefully.", "She answered happily."]
        },
        {
          heading: "Irregular adverbs (ไม่เติม -ly)",
          body: "คำเหล่านี้รูปเหมือนเดิมหรือเปลี่ยนรูป: fast → fast, hard → hard, early → early, good (adjective) → well (adverb) ใช้ adjective ขยายคำนาม และใช้ adverb ขยายกริยา",
          examples: ["She is a good singer. (adjective)", "She sings well. (adverb)", "He works hard.", "The car goes fast."]
        },
        {
          heading: "Adverbs of frequency (บอกความถี่)",
          body: "always (100%), usually, often, sometimes, rarely, never (0%) วางไว้หน้ากริยาทั่วไป แต่วางหลัง verb to be เช่น am/is/are",
          examples: ["I always do my homework.", "She is usually late.", "We sometimes play football.", "He never eats fish."]
        },
        {
          heading: "Position (ตำแหน่ง)",
          body: "Adverb of manner มักอยู่หลังกริยาหรือหลังกรรม เช่น She speaks English clearly. ส่วน adverb of frequency อยู่หน้ากริยาหลัก",
          examples: ["He drives slowly.", "They often visit us."]
        }
      ],
      summary: "Adjective ขยายนาม, adverb ขยายกริยา; เติม -ly ได้ แต่ fast/hard/well เป็นพิเศษ; frequency อยู่หน้ากริยาหลังช่วย be"
    },
    questions: [
      ["She runs ___ in the race. (เร็ว)", ["quick", "quickly", "quicker", "quickness"], 1],
      ["He is a good swimmer. He swims ___.", ["good", "goodly", "well", "best"], 2],
      ["Which word is an adverb?", ["careful", "carefully", "beautiful", "happy"], 1],
      ["The turtle moves ___.", ["slow", "slowly", "slower", "slowness"], 1],
      ["I ___ get up at six o'clock. (every day)", ["always", "never", "sometimes", "rarely"], 0],
      ["She is ___ late for school. (ไม่เคย)", ["always", "never", "usually", "often"], 1],
      ["Choose the correct sentence.", ["He always is happy.", "He is always happy.", "Always he is happy.", "He is happy always."], 1],
      ["The bus goes very ___.", ["fastly", "fast", "fastness", "faster"], 1],
      ["Happy → ___ (adverb)", ["happyly", "happily", "happiley", "happly"], 1],
      ["My brother works ___ at school.", ["hard", "hardly", "harden", "hardness"], 0]
    ]
  },
  {
    title: "Unit 4 Lesson 13-14: Comparisons and Conjunctions",
    summary: "เปรียบเทียบ (-er, more, -est, most, as...as) และคำเชื่อม and, but, or, because, so, when, before, after",
    detail: {
      intro: "เราใช้ comparative เปรียบเทียบสองสิ่ง และ superlative เปรียบเทียบตั้งแต่สามสิ่งขึ้นไป ส่วน conjunction ใช้เชื่อมประโยคหรือคำเข้าด้วยกัน",
      sections: [
        {
          heading: "Comparatives (เปรียบเทียบสองสิ่ง)",
          body: "คำสั้นเติม -er + than เช่น tall → taller than คำยาวใช้ more + adjective + than เช่น more beautiful than ถ้าลงท้ายด้วย y เปลี่ยนเป็น -ier เช่น happy → happier",
          examples: ["Tom is taller than Ben.", "A rose is more beautiful than a weed.", "This test is easier than that one."]
        },
        {
          heading: "Superlatives and irregular forms",
          body: "คำสั้นใช้ the + -est เช่น the tallest คำยาวใช้ the most + adjective เช่น the most interesting คำพิเศษ: good → better → best, bad → worse → worst, far → farther → farthest",
          examples: ["Mt. Everest is the highest mountain.", "This is the most delicious cake.", "Her English is better than mine.", "That was the worst day."]
        },
        {
          heading: "as ... as (เท่ากัน)",
          body: "ใช้ as + adjective + as เมื่อสองสิ่งเท่ากัน และ not as ... as เมื่อไม่เท่ากัน",
          examples: ["I am as tall as my sister.", "This bag is not as heavy as that one."]
        },
        {
          heading: "Conjunctions (คำเชื่อม)",
          body: "and = และ, but = แต่, or = หรือ, because = เพราะ (บอกเหตุผล), so = ดังนั้น (บอกผล), when = เมื่อ, before = ก่อน, after = หลัง",
          examples: ["I like tea but I don't like coffee.", "She was tired, so she went to bed.", "He stayed home because he was sick.", "Wash your hands before you eat."]
        }
      ],
      summary: "สองสิ่งใช้ -er/more...than, สามสิ่งขึ้นไปใช้ the -est/the most; because บอกเหตุ, so บอกผล"
    },
    questions: [
      ["An elephant is ___ than a dog.", ["big", "bigger", "biggest", "more big"], 1],
      ["Mai is the ___ girl in our class.", ["tall", "taller", "tallest", "more tall"], 2],
      ["This book is ___ than that one. (interesting)", ["interestinger", "most interesting", "more interesting", "the interesting"], 2],
      ["Her drawing is ___ than mine. (good)", ["gooder", "better", "best", "more good"], 1],
      ["That was the ___ movie I have ever seen. (bad)", ["badder", "worse", "worst", "baddest"], 2],
      ["I am ___ tall as my brother. We are the same height.", ["as", "more", "than", "the"], 0],
      ["I was hungry, ___ I ate a big lunch.", ["because", "but", "so", "or"], 2],
      ["She stayed at home ___ it was raining.", ["so", "because", "or", "but"], 1],
      ["Do you want tea ___ juice?", ["and", "so", "or", "because"], 2],
      ["Brush your teeth ___ you go to bed.", ["before", "because", "but", "so"], 0]
    ]
  },
  {
    title: "Unit 5 Lesson 15-16: Prepositions",
    summary: "บุพบทบอกเวลา (at, on, in, from...to) บอกที่ตั้งและการเคลื่อนที่ (in, under, between, across, into ...)",
    detail: {
      intro: "Preposition (คำบุพบท) ใช้นำหน้านามเพื่อบอกเวลา สถานที่ หรือทิศทาง เช่น at 7 o'clock, on the table, into the room",
      sections: [
        {
          heading: "Prepositions of time (บอกเวลา)",
          body: "at ใช้กับเวลาเป๊ะ (at 6 o'clock, at night), on ใช้กับวัน/วันที่ (on Monday, on May 5), in ใช้กับเดือน ปี ฤดู และช่วงของวัน (in July, in 2025, in the morning) นอกจากนี้ยังมี from...to (ตั้งแต่...ถึง), before (ก่อน), after (หลัง)",
          examples: ["School starts at 8 o'clock.", "We have English on Tuesday.", "My birthday is in April.", "I study from Monday to Friday."]
        },
        {
          heading: "Prepositions of place (บอกที่ตั้ง)",
          body: "in (ใน), on (บน, สัมผัส), under (ใต้), next to (ข้าง ๆ), between (ระหว่างสอง), behind (ข้างหลัง), in front of (ข้างหน้า)",
          examples: ["The cat is under the table.", "The bank is between the school and the shop.", "He stands behind the door.", "The park is next to my house."]
        },
        {
          heading: "Prepositions of movement (บอกการเคลื่อนที่)",
          body: "across (ข้าม), through (ผ่านภายใน), into (เข้าไปใน), out of (ออกจาก), up (ขึ้น), down (ลง)",
          examples: ["Walk across the road carefully.", "The train goes through the tunnel.", "She ran into the room.", "He came out of the car.", "They walked up the hill."]
        }
      ],
      summary: "เวลา: at/on/in; ที่ตั้ง: in/on/under/between...; การเคลื่อนที่: across/through/into/out of/up/down"
    },
    questions: [
      ["I get up ___ six o'clock.", ["at", "on", "in", "between"], 0],
      ["My birthday is ___ Sunday.", ["at", "in", "on", "from"], 2],
      ["It is very hot ___ April in Thailand.", ["on", "in", "at", "to"], 1],
      ["The ball is ___ the box. (ใต้)", ["on", "in front of", "under", "across"], 2],
      ["The shop is ___ the bank and the school. (ตรงกลาง)", ["between", "behind", "through", "up"], 0],
      ["The children walk ___ the bridge to get to school. (ข้าม)", ["into", "across", "under", "at"], 1],
      ["The dog ran ___ the house and into the garden. (ออกจาก)", ["into", "out of", "up", "on"], 1],
      ["We have class ___ Monday ___ Friday.", ["on / to", "at / from", "in / on", "from / to"], 3],
      ["The sun rises ___ the morning.", ["at", "on", "in", "to"], 2],
      ["The boy climbed ___ the stairs to the second floor. (ขึ้น)", ["down", "up", "out of", "behind"], 1]
    ]
  },
  {
    title: "Unit 6 Lesson 17: Infinitives and Gerunds",
    summary: "กริยาตามด้วย to + verb, verb-ing, ทั้งสองแบบ, ตามหลังบุพบท และบอกจุดประสงค์",
    detail: {
      intro: "กริยาบางตัวต้องตามด้วย infinitive (to + verb) บางตัวตามด้วย gerund (verb-ing) และบางตัวตามได้ทั้งสองแบบ ต้องจำเป็นกลุ่ม ๆ",
      sections: [
        {
          heading: "Verb + to-infinitive",
          body: "want to, need to, hope to, decide to, plan to, would like to ตามด้วยกริยาช่องที่ 1 เสมอ",
          examples: ["I want to be a doctor.", "She needs to study hard.", "We decided to go home.", "He hopes to win."]
        },
        {
          heading: "Verb + gerund (verb-ing)",
          body: "enjoy, finish, mind, avoid, keep, stop ตามด้วย verb-ing เท่านั้น",
          examples: ["I enjoy reading books.", "She finished doing her homework.", "Do you mind opening the window?", "He avoids eating sweets."]
        },
        {
          heading: "Both forms and after prepositions",
          body: "like, love, hate, start, begin ใช้ได้ทั้ง to + verb และ verb-ing ความหมายเหมือนกัน หลังคำบุพบท (in, at, of, about, for, without) ต้องใช้ verb-ing เสมอ",
          examples: ["I like swimming. = I like to swim.", "It started raining. = It started to rain.", "She is good at drawing.", "Thank you for helping me."]
        },
        {
          heading: "Purpose: to + verb",
          body: "ใช้ to + verb ตอบคำถาม Why? เพื่อบอกจุดประสงค์ (เพื่อที่จะ)",
          examples: ["I go to the library to read books.", "She uses a pen to write."]
        }
      ],
      summary: "want/need/hope/decide + to V; enjoy/finish/mind/avoid + V-ing; หลังบุพบทใช้ V-ing; to V บอกจุดประสงค์"
    },
    questions: [
      ["I want ___ a new bike.", ["buy", "buying", "to buy", "bought"], 2],
      ["She enjoys ___ pictures.", ["to paint", "painting", "paint", "painted"], 1],
      ["We decided ___ to the zoo.", ["going", "go", "to go", "went"], 2],
      ["He finished ___ his homework at five.", ["to do", "do", "doing", "does"], 2],
      ["Do you mind ___ the door?", ["to close", "closing", "close", "closed"], 1],
      ["I like ___ football. (two answers are possible, choose the correct form)", ["playing", "play", "played", "plays"], 0],
      ["She is good at ___ English.", ["speak", "to speak", "speaking", "spoke"], 2],
      ["I use a dictionary ___ new words.", ["find", "to find", "finding", "found"], 1],
      ["Which sentence is NOT correct?", ["I need to sleep.", "She hopes to pass.", "He avoids to eat candy.", "They love dancing."], 2],
      ["Thank you for ___ me.", ["help", "to help", "helping", "helped"], 2]
    ]
  }
];

export default lessons;
