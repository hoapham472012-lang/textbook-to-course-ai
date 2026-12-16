import { grammarLesson, mcq, type GrammarBlock } from './lesson-builders';
import type { Lesson } from '../learning-data';

// Mỗi Unit có hai hoặc ba nhóm lý thuyết, 12 câu ngữ pháp,
// 2 câu đọc hiểu và bài tập Writing / Speaking tự luyện.
const b = (title: string, theory: string, quiz: string): GrammarBlock =>
  ({title, theory: theory.trim().split('\n'), quiz});
function g(objectives:string[], blocks:GrammarBlock[], title:string,
  english:string, vietnamese:string, reading:string, writingPrompt:string, writingModel:string,
  speakingPrompt:string, speakingTranslation:string, speakingModel:string,
  part2Prompt:string, part2Translation:string, part2Model:string):Lesson {
  return grammarLesson(objectives,blocks,{title,english,vietnamese,readingQuestions:mcq(reading),
    writingPrompt,writingModel,speakingPrompt,speakingTranslation,speakingModel,part2Prompt,part2Translation,part2Model});
}
export const grammarLessons: Record<string,Lesson> = {
'unit-04':g(
['Use present perfect simple for experience and results — Nói về trải nghiệm, kết quả.',
 'Distinguish duration and result — Phân biệt quá trình và kết quả.'],
[
b('Present Perfect Simple — Hiện tại hoàn thành',`Use have/has + past participle for experiences, unfinished time and past actions with a present result. — Dùng cho trải nghiệm, thời gian chưa kết thúc và kết quả ở hiện tại.
Phủ định: have/has not + V3. Câu hỏi: Have/Has + S + V3?
Ever/never đứng trước V3; already thường trước V3; yet thường cuối câu hỏi/phủ định. For + khoảng thời gian, since + mốc bắt đầu.
Example: I have finished three exercises today. — Hôm nay tôi đã làm xong ba bài.
Không dùng hiện tại hoàn thành với mốc quá khứ đã kết thúc như yesterday, last year; dùng quá khứ đơn.`,`
She ___ three books this month.|has read|readed|have read|She + has + V3; this month chưa kết thúc.
Have you ever ___ to Hue?|been|went|go|Have + chủ ngữ + V3; been to chỉ trải nghiệm đi và về.
I ___ my keys, so I cannot open the door.|have lost|was losing|lose|Kết quả hiện tại: không mở được cửa.
We have lived here ___ 2020.|since|for|during|Since + mốc thời gian.
He has not replied ___.|yet|already|ever|Yet thường ở cuối câu phủ định.
I ___ her yesterday.|met|have met|meet|Yesterday là mốc quá khứ đã kết thúc.`),
b('Present Perfect Continuous — Hiện tại hoàn thành tiếp diễn',`Use have/has been + V-ing for an activity continuing until now or recently stopped with visible evidence. — Nhấn mạnh quá trình, thời lượng hoặc dấu hiệu hiện tại.
How long + have/has + S + been + V-ing? For/since thường đi kèm.
Example: She has been studying for two hours. — Cô ấy đã học liên tục hai giờ.
Compare: I have written three emails (kết quả) / I have been writing emails all morning (quá trình). Động từ trạng thái như know thường dùng hiện tại hoàn thành đơn.`,`
How long ___ you been learning English?|have|has|did|Have you been + V-ing.
My hands are dirty because I ___ in the garden.|have been working|have work|am worked|Dấu hiệu hiện tại của hoạt động vừa diễn ra.
He ___ for the bus for twenty minutes and is still waiting.|has been waiting|has waited yesterday|have been waiting|Has been waiting nhấn mạnh quá trình đang tiếp tục.
I ___ Mai since childhood.|have known|have been knowing|am knowing|Know là động từ trạng thái.
They ___ five reports so far.|have completed|have been completing five|has completed|Five reports là kết quả đếm được.
It has ___ raining all morning.|been|be|being|Cấu trúc have/has been + V-ing.`)
],
'A study challenge',
'Minh has joined an English club this month. He has completed four vocabulary lessons and has learnt fifty new words. He has been practising pronunciation every evening for two weeks. His friend has not finished the first lesson yet, but they have been meeting twice a week to encourage each other.',
'Tháng này Minh đã tham gia câu lạc bộ tiếng Anh. Cậu đã hoàn thành bốn bài từ vựng và học năm mươi từ mới. Cậu luyện phát âm mỗi tối suốt hai tuần. Bạn cậu chưa hoàn thành bài đầu tiên, nhưng họ đã gặp nhau hai lần mỗi tuần để động viên nhau.',
`How many vocabulary lessons has Minh completed?|Four|Two|Five|He has completed four lessons.
How long has he been practising pronunciation?|For two weeks|Since last year|For one day|Đoạn đọc nêu for two weeks.`,
'Write about your English learning progress this month.',
'I have made several changes to my English routine this month. I have completed three grammar lessons and learnt many useful expressions. I have been practising pronunciation for twenty minutes every evening. Although I have not finished my reading book yet, I have already read half of it. My friend and I have been studying together since last Monday. I feel more confident now.',
'Have you learnt anything useful recently?','Gần đây bạn đã học được điều gì hữu ích chưa?',
'Yes, I have learnt how to use the present perfect. I have been practising it every day, so I can describe my progress more clearly.',
'Describe a skill you have been learning.','Mô tả một kỹ năng bạn đang học.',
'I have been learning English for several months. I have completed some grammar lessons and I have been recording my pronunciation. I still make mistakes, but I have become more confident. My next goal is to speak for two minutes without stopping.'),

'unit-05':g(['Describe an earlier past action — Kể việc xảy ra trước một mốc quá khứ.','Distinguish result from duration in the past — Phân biệt kết quả và quá trình.'],
[
b('Past Perfect Simple — Quá khứ hoàn thành',`Use had + V3 for an action completed before another past action or past time. — Việc đã hoàn thành trước một mốc quá khứ.
Phủ định: had not + V3. Câu hỏi: Had + S + V3?
Example: When I got to the station, the train had left. — Khi tôi đến ga, tàu đã rời đi.
Before, after, by the time giúp xác định thứ tự. Nếu trình tự đã rõ, quá khứ đơn đôi khi cũng được dùng.`,`
By the time I arrived, the meeting ___.|had started|has started|will start|Cuộc họp bắt đầu trước lúc tôi đến.
She was hungry because she ___ breakfast.|had not eaten|has not eaten|does not eat|Không ăn sáng xảy ra trước khi cô ấy đói.
Had they ___ the tickets before they left?|bought|buy|buying|Had + V3; buy → bought.
After he ___ his report, he sent it.|had finished|has finished|finishes|Hoàn tất báo cáo trước khi gửi.
I recognised the street because I ___ there before.|had been|have been|am|Trải nghiệm trước mốc recognised.
The room was tidy; someone ___ it before we came.|had cleaned|will clean|has cleaned|Việc dọn phòng xảy ra trước khi chúng tôi đến.`),
b('Past Perfect Continuous — Quá khứ hoàn thành tiếp diễn',`Use had been + V-ing to emphasise how long an activity continued before a past reference point. — Nhấn mạnh thời lượng trước một mốc quá khứ.
Example: We had been walking for an hour when it began to rain. — Chúng tôi đã đi bộ một giờ thì trời mưa.
Compare: She had cooked dinner (kết quả) / She had been cooking for an hour (quá trình).
Với động từ trạng thái như know, dùng had + V3 thay vì had been knowing.`,`
He was tired because he ___ all night.|had been working|has been working|had work|Quá trình làm việc trước mốc was tired.
We ___ for an hour when the bus arrived.|had been waiting|are waiting|have waited|Thời lượng trước khi xe đến.
She had been ___ before the phone rang.|reading|read|reads|Had been + V-ing.
I ___ her for years before we studied together.|had known|had been knowing|have known|Know chỉ trạng thái.
When the exam began, he ___ for three weeks.|had been revising|has revised|will revise|Luyện tập kéo dài trước kỳ thi.
By noon, they ___ all six boxes.|had packed|had been packing six|have packed|All six boxes nhấn mạnh kết quả hoàn thành.`)
],
'An unexpected journey','Before Lan reached the airport, she had checked her passport twice. She had been waiting for a taxi for forty minutes when it finally arrived. At the airport she learnt that her flight had been delayed. She felt relieved because she had not missed it.',
'Trước khi Lan đến sân bay, cô đã kiểm tra hộ chiếu hai lần. Cô đã chờ taxi bốn mươi phút thì xe cuối cùng cũng đến. Tại sân bay, cô biết chuyến bay đã bị hoãn. Cô nhẹ nhõm vì chưa lỡ chuyến.',
`How many times had Lan checked her passport?|Twice|Once|Three times|Câu đầu nêu twice.
Why was she relieved?|She had not missed the flight.|She had lost her passport.|She had walked home.|Câu cuối giải thích lý do.`,
'Describe something that happened after you had prepared for it.',
'Last Friday, I went to a job interview. Before I left home, I had checked my documents and printed my CV. I had been preparing for several days, so I felt quite confident. When I arrived, the interviewer had not started the meeting yet. I answered the questions carefully. Afterwards, I realised that the preparation had helped me deal with my nerves.',
'What had you done before your last exam?','Bạn đã làm gì trước kỳ thi gần nhất?',
'I had revised the main topics and checked my notes. I had also been practising sample questions for several days.',
'Describe a time when a plan changed unexpectedly.','Mô tả một lần kế hoạch thay đổi bất ngờ.',
'I had booked a bus ticket in advance, but the bus was cancelled. I had been waiting at the station for nearly an hour. Luckily, I found another bus. I arrived later than planned, but the journey was fine.'),

'unit-07':g(['Choose future forms by meaning — Chọn cấu trúc tương lai theo ngữ cảnh.','Use future time clauses — Dùng mệnh đề thời gian.'],[
b('Will and be going to — Dự đoán, ý định',`Will + V: quyết định ngay lúc nói, lời hứa, đề nghị hoặc dự đoán theo suy nghĩ.
Be going to + V: ý định đã có trước hoặc dự đoán dựa trên dấu hiệu hiện tại.
Example: I will help you. — Tôi sẽ giúp bạn. Look at those clouds! It is going to rain. — Nhìn mây kìa, trời sắp mưa.
Phủ định: will not (won’t), am/is/are not going to.`,`
The doorbell is ringing. I ___ get it.|will|am going|do|Quyết định tức thời.
Look at that glass! It ___ fall.|is going to|will to|going|Dấu hiệu rõ ràng hiện tại.
I promise I ___ call tonight.|will|am|going|Lời hứa dùng will + V.
They have decided: they ___ move next month.|are going to|will to|was going to|Ý định đã có trước; they + are.
I think the exam ___ be difficult.|will|is going|will to|Dự đoán theo nhận định.
Do not worry. I ___ tell anyone.|won't|am not|didn't|Lời hứa phủ định.`),
b('Arrangements and timetables — Lịch hẹn và lịch trình',`Present continuous dùng cho sắp xếp cá nhân đã có lịch: I am meeting her at six.
Present simple dùng cho thời gian biểu chính thức: The train leaves at nine.
Sau when, until, as soon as, before trong mệnh đề thời gian nói tương lai, thường dùng hiện tại đơn thay vì will: I will call when I arrive.
Example: We are flying to Da Nang on Friday. — Chúng tôi đã sắp xếp bay vào thứ Sáu.`,`
Our train ___ at 7.30 according to the timetable.|leaves|will leaving|is leave|Lịch trình cố định.
We ___ the teacher tomorrow; the appointment is confirmed.|are meeting|meet now|were meeting|Sắp xếp đã có lịch.
I will text you as soon as I ___.|arrive|will arrive|arrived|Mệnh đề thời gian dùng hiện tại đơn.
Class ___ at nine tomorrow according to the schedule.|starts|start|starting|Lịch học cố định, ngôi số ít.
She ___ her dentist on Monday; she has booked it.|is seeing|has seen yesterday|see|Lịch hẹn đã đặt.
Wait here until the rain ___.|stops|will stop|stopped|Until + hiện tại đơn cho tương lai.`)
],'Next weekend','Hoa is meeting her classmates on Saturday morning. Their train leaves at eight. They are going to visit a museum, and Hoa thinks it will be interesting. She will call her family when she arrives.',
'Hoa đã hẹn gặp bạn cùng lớp vào sáng thứ Bảy. Tàu khởi hành lúc tám giờ. Họ định thăm bảo tàng, và Hoa nghĩ chuyến đi sẽ thú vị. Cô sẽ gọi gia đình khi tới nơi.',
`When does the train leave?|At eight|At six|At ten|Lịch tàu trong đoạn thứ hai.
What will Hoa do when she arrives?|Call her family|Book a train|Cancel the visit|Câu cuối nêu việc gọi gia đình.`,
'Describe your plans for next weekend.',
'Next Saturday, I am meeting two friends at the station. We have already bought our tickets, and the train leaves at eight. We are going to visit a small museum near the city centre. I think we will learn something interesting there. After the visit, we will find a café. I will send my family a message when I arrive.',
'What are you going to do tomorrow?','Bạn định làm gì ngày mai?',
'I am going to revise English and finish a small project. In the afternoon, I am meeting a friend.',
'Describe a future plan you are looking forward to.','Mô tả một kế hoạch bạn mong đợi.',
'I am visiting a new city next month. My friend has booked our hotel, and the coach leaves early in the morning. We are going to explore the old streets. I think it will be a memorable experience.'),

'unit-08':g(['Use prepositions of time — Dùng giới từ thời gian.','Describe position and movement — Diễn tả vị trí và di chuyển.'],[
b('Time — at, on, in và các giới từ khác',`At + giờ, at night, at the weekend (Anh-Anh); on + ngày/thứ/ngày cụ thể; in + tháng/năm/mùa/buổi.
For + khoảng thời gian; since + mốc; during + sự kiện; by + hạn cuối; until + kéo dài tới mốc.
Example: The lesson begins at nine on Monday in July. — Bài học bắt đầu lúc chín giờ thứ Hai trong tháng Bảy.
Không dùng at/on/in trước next, last, every trong các cụm như next week.`,`
The lesson starts ___ half past six.|at|on|in|At + giờ.
We are meeting ___ Friday.|on|at|in|On + thứ.
She was born ___ 2001.|in|on|at|In + năm.
Please finish the report ___ Friday at the latest.|by|for|during|By nhấn mạnh hạn cuối.
They stayed there ___ two weeks.|for|since|on|For + khoảng thời gian.
I read a book ___ the journey.|during|since|at|During + sự kiện.`),
b('Place and movement — Vị trí, hướng di chuyển',`In: ở trong khu vực/không gian; on: trên bề mặt; at: tại một điểm/địa điểm hoạt động.
Into chỉ chuyển động vào trong; out of ra khỏi; across đi ngang qua; through xuyên qua; between giữa các đối tượng riêng biệt; among giữa một nhóm.
Example: Put the books on the shelf. — Đặt sách trên kệ. Walk across the bridge. — Đi qua cầu.
In the car nhưng on the bus/train khi nói về phương tiện công cộng.`,`
Your keys are ___ the drawer.|in|at|across|Ở bên trong ngăn kéo.
There is a picture ___ the wall.|on|in|through|Trên bề mặt tường.
She walked ___ the room from the corridor.|into|on|at|Into diễn tả đi vào.
We met ___ the station entrance.|at|on|among|At chỉ điểm hẹn.
The boat travelled ___ the river from one bank to the other.|across|into|among|Across chỉ từ bờ này sang bờ kia.
The café is ___ the bank and the library.|between|among|through|Between hai địa điểm xác định.`)
],'Finding the library','The library is on Green Street, next to the bus stop. It opens at eight on weekdays. To reach the study room, walk through the main hall and turn left. The room is between the computer area and the information desk.',
'Thư viện nằm trên phố Green, cạnh trạm xe buýt. Thư viện mở lúc tám giờ các ngày trong tuần. Để đến phòng học, đi qua sảnh chính và rẽ trái. Phòng nằm giữa khu máy tính và quầy thông tin.',
`When does the library open on weekdays?|At eight|At nine|At ten|Câu thứ hai.
Where is the study room?|Between the computer area and the desk|Above the entrance|Outside the building|Câu cuối mô tả vị trí.`,
'Describe where and when you usually study.',
'I usually study in my room in the evening. My desk is next to the window, and my books are on a shelf above it. On Saturdays, I go to the local library at nine. I sit near the information desk because the area is quiet. During the lesson, I keep my phone in my bag. I try to finish my work by noon.',
'Where do you usually study?','Bạn thường học ở đâu?',
'I study at home, in my room. My desk is by the window, and I keep my notebook on the desk.',
'Describe how to get to a place you know well.','Chỉ đường đến một nơi quen thuộc.',
'The library is on the main street. Walk past the bank, then go across the road. The entrance is next to a small café. It opens at eight in the morning.'),

'unit-10':g(['Recognise passive voice — Nhận diện câu bị động.','Form passive sentences in basic tenses — Tạo câu bị động ở các thì cơ bản.'],[
b('Passive voice — Be + V3',`Passive voice focuses on the receiver of an action. — Bị động nhấn mạnh đối tượng chịu tác động.
S + be + V3 (+ by + agent). Thì nằm ở be: am/is/are, was/were.
Example: People clean the rooms every day → The rooms are cleaned every day. — Các phòng được dọn mỗi ngày.
Chỉ nêu by + người/vật thực hiện khi cần. Nội động từ không có tân ngữ thường không chuyển bị động.`,`
The rooms ___ every morning.|are cleaned|clean|is cleaned|Rooms số nhiều + are + V3.
This bridge ___ in 1995.|was built|built|is build|Mốc quá khứ + was + built.
English ___ in many countries.|is spoken|speaks|are spoken|English số ít + is spoken.
The windows ___ yesterday.|were repaired|was repaired|repair|Windows số nhiều, quá khứ.
The book was written ___ a local author.|by|with|from|By chỉ tác nhân.
The letter ___ yesterday.|was sent|sent|is sent yesterday|Bị động quá khứ đơn.`),
b('Continuous and future passive — Bị động tiếp diễn và tương lai',`Present continuous passive: am/is/are being + V3; past continuous: was/were being + V3.
Future passive: will be + V3; going to be + V3.
Example: The road is being repaired now. — Con đường đang được sửa. The work will be finished tomorrow. — Công việc sẽ được hoàn thành ngày mai.
Đừng bỏ being khi diễn tả bị động tiếp diễn.`,`
The hall ___ painted at the moment.|is being|is been|has being|Hiện tại tiếp diễn bị động.
The car ___ when I arrived.|was being washed|was washing itself|is washed now|Hành động bị động đang diễn ra trong quá khứ.
The results ___ announced tomorrow.|will be|will|were being|Will be + V3.
New computers ___ installed this week, right now.|are being|are been|is being|Computers số nhiều.
The documents are going to ___ checked.|be|being|been|Going to be + V3.
The old building will be ___.|demolished|demolish|demolishing|Be + V3.`)
],'A renovated community centre','The community centre was built in 1980. Its walls are being painted, and new lights are being installed. The work will be finished next week. Books are donated by local residents every month.',
'Trung tâm cộng đồng được xây năm 1980. Tường đang được sơn và đèn mới đang được lắp. Công việc sẽ hoàn thành tuần tới. Sách được cư dân địa phương quyên góp mỗi tháng.',
`When was the centre built?|In 1980|In 1990|Last week|Câu đầu nêu năm 1980.
When will the work be finished?|Next week|Yesterday|Next year|Câu thứ ba.`,
'Describe a public place that is being improved.',
'A small park near my house is being improved this month. New benches are being installed, and the paths are being repaired. The old trees were planted many years ago, so they will be protected. Every weekend, the park is cleaned by volunteers. A new reading area will be opened next month. I hope the park will be enjoyed by more people.',
'What is made in your local area?','Sản phẩm nào được sản xuất ở nơi bạn sống?',
'Some traditional food is made by local families. It is sold in small shops and at the weekend market.',
'Describe a building that has changed.','Mô tả một tòa nhà đã thay đổi.',
'The local library was built a long time ago. Its windows are being replaced, and the study rooms will be painted. More books will be added. I think it will be used by many students.'),

'unit-11':g(['Use perfect and modal passives — Dùng bị động hoàn thành và khuyết thiếu.','Convert active and passive naturally — Chuyển câu chủ động và bị động tự nhiên.'],[
b('Perfect passive — Bị động với have/has/had',`Present perfect passive: have/has been + V3. Past perfect passive: had been + V3.
Example: The report has been checked. — Báo cáo đã được kiểm tra.
When we arrived, the tickets had been printed. — Khi đến, vé đã được in trước đó.
Have/has chia theo chủ ngữ; been luôn đứng trước V3.`,`
The emails ___ sent already.|have been|have being|has been|Emails số nhiều + have been.
The door ___ repaired, so it works now.|has been|has being|have been|Door số ít + has been.
By the time we arrived, the room ___ prepared.|had been|has being|was been|Kết quả trước mốc quá khứ.
Has the work ___ finished?|been|being|be|Has + been + V3.
The books have not been ___ yet.|delivered|deliver|delivering|V3 sau been.
The forms ___ been signed before the meeting began.|had|has|will|Had been + V3.`),
b('Modal passive and two objects — Khuyết thiếu và hai tân ngữ',`Modal + be + V3: can be done, must be checked, should be returned.
Một số động từ có hai tân ngữ: They gave me a prize → I was given a prize / A prize was given to me.
Phrasal verbs giữ tiểu từ trong bị động: The children were looked after. — Trẻ em được chăm sóc.
Example: This form must be signed. — Biểu mẫu này phải được ký.`,`
These books must ___ returned today.|be|been|being|Modal + be + V3.
The problem can be ___.|solved|solve|solving|Passive cần V3.
I ___ a new timetable yesterday.|was given|gave|were given|I was given + vật.
The children were looked ___ by a teacher.|after|at|for|Look after = chăm sóc; giữ after.
The files should ___ backed up.|be|have|being|Should be + V3.
A message was sent ___ me.|to|by myself|on|Send sth to sb.`)
],'The school project','A new computer room has been opened at the school. The equipment had been tested before the opening ceremony. Students must be shown how to use it safely. A guide has been given to every class.',
'Một phòng máy mới đã được mở tại trường. Thiết bị đã được kiểm tra trước lễ khai trương. Học sinh phải được hướng dẫn cách sử dụng an toàn. Một tài liệu đã được phát cho mỗi lớp.',
`What had been tested before the ceremony?|The equipment|The uniforms|The books|Câu hai nêu equipment.
Who has received a guide?|Every class|Only teachers|No one|Câu cuối.`,
'Write a short report about a project at your school or workplace.',
'A new learning website has been developed for our class. The main pages had been designed before the first lesson was added. All exercises can be opened on a phone, and answers must be checked carefully. A short guide has been sent to every student. Some sections have not been completed yet, but they will be added soon. Feedback should be collected after each lesson.',
'What rules should be followed in a library?','Cần tuân thủ quy tắc gì ở thư viện?',
'Books should be returned on time, and phones should be kept silent. The study area must be respected by everyone.',
'Describe a useful project that has been completed.','Mô tả một dự án hữu ích đã hoàn thành.',
'A website has been built for our class. Several lessons have been added, and the questions have been checked. The site can be used on mobile phones. More content will be created later.'),

'unit-13':g(['Distinguish countable and uncountable nouns — Phân biệt danh từ.','Use quantifiers correctly — Dùng lượng từ.'],[
b('Countability — Danh từ đếm được và không đếm được',`Countable nouns have singular and plural forms (a book, two books). Uncountable nouns normally have no plural in that meaning (information, advice, furniture).
Use a/an before singular countable nouns, not ordinary uncountable nouns. Use a piece of advice, a bottle of water, a loaf of bread.
Example: I need some information. — Tôi cần một ít thông tin.
Một số từ đổi nghĩa: chicken (thịt, không đếm được) / a chicken (con gà, đếm được).`,`
I need some ___ about the course.|information|informations|an information|Information không đếm được.
She bought two ___.|chairs|furnitures|chair|Chair đếm được, số nhiều chairs.
Could you give me a piece of ___?|advice|advices|an advice|A piece of advice.
There is ___ apple in my bag.|an|some|a|Apple bắt đầu bằng nguyên âm.
We need a bottle of ___.|water|waters|a water|Water là chất lỏng không đếm được.
The ___ is very heavy.|furniture|furnitures|chairs|Furniture đi với động từ số ít.`),
b('Quantifiers — Lượng từ',`Many/few/a few + danh từ đếm được số nhiều; much/little/a little + không đếm được.
Few/little nhấn mạnh ít, thường không đủ; a few/a little nhấn mạnh có một ít.
Some thường ở câu khẳng định/lời mời; any thường ở câu hỏi/phủ định; a lot of dùng cho cả hai.
Example: We have a little time. — Chúng ta có một chút thời gian.`,`
How ___ students are there?|many|much|little|Students là danh từ đếm được số nhiều.
How ___ milk do we need?|much|many|few|Milk không đếm được.
I have ___ friends here, so I am not lonely.|a few|a little|much|Có một vài người bạn.
We have very ___ time; hurry!|little|few|many|Time không đếm được, rất ít.
There isn't ___ sugar left.|any|many|a few|Any trong câu phủ định.
Would you like ___ tea?|some|many|few|Some trong lời mời.`)
],'A weekend picnic','We are preparing a picnic. We have a few sandwiches, some fruit and two bottles of water. There is not much space in our bag, so we will not take any large plates. A friend has brought a lot of information about the park.',
'Chúng tôi đang chuẩn bị buổi dã ngoại. Có vài chiếc sandwich, một ít trái cây và hai chai nước. Túi không còn nhiều chỗ nên chúng tôi không mang đĩa lớn. Một người bạn đã mang nhiều thông tin về công viên.',
`How many bottles of water are there?|Two|Three|None|Two bottles được nêu rõ.
Why will they not take large plates?|There is not much space.|There is no fruit.|They have no bag.|Câu ba giải thích.`,
'Describe what you pack for a day out.',
'When I go out for a day, I usually take a small backpack. I pack a few notebooks, some fruit and a bottle of water. I do not need much equipment, but I always bring a little money and a phone. If I am visiting a new place, I look for some information in advance. I leave enough space for any souvenirs I buy.',
'Do you carry many things when you travel?','Bạn có mang nhiều đồ khi đi du lịch không?',
'No, I usually carry a few clothes and a little money. I try not to take much luggage.',
'Describe what you would prepare for a picnic.','Mô tả đồ bạn chuẩn bị cho chuyến dã ngoại.',
'I would take some fruit, a few sandwiches and two bottles of water. I would also bring a blanket. We do not need much equipment, but a little information about the park would be useful.'),

'unit-14':g(['Choose a, an, the or no article — Chọn mạo từ.','Recognise general and specific reference — Phân biệt nghĩa chung và xác định.'],[
b('A/an and the — Mạo từ bất định và xác định',`A/an + danh từ đếm được số ít khi chưa xác định hoặc nói nghề nghiệp. Chọn theo âm: an hour, a university.
The dùng khi người nghe biết đối tượng nào, khi đã nhắc trước hoặc đối tượng duy nhất trong ngữ cảnh.
Example: I saw a dog. The dog was white. — Tôi thấy một con chó. Con chó ấy màu trắng.
The với so sánh nhất, số thứ tự: the tallest, the first.`,`
She is ___ engineer.|an|a|the only|Engineer bắt đầu bằng âm nguyên âm.
I saw a cat. ___ cat was black.|The|A|An|Đối tượng đã được nhắc đến.
We waited for ___ hour.|an|a|many|Hour có h câm.
He studies at ___ university.|a|an|many|University bắt đầu bằng âm /j/.
This is ___ best answer.|the|a|an|The + so sánh nhất.
Please close ___ door of this room.|the|an|many|Cửa đã xác định qua ngữ cảnh.`),
b('Zero article — Không dùng mạo từ',`Không dùng the khi nói chung về danh từ số nhiều hoặc không đếm được: Books are useful. Music helps me relax.
Thường không dùng mạo từ trước tên người, thành phố, hầu hết quốc gia, môn học, bữa ăn thông thường.
The trước sông, biển, dãy núi, một số tên nước số nhiều hoặc có danh từ như the United Kingdom.
Compare: go to school (đi học) / go to the school (đến tòa trường cụ thể).`,`
In general, ___ music can help people relax.|no article|the|a|Music nói chung.
She lives in ___ Vietnam.|no article|the|a|Tên quốc gia thông thường.
We have ___ breakfast at seven.|no article|a the|an|Bữa ăn thông thường.
They travelled along ___ River Thames.|the|a|no article|The trước tên sông.
My sister studies ___ English at university.|no article|the|an|Tên môn học/ngôn ngữ.
___ books on that shelf belong to me.|The|A|An|Those books được xác định bởi on that shelf.`)
],'A day in the city','Mai visited a museum on Sunday. The museum is near the River Thames. She bought a ticket and joined a tour. After the tour, she had lunch with a friend. She loves history and plans to visit the museum again.',
'Mai thăm một bảo tàng vào Chủ nhật. Bảo tàng gần sông Thames. Cô mua vé và tham gia chuyến tham quan. Sau chuyến tham quan, cô ăn trưa với bạn. Cô yêu lịch sử và định quay lại bảo tàng.',
`Which river is near the museum?|The Thames|The Nile|The Mekong|Câu hai nêu River Thames.
What did Mai do after the tour?|Had lunch|Went home immediately|Bought a car|Câu bốn.`,
'Describe a place you visited for the first time.',
'Last weekend, I visited a museum in my city. The museum is in an old building near a park. I bought a ticket at the entrance and spent an hour looking at the paintings. A guide explained the history of the building. Afterwards, I had lunch with a friend. I enjoy art, so I would like to return to the museum next month.',
'Do you enjoy visiting museums?','Bạn có thích thăm bảo tàng không?',
'Yes, I enjoy history and art. There is a museum near my home, and I often visit it with a friend.',
'Describe an interesting place in your city.','Mô tả một địa điểm thú vị trong thành phố.',
'There is a library near the city centre. The library has a garden and a reading room. I go there to study English. I like the quiet atmosphere.'),

'unit-16':g(['Use subject/object and possessive forms — Dùng đại từ và sở hữu.','Use reflexive and indefinite pronouns — Dùng đại từ phản thân và bất định.'],[
b('Personal and possessive pronouns — Đại từ nhân xưng và sở hữu',`Subject: I, you, he, she, it, we, they. Object: me, you, him, her, it, us, them.
Possessive determiners my/your/his/her/its/our/their đứng trước danh từ. Possessive pronouns mine/yours/his/hers/ours/theirs thay cả cụm danh từ.
Example: This is my book. It is mine. — Đây là sách của tôi.
Its (sở hữu) khác it's (= it is/has).`,`
___ is my sister.|She|Her|Hers|Chủ ngữ dùng she.
I met ___ at the station.|him|he|his book|Tân ngữ dùng him.
This is ___ notebook.|my|mine|me|My + noun.
That bag is ___.|hers|her|she|Hers đứng độc lập thay her bag.
We gave ___ a present.|them|they|their|Tân ngữ sau gave.
The dog is wagging ___ tail.|its|it's|it|Its là từ sở hữu.`),
b('Reflexive and indefinite pronouns — Đại từ phản thân và bất định',`Myself, yourself, himself, herself, itself, ourselves, yourselves, themselves: chủ thể tự làm việc lên chính mình hoặc nhấn mạnh.
Each other: hành động qua lại. Someone/anyone/everyone/no one; something/anything/everything/nothing thường đi cùng động từ số ít.
Example: We helped each other. — Chúng tôi giúp đỡ lẫn nhau. She taught herself. — Cô tự học.`,`
He cut ___ while cooking.|himself|his|he|Chủ ngữ và tân ngữ cùng người.
We wrote the code ___.|ourselves|themselves|our|Nhấn mạnh we tự làm.
They help ___ with homework.|each other|themselves only|their|Each other chỉ giúp lẫn nhau.
Everyone ___ ready.|is|are|be|Everyone + động từ số ít.
I cannot find ___ in this box.|anything|something negative|everything are|Anything trong câu phủ định.
She enjoyed ___ at the party.|herself|hers|her own|Enjoy oneself.`)
],'A group project','Our teacher gave us a group project. Each student chose a task. Mai designed the slides herself, and Nam checked them. We helped each other and shared our ideas. Everyone was pleased with the result.',
'Giáo viên giao cho chúng tôi dự án nhóm. Mỗi sinh viên chọn một việc. Mai tự thiết kế slide và Nam kiểm tra chúng. Chúng tôi giúp nhau và chia sẻ ý tưởng. Mọi người hài lòng với kết quả.',
`Who designed the slides?|Mai|Nam|The teacher|Câu ba.
How did the group work?|They helped each other.|They worked alone.|They shared nothing.|Câu bốn.`,
'Describe how you work with other people.',
'I often work with my classmates on small projects. Each of us has a different task, and we help each other when a problem occurs. I prepare my own notes and share them with the group. Sometimes, I solve a problem myself, but I ask someone for help when necessary. Everyone contributes something useful, and our work improves when we listen to one another.',
'Do you prefer working alone or with others?','Bạn thích làm việc một mình hay với người khác?',
'I enjoy doing some tasks myself, but I prefer studying with friends because we can help each other.',
'Describe a successful group project.','Mô tả một dự án nhóm thành công.',
'My classmates and I made a presentation. One friend designed the slides, and I wrote the introduction myself. We checked each other’s work. Everyone was happy with our result.'),

'unit-17':g(['Use relative pronouns — Dùng đại từ quan hệ.','Distinguish defining and non-defining clauses — Phân biệt mệnh đề xác định và không xác định.'],[
b('Defining relative clauses — Mệnh đề quan hệ xác định',`Who/that chỉ người; which/that chỉ vật; whose chỉ sở hữu; where chỉ nơi; when chỉ thời gian.
Mệnh đề xác định cung cấp thông tin cần thiết, không có dấu phẩy. Có thể bỏ who/which/that khi làm tân ngữ, không bỏ khi làm chủ ngữ.
Example: The woman who teaches us is from Hue. — Người phụ nữ dạy chúng tôi đến từ Huế.
The book (that) I bought is useful. — Cuốn sách tôi mua rất hữu ích.`,`
The man ___ lives next door is a doctor.|who|which|where|Who thay người làm chủ ngữ.
This is the phone ___ I bought.|that|who|where|That thay vật làm tân ngữ.
The girl ___ bag is red is my friend.|whose|which|when|Whose chỉ sở hữu.
That is the café ___ we met.|where|who|whose|Where chỉ nơi.
I remember the day ___ we met.|when|whose|who|When chỉ thời gian.
Which sentence can omit the relative pronoun?|The film that I watched was good.|The boy who lives here is kind.|The bus that arrives first is full.|That làm tân ngữ của watched.`),
b('Non-defining clauses — Mệnh đề quan hệ bổ sung',`Cung cấp thông tin thêm, ngăn bằng dấu phẩy. Dùng who, which, whose, where, when; không dùng that.
Không bỏ đại từ quan hệ trong mệnh đề không xác định.
Example: My sister, who lives in Hanoi, is a teacher. — Chị tôi, người sống ở Hà Nội, là giáo viên.
Which có thể bổ sung thông tin cho cả mệnh đề: He missed the bus, which made him late.`,`
My laptop, ___ I bought last year, still works.|which|that|who|Có dấu phẩy, vật dùng which.
Lan, ___ is my cousin, lives nearby.|who|that|where|Người trong mệnh đề bổ sung.
Our school, ___ garden is large, is near the river.|whose|that|which garden|Whose chỉ sở hữu.
The train was late, ___ caused a problem.|which|that|who|Which chỉ cả sự việc.
Choose the non-defining sentence.|Mai, who is a nurse, lives here.|The woman that lives here is a nurse.|The book I read was good.|Dấu phẩy và thông tin bổ sung.
My hometown, ___ I grew up, is quiet.|where|that|who|Where chỉ nơi, phù hợp sau dấu phẩy.`)
],'A helpful teacher','I met a teacher who runs an English club. The club, which meets on Fridays, welcomes beginners. The classroom where we study is small but comfortable. The teacher whose lessons I enjoy gives us useful feedback.',
'Tôi gặp một giáo viên điều hành câu lạc bộ tiếng Anh. Câu lạc bộ, họp vào thứ Sáu, chào đón người mới bắt đầu. Phòng học nơi chúng tôi học nhỏ nhưng thoải mái. Giáo viên mà tôi thích các bài giảng đưa ra phản hồi hữu ích.',
`When does the club meet?|On Fridays|On Mondays|Every morning|Mệnh đề which meets on Fridays.
What is the classroom like?|Small but comfortable|Very large|Noisy|Câu ba.`,
'Describe a person or place that has helped you learn.',
'I study at a library which is near my house. The librarian, who is very friendly, helps me find useful books. There is a quiet room where students can work together. I often borrow books that explain grammar clearly. My favourite book, which I found last month, contains many examples. The library is a place where I can concentrate and make progress.',
'Who is a person who inspires you?','Ai là người truyền cảm hứng cho bạn?',
'My English teacher is someone who inspires me. She gives clear examples and useful advice.',
'Describe a place where you enjoy spending time.','Mô tả một nơi bạn thích dành thời gian.',
'I enjoy the library which is close to my home. It has a room where I can study quietly. The staff, who are friendly, always help me find books.'),

'unit-19':g(['Express ability and permission — Diễn tả khả năng, sự cho phép.','Give advice using modals — Đưa lời khuyên.'],[
b('Can, could, be able to, may — Khả năng và cho phép',`Can + V: khả năng hiện tại hoặc xin phép thông thường. Could: khả năng chung trong quá khứ hoặc lời xin phép/lời nhờ lịch sự.
Be able to dùng được ở các thì mà can không có dạng: will be able to, have been able to. Với thành công cụ thể trong quá khứ khẳng định, thường dùng managed to/was able to.
May + V: xin/cho phép trang trọng hơn.
Example: Could I use your phone? — Tôi có thể dùng điện thoại của bạn không?`,`
She ___ swim when she was six.|could|can now|will|Khả năng chung quá khứ.
I ___ speak English now.|can|could yesterday|am can|Can + V.
___ I borrow your pen, please?|Could|Must to|Am|Xin phép lịch sự.
Next year I will ___ drive.|be able to|can|could|Sau will dùng be able to.
After several attempts, he ___ open the door yesterday.|managed to|can|shall|Thành công cụ thể quá khứ.
You ___ use this room if you have permission.|may|may to|are may|May + V.`),
b('Should, ought to, had better — Lời khuyên',`Should/ought to + V: lời khuyên. Should not + V: khuyên không làm.
Had better + V: lời khuyên mạnh trong tình huống cụ thể, thường có hậu quả; phủ định had better not + V.
Example: You should check your work. — Bạn nên kiểm tra bài. We had better leave now. — Ta nên đi ngay.
Không thêm to sau should/had better.`,`
You ___ check your answer before submitting.|should|should to|ought|Should + V.
You ought ___ ask for help.|to|at|for|Ought to + V.
We had better ___ now, or we will miss the bus.|leave|to leave|leaving|Had better + V.
You should not ___ this rule.|ignore|to ignore|ignoring|Should not + nguyên mẫu.
He ___ apologise to his friend.|ought to|ought|should to|Ought to đúng cấu trúc.
You had better not ___ late.|arrive|to arrive|arriving|Had better not + V.`)
],'Learning to drive','Nam could ride a bicycle as a child, but he cannot drive yet. He is taking driving lessons. His instructor says he should practise regularly and should not rush. After more lessons, Nam hopes he will be able to drive confidently.',
'Nam biết đi xe đạp khi còn nhỏ nhưng chưa lái ô tô được. Cậu đang học lái xe. Giáo viên nói cậu nên luyện thường xuyên và không nên vội. Sau thêm vài buổi, Nam hy vọng sẽ lái tự tin.',
`What could Nam do as a child?|Ride a bicycle|Drive a car|Fly a plane|Câu đầu.
What does the instructor advise?|Practise regularly|Rush every lesson|Stop studying|Câu ba.`,
'Give advice to someone who wants to improve English.',
'If you want to improve your English, you should study a little every day. You can use a notebook to record new words and examples. You ought to listen to short conversations and repeat useful expressions. If a lesson is difficult, you should ask someone for help. With regular practice, you will be able to understand more and speak with greater confidence.',
'What can you do well?','Bạn có thể làm tốt việc gì?',
'I can organise my work quite well. I can also learn new vocabulary by using flashcards.',
'Give advice to a friend learning a new skill.','Đưa lời khuyên cho bạn học kỹ năng mới.',
'My friend wants to learn English. I think she should start with simple conversations. She can practise with me. She ought to review her mistakes, and she had better not rush through difficult lessons.'),

'unit-20':g(['Express obligation and lack of necessity — Nghĩa vụ và không bắt buộc.','Make deductions and talk about possibility — Suy luận và khả năng.'],[
b('Must, have to, need to — Nghĩa vụ',`Must + V và have to + V diễn tả nghĩa vụ. Have to chia thì/ngôi: has to, had to, will have to.
Must not = cấm; do not have to/need not = không cần thiết, vẫn có thể làm.
Example: You must not enter this room. — Bạn không được vào. You do not have to come early. — Bạn không cần đến sớm.
Must không có dạng quá khứ nghĩa vụ thông thường; dùng had to.`,`
All visitors ___ show an ID; it is a rule.|have to|might|can optionally|Nghĩa vụ theo quy định.
You ___ touch that equipment. It is forbidden.|mustn't|don't have to|might not|Mustn't là cấm.
Tomorrow I ___ finish my work.|will have to|will must|must to|Will have to.
We ___ wear uniforms last year.|had to|must to|have to now|Nghĩa vụ quá khứ.
You ___ bring a pen; there are free pens here.|don't have to|mustn't|can't|Không cần, không phải cấm.
She ___ arrive early every day.|has to|have to|musts|She + has to.`),
b('Must, may, might, could, can’t — Suy luận và khả năng',`Must + V: suy luận rất chắc dựa trên bằng chứng; can't + V: cho rằng không thể đúng.
May/might/could + V: khả năng chưa chắc chắn. Phủ định: may not/might not.
Example: The lights are on. She must be home. — Đèn sáng, hẳn cô ấy ở nhà.
He might be busy. — Có thể cậu ấy bận. Đừng nhầm mustn't (cấm) và can't (suy luận phủ định).`,`
Her coat is here and I hear her voice. She ___ be inside.|must|can't|mustn't|Bằng chứng mạnh cho suy luận dương.
I'm not sure. He ___ come later.|might|must not|has to definitely|Might diễn tả khả năng.
That ___ be Tom; Tom is in Canada now.|can't|must|has to|Không thể đúng.
We ___ get rain later, according to the uncertain forecast.|may|mustn't|need to|May = có thể.
The test was easy for her. She ___ be pleased.|must|cannot possibly|ought to not|Suy luận tích cực dựa thông tin.
He may ___ at the office.|be|to be|being|Modal + V nguyên mẫu.`)
],'A trip to the museum','Students have to arrive before nine for the museum trip. They must not bring food into the exhibition rooms. The weather might be rainy, so an umbrella could be useful. The teacher says there may be traffic, but the group must leave on time.',
'Học sinh phải đến trước chín giờ để đi bảo tàng. Không được mang đồ ăn vào phòng trưng bày. Trời có thể mưa nên ô có thể hữu ích. Giáo viên nói đường có thể đông nhưng đoàn phải đi đúng giờ.',
`What must students not bring into the rooms?|Food|A notebook|An umbrella|Câu hai.
What might the weather be like?|Rainy|Definitely snowy|Always sunny|Câu ba.`,
'Write rules and suggestions for a study group.',
'Our study group has to meet every Friday. Members must arrive on time, but they do not have to bring a laptop because we share one computer. We must not interrupt someone who is speaking. Some exercises might be difficult, so we should help one another. If a person cannot attend, they have to send a message. These rules may help our group work better.',
'What rules do you have to follow at work or school?','Bạn phải tuân thủ quy tắc gì?',
'I have to arrive on time and finish my tasks. I must not disturb other people while they are working.',
'Describe a place where there are important rules.','Mô tả nơi có quy tắc quan trọng.',
'At the library, visitors have to speak quietly. They must not damage books. You do not have to buy anything to study there. Some rooms may be busy at weekends, so it is useful to arrive early.'),

'unit-22':g(['Use modal perfect for past deductions — Suy luận về quá khứ.','Express missed opportunities and criticism — Nói về điều đáng lẽ nên làm.'],[
b('Must/may/might/could/can’t have + V3 — Suy luận quá khứ',`Modal + have + V3 diễn tả đánh giá về quá khứ.
Must have + V3: hẳn đã; can't/couldn't have + V3: không thể đã; may/might/could have + V3: có thể đã.
Example: She must have forgotten the meeting. — Hẳn cô ấy đã quên cuộc họp.
Không dùng must had hoặc might has.`,`
His desk is empty. He ___ gone home.|may have|may has|may had|May have + V3 chỉ khả năng.
The door was locked from outside. Someone ___ locked it.|must have|must has|must be lock|Suy luận chắc về hành động quá khứ.
She ___ been at school; she was abroad.|can't have|must have|may has|Không thể đúng.
I am not sure. The email ___ gone to spam.|might have|might has|must to have|Khả năng quá khứ.
They could have ___ the wrong bus.|taken|took|take|Have + V3 of take.
He can't have ___ the letter; it is still here.|sent|send|sending|V3 sent.`),
b('Should/ought to/could/needn’t have — Đáng lẽ và không cần',`Should have + V3 / ought to have + V3: đáng lẽ nên làm (thường thực tế không làm). Shouldn't have: đáng lẽ không nên.
Could have + V3 có thể chỉ cơ hội hoặc khả năng đã không tận dụng.
Needn't have + V3: đã làm nhưng không cần. Didn't need to: không có nhu cầu, không khẳng định đã làm.
Example: I should have checked the address. — Đáng lẽ tôi nên kiểm tra địa chỉ.`,`
You missed the deadline. You ___ started earlier.|should have|should has|should to|Lời phê bình quá khứ.
I regret telling him. I ___ have told him.|shouldn't|must not to|ought|Shouldn't have + V3.
She ___ have won if she had practised more.|could|can to|can has|Cơ hội trong quá khứ.
We bought tickets unnecessarily. We ___ bought them.|needn't have|must have|couldn't have|Đã mua nhưng không cần.
He ought to have ___ me.|called|call|calling|Ought to have + V3.
I didn't need to go, so I ___ at home.|stayed|must have stayed by rule|needn't have go|Didn't need to không nhất thiết thực hiện hành động.`)
],'The missed meeting','Hoa missed a meeting because she wrote down the wrong time. She must have confused two appointments. She should have checked her calendar the night before. Her colleague might have sent a reminder, but Hoa did not see it.',
'Hoa lỡ cuộc họp vì ghi nhầm giờ. Hẳn cô đã nhầm hai cuộc hẹn. Đáng lẽ cô nên kiểm tra lịch từ tối hôm trước. Đồng nghiệp có thể đã gửi nhắc nhở nhưng Hoa không thấy.',
`Why did Hoa miss the meeting?|She wrote the wrong time.|She was travelling.|The meeting was cancelled.|Câu đầu.
What should she have checked?|Her calendar|Her passport|Her bank account|Câu ba.`,
'Write about a mistake and what you could have done differently.',
'Last week, I forgot to submit a homework assignment. I must have mixed up the dates in my notebook. I should have checked the online schedule before leaving school. My friend could have reminded me, but I did not ask her. I should not have waited until the last evening. Next time, I will set a reminder and finish important work earlier.',
'Have you ever missed an important appointment?','Bạn từng lỡ cuộc hẹn quan trọng chưa?',
'Yes, I once missed a class because I had written the wrong time. I should have checked the schedule.',
'Describe a mistake you learnt from.','Mô tả một sai lầm bạn học được.',
'I forgot to send a report once. I must have saved it in the wrong folder. I should have checked my email earlier. Now I keep a checklist, which helps me avoid the same mistake.'),

'unit-23':g(['Form direct and indirect questions — Tạo câu hỏi trực tiếp và gián tiếp.','Use question tags — Dùng câu hỏi đuôi.'],[
b('Questions — Câu hỏi trực tiếp và gián tiếp',`Direct question: question word + auxiliary + subject + verb? Do/does/did dùng với động từ thường; đảo be hoặc trợ động từ có sẵn.
Subject question: Who broke the glass? không cần do/did khi who làm chủ ngữ.
Indirect question: Could you tell me + question word + subject + verb? Không đảo chủ ngữ/trợ động từ trong mệnh đề gián tiếp. Yes/no dùng if/whether.
Example: Where does she live? → Could you tell me where she lives?`,`
___ did you buy this notebook?|Where|Who does|What does|Where hỏi nơi chốn.
Who ___ the window yesterday?|broke|did broke|does break yesterday|Who làm chủ ngữ.
___ she coming today?|Is|Does|Do|Đảo is trong tiếp diễn.
Could you tell me where he ___?|lives|does live in question|live|Câu gián tiếp dùng trật tự khẳng định.
Do you know ___ the shop is open?|if|that does|what does|Yes/no gián tiếp dùng if.
What time ___ the bus leave?|does|is|do|Bus số ít, động từ thường.`),
b('Question tags — Câu hỏi đuôi',`Mệnh đề khẳng định + đuôi phủ định; mệnh đề phủ định + đuôi khẳng định. Dùng cùng trợ động từ và đại từ phù hợp.
Example: She is tired, isn't she? They don't live here, do they?
I am late, aren't I? Let's go, shall we? Với never/nobody mang nghĩa phủ định, đuôi thường khẳng định.
Ngữ điệu lên khi thật sự hỏi, xuống khi muốn xác nhận.`,`
You are ready, ___?|aren't you|are you|don't you|Khẳng định be + đuôi phủ định.
He doesn't work here, ___?|does he|doesn't he|is he|Phủ định does not + đuôi dương.
They have finished, ___?|haven't they|don't they|have they|Have là trợ động từ.
She went home, ___?|didn't she|doesn't she|wasn't she|Quá khứ đơn dùng did.
I am early, ___?|aren't I|amn't I|don't I|Dạng đuôi đặc biệt.
Let's start, ___?|shall we|do we|don't we|Let's + shall we.`)
],'Asking for information','At the station, Lan asked, “Could you tell me when the next train leaves?” The clerk explained that it left at ten. Lan said, “It stops in Hue, doesn’t it?” The clerk confirmed that it did. She thanked him and bought a ticket.',
'Tại ga, Lan hỏi: “Anh có thể cho tôi biết chuyến tàu tiếp theo rời đi lúc nào không?” Nhân viên giải thích tàu rời lúc mười giờ. Lan nói: “Tàu dừng ở Huế, đúng không?” Nhân viên xác nhận. Cô cảm ơn và mua vé.',
`When does the next train leave?|At ten|At nine|At twelve|Nhân viên trả lời at ten.
Where does the train stop?|Hue|No station|Da Nang only|Câu hỏi đuôi được xác nhận.`,
'Write a polite email asking for information about a course.',
'Dear Course Team, I would like to ask about your English course. Could you tell me when the next class starts and how much it costs? I also wonder whether there are lessons at weekends. Do students need to buy a textbook? The course is suitable for beginners, isn’t it? Thank you for your help. I look forward to hearing from you soon.',
'How do you ask a stranger for directions?','Bạn hỏi đường người lạ như thế nào?',
'I usually say, “Excuse me, could you tell me where the station is?” I thank them after they answer.',
'Describe a time when you asked for information.','Mô tả lần bạn hỏi thông tin.',
'I wanted to join an English club, so I asked the organiser when the meetings started. I also asked whether beginners could join. The organiser gave me clear information, and I decided to attend.'),

'unit-25':g(['Use so/such for emphasis — Nhấn mạnh mức độ.','Use too/enough for limits — Diễn tả quá mức hoặc đủ.'],[
b('So and such — So, such',`So + adjective/adverb; such + (a/an) + adjective + noun. So many/few + số nhiều; so much/little + không đếm được.
So/such ... that chỉ kết quả: It was so cold that we stayed inside; It was such a cold day that we stayed inside.
Example: She is so kind. She is such a kind person. — Cô ấy rất tốt bụng.
Không dùng so + a/an + danh từ theo mẫu thông thường.`,`
The lesson was ___ interesting that I read it twice.|so|such|too a|So + adjective + that.
It was ___ an interesting lesson.|such|so|enough|Such + an + adj + noun.
There were ___ many people that we waited outside.|so|such|too a|So many + danh từ số nhiều.
He speaks ___ slowly that I can understand.|so|such|enough a|So + adverb.
They are ___ helpful friends.|such|so|too much|Such + adjective + plural noun.
There is ___ much noise here.|so|such|such a|So much + không đếm được.`),
b('Too and enough — Quá và đủ',`Too + adjective/adverb (+ to V): quá mức nên khó/không thể làm. Too much/many + noun.
Adjective/adverb + enough; enough + noun. Enough ... to V: đủ để làm.
Example: The bag is too heavy to carry. — Túi quá nặng để mang. The bag is light enough to carry. — Túi đủ nhẹ để mang.
Too không đơn giản đồng nghĩa với very; nó gợi ý mức độ vượt giới hạn.`,`
The tea is too hot ___ drink.|to|for|that|Too + adjective + to V.
We have ___ time to finish.|enough|time enough much|too many|Enough trước danh từ.
She is old ___ to travel alone.|enough|too|such|Adjective + enough.
There are too ___ chairs in this small room.|many|much|little|Too many + countable plural.
He speaks clearly ___ for us to understand.|enough|too much|such|Adverb + enough.
The box is too ___ for me to lift.|heavy|heavily|weight|Too + adjective.`)
],'A busy café','The café was so crowded that we could not find a seat. It was such a popular place that people waited outside. Our drinks were too hot to drink immediately, but the chairs near the window were comfortable enough for us to study later.',
'Quán cà phê đông đến mức không tìm thấy chỗ ngồi. Đó là nơi nổi tiếng đến mức khách chờ bên ngoài. Đồ uống quá nóng để uống ngay, nhưng ghế gần cửa sổ đủ thoải mái để chúng tôi học sau đó.',
`Why could they not find a seat?|The café was crowded.|The café was closed.|There was no window.|Câu đầu.
What was too hot to drink?|Their drinks|The soup|The water in the park|Câu cuối.`,
'Describe a good or disappointing experience using so, such, too and enough.',
'I visited a small café last weekend. It was such a pleasant place that I stayed for two hours. The music was quiet enough for me to study, and the staff were so friendly that I felt welcome. However, the first drink was too hot to drink immediately. I waited a little while and read my notes. I had enough time to finish my homework.',
'What makes a place comfortable for studying?','Điều gì khiến một nơi đủ thoải mái để học?',
'It needs to be quiet enough to concentrate. I do not like places that are too crowded.',
'Describe a place that was better or worse than expected.','Mô tả một nơi tốt hơn hoặc tệ hơn dự kiến.',
'I visited a café that was so popular that we had to wait. It was such a nice place that I did not mind. Later, the room became quiet enough to study.'),

'unit-26':g(['Compare people and things — So sánh người và vật.','Use superlatives and as ... as — So sánh nhất và bằng.'],[
b('Comparatives — So sánh hơn',`Tính từ ngắn: adjective-er + than. Tính từ dài: more/less + adjective + than.
Spelling: big → bigger, happy → happier. Bất quy tắc: good → better, bad → worse, far → farther/further.
Dùng much/a lot/a little + comparative để điều chỉnh mức độ. Không dùng more better.
Example: This route is much shorter than the old one. — Tuyến này ngắn hơn nhiều.`,`
This book is ___ than that one.|cheaper|more cheap|cheapest|Tính từ ngắn thêm -er.
The new chair is ___ comfortable than the old one.|more|most|much comfortable|More + tính từ dài.
My result is ___ than last time.|better|gooder|best|Good → better.
This box is ___ than mine.|heavier|heavyer|most heavy|Heavy đổi y → i.
The second route is a little ___ than the first.|longer|longest|more long|A little + comparative.
The film was ___ than I expected.|worse|badder|worst|Bad → worse.`),
b('Superlatives and equality — So sánh nhất và bằng',`The + adjective-est hoặc the most/least + adjective; irregular: the best, the worst.
As + adjective/adverb + as: bằng; not as/so ... as: không bằng.
One of the + superlative + plural noun. Dùng in + địa điểm/nhóm, of + tập hợp.
Example: This is the most useful book in the library. — Đây là sách hữu ích nhất trong thư viện.`,`
This is ___ tallest building in our town.|the|a|more|The với so sánh nhất.
She is one of the ___ students in the class.|best|better|good|One of the best + số nhiều.
My bag is as heavy ___ yours.|as|than|like|As ... as.
That was the ___ difficult question of all.|most|more|much|Most + tính từ dài.
The second test is not as easy ___ the first.|as|than|then|Not as ... as.
Which of these is the ___ route?|shortest|shorter than|more short|So sánh nhất.`)
],'Choosing a course','Hoa compared three English courses. The online course was cheaper than the classroom course, but the classroom course offered more speaking practice. A third course was the most expensive. Hoa chose the classroom course because it was as convenient as the online one for her.',
'Hoa so sánh ba khóa học. Khóa trực tuyến rẻ hơn khóa trên lớp, nhưng khóa trên lớp có nhiều luyện nói hơn. Khóa thứ ba đắt nhất. Hoa chọn khóa trên lớp vì đối với cô nó tiện không kém khóa trực tuyến.',
`Which course was cheaper than the classroom course?|The online course|The third course|None|Câu hai.
Why did Hoa choose the classroom course?|It was convenient and offered speaking practice.|It was the most expensive.|It had no lessons.|Câu hai và cuối.`,
'Compare two ways of learning English.',
'Learning online is often cheaper and more flexible than studying in a classroom. However, a classroom can be more useful for speaking practice because students can talk to one another. For me, online exercises are as helpful as some printed exercises. The best method combines both. I find short daily lessons easier to follow than long sessions, and regular practice is the most important part.',
'Which is more useful: studying alone or in a group?','Học một mình hay theo nhóm hữu ích hơn?',
'Group study is more useful for speaking, but studying alone is better for reviewing vocabulary.',
'Describe the best learning tool you have used.','Mô tả công cụ học tốt nhất bạn từng dùng.',
'An interactive flashcard app is one of the most useful tools I have tried. It is easier to use than a paper list and helps me review more quickly. I can practise whenever I have time.'),

'unit-28':g(['Use zero and first conditionals — Điều kiện loại 0, 1.','Use second conditional for hypothetical situations — Điều kiện loại 2.'],[
b('Zero & First Conditional — Loại 0 và 1',`Zero: If + present simple, present simple (sự thật/quy luật). If water reaches 100°C at standard pressure, it boils.
First: If + present simple, will + V (khả năng thực trong tương lai). Có thể dùng can/may hoặc mệnh lệnh ở mệnh đề chính.
Unless = if ... not. Không dùng will trong mệnh đề if theo mẫu điều kiện thông thường.
Example: If you practise, you will improve. — Nếu bạn luyện tập, bạn sẽ tiến bộ.`,`
If ice gets warm, it ___.|melts|melt|will melted|Quy luật chung dùng hiện tại đơn.
If it rains tomorrow, we ___ indoors.|will stay|stayed|would stayed|Điều kiện có thể xảy ra tương lai.
I will call you if I ___ time.|have|will have|had yesterday|Mệnh đề if dùng hiện tại đơn.
Unless you hurry, you ___ the bus.|will miss|missed|would have miss|Unless = if you do not.
If the shop is closed, ___ me.|call|called|calling|Mệnh đề chính có thể là mệnh lệnh.
If you heat metal, it usually ___.|expands|will expanding|expand|Quy luật, metal số ít.`),
b('Second Conditional — Loại 2',`If + past simple, would/could/might + V: giả định khó xảy ra hoặc trái hiện tại.
If I were you là cách đưa lời khuyên. Were thường được dùng với mọi ngôi trong giả định trang trọng.
Example: If I had more time, I would learn another language. — Nếu có thêm thời gian, tôi sẽ học ngôn ngữ khác.
Động từ quá khứ trong mệnh đề if ở đây không chỉ quá khứ thực.`,`
If I had more money, I ___ travel more.|would|will to|did|Loại 2: would + V.
If she ___ taller, she could reach the shelf.|were|is now|will be|Giả định hiện tại.
If I were you, I ___ a teacher.|would ask|will asked|ask yesterday|Lời khuyên giả định.
We would move if we ___ a bigger house.|found|will find|have find|If + past simple.
What would you do if you ___ your keys?|lost|lose now|will lose|Giả định khó xảy ra.
If he had a bike, he ___ ride to school.|could|can to|will to|Could + V chỉ khả năng giả định.`)
],'A study plan','If Hoa has free time this evening, she will review Unit 28. If she finds a difficult question, she will ask a friend. She says that if she had more free time, she would join another English club. When people practise regularly, they usually make progress.',
'Nếu Hoa có thời gian rảnh tối nay, cô sẽ ôn Unit 28. Nếu gặp câu khó, cô sẽ hỏi bạn. Cô nói nếu có nhiều thời gian rảnh hơn, cô sẽ tham gia câu lạc bộ khác. Khi mọi người luyện tập đều đặn, họ thường tiến bộ.',
`What will Hoa do if she has time?|Review Unit 28|Buy a bicycle|Visit a zoo|Câu đầu.
What would Hoa do with more free time?|Join another English club|Stop learning|Move abroad|Câu ba.`,
'Write about what you will do if you have time and what you would do if you had more money.',
'If I have enough time this weekend, I will finish my English homework and meet a friend. If we find a quiet café, we will practise speaking together. If I had more free time, I would join a language club. I would also travel to another city if I could afford it. I believe that if people make realistic plans, they can achieve more.',
'What will you do if it rains tomorrow?','Bạn sẽ làm gì nếu ngày mai trời mưa?',
'If it rains, I will stay at home and study. I might also read a book.',
'Describe what you would do if you could learn any skill.','Mô tả điều bạn sẽ làm nếu có thể học bất kỳ kỹ năng nào.',
'If I could choose any skill, I would learn to speak English fluently. I would practise with people from different countries. If I had a teacher, I would ask for regular feedback.'),

'unit-29':g(['Form third conditional — Tạo điều kiện loại 3.','Talk about hypothetical past results — Nói về kết quả quá khứ giả định.'],[
b('Third Conditional — Loại 3',`If + had + V3, would have + V3: giả định trái với sự thật quá khứ.
Could/might have + V3 thay would have khi nhấn mạnh khả năng.
Example: If I had left earlier, I would have caught the train. — Nếu tôi đi sớm hơn, tôi đã bắt được tàu (thực tế không).
Mệnh đề if có thể đứng đầu hoặc cuối. Không dùng would have trong mệnh đề if ở mẫu chuẩn.`,`
If I had studied, I ___ passed.|would have|would|had|Kết quả quá khứ giả định.
If she ___ earlier, she would have caught the bus.|had left|would leave|has left|If + had + V3.
They would have won if they had ___ harder.|trained|train|training|Had + V3.
If he had called, I ___ helped him.|could have|could to|will have|Could have + V3.
If we ___ the map, we wouldn't have got lost.|had checked|would have checked|check|Giả định quá khứ.
She might have arrived on time if she ___ a taxi.|had taken|takes|would take|If + past perfect.`),
b('Meaning and alternatives — Ý nghĩa, biến thể',`Loại 1 nói khả năng tương lai; loại 2 giả định hiện tại/tương lai; loại 3 giả định quá khứ.
Without + noun có thể diễn đạt điều kiện: Without your help, I would have failed.
If ... not có thể thay bằng unless trong câu phù hợp, nhưng chú ý nghĩa phủ định.
Example: If she hadn't saved the file, she might have lost it. — Nếu không lưu, cô có thể đã mất file.`,`
If they had invited me, I ___ gone.|would have|will have|would went|Loại 3.
I would have missed the train ___ your help.|without|during|among|Without diễn tả điều kiện thiếu trợ giúp.
If he had not forgotten the key, he ___ have waited outside.|wouldn't|won't|didn't|Kết quả phủ định giả định.
Which sentence refers to an unreal past?|If I had known, I would have helped.|If I know, I will help.|If I knew now, I would help.|Had known + would have.
She would have finished if the computer had not ___.|crashed|crash|crashing|V3 sau had not.
If we had booked earlier, the tickets ___ cheaper.|might have been|may be now|would be yesterday|Might have been diễn tả khả năng quá khứ.`)
],'A missed opportunity','Minh forgot to check the time of a workshop. When he arrived, the workshop had ended. If he had read the email carefully, he would have arrived earlier. He says that he could have met several useful contacts if he had attended.',
'Minh quên kiểm tra giờ hội thảo. Khi cậu đến, hội thảo đã kết thúc. Nếu đọc email kỹ, cậu đã đến sớm hơn. Cậu nói có thể đã gặp vài mối liên hệ hữu ích nếu tham dự.',
`What did Minh forget to do?|Check the time|Buy a computer|Call his family|Câu đầu.
What could he have done if he had attended?|Met useful contacts|Closed the workshop|Taken a holiday|Câu cuối.`,
'Write about a past mistake and alternative outcomes.',
'Last month, I missed a useful workshop because I forgot to check my email. If I had read the invitation carefully, I would have arrived on time. I might have met new classmates if I had attended. Without this experience, I might not have changed my habits. Now I check my calendar every evening and make a list of important appointments.',
'What would you have done differently last week?','Tuần trước bạn muốn làm khác điều gì?',
'If I had planned my work earlier, I would have had more time to practise English.',
'Describe a missed opportunity.','Mô tả một cơ hội đã bỏ lỡ.',
'I once missed a language club meeting. If I had checked the announcement, I would have arrived on time. I could have made new friends. I learnt to check my schedule carefully.'),

'unit-31':g(['Report statements accurately — Tường thuật lời nói.','Adjust time, place and tense where necessary — Đổi thời gian, nơi chốn và thì khi cần.'],[
b('Reported statements — Câu kể tường thuật',`Use say (that) + clause or tell + person + (that) + clause. — Say that / tell someone that.
Sau động từ tường thuật quá khứ, thường lùi thì: present simple → past simple, present continuous → past continuous, present perfect → past perfect, will → would, can → could.
Past simple thường → past perfect khi cần làm rõ thời gian; past perfect giữ nguyên.
Example: “I am tired,” she said. → She said that she was tired.`,`
She said that she ___ tired.|was|were|be|Present be → past be.
“I work here,” he said then. He said he ___ there.|worked|will work|working|Lùi thì hiện tại đơn.
“I have finished,” he said. He said he ___ finished.|had|has|have|Hiện tại hoàn thành → quá khứ hoàn thành.
He ___ me that he was busy.|told|said|spoke|Tell + người.
“I will call,” she said. She said she ___ call.|would|will to|was|Will → would.
“We can help,” they said. They said they ___ help.|could|can to|had|Can → could.`),
b('Reference changes — Đại từ và từ chỉ thời gian/nơi chốn',`Đổi đại từ theo người nói/nghe: “My bag is here,” she said. → She said her bag was there.
Today → that day, yesterday → the day before, tomorrow → the next/following day, now → then, here → there (nếu điểm nhìn thay đổi).
Không cần lùi thì khi nội dung vẫn đúng hoặc báo ngay: The teacher said water boils at standard conditions at 100°C.
Example: “I saw him yesterday,” she said. → She said she had seen him the day before.`,`
“I will come tomorrow,” he said on Monday. He said he would come ___.|the next day|yesterday|that day before|Tomorrow → the next day.
“I lost my bag,” Mai said. Mai said she had lost ___ bag.|her|my|his|My thay theo Mai.
“I'm working here,” he said at the old office. He said he was working ___.|there|tomorrow|those|Here → there khi nơi nói thay đổi.
“We met yesterday,” they said. They said they had met ___.|the day before|the next day|next week|Yesterday → the day before.
The scientist said the Earth ___ round. This is still true.|is|is being become|be|Có thể giữ thì vì sự thật vẫn đúng.
He said he had already finished. Which tense was kept?|Past perfect|Future simple|Present continuous|Past perfect không lùi thêm.`)
],'A conversation with a teacher','Lan asked her teacher about the course. The teacher said that the next lesson would begin on Monday. He told Lan that she had made good progress and said she could join the advanced group later. Lan reported the news to her friend.',
'Lan hỏi giáo viên về khóa học. Giáo viên nói bài tiếp theo sẽ bắt đầu vào thứ Hai. Thầy bảo Lan đã tiến bộ tốt và có thể tham gia nhóm nâng cao sau. Lan kể lại tin cho bạn.',
`When would the next lesson begin?|On Monday|On Friday|Yesterday|Câu hai.
What did the teacher say about Lan?|She had made good progress.|She had failed.|She could not study.|Câu ba.`,
'Report a conversation you had recently.',
'Yesterday, I talked to a friend about our English lessons. She said that she had finished the reading task and was preparing for a speaking test. She told me that grammar had been difficult at first, but she was improving. I said that I would help her practise the next day. We agreed to meet at the library after class.',
'What did your teacher say in your last lesson?','Giáo viên đã nói gì trong bài gần nhất?',
'My teacher said that we should practise every day. She told us that our pronunciation was improving.',
'Describe a conversation you remember.','Mô tả cuộc trò chuyện bạn nhớ.',
'My friend told me that she had found a new course. She said she was enjoying it and would send me the details. I told her that I was interested in joining.'),

'unit-32':g(['Report questions with statement word order — Tường thuật câu hỏi.','Report commands and requests — Tường thuật mệnh lệnh và yêu cầu.'],[
b('Reported Questions — Câu hỏi tường thuật',`Ask + (person) + wh-word + subject + verb. Yes/no questions: ask + if/whether + subject + verb.
Không dùng trật tự câu hỏi trong mệnh đề tường thuật, không thêm do/did. Lùi thì tùy ngữ cảnh.
Example: “Where do you live?” → She asked me where I lived. “Are you ready?” → He asked if I was ready.`,`
“Where do you live?” She asked me where I ___.|lived|did live question|do live|Trật tự khẳng định, lùi thì.
“Are you ready?” He asked ___ I was ready.|if|that does|why did|Yes/no dùng if/whether.
“Did you see it?” She asked whether I ___ it.|had seen|did saw|have see|Quá khứ đơn thường lùi về past perfect.
“How can I help?” He asked how he ___ help.|could|can to|does|Can → could.
“Who is coming?” She asked who ___ coming.|was|did be|were they|Who chủ ngữ, was.
Choose the correct reported question.|She asked where the bus was.|She asked where was the bus.|She asked where did the bus be.|Không đảo chủ ngữ/trợ động từ.`),
b('Orders and requests — Mệnh lệnh và yêu cầu',`Tell/order + person + to V: mệnh lệnh. Ask + person + to V: yêu cầu lịch sự.
Phủ định: tell/ask + person + not to V. Can/could you ... thường tường thuật bằng asked ... to.
Example: “Please close the door.” → She asked me to close the door.
“Don't touch it.” → He told me not to touch it.`,`
“Sit down.” He told us ___ down.|to sit|sit to|sitting|Tell + object + to V.
“Don't be late.” She told me ___ late.|not to be|to not being|don't be|Not to V.
“Please help me.” He asked me ___ him.|to help|helping|help to|Ask + object + to V.
“Could you open the window?” She asked him ___ the window.|to open|opened|open to|Tường thuật yêu cầu.
The teacher ordered the students ___ quietly.|to work|working|work to|Order + object + to V.
“Don't forget your book.” She reminded me ___ my book.|not to forget|to forgetting|don't forget|Remind + object + not to V.`)
],'A library visit','The librarian asked Minh whether he had a library card. Minh asked where he could get one. She told him to fill in a form and asked him not to write in the books. He thanked her and completed the form.',
'Thủ thư hỏi Minh có thẻ thư viện chưa. Minh hỏi có thể lấy thẻ ở đâu. Cô bảo cậu điền mẫu đơn và yêu cầu không viết vào sách. Cậu cảm ơn và hoàn thành mẫu.',
`What did the librarian ask Minh about?|A library card|A bus ticket|A passport|Câu đầu.
What did she tell him to do?|Fill in a form|Buy a book|Leave immediately|Câu ba.`,
'Report instructions or questions from a recent visit.',
'When I visited a language centre, the receptionist asked me whether I had studied English before. I asked her when the evening class began. She told me to complete a registration form and asked me to bring a notebook to the first lesson. She also reminded me not to arrive late. I thanked her and decided to attend the class the following Monday.',
'What did someone ask you to do recently?','Gần đây ai đó yêu cầu bạn làm gì?',
'My friend asked me to help her with a grammar exercise. I asked her which question was difficult.',
'Describe instructions you received when learning something new.','Mô tả hướng dẫn bạn nhận khi học điều mới.',
'My teacher told me to read a short text. She asked me to underline the important words and not to translate every word. Then she asked what I had understood.'),

'unit-34':g(['Identify direct and indirect objects — Nhận diện tân ngữ.','Choose to/for and object order — Chọn to/for đúng.'],[
b('Two objects — Hai tân ngữ',`Direct object (DO): thứ được trao/gửi/nói; indirect object (IO): người nhận/hưởng lợi.
S + V + IO + DO: She gave me a book. S + V + DO + to + IO: She gave a book to me.
Các động từ thường dùng to: give, send, show, lend, offer, tell. For: buy, make, cook, find, get (làm cho ai).
Một số động từ như explain, describe, introduce dùng cấu trúc V + DO + to + person.`,`
She gave ___ a book.|me|I|mine|Me là người nhận (IO).
He sent a letter ___ his sister.|to|for at|with|Send sth to sb.
I bought a present ___ my mother.|for|to|of|Buy sth for sb.
Could you explain the rules ___ me?|to|for at|of|Explain sth to sb.
She made ___ a cake.|us|we|ours|Make + IO + DO.
What is the direct object in “He lent me his pen”?|his pen|me|He|His pen là vật cho mượn.`),
b('Word order and pronouns — Trật tự và đại từ',`Với hai đại từ, dạng DO + to/for + IO thường tự nhiên: Give it to me. (Không dùng *Give me it* trong chuẩn viết phổ thông.)
Nếu chỉ có một tân ngữ, không cần giới từ trừ khi cụm động từ yêu cầu.
Chọn cấu trúc theo động từ: tell me a story / tell a story to me; explain the story to me.
Example: I showed them my photos. → I showed my photos to them.`,`
Give ___ to me, please.|it|I|my|It là DO, me là IO.
He showed his pictures ___ us.|to|for|by|Show sth to sb.
Can you find a seat ___ her?|for|to|from|Find sth for sb.
Which is correct?|She described the room to me.|She described me the room.|She described to me room.|Describe sth to sb.
I told ___ the news.|them|they|their|Tell + người + thông tin.
Please lend the dictionary ___ Nam.|to|with|of|Lend sth to sb.`)
],'A birthday surprise','Lan made her brother a cake and bought a present for him. She sent a message to their friends. Her father showed everyone some old photos. At the end of the evening, Lan gave the remaining cake to a neighbour.',
'Lan làm bánh cho em trai và mua quà cho cậu. Cô gửi tin nhắn cho bạn bè. Bố cô cho mọi người xem ảnh cũ. Cuối buổi tối, Lan mang phần bánh còn lại cho hàng xóm.',
`What did Lan make for her brother?|A cake|A chair|A card only|Câu đầu.
Who received the remaining cake?|A neighbour|A teacher|A doctor|Câu cuối.`,
'Describe something you gave or made for someone.',
'Last weekend, I bought a notebook for my friend because she had started an English course. I wrote her a short message and gave the notebook to her after class. She showed me her study plan and told me about her goals. Later, I sent some useful exercises to her. I enjoyed helping her, and she promised to share her notes with me.',
'Do you often give gifts to friends?','Bạn có thường tặng quà cho bạn bè không?',
'Yes, I sometimes buy small presents for my friends. I also send them useful books or study notes.',
'Describe a gift that someone gave you.','Mô tả món quà ai đó tặng bạn.',
'My sister gave me a dictionary when I began learning English. She showed me how to use it. I still use it today because it helps me understand new words.'),

'unit-35':g(['Express wishes about the present and past — Nói điều ước hiện tại/quá khứ.','Use wish + would and distinguish hope — Phân biệt wish, hope.'],[
b('Wish + past simple/could — Điều ước hiện tại',`Wish + subject + past simple: muốn hiện tại khác đi. Wish + could + V: ước có khả năng.
Example: I wish I had more time. — Tôi ước có nhiều thời gian hơn (hiện tại không có).
I wish I could speak English fluently. — Tôi ước có thể nói trôi chảy.
Were thường dùng với I/he/she/it trong giả định trang trọng. Hope + hiện tại/tương lai chỉ điều vẫn có khả năng xảy ra.`,`
I wish I ___ more free time now.|had|have|will have|Wish + past simple cho hiện tại trái thực tế.
She wishes she ___ swim.|could|can to|will|Wish + could.
I wish I ___ taller.|were|am|will be|Điều ước hiện tại.
He wishes his room ___ bigger.|were|is now|will become|Giả định hiện tại.
I hope you ___ better tomorrow.|feel|felt yesterday|had felt|Hope chỉ điều có thể xảy ra.
We wish we ___ nearer the city.|lived|live now|living|Wish + past simple.`),
b('Wish + past perfect / would — Hối tiếc, mong thay đổi',`Wish + had + V3: hối tiếc quá khứ. I wish I had studied harder.
Wish + would + V: mong người khác/tình huống thay đổi, thường là điều gây khó chịu: I wish you would stop interrupting.
Không dùng wish + would cho khả năng bản thân đơn thuần; dùng wish + could.
Example: I wish it would stop raining. — Tôi ước trời ngừng mưa.`,`
I missed the bus. I wish I ___ earlier.|had left|leave|would leaving|Hối tiếc quá khứ.
I wish you ___ stop making noise.|would|will|had to now|Mong người khác thay đổi.
She wishes she had ___ the ticket.|bought|buy|buying|Had + V3.
I wish it ___ stop raining.|would|will to|had stopped tomorrow|Mong tình huống thay đổi.
He regrets the comment. He wishes he ___ said it.|hadn't|hasn't|won't|Hối tiếc việc đã làm.
I cannot speak Japanese. I wish I ___ speak it.|could|would to|had|Wish could chỉ khả năng.`)
],'A quiet study space','Hoa wishes her room were quieter. Her neighbours often make noise, and she wishes they would turn their music down. She also wishes she had bought a desk lamp earlier. She hopes she will find a better place to study next month.',
'Hoa ước phòng mình yên tĩnh hơn. Hàng xóm thường ồn và cô muốn họ vặn nhạc nhỏ. Cô cũng tiếc đã không mua đèn bàn sớm hơn. Cô hy vọng tháng tới tìm được nơi học tốt hơn.',
`What does Hoa wish her neighbours would do?|Turn their music down|Buy a new house|Visit her|Câu hai.
What does Hoa hope to find?|A better place to study|A car|A new phone|Câu cuối.`,
'Write about three things you wish were different.',
'I wish I had more time to study English because my schedule is quite busy. I also wish I could speak more confidently in front of other people. Last month, I missed a useful workshop, and I wish I had checked the programme earlier. Sometimes there is too much noise at home, so I wish it would become quieter. I hope my study routine improves soon.',
'What skill do you wish you had?','Bạn ước mình có kỹ năng gì?',
'I wish I could speak English fluently. I would like to talk to people from many countries.',
'Describe something you wish had happened differently.','Mô tả việc bạn ước đã xảy ra khác đi.',
'I wish I had started learning English earlier. I also wish I had practised speaking more often. Now I hope to spend more time on both vocabulary and pronunciation.'),

'unit-37':g(['Choose gerund or infinitive after verbs — Chọn V-ing/to V.','Recognise meaning changes — Nhận diện khác biệt nghĩa.'],[
b('Verb + -ing / to infinitive — Các mẫu cơ bản',`Enjoy, avoid, finish, suggest, mind, keep + V-ing. Decide, hope, want, plan, promise, agree + to V.
Sau giới từ dùng V-ing: interested in learning. Động từ khuyết thiếu + V nguyên mẫu không to.
To V chỉ mục đích: I went to the shop to buy milk. Help có thể dùng V/to V.
Example: I enjoy reading. I decided to join a club. — Tôi thích đọc sách. Tôi quyết định tham gia câu lạc bộ.`,`
I enjoy ___ books.|reading|to reading|read|Enjoy + V-ing.
She decided ___ English.|to learn|learning to|learn to|Decide + to V.
They avoided ___ the question.|answering|to answering|answer|Avoid + V-ing.
He hopes ___ a new job.|to find|finding|find|Hope + to V.
We went to the library ___ study.|to|for study to|at|To V chỉ mục đích.
She is interested in ___ design.|learning|to learning|learn|Sau giới từ in dùng V-ing.`),
b('Meaning changes — Stop, remember, try, regret',`Stop doing = dừng việc đang làm; stop to do = dừng việc khác để làm việc này.
Remember doing = nhớ đã làm; remember to do = nhớ phải làm. Forget tương tự.
Try doing = thử một cách; try to do = cố gắng làm. Regret doing = hối tiếc; regret to say/inform = tiếc phải thông báo.
Example: I stopped to drink water (dừng để uống); I stopped playing (ngừng chơi).`,`
He stopped ___ a rest during the walk.|to have|having to|have|Dừng đi bộ để nghỉ.
She stopped ___ computer games at midnight.|playing|to playing|play|Ngừng chơi.
Remember ___ the door before leaving.|to lock|locking yesterday|lock|Nhớ phải khóa.
I remember ___ that film as a child.|watching|to watch tomorrow|watched|Nhớ việc đã xảy ra.
Try ___ the computer if it freezes.|restarting|restart to|restarted|Thử một giải pháp.
I regret ___ those unkind words.|saying|to saying|say|Hối tiếc việc đã nói.`)
],'New habits','Nam enjoys reading after dinner. He decided to join a language club and hopes to improve his speaking. He avoids checking his phone during lessons. Yesterday he stopped studying to make tea, then remembered to send his homework.',
'Nam thích đọc sách sau bữa tối. Cậu quyết định tham gia câu lạc bộ ngoại ngữ và hy vọng cải thiện nói. Cậu tránh xem điện thoại trong buổi học. Hôm qua cậu dừng học để pha trà rồi nhớ gửi bài tập.',
`What does Nam enjoy?|Reading|Driving|Shopping|Câu đầu.
Why did he stop studying yesterday?|To make tea|To play a match|To go to work|Câu cuối.`,
'Describe your learning habits using at least five verb patterns.',
'I enjoy learning English with short videos and flashcards. I decided to practise speaking every evening, and I try to review new words regularly. I avoid checking my phone while I study because it is distracting. I sometimes stop to make tea when I feel tired. I always remember to save my notes. In future, I hope to join a conversation club.',
'What do you enjoy doing in your free time?','Bạn thích làm gì trong thời gian rảnh?',
'I enjoy reading and listening to music. I also plan to learn another language.',
'Describe a habit you decided to change.','Mô tả thói quen bạn quyết định thay đổi.',
'I decided to stop checking my phone while studying. I tried leaving it in another room. Now I enjoy concentrating on my work, and I remember to take regular short breaks.'),

'unit-38':g(['Use both, either and neither — Dùng cả hai, một trong hai, không cái nào.','Use so and nor/neither for agreement — Đồng tình với câu khẳng định/phủ định.'],[
b('Both, either, neither — Chỉ hai đối tượng',`Both + plural noun / both A and B: cả hai. Either + singular noun / either A or B: một trong hai. Neither + singular noun / neither A nor B: không cái nào trong hai.
Both of + plural noun/pronoun; either/neither of + plural noun/pronoun, động từ số ít thường dùng trong văn viết trang trọng.
Example: Both books are useful. Neither answer is correct. — Cả hai sách hữu ích; không đáp án nào đúng.`,`
___ sisters speak English.|Both|Either of the singular|Neither of the singular|Both + plural noun.
You can choose ___ route; both are available.|either|both of|neither|Either + singular.
Neither answer ___ correct.|is|are both|be|Neither + singular.
Both Lan ___ Mai are students.|and|or|nor|Both ... and.
You can take either the bus ___ the train.|or|and|nor|Either ... or.
Neither tea ___ coffee is available.|nor|or|and|Neither ... nor.`),
b('So and neither/nor — Đồng tình',`Khẳng định: So + auxiliary/be/modal + subject. “I like tea.” “So do I.”
Phủ định: Neither/Nor + auxiliary + subject. “I can't swim.” “Neither can I.”
Chọn trợ động từ cùng thì: “She went home.” “So did I.” “They have finished.” “So have we.”
Phân biệt so với so that/so ... that của Unit 25.`,`
“I am tired.” “___ am I.”|So|Neither|Nor|Đồng tình khẳng định.
“I don't like noise.” “Neither ___ I.”|do|am|did yesterday|Dùng do với hiện tại đơn.
“She went home.” “So ___ I.”|did|do|am|Quá khứ đơn.
“He can't swim.” “Nor ___ I.”|can|do|am|Giữ modal can.
“We have finished.” “So ___ they.”|have|do|will|Hiện tại hoàn thành.
“I wasn't there.” “Neither ___ she.”|was|did|does|Be quá khứ.`)
],'Choosing an activity','Both Mai and Lan enjoy learning languages. They can attend either the Monday class or the Friday class. Neither class is very expensive. Mai prefers Friday, and so does Lan. Neither of them wants to travel far after work.',
'Cả Mai và Lan đều thích học ngoại ngữ. Họ có thể dự lớp thứ Hai hoặc thứ Sáu. Cả hai lớp đều không quá đắt. Mai thích thứ Sáu và Lan cũng vậy. Không ai muốn đi xa sau giờ làm.',
`Which day do both prefer?|Friday|Monday|Sunday|Câu bốn.
Do either of them want a long journey?|No|Yes, both do|Only Lan does|Câu cuối.`,
'Compare your preferences with those of a friend.',
'Both my friend and I enjoy studying English. I prefer short lessons, and so does she. Neither of us likes noisy study spaces. We can meet either at the library or at my home, depending on the day. She does not enjoy studying late, and neither do I. Both places are convenient, so we usually choose the library during the week.',
'Do you and your friends have similar hobbies?','Bạn và bạn bè có sở thích giống nhau không?',
'Yes. Both my friend and I enjoy reading. She likes music, and so do I.',
'Describe a choice you and a friend made together.','Mô tả lựa chọn bạn và một người bạn cùng thực hiện.',
'We had two classes to choose from. Both were interesting, but neither fitted our morning routine. We agreed to take either the Tuesday or Friday evening class. I preferred Friday, and so did my friend.'),

'unit-40':g(['Connect ideas by reason, contrast and result — Kết nối ý.','Use purpose, time and addition linkers — Mục đích, thời gian, bổ sung.'],[
b('Reason, contrast and result — Nguyên nhân, tương phản, kết quả',`Because + clause; because of + noun/V-ing. Although/even though + clause; despite/in spite of + noun/V-ing.
But nối tương phản; however đứng như trạng từ liên kết, thường ngăn bằng dấu câu. So nối kết quả; therefore là từ nối kết quả trang trọng hơn.
Example: Although it rained, we went out. Despite the rain, we went out. — Dù mưa, chúng tôi vẫn ra ngoài.
Không dùng although ... but trong cùng mẫu câu chuẩn.`,`
We stayed inside ___ it was raining.|because|because of|despite of|Because + mệnh đề.
The game was cancelled ___ the rain.|because of|because|although|Because of + noun.
___ she was tired, she finished the task.|Although|Despite|Because of|Although + clause.
He continued ___ the difficulty.|despite|although|even though|Despite + noun.
It was late, ___ we went home.|so|although|because of|So nối kết quả.
The room was small. ___, it was comfortable.|However|Because of|Although it|However nối hai ý tương phản.`),
b('Purpose, time and addition — Mục đích, thời gian, bổ sung',`To/in order to/so as to + V: mục đích. So that + clause (có thể dùng can/could/will/would).
When, while, before, after, as soon as, until chỉ thời gian; while nhấn mạnh hai hành động song song hoặc tương phản.
And/in addition/also thêm thông tin; or đưa lựa chọn. Chọn dấu câu phù hợp.
Example: I left early so that I could catch the bus. — Tôi đi sớm để bắt xe.`,`
I went to the library ___ borrow a book.|to|so that to|because of|To + V chỉ mục đích.
She spoke clearly ___ we could understand.|so that|in order to|despite|So that + clause.
Wait here ___ I return.|until|therefore|because of|Until chỉ kéo dài tới mốc.
He listened to music ___ he was cooking.|while|in spite of|therefore|While + clause diễn ra song song.
We can study online ___ in a classroom.|or|because of|although of|Or đưa lựa chọn.
I learnt vocabulary. ___, I practised speaking.|In addition|Despite|Although of|In addition thêm thông tin.`)
],'A flexible lesson','Although the weather was bad, Lan went to the library because she needed a quiet place. She took a notebook so that she could record new words. While she was reading, her friend arrived. They finished the work together; therefore, they had time for a short break.',
'Dù thời tiết xấu, Lan đi thư viện vì cần nơi yên tĩnh. Cô mang sổ để ghi từ mới. Khi cô đang đọc, bạn đến. Họ hoàn thành việc cùng nhau, vì vậy có thời gian nghỉ ngắn.',
`Why did Lan go to the library?|She needed a quiet place.|She wanted to buy clothes.|She missed a bus.|Câu đầu.
Why did she take a notebook?|To record new words|To draw a map only|To give it away|Câu hai.`,
'Write about a time you solved a difficulty using linking words.',
'Although I had a busy week, I wanted to finish my English lesson. I made a clear plan because I needed to organise my time. I studied for short periods so that I could concentrate better. While I was reading, I wrote down unfamiliar words. Some questions were difficult; however, I did not give up. Therefore, I completed my work before the weekend.',
'Why do you study English?','Tại sao bạn học tiếng Anh?',
'I study English because it helps me communicate with other people. In addition, it is useful for my career.',
'Describe a challenge and how you dealt with it.','Mô tả thử thách và cách bạn giải quyết.',
'Although my project was difficult, I kept working. I asked a friend for advice so that I could understand the problem. We discussed several solutions; therefore, I finished it on time.'),

'unit-41':g(['Use have/get something done — Dùng cấu trúc sai khiến.','Distinguish make, let, have and get — Phân biệt các động từ sai khiến.'],[
b('Have/get something done — Nhờ người khác làm',`Have/get + object + V3: sắp xếp để người khác làm việc cho mình: I had my hair cut. — Tôi đi cắt tóc.
Thì thể hiện ở have/get: have, had, will have, am having, have had.
Cấu trúc cũng có thể nói việc bất ngờ xảy đến: She had her bag stolen. Không có ý cô thuê người lấy túi.
Example: We are having our house painted. — Chúng tôi đang thuê người sơn nhà.`,`
I had my car ___ yesterday.|repaired|repair|repairing|Have + object + V3.
She is getting her hair ___.|cut|cutting|to cut|Get + object + V3.
We will have the windows ___.|cleaned|clean|to clean|Tương lai: will have + object + V3.
He ___ his laptop fixed last week.|had|has now|will have|Quá khứ dùng had.
I want to get this photo ___.|printed|print|printing|Get + object + V3.
They are ___ the roof checked.|having|have|had|Are having + object + V3.`),
b('Make, let, have, get — Sai khiến chủ động',`Make + person + V: bắt/khiến ai làm. Bị động: be made + to V.
Let + person + V: cho phép. Have + person + V: giao/nhờ người làm. Get + person + to V: thuyết phục/thu xếp.
Help + person + V/to V đều được. Example: I got my brother to help me. — Tôi nhờ em trai giúp.
Phân biệt have the car repaired (nhờ sửa) với have a mechanic repair the car (nhờ thợ sửa).`,`
The teacher made us ___ the exercise again.|do|to do|doing|Make + person + bare infinitive.
My parents let me ___ out.|go|to go|going|Let + person + V.
I got a friend ___ the computer.|to check|check to|checking|Get + person + to V.
We had a technician ___ the printer.|repair|to repair|repaired|Have + person + V.
He was made ___ the room.|to clean|clean|cleaned|Bị động be made + to V.
She let her brother ___ her phone.|use|to use|using|Let + V nguyên mẫu.`)
],'Getting things fixed','Hoa had her laptop repaired last week. She got a technician to check the battery and had the software updated. Her friend helped her save the files before the repair. The technician let her test the laptop afterwards.',
'Hoa đem máy tính đi sửa tuần trước. Cô nhờ kỹ thuật viên kiểm tra pin và cập nhật phần mềm. Bạn giúp cô lưu file trước khi sửa. Kỹ thuật viên cho cô thử máy sau đó.',
`What did Hoa have repaired?|Her laptop|Her bicycle|Her phone|Câu đầu.
What did the technician let her do?|Test the laptop|Leave without it|Remove the battery herself|Câu cuối.`,
'Describe a service you arranged recently.',
'Last week, I had my laptop repaired because it was not working properly. I got a technician to check several parts and had the software updated. Before visiting the shop, I asked a friend to help me save my files. The technician let me test the computer after the repair. I was pleased with the result because I could continue my work.',
'When do you usually get something repaired?','Bạn thường đem đồ đi sửa khi nào?',
'I get my laptop repaired when I cannot fix a problem myself. I also have important documents printed at a shop.',
'Describe a service you used and why.','Mô tả dịch vụ bạn từng sử dụng và lý do.',
'I had my bicycle repaired when the brakes stopped working properly. I got a mechanic to examine it and had a part replaced. After that, the mechanic let me test it. The service was useful.')
};
