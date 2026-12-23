/* Lesson format, one block per lesson, weeks 1-12, five lessons a week in the order L R W S G.
   # title | - point (Thai) | + example | < passage for pre-test | > passage for post-test
   a pre-test question | b post-test question :  question :: answer :: why
   answer: "T" "F" "N" = True/False/Not given | "=typed|alt" | "correct / wrong / wrong" (shuffled on screen)
   w production task */
const LESSONS = `
# ตัวเลขและการสะกดชื่อ
- Part 1 มักให้จดชื่อ เบอร์โทร ราคา วันที่ ผิดหนึ่งตัวอักษรเท่ากับไม่ได้คะแนนข้อนั้น
- คู่เสียงที่คนไทยสับสน: thirteen (เน้นท้าย) กับ thirty (เน้นต้น), ตัวอักษร A/E/I และ G/J
- double five = 55, oh = 0 ในเบอร์โทร
- ก่อนเสียงเริ่ม ให้ดูช่องว่างแล้วเดาว่าเป็นตัวเลข ชื่อ หรือสถานที่
+ "My surname is Reeve, R double E V E." → Reeve
< W: Good morning, City Library. M: Hi, I'd like to join. My name is Tom Barker, B A R K E R. W: And your phone number? M: It's oh seven double four, three one nine. W: Thank you. Membership costs fifteen pounds a year.
> W: Green Hotel, how can I help? M: I'd like a room for the thirteenth of May, please. W: Certainly. Your surname? M: It's Leigh, L E I G H. W: And how many nights? M: Three nights. W: That will be ninety pounds a night, including breakfast.
a นามสกุลของผู้ชายคือ (พิมพ์) :: =Barker :: เขาสะกดให้ทีละตัว B-A-R-K-E-R
a เบอร์โทรศัพท์คือ :: 0744319 / 0743319 / 0744390 :: oh = 0, double four = 44
a ค่าสมาชิกต่อปี :: £15 / £50 / £5 :: fifteen เน้นพยางค์ท้าย ส่วน fifty เน้นพยางค์ต้น
b เข้าพักวันที่เท่าไรของเดือนพฤษภาคม :: 13 / 30 / 3 :: thirteenth = 13
b นามสกุลผู้เข้าพัก (พิมพ์) :: =Leigh :: ชื่ออังกฤษมักสะกดไม่ตรงเสียง ต้องฟังตัวอักษร
b ราคาห้องต่อคืน :: £90 / £19 / £270 :: ninety pounds a night ส่วน 270 คือราคารวมสามคืน

# หาใจความหลักของย่อหน้า
- ใจความหลัก (main idea) คือสิ่งที่ทุกประโยคในย่อหน้าช่วยสนับสนุน ไม่ใช่รายละเอียดเดียว
- อ่านประโยคแรกและประโยคสุดท้ายก่อน แล้วถามตัวเองว่า "ย่อหน้านี้พูดเรื่องอะไร"
- ระวังคำ but, however เพราะใจความจริงมักอยู่หลังคำเหล่านี้
+ "Cars are useful. However, they make cities noisy and dirty." → main idea: ข้อเสียของรถในเมือง
< Many people drink coffee in the morning. It can help them feel awake. However, too much coffee may cause problems. Some people cannot sleep, and others feel nervous. Doctors often say that a moderate amount is safe for most adults.
> Bicycles are becoming popular in many cities. They are cheap to buy and easy to park. Riding to work is also good exercise. For these reasons, some city governments are building new bicycle lanes and encouraging people to leave their cars at home.
a What is the passage mainly about? :: Coffee has benefits but too much can be a problem / Coffee is dangerous for everyone / How to make morning coffee :: มีทั้งข้อดีและข้อเสีย เชื่อมด้วย However
a What can too much coffee cause? :: Sleep problems / Hunger / Headaches :: "Some people cannot sleep"
a "Moderate" is closest in meaning to :: not too much / very large / daily :: moderate = ปานกลาง
b What is the main idea? :: Why cities are supporting cycling / How to repair a bicycle / Why cars are expensive :: ทุกประโยคอธิบายเหตุผลที่จักรยานได้รับความนิยมและเมืองสนับสนุน
b Which benefit is NOT mentioned? :: Cleaner air / Low price / Exercise :: อากาศสะอาดฟังดูจริง แต่บทอ่านไม่ได้พูด
b "Encouraging people to" means :: trying to persuade people to / forcing people to / paying people to :: encourage = ชักชวน ไม่ใช่บังคับ

# ประโยคง่ายที่ถูกต้อง 100%
- ทุกประโยคต้องมีประธาน + กริยาแท้ ภาษาไทยละประธานได้ แต่อังกฤษไม่ได้
- ห้ามใช้ There have ให้ใช้ There is / There are
- ประโยคสั้นที่ถูก ได้คะแนนดีกว่าประโยคยาวที่ผิด
+ ผิด: In my city have many cars. → ถูก: There are many cars in my city.
a เลือกประโยคที่ถูก :: There are many tourists in Thailand. / In Thailand have many tourists. / Thailand there have many tourists. :: "มี" ในความหมายว่ามีอยู่ = there is/are
a เลือกประโยคที่ถูก :: My parents are kind. / My parents kind. / My parents is kind. :: ต้องมี verb to be และประธานพหูพจน์ใช้ are
a He ___ in a bank. :: works / work / working :: ประธานเอกพจน์ กริยาเติม s
b เลือกประโยคที่ถูก :: It is difficult to find a job. / Is difficult to find a job. / Difficult to find a job. :: ต้องมีประธาน It
b เลือกประโยคที่ถูก :: There is a problem with traffic. / Have a problem with traffic. / There has a problem with traffic. :: There is + นามเอกพจน์
b Many students ___ part-time jobs. :: have / has / having :: ประธานพหูพจน์ใช้ have
w Write 8 to 10 simple sentences (about 80 words) describing your hometown. Every sentence needs a subject and a verb.

# Part 1: ตอบให้เต็มประโยค
- Part 1 ใช้เวลา 4–5 นาที คุยเรื่องใกล้ตัว เช่น บ้าน งาน การเรียน งานอดิเรก
- สูตร Answer + Reason + Example ตอบ 2–3 ประโยค
- ไม่ตอบแค่ Yes/No และไม่ท่องบท ผู้สอบจับได้และคะแนนจะลด
+ Do you like cooking? → "Yes, I do. It helps me relax after work. For example, I made green curry last night."
a คำตอบที่ดีที่สุดของ "Do you work or are you a student?" :: I'm a student. I study computer science in Pathum Thani. / Student. / Yes, I do. :: ตอบตรงคำถามและขยายหนึ่งประโยค
a คำถาม "What do you do?" ถามถึง :: your job or studies / what you are doing now / your hobby :: What do you do? = ทำอาชีพอะไร
a ถ้าฟังคำถามไม่ทัน ควรพูดว่า :: Sorry, could you repeat that, please? / What? / เงียบแล้วรอ :: ขอให้พูดซ้ำได้ตามปกติ
b คำตอบที่ดีที่สุดของ "Do you like your hometown?" :: Yes, I really do, mainly because it's peaceful. I often walk by the river. / Yes. / My hometown is in the central region of the country. :: มีคำตอบ เหตุผล และตัวอย่าง
b คำตอบแบบใดทำให้คะแนนลด :: คำตอบที่ท่องจำมาทั้งบท / คำตอบที่มีเหตุผล / คำตอบที่แก้คำผิดเอง :: ผู้สอบได้รับการฝึกให้สังเกตคำตอบที่ท่องมา
b เติมให้เป็นธรรมชาติ: I enjoy running ___ it clears my head. :: because / so / but :: ให้เหตุผลใช้ because
w Answer each question in 2–3 sentences: 1) Do you work or are you a student? 2) What do you like about your hometown? 3) What do you do in your free time?

# Present simple และ subject–verb agreement
- ความจริงทั่วไปและกิจวัตรใช้ present simple
- he/she/it และนามเอกพจน์ กริยาเติม s/es
- people, children, police เป็นพหูพจน์ แต่ information, advice, news เป็นเอกพจน์
+ The number of cars is rising. (number เป็นประธาน จึงใช้ is)
a People ___ more online now. :: shop / shops / shopping :: people เป็นพหูพจน์
a The news ___ bad today. :: is / are / were :: news นับเป็นเอกพจน์เสมอ
a She ___ like spicy food. :: doesn't / don't / isn't :: she ใช้ doesn't + กริยาช่องหนึ่ง
b The number of students ___ increasing. :: is / are / have :: ประธานคือ the number
b Every country ___ its own culture. :: has / have / having :: every + เอกพจน์
b This information ___ useful. :: is / are / were :: information นับไม่ได้

# กรอกแบบฟอร์มให้ตรงจำนวนคำ
- อ่านคำสั่งก่อนเสมอ: NO MORE THAN TWO WORDS AND/OR A NUMBER
- เขียนเกินจำนวนคำ = ผิด แม้คำตอบจะถูก
- คำตอบต้องเข้ากับไวยากรณ์ของช่องว่าง เช่น หลัง a เป็นนามเอกพจน์
- เช็ก s ท้ายคำ เพราะ ticket กับ tickets ถือเป็นคนละคำตอบ
+ "I'll pay by credit card." ช่อง Payment method → credit card
< W: So you want to report a lost item? M: Yes, I left my bag on the train yesterday. W: What colour is it? M: It's dark green. W: And what was inside? M: Just my laptop and some keys. W: Which station did you get off at? M: Park Road.
> M: I'd like to book the cooking course. W: The Italian one starts on Tuesday, at half past six. M: Good. Do I need to bring anything? W: Just an apron. We provide the ingredients. M: How can I pay? W: By bank transfer, please.
a Item lost: a ___ (หนึ่งคำ) :: =bag :: I left my bag on the train
a Colour: (ไม่เกินสองคำ) :: =dark green :: ตอบแค่ green จะไม่ครบ
a Station: ___ Road :: =Park :: ช่องมีคำว่า Road แล้ว จึงเติมแค่ Park
b Course starts on (วัน) :: =Tuesday :: สะกด Tuesday ให้ถูก
b Time of class :: 6.30 / 5.30 / 6.00 :: half past six = 6.30
b Students should bring an ___ (หนึ่งคำ) :: =apron :: ingredients ทางคอร์สเตรียมให้ จึงเป็นตัวลวง

# Scanning หาข้อมูลเฉพาะ
- Scanning คือกวาดตาหาชื่อ ปี ตัวเลข ไม่อ่านทุกคำ
- ขีดคำสำคัญในคำถามที่เปลี่ยนยาก เช่น ชื่อเฉพาะ ตัวเลข แล้วไปหาในบทอ่าน
- เจอแล้วอ่านประโยคนั้นทั้งประโยค พร้อมประโยคก่อนและหลัง
+ คำถาม "When did the museum open?" → กวาดหาปี ค.ศ. แล้วเช็กว่าเป็นปีที่ "เปิด" จริง
< The town museum was designed in 1921, but it did not open until 1926. During its first year, it had 4,000 visitors. After a fire in 1954 the building was closed for two years. Today it receives around 90,000 visitors annually.
> Dr Lena Holt began studying bees in 2003. Four years later she moved to Norway, where she published her first book. The book sold 12,000 copies in two years. In 2015 she returned home and opened a research centre with a team of eight scientists.
a When did the museum open? :: 1926 / 1921 / 1954 :: 1921 เป็นปีออกแบบ not until 1926 = เปิดปี 1926
a How long was it closed after the fire? :: Two years / One year / Four years :: closed for two years
a "Annually" means :: every year / every month / once :: annually = รายปี
b In which year did Dr Holt move to Norway? :: 2007 / 2003 / 2015 :: 2003 + four years later = 2007
b How many scientists worked in her team? :: =8|eight :: a team of eight scientists
b Where did she publish her first book? :: Norway / Her home country / Not stated :: moved to Norway, where she published

# เชื่อมประโยคด้วย and, but, so, because
- ประโยคสองประโยคเชื่อมด้วย comma อย่างเดียวไม่ได้ (comma splice)
- but, so, and ใช้เชื่อมสองประโยคโดยมี comma ข้างหน้า
- because + ประโยค, because of + คำนาม
- Although กับ but ใช้พร้อมกันในประโยคเดียวไม่ได้
+ Although it was raining, we went out. ไม่ใช่ Although it was raining, but we went out.
a เลือกประโยคที่ถูก :: It was late, so we went home. / It was late, we went home. / It was late so, we went home. :: ต้องมีคำเชื่อมหลัง comma
a ___ the rain, the match was cancelled. :: Because of / Because / Although :: the rain เป็นคำนาม
a เลือกประโยคที่ถูก :: Although he is rich, he is not happy. / Although he is rich, but he is not happy. / Although he is rich. He is not happy. :: although ไม่ใช้คู่กับ but
b เลือกประโยคที่ถูก :: Public transport is cheap, but it is often crowded. / Public transport is cheap, it is often crowded. / Public transport is cheap but, it is often crowded. :: comma อยู่หน้า but
b Many people move to cities ___ there are more jobs. :: because / because of / so :: ตามด้วยประโยค
b ___ the high cost, many students study abroad. :: Despite / Although / Because :: despite + คำนาม
w Write about 100 words: Why do people move to big cities? Use because, so, but and although at least once each.

# ขยายคำตอบให้ยาวขึ้นอย่างเป็นธรรมชาติ
- ขยายด้วย ความถี่ (how often) คน (who with) ความรู้สึก (how you feel) และการเทียบอดีตกับปัจจุบัน
- ใช้คำซื้อเวลาสั้น ๆ เช่น Well, / Let me think, / To be honest,
- เป้าหมายคือพูดต่อเนื่อง 15–20 วินาทีต่อคำถามใน Part 1
+ "How often do you read?" → "Well, not as often as I'd like. When I was a kid I read every night, but these days I mostly read articles on my phone."
a คำใดใช้ซื้อเวลาได้เป็นธรรมชาติ :: Let me think... / Wait wait wait / Next question :: ใช้หนึ่งครั้งสั้น ๆ ก็พอ
a "I'm not really into sports" แปลว่า :: ไม่ค่อยสนใจกีฬา / กำลังเข้าสนามกีฬา / เล่นกีฬาไม่เก่งเลย :: be into = ชอบ สนใจ
a วิธีขยายคำตอบที่ดีคือ :: เพิ่มเหตุผลหรือตัวอย่าง / พูดคำเดิมซ้ำ / เปลี่ยนเรื่อง :: เหตุผลและตัวอย่างทำให้คำตอบยาวและเกี่ยวข้อง
b ประโยคใดเทียบอดีตกับปัจจุบันถูกต้อง :: I used to play football, but now I prefer swimming. / I use to played football, but now I prefer swimming. / I am used to play football, but now prefer swimming. :: used to + กริยาช่องหนึ่ง
b "How often do you cook?" ตอบอย่างไรดีที่สุด :: About twice a week, usually at weekends when I have more time. / I cook rice. / Yes, often I do cook. :: ตอบความถี่แล้วขยาย
b "I can't stand noise" หมายถึง :: ทนเสียงดังไม่ได้ / ยืนฟังเสียงไม่ได้ / ไม่ได้ยินเสียง :: can't stand = ทนไม่ได้
w Answer each in about 20 seconds (3–4 sentences): 1) How often do you use your phone? 2) Did you enjoy school as a child? 3) Do you prefer mornings or evenings?

# Past simple กับ present perfect
- past simple: จบแล้ว และระบุเวลา (yesterday, in 2020, ago)
- present perfect: ไม่บอกเวลา หรือยังต่อเนื่องถึงตอนนี้ (since, for, already, so far)
- since + จุดเริ่มต้น, for + ระยะเวลา
+ I have lived here for five years. (ยังอยู่) / I lived there in 2019. (จบแล้ว)
a I ___ my friend yesterday. :: met / have met / meet :: มี yesterday ใช้ past simple
a She has worked here ___ 2021. :: since / for / in :: 2021 เป็นจุดเริ่มต้น
a We ___ each other for ten years. :: have known / know / are knowing :: รู้จักจนถึงตอนนี้
b Prices ___ sharply in 2022. :: rose / have risen / rise :: ระบุปีที่จบแล้ว
b So far, scientists ___ three new species. :: have found / found / find :: so far ใช้ present perfect
b He lived in Japan ___ two years before moving back. :: for / since / during :: two years เป็นระยะเวลา

# ตัวลวงและการเปลี่ยนใจ
- ผู้พูดมักพูดคำตอบผิดก่อน แล้วแก้ทีหลัง
- สัญญาณเปลี่ยนใจ: actually, sorry, no wait, but, in fact, I meant
- อย่ารีบเขียนคำแรกที่ได้ยิน ให้ฟังจนจบประโยค
+ "Let's meet at two. Oh, actually, I have a class then. Make it three." → three
< M: Shall we meet on Monday? W: Monday's fine. Oh no, wait, I've got the dentist. How about Wednesday? M: OK, Wednesday at ten. W: At the cafe? M: It's closed for repairs, so let's meet in the library.
> W: The tour costs twenty-five dollars. M: Is there a student price? W: Yes, students pay eighteen. It used to leave from the main gate, but now it starts at the car park. M: And it's two hours? W: It was two, but we've added the garden, so it's nearly three.
a Which day will they meet? :: Wednesday / Monday / Tuesday :: Oh no, wait เป็นสัญญาณเปลี่ยนใจ
a Where will they meet? :: The library / The cafe / The dentist's :: cafe ปิดซ่อม
a What time? :: =10|ten|10.00|10:00|10 am :: Wednesday at ten
b How much does a student pay? :: $18 / $25 / $80 :: 25 เป็นราคาปกติ
b Where does the tour start now? :: The car park / The main gate / The garden :: used to ... but now
b How long is the tour now? :: Nearly three hours / Two hours / Exactly one hour :: It was two, but we've added the garden

# True / False / Not Given เบื้องต้น
- True = บทอ่านบอกตรงกัน, False = บทอ่านบอกตรงข้าม, Not Given = บทอ่านไม่ได้บอก
- ห้ามใช้ความรู้ของตัวเอง ใช้เฉพาะสิ่งที่เขียนไว้
- ระวังคำขอบเขต: all, only, always, most, some
+ บทอ่าน: "Most shops close at six." ข้อความ: "All shops close at six." → False
< The Arven Bridge was built by local workers between 1880 and 1884. It was the first steel bridge in the region. Today, cars are not allowed on it, but cyclists and walkers use it daily.
> Kiwis are birds that cannot fly. They sleep during the day and search for food at night. Most live in forests, although some are found on sandy beaches. Their eggs are very large compared with their body size.
a The bridge took four years to build. :: T :: 1880 ถึง 1884
a Drivers can use the bridge today. :: F :: cars are not allowed
a The bridge was expensive to build. :: N :: ไม่ได้พูดถึงราคา
b Kiwis look for food at night. :: T :: search for food at night
b All kiwis live in forests. :: F :: Most live in forests, some บนชายหาด
b Kiwi numbers are falling. :: N :: ไม่ได้พูดถึงจำนวนประชากร

# Task 1: ภาษาบอกแนวโน้ม
- Task 1 เขียนอย่างน้อย 150 คำ ใช้เวลาราว 20 นาที คิดเป็นหนึ่งในสามของคะแนน Writing
- กริยา: rise, increase, grow / fall, decrease, decline / fluctuate / remain stable
- adverb บอกขนาด: slightly, gradually, steadily, significantly, sharply
- สลับรูปได้: Sales rose sharply = There was a sharp rise in sales
+ rise from 10 to 15 = เพิ่มจาก 10 เป็น 15 / rise by 5 = เพิ่มขึ้น 5
a Sales ___ from 20 to 80 units in one month. :: rose sharply / rose slightly / fell sharply :: เพิ่มสี่เท่าในเวลาสั้น
a There was a ___ in prices. :: steady increase / steadily increase / steady increasing :: หลัง a ใช้ adjective + noun
a "Fluctuate" แปลว่า :: ขึ้นลงไม่คงที่ / คงที่ / ลดลงเรื่อย ๆ :: fluctuate = ผันผวน
b The price went from 10 to 15. It rose ___ 5. :: by / to / at :: by = ส่วนต่าง
b เลือกประโยคที่ถูก :: The figure fell gradually to 12%. / The figure was fell gradually to 12%. / The figure fell gradual to 12%. :: fall เป็น active และใช้ adverb
b Between 2010 and 2015 the rate ___ at 8%. :: remained stable / remained stably / was remain stable :: remain + adjective
w The number of visitors to a museum: 2018 = 40,000; 2019 = 52,000; 2020 = 15,000; 2021 = 22,000; 2022 = 48,000; 2023 = 60,000. Describe the changes in about 100 words.

# Tense ในการพูดเรื่องตัวเอง
- ฟัง tense ในคำถามแล้วตอบด้วย tense เดียวกัน
- เล่าอดีตให้เติม -ed ให้ได้ยิน: worked /t/, played /d/, wanted /ɪd/
- แผนอนาคต: I'm going to... / I'm planning to... / I'd like to...
+ "What did you do last weekend?" → "I visited my grandparents and we cooked together."
a "What did you do last weekend?" ตอบอย่างไร :: I went to the cinema with friends. / I go to the cinema with friends. / I have gone to the cinema. :: ถาม did ตอบด้วยอดีต
a -ed ใน "wanted" ออกเสียงว่า :: /ɪd/ / /t/ / /d/ :: หลังเสียง t หรือ d ออก /ɪd/
a พูดถึงแผนที่ตั้งใจไว้ :: I'm going to study abroad. / I go to study abroad. / I will going to study abroad. :: be going to + กริยาช่องหนึ่ง
b -ed ใน "worked" ออกเสียงว่า :: /t/ / /ɪd/ / /d/ :: หลังเสียงไม่ก้อง k ออก /t/
b "Have you ever tried scuba diving?" ตอบอย่างไร :: Yes, I tried it two years ago. / Yes, I have tried it two years ago. / Yes, I try it. :: มี two years ago ใช้ past simple
b ประโยคใดถูก :: When I was young, I lived near the sea. / When I was young, I live near the sea. / When I am young, I lived near the sea. :: อดีตทั้งคู่
w Talk for 1 minute: Describe what you did last weekend, what you usually do at weekends, and what you are going to do next weekend.

# Articles และคำนามนับได้
- a/an: พูดครั้งแรก เอกพจน์นับได้ / the: รู้ว่าอันไหน
- พูดรวมทั่วไปใช้พหูพจน์ไม่มี the: Cars cause pollution
- นับไม่ได้: research, advice, equipment, furniture, knowledge, homework ไม่เติม s
+ I bought a book. The book is about space.
a She gave me some good ___. :: advice / advices / advise :: advice นับไม่ได้ ส่วน advise เป็นกริยา
a ___ sun rises in the east. :: The / A / (ไม่ใส่) :: มีดวงเดียว ใช้ the
a He is ___ engineer. :: an / a / the :: เสียงสระขึ้นต้นใช้ an
b ___ need more free time. (พูดถึงเด็กทั่วไป) :: Children / The children / A children :: พูดรวมทั่วไปไม่ใส่ the
b The school bought new ___. :: equipment / equipments / an equipment :: equipment นับไม่ได้
b It takes ___ hour to get there. :: an / a / the :: hour ไม่ออกเสียง h

# แผนที่และทิศทาง
- ดูจุด "You are here" และทิศก่อนเสียงเริ่ม
- คำที่ต้องรู้: opposite, next to, on your left, at the far end, go past, just before, at the junction
- เลื่อนนิ้วหรือเมาส์ตามผู้พูดบนแผนที่
+ "Go past the cafe and it's the second door on the right."
< W: Welcome to the sports centre. From reception, the pool is straight ahead. The gym is on your left, next to the changing rooms. If you want a drink, the cafe is opposite the gym, on the right-hand side.
> M: You come in through the main entrance. Walk past the gift shop, and turn left at the fountain. The butterfly house is at the far end of that path. The toilets are just before it, on the right. The picnic area is behind the gift shop.
a What is next to the changing rooms? :: The gym / The pool / The cafe :: The gym is on your left, next to the changing rooms
a Where is the cafe? :: Opposite the gym / Next to the gym / Behind reception :: opposite = ตรงข้าม
a What is straight ahead from reception? (หนึ่งคำ) :: =pool|the pool :: the pool is straight ahead
b Where do visitors turn left? :: At the fountain / At the gift shop / At the toilets :: gift shop เดินผ่าน ไม่ได้เลี้ยว
b What is at the far end of the path? :: The butterfly house / The toilets / The picnic area :: far end = สุดทาง
b Where is the picnic area? :: Behind the gift shop / Before the fountain / Next to the entrance :: behind = ด้านหลัง

# T/F/NG ขั้นต่อไป และ Yes/No/Not Given
- True/False/Not Given ถาม "ข้อเท็จจริง" ส่วน Yes/No/Not Given ถาม "ความเห็นของผู้เขียน"
- วิธีแยก False กับ Not Given: ถ้าพิสูจน์ได้ว่าผิดจากบทอ่าน = False ถ้าพิสูจน์ไม่ได้ = Not Given
- ข้อสอบเรียงตามลำดับในบทอ่าน ใช้ข้อก่อนหน้าช่วยบอกตำแหน่ง
+ บทอ่าน: "The drug may reduce pain." ข้อความ: "The drug always reduces pain." → False
< Office workers who take short breaks tend to make fewer mistakes than those who do not. One study of 200 employees found that a five-minute break every hour was enough. The researchers did not examine whether longer breaks had an additional effect.
> Glass can be recycled many times without losing quality, unlike paper, whose fibres become shorter each time. Nevertheless, in some countries less than a third of glass is recycled, partly because it is heavy and costly to transport.
a Short breaks are linked to fewer errors. :: T :: fewer mistakes = fewer errors
a The researchers tested the effect of longer breaks. :: F :: did not examine whether longer breaks...
a Most of the 200 employees were women. :: N :: ไม่มีข้อมูลเพศ
b Paper loses quality when it is recycled. :: T :: unlike paper, whose fibres become shorter
b Glass is cheap to transport. :: F :: heavy and costly to transport
b Plastic is recycled more often than glass. :: N :: ไม่ได้กล่าวถึงพลาสติก

# Task 1: Overview และการเปรียบเทียบ
- โครงสร้าง: Introduction (เขียนโจทย์ใหม่) → Overview → Body 1 → Body 2
- Overview คือภาพรวม 2 จุดใหญ่ ไม่มีตัวเลข ถ้าไม่มี overview จะได้คะแนน Task Achievement สูงไม่ได้
- ไม่แสดงความเห็น ไม่ต้องมี conclusion
- เทียบ: twice as many as, the highest, whereas, compared with
+ Overall, sales of tea rose over the period, whereas sales of coffee fell.
a Overview ควรมีอะไร :: แนวโน้มหลักโดยรวม / ตัวเลขทุกตัว / ความเห็นส่วนตัว :: overview = ภาพใหญ่
a เขียนโจทย์ "The chart shows the number of cars sold" ใหม่อย่างไรดีที่สุด :: The chart illustrates how many cars were sold. / The chart shows the number of cars sold. / I will tell you about cars. :: เปลี่ยนคำโดยคงความหมาย
a A = 40, B = 20. A was ___ B. :: twice as high as / two times high than / double as high than :: twice as + adj + as
b ประโยคใดเป็น overview ที่ดี :: Overall, car use increased while bus use declined. / In 2010, 45% of people used cars. / I think cars are better than buses. :: ไม่มีตัวเลขย่อยและไม่มีความเห็น
b Tea sales rose, ___ coffee sales fell. :: whereas / despite / because of :: whereas แสดงความต่าง
b Japan had ___ figure of all countries. :: the highest / highest / the most high :: ขั้นสุดใช้ the + -est
w Household spending, 2000 vs 2020 — Food: 30% → 18%; Housing: 25% → 35%; Transport: 15% → 16%; Leisure: 10% → 17%; Other: 20% → 14%. Write a full Task 1 report of at least 150 words with a clear overview.

# Part 2: โครงเล่า 2 นาที
- มีเวลาเตรียม 1 นาที พูด 1–2 นาที ได้กระดาษกับดินสอ
- จดเป็นคำ ไม่จดประโยค: Who / When / What happened / Why + ความรู้สึก
- เล่าตามลำดับ อดีต → รายละเอียด → ทำไมสำคัญ → ปัจจุบัน
- พูดต่อไปจนผู้สอบหยุดเรา
+ เปิดเรื่อง: "I'd like to talk about..." / ปิด: "Looking back, it taught me..."
a มีเวลาเตรียม Part 2 เท่าไร :: 1 นาที / 2 นาที / 30 วินาที :: เตรียม 1 นาที พูดได้ถึง 2 นาที
a ตอนเตรียมควรทำอะไร :: จดคำสำคัญสั้น ๆ / เขียนเต็มประโยคทุกบรรทัด / นั่งเงียบ :: ไม่มีเวลาพอเขียนเต็มประโยค
a ประโยคเปิดที่ดี :: I'd like to talk about my first teacher. / My topic is this card. / OK finish. :: เข้าเรื่องทันที
b ถ้าพูดครบทุกข้อแล้วแต่ยังเหลือเวลา ควร :: เล่าตัวอย่างหรือความรู้สึกเพิ่ม / หยุดพูด / อ่านการ์ดซ้ำ :: ขยายรายละเอียดต่อ
b ประโยคใดบอกความรู้สึกได้ถูก :: I was really excited. / I was really exciting. / I really excited. :: คนรู้สึกใช้ -ed
b "Looking back, ..." ใช้ทำอะไร :: สรุปสิ่งที่คิดเมื่อมองย้อนกลับไป / หันหลังไปดู / เริ่มเรื่องใหม่ :: ใช้ปิดเรื่องได้ดี
w Part 2 card (prepare 1 minute, speak 1–2 minutes): Describe a person who has helped you. Say who the person is, how you know them, how they helped you, and explain how you felt about it.

# การเปรียบเทียบและ preposition
- คำสั้น +er / the -est คำยาว more / the most ห้ามซ้อนกัน (more cheaper ผิด)
- interested in, good at, depend on, responsible for, increase in
- in + ปี/เดือน, on + วัน, at + เวลา
+ House prices are higher than rents. / an increase in crime
a This phone is ___ than mine. :: cheaper / more cheaper / cheap :: ห้ามใช้ more กับ -er
a It depends ___ the weather. :: on / of / with :: depend on
a She is interested ___ science. :: in / on / at :: interested in
b There was an increase ___ unemployment. :: in / of / on :: increase in + สิ่งที่เพิ่ม
b This is ___ solution of the three. :: the most effective / the more effective / most effective :: ขั้นสุดใช้ the most
b The government is responsible ___ public health. :: for / of / to :: responsible for

# Multiple choice และการ paraphrase
- ตัวเลือกที่ใช้คำเดียวกับเสียงมักเป็นตัวลวง คำตอบจริงมักใช้คำอื่นที่ความหมายเดียวกัน
- อ่านโจทย์แล้วขีดความต่างของ A B C ก่อนฟัง
- ทุกตัวเลือกมักถูกพูดถึง ต้องหาว่าตัวไหนตอบคำถาม
+ เสียง: "It didn't cost much." ตัวเลือก: "It was affordable."
< W: So why did you choose this university, Ben? M: Well, most people come for the sports facilities, and they are good. But for me it was the teaching staff. I'd read their work. The location isn't ideal, since it's an hour from my home.
> M: How was the conference? W: I expected it to be dull, but I learned a great deal. The talks ran over time, which was annoying. Still, the best part was talking to people from other companies at lunch.
a Why did Ben choose the university? :: The quality of the lecturers / The sports facilities / It is close to home :: teaching staff = lecturers
a What does Ben say about the location? :: It is inconvenient / It is perfect / It is expensive :: isn't ideal = ไม่สะดวก
a Ben says the sports facilities are :: of good quality / the main reason he came / closed :: they are good แต่ไม่ใช่เหตุผลของเขา
b What was the woman's overall opinion? :: It was more useful than expected / It was boring / It was too short :: I learned a great deal
b What annoyed her? :: The talks were longer than planned / The food / The other guests :: ran over time = เกินเวลา
b What did she value most? :: Networking / The talks / The lunch menu :: talking to people from other companies = networking

# Matching headings
- อ่านย่อหน้าก่อน สรุปเป็นคำของตัวเอง แล้วค่อยดู heading
- heading ที่ตรงแค่รายละเอียดเดียวคือตัวลวง
- ทำย่อหน้าสั้นก่อน ตัดตัวเลือกที่ใช้แล้ว
+ ย่อหน้าพูดปัญหาสามอย่างของเมือง → heading "Challenges facing cities" ไม่ใช่ "Traffic in cities"
< Early umbrellas were not made for rain. In ancient times, they protected rich people from the sun and were a sign of power. Only much later did people treat the fabric with wax so that it could keep out water.
> When a forest burns, it may look as though everything is lost. Yet within weeks, green shoots appear. Some pine trees even need heat to open their cones and release seeds. Ash from the fire also adds nutrients to the soil.
a Choose the best heading. :: How the purpose of an object changed / Why rich people were powerful / Types of wax :: จากกันแดดมาเป็นกันฝน
a Early umbrellas were used as :: a symbol of status / a weapon / a rain shelter :: a sign of power
a "Keep out water" means :: stop water from entering / store water / clean water :: keep out = กันไม่ให้เข้า
b Choose the best heading. :: How fire can help forests recover and grow / The dangers of forest fires / How pine trees are planted :: Yet เปลี่ยนทิศไปด้านบวก
b What do some pine cones need to open? (หนึ่งคำ) :: =heat :: need heat to open their cones
b Ash benefits the forest because it :: feeds the soil / kills insects / keeps trees cool :: adds nutrients to the soil

# Task 2: โครงสร้างเรียงความ 4 ย่อหน้า
- อย่างน้อย 250 คำ ใช้เวลาราว 40 นาที คิดเป็นสองในสามของคะแนน Writing
- Introduction (เขียนโจทย์ใหม่ + จุดยืน) → Body 1 → Body 2 → Conclusion
- วางแผน 5 นาทีก่อนเขียน และตอบทุกส่วนของโจทย์
- หนึ่งย่อหน้า = หนึ่งความคิดหลัก
+ Thesis: This essay agrees that remote work benefits employees, mainly because it saves time.
a Task 2 ต้องเขียนอย่างน้อยกี่คำ :: 250 / 150 / 350 :: Task 1 = 150, Task 2 = 250
a Thesis statement คือ :: ประโยคบอกจุดยืนของเรา / ตัวอย่างในย่อหน้า / ประโยคสุดท้าย :: อยู่ท้าย introduction
a ควรแบ่งเวลา Task 2 ราวกี่นาทีจาก 60 :: 40 / 20 / 50 :: Task 2 มีน้ำหนักมากกว่า
b Conclusion ควรทำอะไร :: สรุปจุดยืนด้วยคำใหม่ / เพิ่มเหตุผลใหม่ / ตั้งคำถาม :: ไม่เพิ่มความคิดใหม่
b Topic sentence ที่ดีสำหรับข้อดีของการทำงานทางไกล :: One major benefit of remote work is the time it saves. / Remote work is remote work. / I will talk about many things now. :: บอกความคิดหลักหนึ่งเรื่อง
b โจทย์ "Discuss both views and give your opinion" ต้องมี :: สองมุมมองและความเห็นเรา / เฉพาะความเห็นเรา / เฉพาะสองมุมมอง :: ขาดส่วนใดจะเสียคะแนน Task Response
w Task 2: Some people believe that working from home is better than working in an office. To what extent do you agree or disagree? Write at least 250 words.

# Part 2: เล่าเรื่องให้มีชีวิต
- ใช้ past continuous ปูฉาก แล้ว past simple บอกเหตุการณ์
- คำลำดับเรื่อง: at first, after a while, eventually, in the end
- เพิ่มรายละเอียดประสาทสัมผัสและความรู้สึก
+ I was walking home when it suddenly started to pour.
a I ___ dinner when the phone rang. :: was cooking / cooked / am cooking :: เหตุการณ์กำลังดำเนินอยู่
a "Eventually" แปลว่า :: ในที่สุด / อาจจะ / ทันที :: ไม่ใช่ "อาจจะ" ซึ่งคือ possibly
a คำใดบอกว่าเกิดทันที :: suddenly / gradually / usually :: suddenly = ทันใดนั้น
b While we ___, it began to rain. :: were walking / walked to / are walking :: while + past continuous
b ___ I was nervous, but after a while I relaxed. :: At first / First of / At the first :: at first = ตอนแรก
b เลือกประโยคที่เล่าได้ชัดที่สุด :: My hands were shaking as I opened the letter. / I opened. It was a letter. / The letter was opened by me and was good. :: รายละเอียดทำให้เห็นภาพ
w Part 2 card: Describe a time when you were surprised. Say when it was, where you were, what happened, and explain why you were surprised. Speak for 2 minutes.

# ประโยคซ้อนและ relative clauses
- who = คน, which = สิ่งของ, that = ได้ทั้งคู่, where = สถานที่
- ข้อมูลเสริมคั่นด้วย comma และใช้ that ไม่ได้
- ห้ามใส่ประธานซ้ำ: the man who he lives ผิด
+ My brother, who lives in Chiang Mai, is a doctor.
a The woman ___ lives next door is a nurse. :: who / which / where :: คนใช้ who
a This is the town ___ I was born. :: where / which / that :: สถานที่ที่เราทำบางอย่าง
a เลือกประโยคที่ถูก :: The book that I bought is good. / The book that I bought it is good. / The book who I bought is good. :: ไม่ใส่ it ซ้ำ
b Solar power, ___ is now cheaper, is growing fast. :: which / that / who :: มี comma ใช้ that ไม่ได้
b People ___ diets are poor often fall ill. :: whose / who / which :: whose = ของผู้ซึ่ง
b เลือกประโยคที่ถูก :: Students who work part-time learn useful skills. / Students who they work part-time learn useful skills. / Students work part-time learn useful skills. :: who ทำหน้าที่ประธานแล้ว

# Matching ความเห็นของผู้พูด
- แยกเสียงแต่ละคนตั้งแต่ประโยคแรก และจดย่อชื่อไว้
- จับภาษาเห็นด้วย: Exactly, I suppose so / ไม่เห็นด้วย: I'm not so sure, Yes, but...
- ความเห็นสุดท้ายหลังคุยกันคือคำตอบ
+ "I see your point, but I'd still go with the survey." → เลือก survey
< W: For our project, I think interviews would be best. M: They take too long, Anna. A survey is quicker. W: But people don't give honest answers in surveys. M: Hmm, that's true. OK, let's do interviews, but only ten.
> M: The first chapter was brilliant, Sara. W: Was it? I found it rather slow. M: Really? What about the ending? W: Oh, that was the strongest part. M: I'm not so sure. It felt rushed to me. W: Well, we both liked the main character at least. M: Exactly.
a What is the man's first suggestion? :: A survey / Interviews / An experiment :: A survey is quicker
a What do they finally agree on? :: Interviews / A survey / Both methods :: OK, let's do interviews
a Anna thinks surveys produce :: unreliable answers / quick results / too much data :: people don't give honest answers
b Who thinks the first chapter was slow? :: The woman / The man / Both :: I found it rather slow
b What does the man think of the ending? :: It was too quick / It was the best part / It was sad :: It felt rushed
b What do both agree on? :: They liked the main character / The ending was good / The book was long :: Exactly แสดงความเห็นตรงกัน

# Summary completion
- เดาชนิดของคำ (noun/verb/adj) ก่อนกลับไปหา
- ถ้าโจทย์ให้คัดคำจากบทอ่าน ต้องลอกตรงตัว ห้ามเปลี่ยนรูป
- สรุปมักครอบคลุมแค่บางย่อหน้า หาจุดเริ่มก่อน
+ "Bees are attracted by ___" → หา noun หลังแนวคิดเดียวกันในบทอ่าน
< Salt was once so valuable that it was used as payment. Before refrigerators existed, people relied on it to preserve meat and fish. Towns located near salt mines often became wealthy as a result.
> Sleep plays a vital role in learning. While we rest, the brain strengthens new memories and removes waste. Teenagers need more sleep than adults, yet early school times often prevent them from getting it.
a Salt was once used as ___. (หนึ่งคำจากบทอ่าน) :: =payment :: it was used as payment
a It helped people to ___ meat and fish. (หนึ่งคำ) :: =preserve :: ลอกตรงตัว preserve
a Towns near salt mines became ___. (หนึ่งคำ) :: =wealthy :: ลอกตรงตัว ไม่เปลี่ยนเป็น wealth หรือ rich
b During sleep, the brain makes new ___ stronger. (หนึ่งคำ) :: =memories :: strengthens new memories
b It also gets rid of ___. (หนึ่งคำ) :: =waste :: removes = gets rid of
b ___ need more sleep than adults. (หนึ่งคำ) :: =teenagers :: Teenagers need more sleep than adults

# Task 2: Opinion กับ Discussion
- Agree/Disagree: เลือกข้างให้ชัดและรักษาไว้ทั้งเรื่อง
- Discuss both views: ย่อหน้าละมุมมอง พร้อมบอกว่าเราเห็นด้วยกับฝ่ายใด
- ภาษาแนะนำมุมมองคนอื่น: Supporters argue that... / Critics claim that...
+ While some argue that exams are stressful, I believe they remain necessary.
a โจทย์ "To what extent do you agree?" ต้องทำอะไร :: บอกจุดยืนชัดเจนและให้เหตุผล / บอกข้อมูลโดยไม่มีความเห็น / เขียนเรื่องเล่า :: จุดยืนต้องชัดทั้งเรื่อง
a วลีใดแนะนำความเห็นผู้อื่น :: Critics claim that... / I strongly believe... / In my view... :: critics = ผู้ไม่เห็นด้วย
a ประโยคใดเป็นทางการกว่า :: Many children lack access to books. / Lots of kids don't have books. / Kids ain't got books. :: เลี่ยงคำย่อและภาษาพูด
b ประโยคใดแสดงจุดยืนชัดที่สุด :: I firmly believe that museums should be free. / Museums can be free or not free. / Some people like museums. :: มีจุดยืนเดียว
b ในเรียงความ discussion ควรใส่ความเห็นเราที่ไหน :: ทั้ง introduction และ conclusion / ไม่ต้องใส่ / เฉพาะในหัวข้อ :: โจทย์ขอความเห็น จึงต้องชัดตั้งแต่ต้น
b ___ exams cause stress, they measure progress fairly. :: While / Despite / However :: while + ประโยค
w Task 2: Some people think children should start school at a very early age. Others believe they should begin at seven. Discuss both views and give your own opinion. At least 250 words.

# Part 3: ให้ความเห็นอย่างมีเหตุผล
- Part 3 ใช้เวลา 4–5 นาที ถามเรื่องสังคม ไม่ใช่เรื่องตัวเรา
- สูตร: Opinion → Reason → Example → Contrast
- เปลี่ยนจาก I เป็น people, society, young people
+ "I'd say it depends. For young people, social media is useful, whereas older people may find it isolating."
a Part 3 ต่างจาก Part 1 อย่างไร :: ถามเรื่องทั่วไปของสังคม / ถามชื่อและบ้านเกิด / ให้อ่านบทความ :: Part 3 เป็นนามธรรมกว่า
a วลีใดแสดงความเห็นอย่างสุภาพ :: I'd say that... / You are wrong. / Believe me! :: I'd say เป็นธรรมชาติ
a ตอบ "Why do people travel?" :: Mainly to relax, though some travel to experience other cultures. / I went to Japan. / Because travel. :: ตอบระดับทั่วไป มีสองเหตุผล
b ถ้าไม่มีความเห็นในเรื่องนั้น ควรพูด :: I've never really thought about it, but I suppose... / I don't know. / Next, please. :: ซื้อเวลาแล้วตอบ
b คำใดใช้แสดงความต่าง :: whereas / moreover / therefore :: whereas = ในขณะที่
b "It depends on..." ใช้เมื่อ :: คำตอบเปลี่ยนตามสถานการณ์ / เห็นด้วยเต็มที่ / ไม่เข้าใจคำถาม :: แล้วขยายแต่ละกรณี
w Part 3: 1) Why do some people prefer living alone? 2) How has technology changed friendships? 3) Should schools teach practical skills such as cooking? Give a reason and an example for each.

# Conditionals
- Zero: If + present, present (ความจริง)
- First: If + present, will (เป็นไปได้)
- Second: If + past, would (สมมติปัจจุบัน)
- Third: If + had V3, would have V3 (สมมติอดีต) ห้ามใส่ will/would ในส่วน if
+ If governments invested more in trains, fewer people would drive.
a If it rains, we ___ at home. :: will stay / would stay / stayed :: first conditional
a If I ___ rich, I would travel more. :: were / am / will be :: second conditional ใช้ were
a If you heat ice, it ___. :: melts / would melt / melted :: ความจริงทั่วไป
b If she had studied, she ___. :: would have passed / would pass / will pass :: third conditional
b If taxes ___ higher, people would smoke less. :: were / would be / are :: ไม่ใส่ would ในส่วน if
b We won't succeed ___ we work together. :: unless / if / because :: unless = ถ้าไม่

# Part 4: จดโน้ตบรรยาย
- Part 4 คนเดียวพูดยาวเรื่องวิชาการ 10 ข้อต่อเนื่อง ไม่มีช่วงพักกลาง
- ใช้เวลาอ่านโจทย์ดูหัวข้อ เพราะหัวข้อคือแผนที่ของบรรยาย
- หลุดข้อหนึ่งให้ปล่อย ไปรอข้อถัดไปทันที
+ "Let me turn to the causes" → ถึงหัวข้อ Causes แล้ว
< M: Today I'll talk about the history of chocolate. It was first consumed as a drink, not a solid food. In Central America, cocoa beans were even used as money. The first chocolate bar was produced in England in 1847.
> W: Let's look at coral reefs. Although they cover a tiny part of the ocean floor, they support about a quarter of all marine species. The main threat is rising temperature, which causes corals to lose their colour. One solution is to grow young corals in nurseries and move them to damaged reefs.
a Chocolate was first consumed as a ___. (หนึ่งคำ) :: =drink :: as a drink, not a solid food
a Cocoa beans were used as ___. (หนึ่งคำ) :: =money :: used as money
a The first bar was made in :: 1847 / 1874 / 1947 :: eighteen forty-seven
b Reefs support about ___ of marine species. :: 25% / 40% / 4% :: a quarter = 25%
b Corals lose their ___ when water gets warmer. (หนึ่งคำ) :: =colour|color :: สะกดได้ทั้งแบบอังกฤษและอเมริกัน
b Young corals are grown in ___. (หนึ่งคำ) :: =nurseries :: พหูพจน์ nurseries

# Multiple choice ในการอ่าน
- หาตำแหน่งในบทอ่านก่อนดูตัวเลือก
- ตัวลวงแบบที่พบบ่อย: ใช้คำเดียวกันแต่ความหมายต่าง / จริงแต่ไม่ตอบคำถาม / เกินจริง
- ตัดตัวเลือกที่ผิดพร้อมหาหลักฐาน
+ บทอ่านว่า "may help" ตัวเลือก "will cure" → เกินจริง
< Open-plan offices were introduced to improve communication. In practice, some studies have found that face-to-face conversation falls after walls are removed, while email use rises. Workers appear to protect their privacy by wearing headphones and avoiding eye contact.
> Farmers in dry regions have long collected rainwater in stone tanks. When modern pumps arrived, many tanks were abandoned. Now that groundwater is running low, communities are restoring these old systems, often with better results than expensive new projects.
a What was the original aim of open-plan offices? :: To help staff communicate / To save money / To protect privacy :: to improve communication
a What happened after walls were removed? :: People talked in person less / People stopped using email / People worked longer :: face-to-face conversation falls
a Workers wear headphones mainly to :: create a sense of privacy / enjoy music / improve communication :: protect their privacy
b Why were the stone tanks abandoned? :: Pumps replaced them / They broke / Rain stopped :: When modern pumps arrived
b Why are communities restoring them? :: Groundwater is becoming scarce / They are beautiful / Pumps are illegal :: running low = scarce
b The writer suggests that old systems :: can work better than costly new ones / are always best / are too expensive :: often with better results ส่วน always เกินจริง

# Task 2: Problem–solution และ cohesion
- จับคู่ปัญหากับทางแก้ให้ตรงกัน ปัญหา A ต้องมีทางแก้ A
- cohesion ที่ดีใช้คำแทน: this, such measures, these problems ไม่ใช่ขึ้นทุกประโยคด้วย linking word
- ใช้ linking word เฉพาะที่ความสัมพันธ์เปลี่ยน
+ Many cities lack parks. This shortage affects public health.
a ปัญหา: traffic jams ทางแก้ที่ตรงที่สุด :: Investing in public transport / Building more cinemas / Teaching history :: แก้ต้นเหตุของรถติด
a Plastic waste is increasing. ___ problem is serious in coastal areas. :: This / These / It :: this + นามเอกพจน์
a คำใดแสดงผลลัพธ์ :: As a result / In addition / For instance :: as a result = ผลคือ
b Governments could raise fuel taxes or improve trains. ___ would reduce car use. :: Such measures / Such measure / This measures :: such + พหูพจน์ แทนสองวิธี
b การใช้ Firstly, Moreover, Furthermore ทุกประโยคทำให้ :: งานเขียนดูเป็นกลไก คะแนน cohesion ไม่สูง / ได้คะแนนเต็มเสมอ / จำนวนคำไม่นับ :: band สูงต้องการ cohesion ที่เป็นธรรมชาติ
b Unemployment rose. ___, crime increased. :: Consequently / However / For example :: ผลตามมา
w Task 2: In many cities, traffic congestion is getting worse. What problems does this cause, and what can be done to solve them? At least 250 words.

# คาดเดาและพูดถึงอนาคต
- ระดับความมั่นใจ: will definitely > will probably > might / may > is unlikely to
- ใช้ใน Part 3 เมื่อถูกถามว่าอนาคตจะเป็นอย่างไร
- เพิ่มเงื่อนไขเพื่อแสดงไวยากรณ์ซับซ้อน
+ "I doubt robots will replace teachers, but they might well take over marking."
a ประโยคใดมั่นใจน้อยที่สุด :: It might happen. / It will definitely happen. / It will probably happen. :: might = อาจจะ
a "It is unlikely to change" แปลว่า :: ไม่น่าจะเปลี่ยน / จะเปลี่ยนแน่นอน / ไม่ชอบเปลี่ยน :: unlikely = ไม่น่าจะ
a People will ___ work fewer hours in future. :: probably / probable / probability :: ขยายกริยาใช้ adverb
b "I doubt that will happen" แปลว่า :: คิดว่าไม่น่าเกิด / สงสัยว่าเกิดเมื่อไร / มั่นใจว่าเกิด :: doubt = ไม่เชื่อว่า
b เลือกประโยคที่ถูก :: Robots may replace some workers. / Robots may to replace some workers. / Robots maybe replace some workers. :: may + กริยาช่องหนึ่ง
b "There's a good chance that..." หมายถึง :: มีแนวโน้มสูงว่า / เป็นโอกาสดีของฉัน / ไม่มีทาง :: good chance = น่าจะเกิด
w Part 3: 1) How will education change in the next 20 years? 2) Will people still read paper books? 3) What might cities look like in 2050? Use might, will probably and is unlikely to.

# Passive voice
- be + V3 ใช้เมื่อผู้กระทำไม่สำคัญหรือไม่รู้ เช่น Task 1 แบบ process
- tense อยู่ที่ be: is made / was made / has been made / will be made
- happen, occur, rise, fall ไม่มีรูป passive
+ The beans are dried and then transported to the factory.
a The bridge ___ in 1990. :: was built / built / was build :: อดีต + passive
a English ___ in many countries. :: is spoken / speaks / is speaking :: passive present
a เลือกประโยคที่ถูก :: The accident happened at night. / The accident was happened at night. / The accident is happen at night. :: happen ไม่มี passive
b A new law ___ next year. :: will be introduced / will introduce / will be introduce :: will be + V3
b Many trees ___ since 2010. :: have been cut down / have cut down / were cut down :: since ใช้ perfect และเป็น passive
b The leaves ___ for two days before being packed. :: are dried / dry / are drying :: process ใช้ present passive

# Signposting ในบรรยาย
- คำบอกทางช่วยให้ตามทันแม้ไม่เข้าใจทุกคำ
- เริ่มหัวข้อใหม่: Now, let's move on to / Turning to
- ย้ำความสำคัญ: What's crucial is / The key point here
- ยกตัวอย่าง: such as, take... for example / ขัดแย้ง: having said that
+ "Having said that" = อย่างไรก็ตาม → ข้อมูลต่อไปจะตรงข้าม
< W: First, I'll outline how tea spread to Europe. It came by sea with Dutch traders. Now, turning to price: at first, only the rich could afford it. Having said that, by the eighteenth century it was common in ordinary homes.
> M: So we've covered the benefits of city trees. Let's move on to the difficulties. What's crucial here is space, because roots need room. Cost is another issue, though a smaller one than people think. Take Singapore, for example, where planning begins before roads are built.
a Who brought tea to Europe? :: Dutch traders / British soldiers / Chinese sailors :: with Dutch traders
a "Having said that" signals :: a contrast / an example / the end :: ข้อมูลถัดไปขัดกับก่อนหน้า
a By the eighteenth century, tea was :: widely drunk / only for the rich / banned :: common in ordinary homes
b What topic comes after the benefits? :: Problems / Costs only / History :: difficulties = problems
b What does the speaker see as the most important issue? :: Space / Money / Water :: What's crucial here is space
b Singapore is mentioned as :: an example of early planning / a city without trees / a place with high costs :: planning begins before roads are built

# Matching information
- ถามว่า "ย่อหน้าใดมี..." คำตอบไม่เรียงลำดับ และย่อหน้าหนึ่งใช้ซ้ำได้ถ้าโจทย์บอก
- แปลคำในโจทย์เป็นสิ่งที่ต้องหา: a reason, an example, a comparison, a prediction
- ทำข้อชนิดนี้ท้ายสุดของบทอ่าน เพราะตอนนั้นรู้เนื้อหาแล้ว
+ "a prediction" → หา will, is expected to, by 2050
< A) Electric buses were first tested in the city in 2012. B) They are quieter than diesel buses and cost less to run. C) By 2035, the city expects every bus to be electric.
> A) Some people claim that cold weather causes colds. B) In fact, colds are caused by viruses, which spread more easily when people gather indoors. C) In one experiment, volunteers who slept less than six hours were four times more likely to catch a cold.
a Which section contains a prediction? :: C / A / B :: By 2035 ... expects
a Which section contains a comparison? :: B / A / C :: quieter than, cost less
a Which section mentions a past trial? :: A / B / C :: first tested in 2012
b Which section mentions a common but incorrect belief? :: A / B / C :: Some people claim แล้วข้อ B แย้ง
b Which section describes research results? :: C / A / B :: In one experiment
b Which section gives the real cause of an illness? :: B / A / C :: caused by viruses

# พัฒนาย่อหน้าแบบ PEEL
- Point → Explain → Example → Link
- คนส่วนใหญ่ติด band 6 เพราะอธิบายไม่พอ ให้ถามตัวเองว่า "แล้วยังไงต่อ" สองครั้ง
- ตัวอย่างต้องเจาะจงและเป็นไปได้ ไม่ต้องแต่งสถิติ
+ Point: Sport builds teamwork. → Why? Players must rely on one another. → So what? This habit carries over to the workplace.
a ขั้น E ตัวแรกใน PEEL คือ :: Explain / End / Edit :: อธิบายเหตุผล
a ประโยคใดเป็น Example ที่ดี :: For example, nurses who work night shifts often rely on delivery services. / For example, many things. / For example, it is good. :: เจาะจงและเชื่อมกับประเด็น
a ย่อหน้าที่มีห้าความคิดแต่ไม่อธิบาย มีปัญหาอะไร :: ความคิดไม่ถูกพัฒนา / สั้นเกินไปเสมอ / ไม่มีปัญหา :: คุณภาพการขยายสำคัญกว่าจำนวน
b Point: "Online courses widen access to education." ประโยค Explain ที่ดีที่สุด :: Learners in remote areas no longer need to move to a city. / Online courses are popular and good. / Education is important. :: อธิบายว่า widen access อย่างไร
b ประโยค Link ทำอะไร :: เชื่อมกลับไปที่โจทย์ / เริ่มเรื่องใหม่ / ใส่สถิติ :: ปิดย่อหน้าโดยโยงโจทย์
b ประโยคใดกว้างเกินจริง :: Everyone hates advertising. / Many viewers find advertising intrusive. / Some adverts provide useful information. :: เลี่ยง everyone, always
w Write TWO body paragraphs (about 100 words each) using PEEL. Topic: Should governments spend money on art, or on public services such as hospitals?

# Paraphrase เมื่อพูดไม่ออก
- ลืมคำให้อธิบายแทน: It's a kind of... / It's something you use to... / It's the opposite of...
- ผู้สอบให้คะแนนความสามารถ paraphrase ในเกณฑ์ Lexical Resource
- แก้คำผิดตัวเองได้ครั้งเดียวแล้วพูดต่อ
+ ลืม "umbrella" → "the thing you use to keep dry when it rains"
a ลืมคำว่า "fridge" ควรพูด :: the machine that keeps food cold / the... um... I forget / ตู้เย็น :: อธิบายหน้าที่
a "It's a kind of fruit" ใช้เพื่อ :: บอกประเภทของสิ่งนั้น / บอกว่าผลไม้ใจดี / ถามคำถาม :: kind of = ชนิดหนึ่ง
a "What I mean is..." ใช้เพื่อ :: อธิบายให้ชัดขึ้น / จบการสนทนา / ปฏิเสธ :: ใช้แก้หรือขยายความ
b paraphrase ของ "busy street" :: a road with heavy traffic / a road that works hard / an empty road :: traffic ใช้กับ heavy
b paraphrase ของ "very tired" :: exhausted / exhausting / tiring :: คนรู้สึกใช้ -ed
b พูดผิดไวยากรณ์แล้วรู้ตัว ควร :: แก้สั้น ๆ แล้วพูดต่อ / เริ่มใหม่ทั้งหมด / ขอโทษยาว ๆ :: รักษาความต่อเนื่อง
w Explain these without using the word itself, 2 sentences each: umbrella, traffic jam, homesick, recycling. Then answer: What object do you use most, and why?

# Modals และการ hedge
- ภาษาวิชาการเลี่ยงพูดเด็ดขาด: can, may, tend to, is likely to
- must = บังคับหรือมั่นใจมาก, should = แนะนำ, could = เป็นไปได้
- should have V3 = น่าจะได้ทำ (แต่ไม่ได้ทำ)
+ Too much screen time may harm children's sleep.
a ประโยคใดเหมาะกับงานวิชาการที่สุด :: Lack of sleep can affect memory. / Lack of sleep destroys memory for everyone. / Lack of sleep always kills memory. :: can ทำให้ไม่เกินจริง
a You ___ smoke here. It is illegal. :: must not / don't have to / should :: ห้าม
a Young people tend ___ more online. :: to shop / shopping / shop :: tend to + กริยาช่องหนึ่ง
b I ___ earlier. Now I'm late. :: should have left / should leave / must leave :: น่าจะได้ทำแต่ไม่ได้ทำ
b You ___ bring food; lunch is provided. :: don't have to / must not / shouldn't have :: ไม่จำเป็น ไม่ใช่ห้าม
b This policy is likely ___ costs. :: to reduce / reducing / reduce :: be likely to

# สำเนียงและเสียงเชื่อม
- ข้อสอบมีหลายสำเนียง เช่น อังกฤษ ออสเตรเลีย อเมริกาเหนือ นิวซีแลนด์
- เสียงเชื่อม: pick it up → "pi-ki-tup", want to → "wanna", could have → "could've"
- ฝึก dictation: ฟัง 1 ประโยค เขียนให้ครบ แล้วเทียบบทพูด
+ "I should've asked" เขียนเต็มว่า I should have asked ไม่ใช่ should of
< W: You could've told me about the delay. M: I know, I should've rung, but I'd left my phone at work. W: Well, the film's already started, so let's grab a bite to eat and catch the later one.
> M: I'd have taken the bus, but there wasn't one till noon. W: So how'd you get here? M: My neighbour gave me a lift. W: That was kind. Anyway, we're going to have to hurry, 'cause the shop shuts at one.
a Why didn't the man call? :: His phone was at work / He forgot the number / His phone was broken :: I'd left = I had left
a What will they do next? :: Have some food / Watch the film now / Go home :: grab a bite to eat = หาอะไรกิน
a "Could've" มาจาก :: could have / could of / could give :: could of ผิดเสมอ
b How did the man travel? :: By car with a neighbour / By bus / On foot :: gave me a lift = ขับรถมาส่ง
b When was the first bus? :: 12.00 / 1.00 / 2.00 :: till noon = ถึงเที่ยง
b Why must they hurry? :: The shop closes soon / The bus is leaving / It is raining :: shuts at one

# Matching sentence endings
- อ่านต้นประโยคก่อน เดาความหมาย แล้วหาในบทอ่าน ไม่เดาจากไวยากรณ์อย่างเดียว
- ทุกตัวเลือกมักถูกไวยากรณ์ แต่ความหมายตรงบทอ่านเพียงตัวเดียว
- ต้นประโยคเรียงตามลำดับในบทอ่าน
+ ต้นประโยค "Researchers were surprised that..." → หาคำ unexpectedly, contrary to
< Octopuses can change colour in less than a second. It was long assumed that they do this purely to hide. Researchers now believe colour also signals mood, since the animals turn dark before a fight.
> Concrete is the most widely used building material, yet making it releases large amounts of carbon dioxide. Engineers are testing mixtures that contain waste ash, which lowers emissions without reducing strength. However, builders remain cautious because long-term data are limited.
a Octopuses turn dark :: when they are about to fight / only when hiding / after eating :: before a fight
a For a long time, people thought colour change :: was only for hiding / showed mood / took several minutes :: purely = only
a "Assumed" is closest to :: believed without proof / proved / denied :: assume = สันนิษฐาน
b Adding waste ash :: cuts emissions while keeping strength / makes concrete weaker / costs more :: without reducing strength
b Builders are cautious because :: there is little long-term evidence / ash is dangerous / demand is low :: long-term data are limited
b "Yet" in the first sentence shows :: a contrast / time / a result :: yet = แต่กระนั้น

# Lexical resource: collocation
- band 7 ขึ้นไปวัดจากการจับคู่คำที่เป็นธรรมชาติ ไม่ใช่คำยาก
- make a decision, do research, raise awareness, pose a threat, play a role, meet a demand
- จำเป็นวลีพร้อมประโยค ไม่จำเป็นคำเดี่ยว
+ ผิด: make a research → ถูก: conduct research
a ___ research :: conduct / make / create :: conduct หรือ do research
a Pollution ___ a serious threat to health. :: poses / gives / does :: pose a threat
a Schools should ___ awareness of climate change. :: raise / rise / grow :: raise ต้องมีกรรม
b Technology ___ a vital role in medicine. :: plays / makes / takes :: play a role
b We must ___ measures to protect wildlife. :: take / make / do :: take measures
b Companies struggle to ___ demand. :: meet / reach / touch :: meet demand = ตอบสนองความต้องการ
w Task 2: Some people say advertising has a negative effect on society. Do the disadvantages of advertising outweigh the advantages? At least 250 words. Use at least six collocations from your vocabulary lists.

# ภาษาธรรมชาติและสำนวน
- ใช้สำนวนที่พบจริง 1–2 ครั้ง: once in a blue moon, a piece of cake, get the hang of, cost a fortune
- phrasal verbs ได้ผลกว่าสำนวนเก่า: end up, look forward to, put off, get along with
- เลี่ยง "It rains cats and dogs" เพราะฟังดูท่องมา
+ "I was nervous at first, but I soon got the hang of it."
a "Get the hang of" แปลว่า :: เริ่มทำเป็น / แขวนไว้ / เลิกทำ :: จับทางได้
a "Put off" แปลว่า :: เลื่อนออกไป / ปิดไฟ / สวมใส่ :: put off a meeting
a I'm looking forward to ___ you. :: meeting / meet / met :: to ในที่นี้เป็น preposition
b "It cost a fortune" แปลว่า :: แพงมาก / โชคดีมาก / ราคาถูก :: fortune = เงินก้อนโต
b We planned to eat out but ___ staying in. :: ended up / ended to / end up to :: end up + V-ing
b I ___ my colleagues really well. :: get along with / get on along / get long with :: get along with = เข้ากันได้ดี
w Part 2 card: Describe a skill you learned that took a long time. Say what it is, how you learned it, what was difficult, and explain how you feel about it now. Try to use get the hang of, end up and look forward to.

# Nominalisation
- เปลี่ยนกริยาเป็นคำนามทำให้งานเขียนกระชับและเป็นทางการ
- develop → development, reduce → reduction, fail → failure, grow → growth
- ใช้พอดี ถ้าทุกประโยคเป็นคำนามยาวจะอ่านยาก
+ The city grew quickly and this caused problems. → The rapid growth of the city caused problems.
a รูปนามของ "reduce" :: reduction / reducement / reducing :: reduce → reduction
a รูปนามของ "grow" :: growth / growing / grown :: the growth of
a The ___ of the factory created jobs. :: expansion / expand / expanding of :: ต้องการคำนาม
b "Prices fell suddenly" = There was ___ :: a sudden fall in prices / a suddenly fall in prices / a sudden fell of prices :: adjective + noun + in
b รูปนามของ "fail" :: failure / failment / failing of :: fail → failure
b The government's ___ to act was criticised. :: refusal / refuse / refusing of :: refuse → refusal

# กับดักการสะกดและจำนวนคำ
- สะกดผิดไม่ได้คะแนน คำที่พลาดบ่อย: accommodation, environment, government, February, Wednesday, necessary
- ช่วงตรวจคำตอบบนคอมพิวเตอร์มีเวลาสั้นมาก ให้พิมพ์ให้ถูกตั้งแต่แรก
- ตัวเลขใช้ตัวเลขดีกว่าสะกดคำ
+ accommodation = c สองตัว m สองตัว
< W: The student accommodation office opens on Wednesday. Bring a photograph and your certificate. The building is next to the government offices on Victoria Street.
> M: The environment conference takes place in February. Registration is necessary, and there's a separate fee for equipment. Lunch is in the restaurant on the fourth floor.
a The office opens on (วัน) :: =Wednesday :: มี d ที่ไม่ออกเสียง
a เลือกคำที่สะกดถูก :: accommodation / accomodation / acommodation :: cc และ mm
a Bring a ___ and your certificate. (หนึ่งคำ) :: =photograph|photo :: ph ออกเสียง f
b The conference is in (เดือน) :: =February :: มี r ตัวแรก
b เลือกคำที่สะกดถูก :: environment / enviroment / environmant :: มี n ก่อน m
b Lunch is in the ___. (หนึ่งคำ) :: =restaurant :: ลำดับ au

# อนุมานและทัศนคติผู้เขียน
- ทัศนคติซ่อนอยู่ในคำขยาย: surprisingly, unfortunately, so-called, merely
- อนุมานได้เฉพาะสิ่งที่บทอ่านรองรับ
- Yes/No/Not Given: No เมื่อผู้เขียนคิดตรงข้าม
+ "This so-called solution" → ผู้เขียนไม่เชื่อว่าแก้ได้จริง
< The so-called smart fridge can order milk by itself. While this is undeniably clever, few families have ever complained that buying milk is difficult. One wonders whether the real customer is the company collecting the data.
> Critics dismissed the early films of Ana Ruiz as mere entertainment. Viewed today, however, they reveal a sharp understanding of poverty. It is regrettable that recognition came only after her death.
a The writer's attitude to the smart fridge is :: doubtful / enthusiastic / neutral :: so-called และ One wonders
a The writer suggests that companies may :: benefit from users' data / lose money / sell milk :: the company collecting the data
a "Undeniably" means :: certainly / possibly / never :: ปฏิเสธไม่ได้
b The writer thinks the critics were :: mistaken / correct / generous :: however แล้วให้ภาพตรงข้าม
b How does the writer feel about the late recognition? :: Sorry / Pleased / Indifferent :: regrettable = น่าเสียดาย
b Her early films dealt with :: poverty / romance / politics :: understanding of poverty

# Task 1: Process และแผนที่
- Process: ใช้ present passive และคำลำดับ first, after that, once, finally
- Overview ของ process: มีกี่ขั้น เริ่มและจบที่ไหน
- แผนที่สองปี: was replaced by, was converted into, was built to the north of
+ Once the grapes have been picked, they are crushed.
a First, the leaves ___. :: are picked / pick / are picking :: process ใช้ passive
a The farm ___ a car park. :: was converted into / converted / was converted :: เปลี่ยนเป็น = converted into
a Overview ของ process ควรบอก :: จำนวนขั้นและจุดเริ่มกับจบ / ทุกขั้นอย่างละเอียด / ความเห็น :: ภาพรวมเท่านั้น
b Once the water ___, it is bottled. :: has been filtered / has filtered / filtering :: perfect passive
b A hotel was built ___ the north of the station. :: to / at / on :: to the north of
b The old houses were ___ to make way for a road. :: demolished / demolish / demolition :: were + V3
w Process: how paper is recycled. Steps: waste paper collected → sorted → mixed with water to make pulp → ink removed → pressed and dried → cut into sheets → sold. Write a Task 1 report of at least 150 words with an overview.

# การออกเสียง: จังหวะและการเน้น
- แบ่งเป็นกลุ่มคำ (chunk) แล้วหยุดระหว่างกลุ่ม ไม่หยุดกลางกลุ่ม
- เน้นคำเนื้อหา (นาม กริยา) ลดเสียงคำเล็ก (a, the, to)
- เสียงท้ายคำที่คนไทยมักทิ้ง: -s, -ed, -th, -l, -k
- ไม่ต้องเลียนสำเนียง ผู้สอบวัดว่าฟังเข้าใจง่าย
+ "I've been LIVing in BANGkok | for about TEN YEARS."
a คำใดมักถูกเน้นในประโยค :: คำนามและกริยาหลัก / a, the, to / ทุกคำเท่ากัน :: คำเนื้อหา
a PHOtograph และ phoTOGraphy เน้นต่างกันหรือไม่ :: ต่างกัน / เหมือนกัน / ไม่มีการเน้น :: ตำแหน่งเน้นย้ายตามรูปคำ
a เกณฑ์ Pronunciation วัดอะไร :: ความชัดและจังหวะ / สำเนียงอังกฤษแท้ / ความเร็ว :: สำเนียงไทยไม่ถูกหักถ้าฟังง่าย
b แบ่งกลุ่มคำใดถูก :: When I was a child | I lived by the sea / When I was | a child I lived by | the sea / When | I was a | child I lived by the sea :: แบ่งตามความหมาย
b "record" ที่เป็นคำนามเน้นที่ :: พยางค์แรก / พยางค์ที่สอง / ไม่เน้น :: REcord (n.) / reCORD (v.)
b ถ้าทิ้ง -s ใน "two books" จะ :: ฟังเป็นไวยากรณ์ผิด / ไม่มีผล / ฟังเป็นธรรมชาติขึ้น :: เสียงท้ายบอกพหูพจน์
w Record yourself, then type what you said: Describe a place you would like to visit. Speak for 2 minutes, pausing only between chunks. Listen back and note the final sounds you dropped.

# Participle clauses และ inversion
- V-ing ขึ้นต้นเมื่อประธานเดียวกัน: Living in a city, I often...
- Inversion เพิ่มน้ำหนัก: Not only does it... but it also... / Rarely do people...
- ใช้ 1–2 ครั้งต่อเรียงความก็พอ
+ Having finished the course, she applied for a job.
a ___ the report, he sent it to his manager. :: Having finished / Have finished / Finished of :: ทำเสร็จก่อน
a Not only ___ money, but it also protects nature. :: does it save / it saves / it does save :: สลับกริยาช่วยขึ้นหน้า
a เลือกประโยคที่ถูก :: Walking home, I saw an accident. / Walking home, an accident was seen. / Walk home, I saw an accident. :: ประธานต้องเป็นคนที่เดิน
b Rarely ___ such rapid change. :: have we seen / we have seen / we saw :: inversion หลัง rarely
b ___ in 1900, the house needs repairs. :: Built / Building / Having build :: ถูกสร้าง ใช้ V3
b Only by working together ___ this problem. :: can we solve / we can solve / we solve :: only by... + inversion

# ฟังเต็มความเร็ว: ฝึกจับข้อมูลซ้อน
- ใช้ช่วงอ่านโจทย์ล่วงหน้า อ่านข้อถัดไปเสมอ ตาต้องนำหูหนึ่งข้อ
- ฟังรอบเดียวแบบสนามจริง แล้วค่อยเปิดซ้ำตอนตรวจ
- จดสาเหตุที่ผิด: ไม่รู้คำ / ฟังไม่ทัน / โดนลวง / สะกดผิด
+ ถ้าผิดเพราะ "ไม่รู้คำ" มากกว่าครึ่ง ให้เพิ่มเวลาคำศัพท์ ไม่ใช่เพิ่มข้อสอบ
< W: The survey covered six hundred households, though only four hundred and eighty replied. Contrary to expectations, income made little difference. What did matter was distance: people living within five hundred metres of a park exercised twice as often.
> M: Sales of the original model peaked in March and then levelled off, so the board was minded to cancel it. The design team, however, argued that the fault lay with the packaging. They changed it, and within a quarter sales had recovered and even exceeded the earlier peak.
a How many households replied? :: 480 / 600 / 120 :: 600 คือจำนวนทั้งหมด
a Which factor affected exercise? :: Distance from a park / Income / Household size :: What did matter was distance
a Income had :: little effect / a strong effect / an unexpected strong effect :: made little difference
b What happened to sales after March? :: They stopped growing / They doubled / They collapsed :: levelled off = คงที่
b What did the design team blame? :: The packaging / The price / The board :: the fault lay with the packaging
b After the change, sales :: rose above the previous high / stayed flat / were cancelled :: exceeded the earlier peak

# บริหารเวลา 60 นาที
- 3 บทอ่าน 40 ข้อ 60 นาที แบ่งราว 17 / 20 / 23 นาที เพราะบทหลังยากกว่า
- Reading ไม่มีเวลาเพิ่มสำหรับย้ายคำตอบ
- ติดข้อใดเกิน 90 วินาที ทำเครื่องหมายแล้วไปต่อ ไม่เว้นว่างเพราะเดาผิดไม่หักคะแนน
+ 35 ข้อจาก 40 ราวเท่ากับ band 8 จึงผิดได้ประมาณ 5 ข้อ
< Cognitive reserve refers to the brain's ability to cope with damage. People who have spent years in education, or who speak more than one language, seem to develop symptoms of decline later, even when scans show similar physical changes. Why this occurs is still debated.
> The introduction of wolves to the park in 1995 was credited with transforming its rivers. The popular account holds that wolves reduced deer, allowing trees to stabilise the banks. More recent work suggests the picture is less tidy: beavers, climate and hunting beyond the park also contributed.
a Cognitive reserve helps people to :: delay the effects of brain damage / avoid all brain damage / learn faster :: symptoms later แม้สมองเปลี่ยนแปลงคล้ายกัน
a Scientists fully understand why this happens. :: F :: still debated
a Bilingual people earn more money. :: N :: ไม่ได้กล่าวถึงรายได้
b The writer thinks the popular account is :: too simple / completely correct / a lie :: less tidy = ซับซ้อนกว่านั้น
b According to the popular account, trees grew because :: there were fewer deer / it rained more / beavers planted them :: wolves reduced deer
b Hunting took place outside the park. :: T :: hunting beyond the park

# แก้งานตัวเองแบบผู้ตรวจ
- กันเวลา 3–4 นาทีท้ายไว้ตรวจ
- เช็กตามลำดับ: กริยาเติม s → tense → a/an/the → พหูพจน์ → การสะกด
- เก็บ "ข้อผิดประจำตัว" 5 อย่าง แล้วตรวจแค่นั้นก่อนส่ง
+ Peoples in my country has many problem. → People in my country have many problems.
a หาประโยคที่ไม่มีข้อผิด :: Pollution affects people's health. / Pollution effects people's health. / Pollution affect people health. :: affect = กริยา, effect = นาม
a แก้ "many informations" :: much information / many information / much informations :: นับไม่ได้ใช้ much
a แก้ "He suggested me to go" :: He suggested that I go. / He suggested me go. / He suggested to me go. :: suggest that + ประธาน + กริยา
b หาประโยคที่ไม่มีข้อผิด :: One of the main reasons is cost. / One of the main reason is cost. / One of the main reasons are cost. :: one of + พหูพจน์ + is
b แก้ "Nowadays, technology have develop" :: Nowadays, technology has developed. / Nowadays, technology have developed. / Nowadays, technology has develop. :: has + V3
b แก้ "It can be happened" :: It can happen. / It can be happen. / It can happened. :: happen ไม่มี passive
w Task 2 (40 minutes, exam conditions): In some countries, the number of people choosing to live alone is increasing. Is this a positive or negative development? At least 250 words, then spend 4 minutes checking.

# Part 3 ขั้นสูง: หัวข้อนามธรรม
- ยอมรับความซับซ้อน: There are two sides to this / Up to a point, yes, but...
- ยกระดับจากตัวอย่างไปหลักการ: This reflects a broader trend...
- ถ้าคำถามคลุมเครือ ขอความชัดเจน: Do you mean... or...?
+ "Up to a point, yes. Success does require talent, but without opportunity, talent often goes unnoticed."
a "Up to a point" แปลว่า :: ในระดับหนึ่ง / ตรงประเด็น / จนถึงปลายทาง :: เห็นด้วยบางส่วน
a วลีใดขอความชัดเจน :: Do you mean at work or in general? / What do you want? / I disagree. :: ขอให้เจาะจง
a "A broader trend" หมายถึง :: แนวโน้มที่กว้างกว่า / ถนนกว้าง / แฟชั่นใหม่ :: โยงเข้าหลักการ
b "Is competition good for children?" ตอบอย่างไรดีที่สุด :: In moderation, yes. It motivates them, though constant pressure can harm confidence. / Yes, good. / I liked competitions when I was five. :: มีเงื่อนไข เหตุผล และด้านตรงข้าม
b คำใดแทน "important" ได้เหมาะในเรื่องนามธรรม :: crucial / big / heavy :: play a crucial part
b "That's not necessarily the case" หมายถึง :: ไม่เป็นเช่นนั้นเสมอไป / ไม่ใช่กระเป๋านั้น / เป็นจริงแน่นอน :: โต้แย้งอย่างสุภาพ
w Part 3: 1) What does success mean in modern society? 2) Is tradition an obstacle to progress? 3) Should wealthy countries help poorer ones? Speak for 45–60 seconds on each.

# เครื่องหมายวรรคตอนและประโยคหลากหลาย
- semicolon เชื่อมสองประโยคเต็มที่เกี่ยวกัน
- However กลางสองประโยค: ใช้ ; however, หรือ . However,
- apostrophe: the company's (เดียว) / companies' (หลาย) / its ไม่มี ' เมื่อเป็นเจ้าของ
+ The plan was costly; however, it worked.
a เลือกประโยคที่ถูก :: It was cheap. However, it broke. / It was cheap, however it broke. / It was cheap however, it broke. :: however เชื่อมด้วย comma เดี่ยวไม่ได้
a The company lost ___ licence. :: its / it's / its' :: it's = it is
a "ของครูหลายคน" :: teachers' / teacher's / teachers :: พหูพจน์ลงท้าย s ใส่ ' ท้าย
b เลือกประโยคที่ถูก :: Some agree; others do not. / Some agree, others do not agree; / Some; agree others do not. :: สองประโยคเต็มเชื่อมด้วย ;
b ___ rights should be protected. (เด็กหลายคน) :: Children's / Childrens' / Childrens :: children เป็นพหูพจน์อยู่แล้ว
b If prices rise___ demand usually falls. :: , (comma) / ; (semicolon) / ไม่ใส่อะไร :: if-clause นำหน้าใช้ comma

# ซ้อมสนามจริง: Listening
- ก่อนสอบ 7 วัน ไม่เรียนเทคนิคใหม่ ซ้อมในเวลาเดียวกับวันสอบ
- Listening บนคอมพิวเตอร์ใช้หูฟังของศูนย์สอบ ซ้อมด้วยหูฟังเสมอ
- ไม่เว้นว่าง และตรวจ s กับการสะกดทุกข้อ
+ คืนก่อนสอบ: ฟังเบา ๆ 20 นาที แล้วนอนให้พอ
< M: The volunteer scheme runs from June to August. Applicants must be over eighteen, and although experience is welcome, it isn't essential. What we do insist on is a safety course, which lasts two days and is free of charge.
> W: The research began as a study of noise in hospitals. It turned out that patients were disturbed less by volume than by unpredictability. Constant background sound was tolerated, whereas sudden alarms were not. The hospital therefore redesigned its alarms rather than trying to create silence.
a What is essential for applicants? :: A safety course / Experience / A driving licence :: insist on = บังคับ
a How long is the course? :: Two days / Two months / Eight days :: lasts two days
a The course costs :: nothing / £18 / £80 :: free of charge
b What disturbed patients most? :: Sudden sounds / Loud sounds / Constant sounds :: less by volume than by unpredictability
b Constant background sound was :: acceptable to patients / the main problem / removed :: was tolerated
b What did the hospital change? :: Its alarms / Its walls / Its staff :: redesigned its alarms

# ซ้อมสนามจริง: Reading
- ทำข้อสอบเต็ม 60 นาทีบนหน้าจอ ฝึก highlight และเลื่อนสองฝั่ง
- วิเคราะห์ข้อผิดตามชนิดโจทย์ แล้วทวนบทเรียนของชนิดนั้น
- วันสุดท้ายอ่านบทความสบาย ๆ หนึ่งเรื่อง
+ ถ้าผิดที่ T/F/NG มากสุด ให้กลับไปบทเรียนสัปดาห์ 3 และ 4
< Urban foxes are often said to be bolder than their rural relatives. Experiments support this only in part: city foxes approached unfamiliar puzzles more readily, but were no more successful at solving them. Boldness, it seems, should not be mistaken for intelligence.
> Historians once portrayed the collapse of the city as sudden. Analysis of rubbish layers tells a different story. For almost a century before its abandonment, residents were eating fewer varieties of food and repairing rather than replacing their tools, which points to a slow economic decline.
a City foxes were better at solving puzzles. :: F :: no more successful at solving them
a City foxes were quicker to approach new objects. :: T :: approached unfamiliar puzzles more readily
a Rural foxes live longer than urban foxes. :: N :: ไม่ได้กล่าวถึงอายุ
b The evidence suggests the city's decline was :: gradual / sudden / caused by war :: slow economic decline
b What evidence did researchers use? :: Waste / Books / Paintings :: rubbish layers = waste
b Repairing tools is presented as a sign of :: economic difficulty / great skill / a new technology :: points to a slow economic decline

# ซ้อมสนามจริง: Writing
- ทำ Task 1 + Task 2 ต่อกัน 60 นาที พิมพ์บนคอมพิวเตอร์ ไม่ใช้ตัวตรวจคำผิด
- เช็กลิสต์: ตอบครบทุกส่วน / มี overview / จุดยืนชัด / 4 ย่อหน้า / เกินจำนวนคำขั้นต่ำ
- อ่านงานเก่าของตัวเองสัปดาห์ 5 เทียบกับวันนี้
+ คำขั้นต่ำ: 150 และ 250 เขียนราว 170 และ 270–290 ก็พอ
a Task ใดมีน้ำหนักมากกว่า :: Task 2 / Task 1 / เท่ากัน :: Task 2 มีน้ำหนักสองเท่า
a Task 1 (Academic) ควรมีความเห็นหรือไม่ :: ไม่ควร / ควรมีเสมอ / มีเฉพาะท้ายเรื่อง :: รายงานข้อมูลเท่านั้น
a เหลือ 2 นาทีและยังไม่มี conclusion ควร :: เขียน conclusion หนึ่งประโยค / เพิ่มตัวอย่าง / ลบย่อหน้า :: โครงสร้างต้องครบ
b ประโยคเปิดใดดีที่สุด :: It is often argued that zoos should be closed. / In this modern world nowadays today, zoos. / Zoos, zoos, zoos. :: ตรงประเด็น เป็นทางการ
b ประโยค conclusion ใดดีที่สุด :: In conclusion, although zoos raise ethical concerns, I believe they remain valuable. / In conclusion, another reason is money. / The end. :: สรุปจุดยืน ไม่เพิ่มเหตุผล
b ประโยคใดไม่มีข้อผิด :: The proportion of women rose to 45%. / The proportion of women rose at to 45%. / The proportion of women was rose to 45%. :: rise to + ค่าปลายทาง
w FULL MOCK Task 2 (40 minutes): Some people believe that success in life depends on hard work, while others think luck is more important. Discuss both views and give your own opinion. At least 250 words.

# ซ้อมสนามจริง: Speaking
- ซ้อมครบ 3 ส่วน 11–14 นาที กับคนจริงอย่างน้อยหนึ่งครั้ง
- วันสอบ: สบตา ยิ้ม พูดความเร็วปกติ ตอบตามจริงหรือแต่งก็ได้ ผู้สอบวัดภาษา ไม่ได้วัดข้อเท็จจริง
- พลาดข้อหนึ่งให้ลืมทันที แต่ละส่วนมีโอกาสใหม่
+ วอร์มอัปเช้าวันสอบ: คุยกับตัวเองเป็นภาษาอังกฤษ 15 นาที
a การสอบพูดใช้เวลา :: 11–14 นาที / 30 นาที / 5 นาที :: ทั้งสามส่วนรวมกัน
a ผู้สอบให้คะแนนจาก :: ภาษาที่ใช้ / ความถูกต้องของความเห็น / บุคลิก :: ความเห็นไม่มีผิดถูก
a ถ้าผู้สอบตัดบทใน Part 2 แปลว่า :: หมดเวลาตามปกติ / ตอบผิด / สอบตก :: ผู้สอบต้องคุมเวลา
b เกณฑ์ใดไม่มีใน Speaking :: ความคิดสร้างสรรค์ / Fluency and coherence / Pronunciation :: มี 4 เกณฑ์: fluency, lexical, grammar, pronunciation
b คำตอบใดแสดงไวยากรณ์ได้กว้างที่สุด :: If I'd known how useful it was, I would have started earlier. / It is useful. / I like it very much. :: third conditional
b ตื่นเต้นจนลืมสิ่งที่จะพูด ควร :: พูดว่า Sorry, I've lost my train of thought แล้วเล่าต่อ / เงียบจนหมดเวลา / พูดภาษาไทย :: ใช้วลีธรรมชาติแล้วไปต่อ
w FULL MOCK: Part 1) Tell me about where you live. Part 2) Describe an important decision you made (2 minutes). Part 3) Why do some people find decisions difficult? Should young people decide their own careers?

# ทวนไวยากรณ์ทั้งหมด
- ทวนสมุดข้อผิดจากแท็บ "ทวนข้อผิด" จนเหลือศูนย์
- คุณภาพประโยคมาก่อนความซับซ้อน band 8 หมายถึงประโยคส่วนใหญ่ไม่มีข้อผิด
+ ผสมประโยคสั้น ยาว และซ้อนในย่อหน้าเดียวกัน
a By 2030, the population ___ 10 million. :: will have reached / has reached / reaches :: by + อนาคต ใช้ future perfect
a Neither of the options ___ ideal. :: is / are / were being :: neither ในงานทางการใช้เอกพจน์
a He denied ___ the money. :: taking / to take / take :: deny + V-ing
b It is essential that every child ___ access to education. :: have / has had / having :: subjunctive หลัง essential that
b The more you practise, ___ you become. :: the more confident / more confident / the most confident :: the more..., the more...
b Were it not for public funding, many museums ___. :: would close / will close / closed :: second conditional แบบ inversion
`;

/* 10 phrases a week: word = Thai = example with the gap shown as ___ */
const VOCAB = `
improve = ทำให้ดีขึ้น = I want to ___ my English before the exam.
crowded = แออัด = The train is always ___ in the morning.
affordable = ราคาเอื้อมถึง = Young families need ___ housing.
benefit = ประโยชน์ = One ___ of cycling is better health.
avoid = หลีกเลี่ยง = Leave early to ___ heavy traffic.
local = ในท้องถิ่น = We buy vegetables from ___ farmers.
convenient = สะดวก = The shop is ___ because it is open all night.
cause = ก่อให้เกิด = Smoking can ___ serious illness.
provide = จัดหาให้ = Schools should ___ free lunches.
lack = การขาดแคลน = There is a ___ of clean water in the village.
---
increase = เพิ่มขึ้น = Prices usually ___ in December.
require = ต้องการ จำเป็นต้องมี = Most jobs ___ computer skills.
available = มีให้ใช้ = Free wifi is ___ in the library.
similar = คล้ายกัน = The two cities are ___ in size.
reduce = ลด = We must ___ plastic waste.
skill = ทักษะ = Public speaking is a useful ___.
society = สังคม = Volunteers make ___ better.
recent = เมื่อเร็ว ๆ นี้ = In ___ years, online shopping has grown.
support = สนับสนุน = Parents should ___ their children's interests.
environment = สิ่งแวดล้อม = Factories can damage the ___.
---
gradually = ทีละน้อย = The temperature fell ___ over ten days.
sharply = อย่างรวดเร็วมาก = Sales rose ___ after the advert appeared.
peak = จุดสูงสุด = Visitor numbers reached a ___ in August.
decline = การลดลง = The ___ of the coal industry left many people without jobs.
approximately = โดยประมาณ = ___ half of the students walk to school.
proportion = สัดส่วน = The ___ of women in the team rose to 40%.
remain = ยังคง = Prices are expected to ___ stable.
period = ช่วงเวลา = Exports doubled over the ten-year ___.
figure = ตัวเลข = The ___ for 2020 was the lowest.
trend = แนวโน้ม = The graph shows an upward ___.
---
whereas = ในขณะที่ = Tom likes cities, ___ his sister prefers the country.
significant = สำคัญ มีนัยสำคัญ = There was a ___ difference between the two groups.
account for = คิดเป็นสัดส่วน = Cars ___ 60% of all journeys.
exceed = เกินกว่า = Costs may ___ one million dollars.
expenditure = รายจ่าย = Government ___ on health has grown.
household = ครัวเรือน = The average ___ has three people.
consume = บริโภค = Rich countries ___ more energy.
rural = ชนบท = Farms cover most of the country's ___ areas.
urban = ในเมือง = Skyscrapers are typical of ___ areas.
overall = โดยรวม = ___, car use increased over the decade.
---
essential = จำเป็นอย่างยิ่ง = Clean water is ___ for life.
encourage = ส่งเสริม = Teachers should ___ students to ask questions.
productivity = ประสิทธิผลการทำงาน = Short breaks can raise ___.
flexible = ยืดหยุ่น = ___ working hours help parents.
drawback = ข้อเสีย = The main ___ of the plan is its cost.
argue = โต้แย้ง ให้เหตุผลว่า = Critics ___ that the law is unfair.
evidence = หลักฐาน = There is strong ___ that sleep improves memory.
isolated = โดดเดี่ยว = Remote workers sometimes feel ___.
enhance = เสริมให้ดีขึ้น = Music lessons can ___ memory.
employer = นายจ้าง = My ___ pays for my training.
---
controversial = เป็นที่ถกเถียง = The new airport is a ___ project.
acquire = ได้มา เรียนรู้ = Children ___ language quickly.
perspective = มุมมอง = Travel gives us a new ___ on life.
moreover = ยิ่งไปกว่านั้น = The flat is small; ___, it is expensive.
fundamental = พื้นฐานสำคัญ = Reading is a ___ skill.
prevent = ป้องกัน = Vaccines ___ many diseases.
compulsory = ภาคบังคับ = School is ___ until the age of fifteen.
academic = ทางวิชาการ = Her ___ results were excellent.
curriculum = หลักสูตร = Art should remain in the school ___.
beneficial = เป็นประโยชน์ = Regular exercise is ___ to the heart.
---
congestion = ความแออัดของจราจร = New train lines could ease traffic ___.
tackle = จัดการแก้ปัญหา = Cities must ___ air pollution.
consequently = ดังนั้น ผลคือ = The road was closed; ___, we were late.
infrastructure = โครงสร้างพื้นฐาน = Roads and bridges are part of a country's ___.
emission = การปล่อยก๊าซ = Each car ___ adds to air pollution.
alternative = ทางเลือก = Cycling is a healthy ___ to driving.
implement = นำไปปฏิบัติ = The city will ___ the plan next year.
shortage = การขาดแคลน = A ___ of nurses has led to long waiting times.
sustainable = ยั่งยืน = Solar power is a ___ source of energy.
penalty = บทลงโทษ = The ___ for speeding is a large fine.
---
allocate = จัดสรร = The council will ___ funds to new parks.
invest in = ลงทุนใน = Many people ___ shares and property.
outcome = ผลลัพธ์ = Nobody can predict the ___ of the match.
priority = สิ่งสำคัญลำดับแรก = Safety must be our first ___.
contribute to = มีส่วนทำให้ = Cars ___ air pollution.
vulnerable = เปราะบาง = Older people are more ___ to heat.
wealth = ความมั่งคั่ง = Money is only one form of ___.
justify = ให้เหตุผลรองรับ = It is hard to ___ such a high price.
tend to = มีแนวโน้มจะ = Teenagers ___ go to bed late.
heritage = มรดกทางวัฒนธรรม = Temples are part of our cultural ___.
---
raise awareness = สร้างความตระหนัก = The campaign aims to ___ of mental health.
pose a threat = เป็นภัยคุกคาม = Plastic bags ___ to sea animals.
play a role = มีบทบาท = Parents ___ in children's success.
take measures = ใช้มาตรการ = We must ___ to save water.
meet demand = ตอบสนองความต้องการ = Farms cannot ___ for organic food.
conduct research = ทำวิจัย = Scientists ___ on new medicines.
influence = มีอิทธิพลต่อ = Friends strongly ___ what teenagers buy.
misleading = ทำให้เข้าใจผิด = The advert was ___ and had to be removed.
outweigh = มีน้ำหนักมากกว่า = The benefits ___ the risks.
widespread = แพร่หลาย = There is ___ support for the new law.
---
demolish = รื้อถอน = They plan to ___ the old factory.
convert = ดัดแปลง = Workers will ___ the church into flats.
extract = สกัดออก = Machines ___ oil from the seeds.
subsequently = ต่อมา = He trained as a lawyer and ___ became a judge.
initial = เริ่มแรก = The ___ stage of the process is cleaning.
phase = ระยะ = The second ___ of the project begins in May.
substance = สาร = Lead is a dangerous ___.
efficient = มีประสิทธิภาพ = LED lights are more ___ than older bulbs.
adjacent to = ติดกับ = The car park is ___ the station.
reluctant = ลังเล ไม่เต็มใจ = He was ___ to change jobs.
---
profound = ลึกซึ้ง มากมาย = The internet has had a ___ effect on society.
inevitable = หลีกเลี่ยงไม่ได้ = Some mistakes are ___ when you learn.
diminish = ลดน้อยลง = Interest in the story will soon ___.
inequality = ความเหลื่อมล้ำ = Education can reduce social ___.
resilient = ฟื้นตัวได้ดี = Children are often more ___ than we expect.
ambiguous = กำกวม = The instructions were ___, so many people failed.
advocate = สนับสนุนอย่างเปิดเผย = Many doctors ___ a ban on smoking.
hinder = ขัดขวาง = Bad weather may ___ the rescue.
prevalent = พบได้ทั่วไป = Colds are more ___ in winter.
autonomy = อิสระในการตัดสินใจ = Staff work better when they have ___.
---
comprehensive = ครอบคลุม = The report gives a ___ view of the problem.
attributable to = เป็นผลมาจาก = The rise in storms is ___ warmer seas.
detrimental = เป็นผลเสีย = Too much sugar is ___ to health.
nuance = ความแตกต่างละเอียดอ่อน = A simple summary loses the ___ of the argument.
plausible = ฟังดูเป็นไปได้ = Her explanation was ___, but not proven.
undermine = บ่อนทำลาย = Constant criticism can ___ confidence.
pivotal = สำคัญยิ่ง เป็นจุดเปลี่ยน = The speech was a ___ moment in the campaign.
scarce = หายาก = Water is ___ in the desert.
viable = ทำได้จริง = Wind power is now a ___ option.
mitigate = บรรเทา = Trees help to ___ the effects of heat.
`;

const ESSAYS = [
"Some people think that everyone should learn a foreign language. What are the advantages? Write 120–150 words.",
"Many people today eat fast food. Why is this, and is it a problem? Write 150 words.",
"Do you think children should have mobile phones? Give reasons. Write 180–200 words.",
"Some people think public transport should be free. Do you agree or disagree? Write 200–250 words.",
"Some people believe that university education should be free for everyone. To what extent do you agree or disagree? Write at least 250 words.",
"Some think that competitive sports are good for children. Others disagree. Discuss both views and give your own opinion. Write at least 250 words.",
"Many young people leave rural areas to live in cities. What problems does this cause, and how can they be solved? Write at least 250 words.",
"Some people believe governments should spend more on railways than on roads. To what extent do you agree or disagree? Write at least 250 words.",
"More and more people rely on social media for news. Do the advantages of this outweigh the disadvantages? Write at least 250 words.",
"Some say that the best way to protect the environment is to raise the price of fuel. To what extent do you agree or disagree? Write at least 250 words.",
"In many countries, people are living longer. What are the effects on society, and what can governments do to prepare? Write at least 250 words.",
"Some people believe technology makes life simpler. Others think it makes life more complicated. Discuss both views and give your own opinion. Write at least 250 words."];

/* placement: 4 per level */
const PLACE = `
A1 My name ___ Nok. :: is / are / am :: ประธานเอกพจน์ใช้ is
A1 ___ you like coffee? :: Do / Does / Are :: you ใช้ Do
A1 There ___ two chairs in the room. :: are / is / be :: two chairs พหูพจน์
A1 I get up ___ seven o'clock. :: at / on / in :: เวลาใช้ at
A2 We ___ to the beach last summer. :: went / go / have gone :: last summer ใช้อดีต
A2 This bag is ___ than that one. :: bigger / more big / biggest :: เทียบสองสิ่ง
A2 I haven't got ___ money. :: much / many / a few :: money นับไม่ได้
A2 She can't come because she ___ working. :: is / has / does :: present continuous
B1 I have lived here ___ 2019. :: since / for / from :: จุดเริ่มต้น
B1 If it rains, we ___ the picnic. :: will cancel / would cancel / cancelled :: first conditional
B1 He gave ___ smoking last year. :: up / off / out :: give up = เลิก
B1 The letter ___ yesterday. :: was sent / sent / has sent :: passive อดีต
B2 I wish I ___ more time to study now. :: had / have / will have :: wish ปัจจุบันใช้ past
B2 She suggested ___ a taxi. :: taking / to take / take :: suggest + V-ing
B2 By the time we arrived, the film ___. :: had started / has started / was starting :: past perfect
B2 The results were ___ with our earlier findings. :: consistent / consisted / constant :: consistent with = สอดคล้องกับ
C1 Seldom ___ such a convincing argument. :: have I heard / I have heard / I heard :: inversion
C1 The proposal was met with ___ approval. :: widespread / widely / broaden :: adjective ขยาย noun
C1 Had I known, I ___ differently. :: would have acted / would act / had acted :: third conditional แบบ inversion
C1 The new evidence ___ doubt on the theory. :: casts / throws out / makes :: cast doubt on
`;
