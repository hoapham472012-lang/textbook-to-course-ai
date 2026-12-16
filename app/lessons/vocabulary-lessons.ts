import { vocabularyLesson, tfng } from './lesson-builders';
import type { Lesson } from '../learning-data';

function v(topic:string,words:string,phrasal:string,prepositions:string,formation:string,patterns:string,
  title:string,english:string,vietnamese:string,reading:string,writingPrompt:string,writingModel:string,
  speakingPrompt:string,speakingTranslation:string,speakingModel:string,
  part2Prompt:string,part2Translation:string,part2Model:string):Lesson {
  return vocabularyLesson({topic,words,phrasal,prepositions,formation,patterns,skills:{
    title,english,vietnamese,readingQuestions:tfng(reading),writingPrompt,writingModel,
    speakingPrompt,speakingTranslation,speakingModel,part2Prompt,part2Translation,part2Model
  }});
}
export const vocabularyLessons:Record<string,Lesson>={
'unit-06':v('Learning and doing',`
achieve|əˈtʃiːv|đạt được|I want to achieve my goal.|Tôi muốn đạt mục tiêu.
brain|breɪn|bộ não|The brain processes information.|Bộ não xử lý thông tin.
clever|ˈklevə|thông minh, khéo léo|That is a clever idea.|Đó là một ý tưởng thông minh.
concentrate|ˈkɒnsəntreɪt|tập trung|I concentrate better in a quiet room.|Tôi tập trung hơn trong phòng yên tĩnh.
consider|kənˈsɪdə|cân nhắc|Consider all the options.|Hãy cân nhắc mọi lựa chọn.
course|kɔːs|khóa học|She joined an online course.|Cô tham gia khóa học trực tuyến.
degree|dɪˈɡriː|bằng đại học|He has a degree in engineering.|Anh có bằng kỹ thuật.
experience|ɪkˈspɪəriəns|kinh nghiệm|She has teaching experience.|Cô có kinh nghiệm giảng dạy.
expert|ˈekspɜːt|chuyên gia|Ask an expert for advice.|Hãy hỏi ý kiến chuyên gia.
fail|feɪl|trượt, thất bại|Do not be afraid to fail.|Đừng sợ thất bại.
guess|ɡes|đoán|Can you guess the answer?|Bạn đoán được đáp án không?
hesitate|ˈhezɪteɪt|do dự|Do not hesitate to ask.|Đừng ngại hỏi.
instruction|ɪnˈstrʌkʃən|hướng dẫn|Read each instruction carefully.|Đọc kỹ từng hướng dẫn.
make progress|meɪk ˈprəʊɡres|tiến bộ|We make progress every week.|Chúng tôi tiến bộ mỗi tuần.
make sure|meɪk ʃʊə|đảm bảo|Make sure you save the file.|Hãy đảm bảo lưu file.
mark|mɑːk|điểm, chấm điểm|She got a high mark.|Cô đạt điểm cao.
mental|ˈmentəl|thuộc trí óc|Chess requires mental effort.|Cờ vua đòi hỏi nỗ lực trí óc.
pass|pɑːs|vượt qua kỳ thi|I hope to pass the exam.|Tôi hy vọng đỗ kỳ thi.
qualification|ˌkwɒlɪfɪˈkeɪʃən|bằng cấp, chứng chỉ|The job requires a qualification.|Công việc yêu cầu chứng chỉ.
remind|rɪˈmaɪnd|nhắc nhở|Remind me to revise.|Nhắc tôi ôn bài.
report|rɪˈpɔːt|báo cáo|I wrote a short report.|Tôi viết báo cáo ngắn.
revise|rɪˈvaɪz|ôn tập|We revise before tests.|Chúng tôi ôn trước bài kiểm tra.
search|sɜːtʃ|tìm kiếm|Search for the information online.|Tìm thông tin trực tuyến.
skill|skɪl|kỹ năng|Writing is an important skill.|Viết là kỹ năng quan trọng.
smart|smɑːt|nhanh trí|She is a smart student.|Cô là học sinh nhanh trí.
subject|ˈsʌbdʒɪkt|môn học|English is my favourite subject.|Tiếng Anh là môn tôi thích.
take an exam|teɪk ən ɪɡˈzæm|dự thi|I will take an exam in June.|Tôi sẽ thi vào tháng Sáu.
talented|ˈtæləntɪd|có tài năng|He is a talented musician.|Anh là nhạc sĩ tài năng.
term|tɜːm|học kỳ|The new term begins on Monday.|Học kỳ mới bắt đầu thứ Hai.
wonder|ˈwʌndə|tự hỏi|I wonder why it works.|Tôi tự hỏi vì sao nó hoạt động.`,`
cross out|gạch bỏ|Please ___ the incorrect answer.
look up|tra cứu|You can ___ a word in a dictionary.
point out|chỉ ra|The teacher will ___ the main mistake.
read out|đọc thành tiếng|Please ___ the sentence so everyone can hear.
rip up|xé vụn|Do not ___ that important letter.
rub out|tẩy xóa|Use an eraser to ___ the pencil mark.
turn over|lật sang mặt khác|___ the page to see the next exercise.
write down|ghi lại|___ the date in your notebook.`,`
by heart|thuộc lòng|She knows the poem ___.
for instance|chẳng hạn|Try a new method, ___, flashcards.
in conclusion|tóm lại|___, regular practice matters.
in fact|thực ra|It looks hard, but ___ it is simple.
in favour of|ủng hộ|Most students are ___ the new plan.
in general|nói chung|___, beginners need clear examples.`,`
begin|beginner|người mới bắt đầu|This course is suitable for a ___.
brave|bravery|lòng dũng cảm|They admired her ___ during the emergency.
correct|correction|sự sửa lỗi|Make a ___ to the wrong sentence.
divide|division|phép chia, sự phân chia|We learnt multiplication and ___.
educate|education|giáo dục|Everyone deserves a good ___.
instruct|instructor|người hướng dẫn|The driving ___ gave clear advice.
memory|memorise|ghi nhớ|Try to ___ these expressions.
refer|reference|sự tham khảo|Keep this book for future ___.
silent|silence|sự im lặng|There was complete ___ in the room.
simple|simplify|đơn giản hóa|Please ___ this explanation.`,`
capable of|có khả năng|She is capable ___ solving it.|of
talented at|có tài về|He is talented ___ drawing.|at
cheat in|gian lận trong|Never cheat ___ an exam.|in
confuse sth with|nhầm với|Do not confuse this word ___ another.|with
continue with|tiếp tục với|Let's continue ___ the next lesson.|with
cope with|đối phó với|She can cope ___ the pressure.|with
help sb with|giúp ai về|He helped me ___ my homework.|with
know about|biết về|What do you know ___ the course?|about
learn about|tìm hiểu về|We learn ___ science at school.|about
succeed in|thành công trong|She succeeded ___ passing the exam.|in
an opinion about|ý kiến về|What is your opinion ___ this subject?|about
a question about|câu hỏi về|I have a question ___ the lesson.|about`,
'A better way to study','At the beginning of the term, Mai found English difficult. She decided to join a course and improve her study skills. Her instructor told her to concentrate on short tasks, write down new words and look up unfamiliar expressions. Mai revises every evening and has made progress. She has not taken her exam yet, but she feels more confident.','Đầu học kỳ, Mai thấy tiếng Anh khó. Cô quyết định tham gia khóa học và cải thiện kỹ năng học. Người hướng dẫn bảo cô tập trung vào nhiệm vụ ngắn, ghi từ mới và tra cụm lạ. Mai ôn mỗi tối và đã tiến bộ. Cô chưa dự thi nhưng tự tin hơn.',
`
Mai found English difficult at first.|True|Câu đầu nêu rõ.
Mai joined a course.|True|Câu hai.
Her instructor advised her to ignore unfamiliar words.|False|Cô được khuyên tra cứu từ lạ.
Mai revises every morning.|False|Đoạn văn nói every evening.
She has made progress.|True|Câu bốn.
Her exam will take place in July.|Not Given|Không nêu ngày thi.`,
'Describe how you improve your English skills.','I have been trying to improve my English since the beginning of this term. I concentrate on short lessons and write down useful expressions in a notebook. When I hesitate, I look up the word in a dictionary instead of guessing. I revise every evening to make progress. My goal is to pass an exam and gain a useful qualification. I believe regular practice is important.',
'How do you learn new vocabulary?','Bạn học từ mới thế nào?','I use flashcards, write down examples and revise them regularly. I look up words if I am not sure about their meanings.',
'Describe a course you found useful.','Mô tả khóa học bạn thấy hữu ích.','I joined an online English course last term. The instructor gave clear instructions and useful examples. I learnt to concentrate on short tasks and practise every day. After a few weeks, I made progress and felt more confident.'),

'unit-09':v('Coming and going',`
abroad|əˈbrɔːd|ở nước ngoài|She studies abroad.|Cô học ở nước ngoài.
accommodation|əˌkɒməˈdeɪʃən|chỗ ở|We booked cheap accommodation.|Chúng tôi đặt chỗ ở giá rẻ.
book|bʊk|đặt trước|Book a ticket early.|Hãy đặt vé sớm.
break|breɪk|kỳ nghỉ ngắn|We need a short break.|Chúng tôi cần kỳ nghỉ ngắn.
cancel|ˈkænsəl|hủy bỏ|They cancelled the trip.|Họ hủy chuyến đi.
catch|kætʃ|bắt kịp phương tiện|I must catch the bus.|Tôi phải bắt xe buýt.
coach|kəʊtʃ|xe khách đường dài|We travelled by coach.|Chúng tôi đi bằng xe khách.
convenient|kənˈviːniənt|thuận tiện|The station is convenient.|Nhà ga rất thuận tiện.
crash|kræʃ|vụ va chạm|The crash caused a delay.|Vụ va chạm gây chậm trễ.
crowded|ˈkraʊdɪd|đông đúc|The train was crowded.|Tàu rất đông.
cruise|kruːz|chuyến du ngoạn bằng tàu|They went on a cruise.|Họ đi du ngoạn bằng tàu.
delay|dɪˈleɪ|sự chậm trễ|There was a long delay.|Có sự chậm trễ dài.
destination|ˌdestɪˈneɪʃən|điểm đến|Hue is our destination.|Huế là điểm đến.
ferry|ˈferi|phà|The ferry crosses the river.|Phà qua sông.
flight|flaɪt|chuyến bay|Our flight leaves at eight.|Chuyến bay khởi hành lúc tám.
foreign|ˈfɒrən|thuộc nước ngoài|She speaks a foreign language.|Cô nói ngoại ngữ.
harbour|ˈhɑːbə|bến cảng|Boats fill the harbour.|Thuyền đầy bến cảng.
journey|ˈdʒɜːni|hành trình|The journey took two hours.|Hành trình mất hai giờ.
luggage|ˈlʌɡɪdʒ|hành lý|My luggage was heavy.|Hành lý của tôi nặng.
nearby|ˌnɪəˈbaɪ|gần đó|There is a café nearby.|Có quán cà phê gần đó.
pack|pæk|đóng gói|I need to pack my bag.|Tôi cần xếp đồ vào túi.
passport|ˈpɑːspɔːt|hộ chiếu|Keep your passport safe.|Giữ hộ chiếu cẩn thận.
platform|ˈplætfɔːm|sân ga|Wait on platform two.|Đợi ở sân ga số hai.
public transport|ˌpʌblɪk ˈtrænspɔːt|giao thông công cộng|I use public transport daily.|Tôi dùng giao thông công cộng mỗi ngày.
reach|riːtʃ|đến được|We reached the hotel at noon.|Chúng tôi đến khách sạn lúc trưa.
resort|rɪˈzɔːt|khu nghỉ dưỡng|They stayed at a seaside resort.|Họ ở khu nghỉ dưỡng ven biển.
souvenir|ˌsuːvəˈnɪə|quà lưu niệm|I bought a souvenir.|Tôi mua quà lưu niệm.
traffic|ˈtræfɪk|giao thông|There was heavy traffic.|Giao thông rất đông.
trip|trɪp|chuyến đi|We planned a day trip.|Chúng tôi lên kế hoạch chuyến đi trong ngày.
vehicle|ˈviːɪkəl|phương tiện|That vehicle is electric.|Phương tiện đó chạy điện.`,`
get into|lên xe hơi|Please ___ the car.
get off|xuống xe buýt/tàu|We need to ___ the train at the next stop.
get on|lên xe buýt/tàu|Wait for the people to leave before you ___ the bus.
get out of|ra khỏi xe/phòng|Please ___ the car carefully.
go away|đi xa|We plan to ___ for the weekend.
go back|quay lại|I want to ___ to my hometown.
set off|khởi hành|We will ___ early tomorrow.
take off|cất cánh|The plane will ___ at nine.`,`
on board|trên tàu, máy bay|Once everyone is ___, the plane can leave.
on foot|đi bộ|We explored the city ___.
on holiday|đi nghỉ|They are ___ in Spain.
on schedule|đúng lịch trình|The train arrived ___.
by air|bằng đường hàng không|We sent the parcel ___.
on the coast|ở ven biển|They live in a town ___.`,`
attract|attraction|điểm thu hút|The museum is a popular tourist ___.
back|backwards|về phía sau|He took a step ___.
choose|choice|sự lựa chọn|We made a difficult ___.
comfort|comfortable|thoải mái|The seats were very ___.
depart|departure|sự khởi hành|Check the ___ time.
direct|direction|hướng|Which ___ should we go in?
drive|driver|tài xế|The bus ___ was helpful.
fly|flight|chuyến bay|Our ___ was delayed.
travel|traveller|người du lịch|The experienced ___ packed lightly.
visit|visitor|khách tham quan|Each ___ receives a map.`,`
close to|gần|The hotel is close ___ the station.|to
famous for|nổi tiếng vì|Hue is famous ___ its history.|for
far from|xa|The airport is far ___ the centre.|from
late for|muộn|Do not be late ___ the flight.|for
suitable for|phù hợp với|This coach is suitable ___ long journeys.|for
arrive at|đến địa điểm cụ thể|We arrived ___ the station at noon.|at
ask about|hỏi về|I asked ___ the timetable.|about
ask for|yêu cầu|We asked ___ directions.|for
look at|nhìn|Look ___ the map.|at
prepare for|chuẩn bị cho|We prepared ___ the trip.|for
provide sb with|cung cấp|The hotel provided us ___ towels.|with
wait for|chờ|Wait ___ the ferry.|for`,
'A trip to the coast','Lan booked accommodation near a harbour for a weekend trip. She set off early and caught a coach to the coast. Heavy traffic caused a delay, but she reached the resort before noon. She explored the town on foot and bought a souvenir. On Sunday she took a ferry to a nearby island.','Lan đặt chỗ ở gần cảng cho chuyến cuối tuần. Cô khởi hành sớm và bắt xe khách đến bờ biển. Giao thông đông gây chậm trễ, nhưng cô đến khu nghỉ trước trưa. Cô đi bộ khám phá phố và mua quà lưu niệm. Chủ nhật cô đi phà đến đảo gần đó.',
`
Lan stayed near a harbour.|True|Câu đầu.
She travelled to the coast by coach.|True|Câu hai.
She reached the resort after midnight.|False|Cô đến trước trưa.
She explored the town by taxi.|False|Cô đi bộ.
She took a ferry on Sunday.|True|Câu cuối.
The accommodation had a swimming pool.|Not Given|Không nêu tiện nghi.`,
'Describe a trip you enjoyed.','Last summer, I went on a short trip to a coastal town. I booked accommodation near the harbour and set off early by coach. Although there was a delay because of traffic, we reached our destination before lunch. I explored the streets on foot, took photos and bought a souvenir. The journey home was comfortable. I would like to visit the town again.',
'Do you prefer travelling by train or coach?','Bạn thích đi tàu hay xe khách?','I prefer the train because it is convenient and I can read during the journey.',
'Describe a memorable journey.','Mô tả một hành trình đáng nhớ.','I travelled to a nearby island with my friends. We took a ferry from the harbour and explored the island on foot. The trip was relaxing, and I bought a souvenir for my family.'),

'unit-12':v('Friends and relations',`
apologise|əˈpɒlədʒaɪz|xin lỗi|I must apologise to her.|Tôi phải xin lỗi cô.
boyfriend|ˈbɔɪfrend|bạn trai|Her boyfriend is kind.|Bạn trai cô tốt bụng.
close|kləʊs|thân thiết|We are close friends.|Chúng tôi là bạn thân.
confident|ˈkɒnfɪdənt|tự tin|She feels confident now.|Cô cảm thấy tự tin.
cool|kuːl|bình tĩnh|Stay cool in a discussion.|Hãy bình tĩnh khi thảo luận.
couple|ˈkʌpəl|cặp đôi|The couple live nearby.|Cặp đôi sống gần đây.
decorate|ˈdekəreɪt|trang trí|Let's decorate the room.|Hãy trang trí phòng.
defend|dɪˈfend|bảo vệ|He defended his friend.|Anh bảo vệ bạn mình.
divorced|dɪˈvɔːst|đã ly hôn|Her parents are divorced.|Bố mẹ cô đã ly hôn.
flat|flæt|căn hộ|They rent a small flat.|Họ thuê căn hộ nhỏ.
generous|ˈdʒenərəs|hào phóng|She is generous with her time.|Cô hào phóng dành thời gian.
girlfriend|ˈɡɜːlfrend|bạn gái|He introduced his girlfriend.|Anh giới thiệu bạn gái.
grateful|ˈɡreɪtfəl|biết ơn|I am grateful for your help.|Tôi biết ơn sự giúp đỡ.
guest|ɡest|khách|We welcomed our guest.|Chúng tôi đón khách.
independent|ˌɪndɪˈpendənt|độc lập|She became independent.|Cô trở nên độc lập.
introduce|ˌɪntrəˈdjuːs|giới thiệu|Let me introduce my friend.|Để tôi giới thiệu bạn.
loving|ˈlʌvɪŋ|đầy yêu thương|He has a loving family.|Anh có gia đình yêu thương.
loyal|ˈlɔɪəl|trung thành|A loyal friend keeps promises.|Bạn trung thành giữ lời.
mood|muːd|tâm trạng|She is in a good mood.|Cô có tâm trạng tốt.
neighbourhood|ˈneɪbəhʊd|khu dân cư|Our neighbourhood is quiet.|Khu dân cư chúng tôi yên tĩnh.
ordinary|ˈɔːdənəri|bình thường|It was an ordinary day.|Đó là ngày bình thường.
patient|ˈpeɪʃənt|kiên nhẫn|Be patient with children.|Hãy kiên nhẫn với trẻ em.
private|ˈpraɪvət|riêng tư|This is a private conversation.|Đây là cuộc trò chuyện riêng.
recognise|ˈrekəɡnaɪz|nhận ra|I recognised her voice.|Tôi nhận ra giọng cô.
relation|rɪˈleɪʃən|họ hàng|He is a distant relation.|Anh là họ hàng xa.
rent|rent|thuê, tiền thuê|They rent a flat.|Họ thuê căn hộ.
respect|rɪˈspekt|tôn trọng|We respect each other's ideas.|Chúng tôi tôn trọng ý kiến nhau.
single|ˈsɪŋɡəl|độc thân|She is single.|Cô độc thân.
stranger|ˈstreɪndʒə|người lạ|A stranger asked for directions.|Một người lạ hỏi đường.
trust|trʌst|tin tưởng|I trust my closest friend.|Tôi tin bạn thân nhất.`,`
bring up|nuôi dưỡng|It is not easy to ___ children.
fall out with|cãi nhau, mất hòa khí|I do not want to ___ my friend.
get on with|hòa thuận với|I ___ my classmates very well.
go out with|hẹn hò với|She used to ___ Tom.
grow up|lớn lên|Children ___ quickly.
let down|làm thất vọng|Do not ___ the people who trust you.
look after|chăm sóc|Can you ___ the children tonight?
split up|chia tay|The couple decided to ___ after many arguments.`,`
by yourself|một mình|Did you complete it ___?
in common with|có điểm chung với|I have a lot ___ my sister.
in contact with|giữ liên lạc với|I am still ___ old classmates.
in love with|yêu|He is ___ his girlfriend.
on purpose|cố ý|She did not break it ___.
on your own|tự mình|Can you manage ___?`,`
able|ability|khả năng|She has the ___ to listen well.
admire|admiration|sự ngưỡng mộ|I felt great ___ for her kindness.
care|careful|cẩn thận|Be ___ with your friend's belongings.
confident|confidence|sự tự tin|He gained ___ through practice.
forgive|forgiveness|sự tha thứ|He asked for ___.
honest|honesty|sự trung thực|___ is important in a friendship.
introduce|introduction|sự giới thiệu|Thank you for the ___.
lie|liar|người nói dối|A person who often tells lies is a ___.
person|personality|tính cách|She has a warm ___.
relate|relationship|mối quan hệ|They have a good ___.`,`
fond of|thích|She is fond ___ her grandparents.|of
jealous of|ghen tị|He is jealous ___ his brother.|of
kind to|tử tế với|Be kind ___ your neighbours.|to
married to|kết hôn với|She is married ___ Alex.|to
proud of|tự hào về|I am proud ___ my friend.|of
admire sb for|ngưỡng mộ vì|I admire her ___ her honesty.|for
apologise for|xin lỗi vì|He apologised ___ being late.|for
argue about|tranh cãi về|They argued ___ money.|about
care about|quan tâm|I care ___ my friends.|about
chat about|trò chuyện về|We chatted ___ our plans.|about
an argument about|cuộc tranh cãi về|They had an argument ___ the flat.|about
a relationship with|mối quan hệ với|She has a good relationship ___ her sister.|with`,
'A loyal friend','Minh and Hoa have been close friends since school. They have a lot in common and respect each other. Last week Minh forgot an important meeting, and Hoa was upset. He apologised and explained the mistake. Hoa forgave him because she trusts him. They still meet every Friday and help each other with their studies.','Minh và Hoa là bạn thân từ thời đi học. Họ có nhiều điểm chung và tôn trọng nhau. Tuần trước Minh quên cuộc hẹn quan trọng khiến Hoa buồn. Cậu xin lỗi và giải thích lỗi. Hoa tha thứ vì tin cậu. Họ vẫn gặp mỗi thứ Sáu và giúp nhau học.',
`
They met at school.|True|Câu đầu.
They respect each other.|True|Câu hai.
Minh forgot a meeting.|True|Câu ba.
Hoa refused to forgive him.|False|Cô đã tha thứ.
They meet every Monday.|False|Họ gặp thứ Sáu.
They live in the same neighbourhood.|Not Given|Không nêu nơi ở.`,
'Describe what makes a good friend.','A good friend is someone who is loyal, patient and honest. My closest friend listens to me when I have a problem, and I try to do the same for her. We have several interests in common and respect our differences. When we argue, we apologise and talk about the situation. I am grateful for our friendship because we can trust and support each other.',
'What qualities do you admire in a friend?','Bạn ngưỡng mộ phẩm chất gì ở bạn bè?','I admire honesty and patience. A close friend should listen carefully and keep promises.',
'Describe a close friend.','Mô tả một người bạn thân.','My close friend is generous and patient. We met at school and have many interests in common. We often study together. I trust her because she keeps her promises.'),

'unit-15':v('Buying and selling',`
advertisement|ədˈvɜːtɪsmənt|quảng cáo|I saw an advertisement online.|Tôi thấy quảng cáo trên mạng.
afford|əˈfɔːd|có đủ tiền|I cannot afford that laptop.|Tôi không đủ tiền mua máy đó.
bargain|ˈbɑːɡɪn|món hời|This coat is a bargain.|Áo khoác này là món hời.
brand|brænd|thương hiệu|Which brand do you prefer?|Bạn thích thương hiệu nào?
catalogue|ˈkætəlɒɡ|danh mục sản phẩm|Look through the catalogue.|Hãy xem danh mục.
change|tʃeɪndʒ|tiền thối lại|Here is your change.|Đây là tiền thối lại.
coin|kɔɪn|đồng xu|I found a coin.|Tôi tìm thấy đồng xu.
cost|kɒst|chi phí, có giá|The bag costs twenty pounds.|Túi có giá hai mươi bảng.
customer|ˈkʌstəmə|khách hàng|The customer asked a question.|Khách hàng hỏi một câu.
debt|det|khoản nợ|They paid their debt.|Họ trả khoản nợ.
demand|dɪˈmɑːnd|đòi hỏi, nhu cầu|Demand for books increased.|Nhu cầu sách tăng.
export|ɪkˈspɔːt|xuất khẩu|They export coffee.|Họ xuất khẩu cà phê.
fee|fiː|lệ phí|The course fee is reasonable.|Học phí hợp lý.
fortune|ˈfɔːtʃən|gia tài|He spent a fortune on art.|Anh tốn cả gia tài cho nghệ thuật.
import|ɪmˈpɔːt|nhập khẩu|The company imports tea.|Công ty nhập khẩu trà.
invest|ɪnˈvest|đầu tư|They invest in new equipment.|Họ đầu tư thiết bị mới.
obtain|əbˈteɪn|đạt được, lấy được|Obtain a receipt after paying.|Hãy lấy hóa đơn sau khi trả tiền.
owe|əʊ|nợ|I owe her ten pounds.|Tôi nợ cô mười bảng.
own|əʊn|sở hữu|They own a small shop.|Họ sở hữu cửa hàng nhỏ.
profit|ˈprɒfɪt|lợi nhuận|The shop made a profit.|Cửa hàng có lợi nhuận.
property|ˈprɒpəti|tài sản|This bag is my property.|Túi này là tài sản của tôi.
purchase|ˈpɜːtʃəs|mua, món đồ mua|Keep the receipt for your purchase.|Hãy giữ hóa đơn món đồ đã mua.
receipt|rɪˈsiːt|hóa đơn/biên lai|Can I have a receipt?|Cho tôi xin hóa đơn.
require|rɪˈkwaɪə|yêu cầu|The order requires payment.|Đơn yêu cầu thanh toán.
sale|seɪl|đợt giảm giá, việc bán|The shop has a summer sale.|Cửa hàng có đợt giảm giá hè.
save|seɪv|tiết kiệm|I save part of my money.|Tôi tiết kiệm một phần tiền.
select|sɪˈlekt|lựa chọn|Select the correct size.|Chọn cỡ đúng.
supply|səˈplaɪ|cung cấp, nguồn cung|They supply local shops.|Họ cung cấp hàng cho cửa hàng địa phương.
variety|vəˈraɪəti|sự đa dạng|There is a variety of products.|Có nhiều loại sản phẩm.
waste|weɪst|lãng phí|Do not waste money.|Đừng lãng phí tiền.`,`
add up|cộng tổng|Can you ___ these prices?
come back|quay lại|I will ___ tomorrow to collect it.
give away|cho miễn phí|They will ___ old books.
hurry up|nhanh lên|___ or the shop will close.
pay back|trả lại tiền|I will ___ the money I borrowed.
save up|dành dụm|She wants to ___ for a laptop.
take back|trả lại hàng|You can ___ the faulty item.
take down|gỡ xuống|Please ___ the sign after the sale.`,`
by credit card|bằng thẻ tín dụng|She paid ___.
for rent|cho thuê|The flat is ___.
for sale|để bán|That painting is ___.
in cash|bằng tiền mặt|He prefers to pay ___.
in debt|mắc nợ|The business is ___.
in good condition|trong tình trạng tốt|The used book is ___.`,`
add|addition|phép cộng|We use ___ to find the total.
afford|affordable|có giá phải chăng|This is an ___ option.
compare|comparison|sự so sánh|Make a ___ of the prices.
decide|decision|quyết định|She made a careful ___.
expense|expensive|đắt|That computer is very ___.
judge|judgement|sự đánh giá|Use your own ___.
serve|service|dịch vụ|The shop provides good ___.
true|truth|sự thật|Tell me the ___.
use|useful|hữu ích|This tool is very ___.
value|valuable|có giá trị|The museum owns a ___ painting.`,`
wrong about|sai về|I was wrong ___ the price.|about
belong to|thuộc về|This bag belongs ___ Mai.|to
borrow from|mượn từ|I borrowed money ___ my brother.|from
buy from|mua từ|We buy fruit ___ a local shop.|from
choose between|chọn giữa|Choose ___ these two brands.|between
compare with|so sánh với|Compare this price ___ the old one.|with
decide on|quyết định chọn|We decided ___ the cheaper option.|on
lend to|cho mượn|She lent her book ___ me.|to
pay for|trả tiền cho|I paid ___ the ticket.|for
spend on|chi tiền vào|She spends money ___ books.|on
an advertisement for|quảng cáo cho|I saw an advertisement ___ a course.|for`,
'A smart purchase','Mai wanted a new laptop, so she compared several brands. One shop advertised a sale, but the laptop was still too expensive for her. She saved up for two months and finally found a bargain. She paid by credit card and kept the receipt. The computer was in good condition.','Mai muốn máy tính mới nên so sánh vài thương hiệu. Một cửa hàng quảng cáo giảm giá nhưng máy vẫn quá đắt với cô. Cô dành dụm hai tháng rồi tìm được món hời. Cô trả bằng thẻ và giữ hóa đơn. Máy trong tình trạng tốt.',
`
Mai compared brands.|True|Câu đầu.
The first sale price was affordable for Mai.|False|Vẫn quá đắt.
She saved up for two months.|True|Câu ba.
She paid in cash.|False|Cô trả bằng thẻ.
She kept the receipt.|True|Câu bốn.
The laptop was blue.|Not Given|Không nêu màu.`,
'Describe how you choose what to buy.','Before I buy something expensive, I compare prices and read information about different brands. I try to choose products that are useful and affordable rather than following every advertisement. If I cannot afford a purchase, I save up for it. I also check that the item is in good condition and keep the receipt. This helps me avoid waste and make better decisions.',
'Do you enjoy shopping?','Bạn có thích mua sắm không?','I enjoy shopping for books. I compare prices first and look for a bargain.',
'Describe a purchase you were happy with.','Mô tả món đồ bạn hài lòng khi mua.','I bought a used laptop after comparing several brands. The price was affordable, and it was in good condition. I kept the receipt. It helps me study and work every day.'),

'unit-18':v('Inventions and discoveries',`
artificial|ˌɑːtɪˈfɪʃəl|nhân tạo|This flower is artificial.|Bông hoa này là nhân tạo.
automatic|ˌɔːtəˈmætɪk|tự động|The door is automatic.|Cửa tự động.
complicated|ˈkɒmplɪkeɪtɪd|phức tạp|The machine is complicated.|Máy rất phức tạp.
decrease|dɪˈkriːs|giảm|Costs may decrease.|Chi phí có thể giảm.
digital|ˈdɪdʒɪtəl|kỹ thuật số|We use a digital camera.|Chúng tôi dùng máy ảnh kỹ thuật số.
discover|dɪˈskʌvə|khám phá|Scientists discover new facts.|Các nhà khoa học khám phá sự thật mới.
effect|ɪˈfekt|tác động|The change had a positive effect.|Thay đổi có tác động tích cực.
equipment|ɪˈkwɪpmənt|thiết bị|The laboratory has new equipment.|Phòng thí nghiệm có thiết bị mới.
estimate|ˈestɪmeɪt|ước tính|Can you estimate the cost?|Bạn có thể ước tính chi phí không?
exact|ɪɡˈzækt|chính xác|We need the exact number.|Chúng tôi cần con số chính xác.
experiment|ɪkˈsperɪmənt|thí nghiệm|They performed an experiment.|Họ thực hiện thí nghiệm.
gadget|ˈɡædʒɪt|thiết bị nhỏ|This gadget saves time.|Thiết bị nhỏ này tiết kiệm thời gian.
hardware|ˈhɑːdweə|phần cứng|The computer needs new hardware.|Máy cần phần cứng mới.
invent|ɪnˈvent|phát minh|Who invented this device?|Ai phát minh thiết bị này?
involve|ɪnˈvɒlv|bao gồm, liên quan|The job involves research.|Công việc liên quan nghiên cứu.
laboratory|ləˈbɒrətri|phòng thí nghiệm|She works in a laboratory.|Cô làm việc trong phòng thí nghiệm.
lack|læk|thiếu|We lack enough evidence.|Chúng tôi thiếu bằng chứng.
laptop|ˈlæptɒp|máy tính xách tay|I carry my laptop to class.|Tôi mang máy tính đến lớp.
maximum|ˈmæksɪməm|tối đa|Check the maximum capacity.|Kiểm tra sức chứa tối đa.
minimum|ˈmɪnɪməm|tối thiểu|We need a minimum of two people.|Cần tối thiểu hai người.
operate|ˈɒpəreɪt|vận hành|Learn to operate the machine.|Học vận hành máy.
plastic|ˈplæstɪk|nhựa|This box is made of plastic.|Hộp làm bằng nhựa.
program|ˈprəʊɡræm|chương trình máy tính|I wrote a short program.|Tôi viết chương trình ngắn.
research|rɪˈsɜːtʃ|nghiên cứu|She does scientific research.|Cô nghiên cứu khoa học.
run|rʌn|chạy, vận hành|Can this laptop run the program?|Máy có chạy được chương trình không?
screen|skriːn|màn hình|The screen is bright.|Màn hình sáng.
software|ˈsɒftweə|phần mềm|Install the new software.|Cài phần mềm mới.
sudden|ˈsʌdən|đột ngột|There was a sudden change.|Có thay đổi đột ngột.
technology|tekˈnɒlədʒi|công nghệ|Technology changes quickly.|Công nghệ thay đổi nhanh.
unique|juːˈniːk|độc đáo, duy nhất|Each design is unique.|Mỗi thiết kế độc đáo.`,`
break down|hỏng|Old machines sometimes ___.
come across|tình cờ gặp|You may ___ a useful idea while reading.
find out|tìm hiểu được|We need to ___ why it failed.
make up|bịa ra|Do not ___ an excuse for the missing file.
pull off|giật, tháo ra|Carefully ___ the loose label.
throw away|vứt bỏ|Do not ___ useful equipment.
turn off|tắt|Please ___ the computer before leaving.
turn on|bật|Press this button to ___ the device.`,`
at last|cuối cùng|___, the experiment worked.
by chance|tình cờ|I found the old gadget ___.
in my opinion|theo ý kiến của tôi|___, the design is practical.
in the end|cuối cùng|We tried several methods. ___, we chose the simplest.
in the future|trong tương lai|This technology may improve ___.
out of order|bị hỏng|The printer is ___, so use another one.`,`
boil|boiler|nồi hơi|The technician checked the ___.
chemist|chemistry|hóa học|She studies ___.
conclude|conclusion|kết luận|We reached a clear ___.
examine|examiner|người khảo thí|The ___ checked the result.
fascinate|fascinating|hấp dẫn|It was a ___ discovery.
history|historian|nhà sử học|A ___ studies the past.
identical|identically|giống hệt nhau|The two devices were programmed ___.
long|length|chiều dài|Measure the ___ of the cable.
measure|measurement|phép đo|Check each ___ carefully.
science|scientist|nhà khoa học|The ___ tested the invention.`,`
different from|khác với|This model is different ___ the old one.|from
full of|đầy|The laboratory is full ___ equipment.|of
begin with|bắt đầu bằng|Begin the experiment ___ a simple test.|with
connect to|kết nối với|Connect the cable ___ the port.|to
disconnect from|ngắt kết nối|Disconnect it ___ the power supply.|from
fill with|đổ đầy bằng|Fill the container ___ water.|with
result in|dẫn đến|A small error may result ___ failure.|in
a difference between|khác biệt giữa|There is a difference ___ these devices.|between
an idea about|ý tưởng về|She has an idea ___ the new design.|about
a reason for|lý do cho|What is the reason ___ the change?|for
a type of|một loại|This is a type ___ sensor.|of`,
'A classroom invention','A student team invented a small digital device for their science class. They tested it in a laboratory and found that it could run on very little power. At first the screen did not work, so they checked the hardware and updated the software. In the end the experiment succeeded. Their teacher praised the unique design.',
'Một nhóm học sinh phát minh thiết bị kỹ thuật số nhỏ cho lớp khoa học. Họ thử trong phòng thí nghiệm và thấy nó chạy với rất ít điện. Ban đầu màn hình không hoạt động nên họ kiểm tra phần cứng và cập nhật phần mềm. Cuối cùng thí nghiệm thành công. Giáo viên khen thiết kế độc đáo.',
`
The team made a digital device.|True|Câu đầu.
They tested it in a laboratory.|True|Câu hai.
The screen worked perfectly at first.|False|Ban đầu màn hình không hoạt động.
They ignored the software.|False|Họ cập nhật phần mềm.
Their experiment succeeded.|True|Câu cuối đoạn.
The device cost fifty pounds.|Not Given|Không nêu chi phí.`,
'Describe a useful invention.','One invention I use every day is my laptop. It allows me to study online, write programs and search for information. The hardware and software work together, and new technology makes computers more convenient. Sometimes a program stops working, so I try to find out why before asking for help. In my opinion, simple and practical inventions can have a significant effect on daily life.',
'Which gadget do you use most?','Bạn dùng thiết bị nào nhiều nhất?','I use my laptop most because it helps me study, communicate and run useful software.',
'Describe an invention that helps people learn.','Mô tả phát minh giúp mọi người học.','A laptop is a useful invention for students. It can run educational software and display interactive exercises. Students can find out information quickly. I use mine to practise English and work on projects.'),

'unit-21':v('Sending and receiving',`
accent|ˈæksənt|giọng, âm sắc địa phương|She speaks with a British accent.|Cô nói với giọng Anh.
announcement|əˈnaʊnsmənt|thông báo|We heard an announcement.|Chúng tôi nghe thông báo.
broadcast|ˈbrɔːdkɑːst|chương trình phát sóng|The broadcast starts at six.|Chương trình phát lúc sáu.
channel|ˈtʃænəl|kênh|Change the TV channel.|Đổi kênh TV.
clear|klɪə|rõ ràng|Her instructions were clear.|Hướng dẫn của cô rất rõ.
click|klɪk|nhấp chuột|Click the blue button.|Nhấp nút màu xanh.
contact|ˈkɒntækt|liên hệ|Contact me by email.|Liên hệ tôi qua email.
file|faɪl|tập tin|Save the file.|Lưu tập tin.
formal|ˈfɔːməl|trang trọng|Use formal language in the letter.|Dùng ngôn ngữ trang trọng.
image|ˈɪmɪdʒ|hình ảnh|The image is sharp.|Hình ảnh sắc nét.
informal|ɪnˈfɔːməl|thân mật|We had an informal chat.|Chúng tôi trò chuyện thân mật.
Internet|ˈɪntənet|mạng Internet|I found it on the Internet.|Tôi tìm thấy trên Internet.
interrupt|ˌɪntəˈrʌpt|ngắt lời|Do not interrupt the speaker.|Đừng ngắt lời người nói.
link|lɪŋk|đường dẫn, kết nối|Send me the link.|Gửi tôi đường dẫn.
media|ˈmiːdiə|truyền thông|The media reported the story.|Truyền thông đưa tin.
mobile phone|ˌməʊbaɪl ˈfəʊn|điện thoại di động|My mobile phone rang.|Điện thoại tôi reo.
online|ˌɒnˈlaɪn|trực tuyến|The course is online.|Khóa học trực tuyến.
pause|pɔːz|tạm dừng|She paused before answering.|Cô dừng một chút trước khi trả lời.
persuade|pəˈsweɪd|thuyết phục|He persuaded me to join.|Anh thuyết phục tôi tham gia.
pronounce|prəˈnaʊns|phát âm|How do you pronounce this word?|Bạn phát âm từ này thế nào?
publish|ˈpʌblɪʃ|xuất bản|They publish a weekly magazine.|Họ xuất bản tạp chí hàng tuần.
report|rɪˈpɔːt|đưa tin, báo cáo|The journalist reported the news.|Nhà báo đưa tin.
request|rɪˈkwest|yêu cầu|We received your request.|Chúng tôi nhận yêu cầu của bạn.
ring|rɪŋ|gọi điện, reo|I will ring you later.|Tôi sẽ gọi bạn sau.
signal|ˈsɪɡnəl|tín hiệu|The phone signal is weak.|Tín hiệu điện thoại yếu.
swear|sweə|chửi thề, thề|Please do not swear.|Xin đừng chửi thề.
type|taɪp|gõ chữ|Type your name here.|Gõ tên vào đây.
viewer|ˈvjuːə|người xem|The programme attracted many viewers.|Chương trình thu hút nhiều người xem.
website|ˈwebsaɪt|trang web|Visit our website.|Truy cập trang web.
whisper|ˈwɪspə|thì thầm|She whispered the answer.|Cô thì thầm đáp án.`,`
call back|gọi lại|I am busy. Can I ___ later?
come out|được xuất bản|The new magazine will ___ tomorrow.
cut off|ngắt kết nối|They may ___ the electricity during repairs.
fill in|điền thông tin|Please ___ the registration form.
hang up|cúp máy|Do not ___ until I finish speaking.
log off|đăng xuất|Remember to ___ when you finish.
log on|đăng nhập|Use your password to ___.
print out|in ra giấy|Can you ___ the document?`,`
by email|qua email|Please send the report ___.
on the Internet|trên Internet|You can find it ___.
on the news|trên bản tin|I heard the announcement ___.
on the phone|qua điện thoại|She is speaking to her friend ___.
on the radio|trên radio|We listened to music ___.
on TV|trên truyền hình|They watched a documentary ___.`,`
certain|certainty|sự chắc chắn|We cannot answer with ___.
communicate|communication|sự giao tiếp|Good ___ requires listening.
connect|connection|kết nối|The internet ___ is slow.
deliver|delivery|việc giao hàng|The ___ arrived today.
express|expression|sự biểu đạt|Her facial ___ was friendly.
inform|information|thông tin|We need more ___.
predict|prediction|dự đoán|His ___ was accurate.
secret|secrecy|sự bí mật|They worked in great ___.
speak|speaker|người nói|The first ___ was a teacher.
translate|translation|bản dịch|Read the Vietnamese ___ too.`,`
comment on|bình luận về|Please comment ___ this report.|on
communicate with|giao tiếp với|I communicate ___ colleagues online.|with
glance at|liếc nhìn|She glanced ___ the screen.|at
receive from|nhận từ|I received a message ___ Mai.|from
reply to|trả lời|Reply ___ the email today.|to
send to|gửi cho|Send the file ___ me.|to
talk about|nói về|We talked ___ the announcement.|about
tell about|kể về|Tell me ___ your plans.|about
translate into|dịch sang|Translate the text ___ Vietnamese.|into
write about|viết về|She wrote ___ her trip.|about
information about|thông tin về|I need information ___ the course.|about`,
'A school announcement','The school published an announcement on its website. Students received a link by email and had to fill in a form online. Mai had a weak signal on her mobile phone, so she used a computer instead. The teacher asked everyone to use formal language when sending requests. Mai completed the form and received a reply.',
'Trường đăng thông báo trên website. Học sinh nhận link qua email và phải điền đơn trực tuyến. Mai có tín hiệu điện thoại yếu nên dùng máy tính. Giáo viên yêu cầu dùng ngôn ngữ trang trọng khi gửi yêu cầu. Mai hoàn tất mẫu và nhận phản hồi.',
`
The school published an online announcement.|True|Câu đầu.
Students received a link by letter.|False|Họ nhận qua email.
Mai had a weak phone signal.|True|Câu ba.
The teacher asked for informal language.|False|Giáo viên yêu cầu formal language.
Mai received a reply.|True|Câu cuối.
The school website was created in 2020.|Not Given|Không nêu năm tạo.`,
'Describe how you communicate online.','I contact my classmates by email and use my mobile phone to send short messages. For informal conversations, I usually write quickly and use simple expressions. When I send a formal request, I check the language carefully before clicking the send button. I also save important files and links. Good online communication helps me organise my studies and share information clearly with other people.',
'Do you prefer phone calls or messages?','Bạn thích gọi điện hay nhắn tin?','I prefer messages for simple information, but I ring someone when a discussion needs a quick reply.',
'Describe a website you use for learning.','Mô tả trang web bạn dùng để học.','I use an English learning website every evening. It publishes lessons and gives clear instructions. I can click on links, type answers and receive feedback online.'),

'unit-24':v('People and daily life',`
admit|ədˈmɪt|thừa nhận|He admitted his mistake.|Anh thừa nhận lỗi.
arrest|əˈrest|bắt giữ|Police arrested the suspect.|Cảnh sát bắt nghi phạm.
charity|ˈtʃærəti|tổ chức từ thiện|She supports a local charity.|Cô ủng hộ tổ chức từ thiện.
commit|kəˈmɪt|thực hiện (hành vi)|Do not commit a crime.|Đừng phạm tội.
community|kəˈmjuːnəti|cộng đồng|The community organised a festival.|Cộng đồng tổ chức lễ hội.
court|kɔːt|tòa án|The case went to court.|Vụ việc được đưa ra tòa.
criminal|ˈkrɪmɪnəl|tội phạm|The court convicted the criminal.|Tòa kết án tội phạm.
culture|ˈkʌltʃə|văn hóa|We learnt about local culture.|Chúng tôi học về văn hóa địa phương.
familiar|fəˈmɪliə|quen thuộc|The street looks familiar.|Con phố trông quen thuộc.
government|ˈɡʌvənmənt|chính phủ|The government announced a plan.|Chính phủ công bố kế hoạch.
habit|ˈhæbɪt|thói quen|Reading is a good habit.|Đọc là thói quen tốt.
identity card|aɪˈdentəti kɑːd|thẻ căn cước|Show your identity card.|Xuất trình thẻ căn cước.
illegal|ɪˈliːɡəl|bất hợp pháp|The activity is illegal.|Hoạt động này bất hợp pháp.
politics|ˈpɒlətɪks|chính trị|He studies politics.|Anh học chính trị.
population|ˌpɒpjuˈleɪʃən|dân số|The population has grown.|Dân số đã tăng.
prison|ˈprɪzən|nhà tù|He was sent to prison.|Anh bị đưa vào tù.
protest|ˈprəʊtest|cuộc biểu tình|There was a peaceful protest.|Có cuộc biểu tình ôn hòa.
resident|ˈrezɪdənt|cư dân|Every resident received a letter.|Mỗi cư dân nhận một lá thư.
responsible|rɪˈspɒnsəbəl|có trách nhiệm|She is a responsible person.|Cô là người có trách nhiệm.
rob|rɒb|cướp|Someone tried to rob the shop.|Ai đó định cướp cửa hàng.
routine|ruːˈtiːn|thói quen thường nhật|I follow a morning routine.|Tôi theo nếp sinh hoạt buổi sáng.
schedule|ˈʃedjuːl|lịch trình|My schedule is busy.|Lịch trình tôi bận.
situation|ˌsɪtʃuˈeɪʃən|tình huống|We discussed the situation.|Chúng tôi thảo luận tình huống.
social|ˈsəʊʃəl|thuộc xã hội|It is a social event.|Đó là sự kiện xã hội.
society|səˈsaɪəti|xã hội|Education benefits society.|Giáo dục có lợi cho xã hội.
steal|stiːl|lấy trộm|Someone stole my bag.|Ai đó trộm túi tôi.
tradition|trəˈdɪʃən|truyền thống|The festival is a tradition.|Lễ hội là truyền thống.
typical|ˈtɪpɪkəl|điển hình|This is a typical weekday.|Đây là ngày trong tuần điển hình.
vote|vəʊt|bỏ phiếu|Citizens can vote.|Công dân có thể bỏ phiếu.
youth club|ˈjuːθ klʌb|câu lạc bộ thanh thiếu niên|The youth club meets on Friday.|Câu lạc bộ họp thứ Sáu.`,`
break into|đột nhập|Someone tried to ___ the empty building.
catch up with|bắt kịp|I need to ___ the other students.
get away with|thoát bị phạt|He should not ___ breaking the rules.
get up|ra khỏi giường|I usually ___ at seven.
move in|chuyển đến ở|The new residents will ___ tomorrow.
put away|cất đúng chỗ|Please ___ your books after class.
wake up|tỉnh giấc|I ___ when the alarm rings.
wash up|rửa bát|We ___ after dinner.`,`
against the law|trái pháp luật|Stealing is ___.
at the age of|ở tuổi|She started school ___ six.
in public|ở nơi công cộng|He prefers not to sing ___.
in response to|đáp lại|They took action ___ the request.
in touch with|giữ liên lạc với|I stay ___ old friends.
in your teens|ở tuổi thiếu niên|You may discover new interests ___.`,`
agree|agreement|sự đồng ý|We reached an ___.
belief|believe|tin tưởng|I ___ her story.
courage|courageous|dũng cảm|It was a ___ decision.
elect|election|cuộc bầu cử|The ___ took place yesterday.
equal|equality|sự bình đẳng|They promote ___.
life|alive|còn sống|The plant is still ___.
nation|nationality|quốc tịch|Write your ___ on the form.
peace|peaceful|ôn hòa|It was a ___ event.
prison|prisoner|tù nhân|The ___ spoke to a lawyer.
shoot|shooting|việc quay phim|Film ___ began today.`,`
angry about|tức giận về|She was angry ___ the delay.|about
guilty of|có tội về|He was found guilty ___ theft.|of
accuse of|buộc tội|They accused him ___ lying.|of
blame for|đổ lỗi vì|Do not blame her ___ the mistake.|for
blame on|đổ lỗi cho|He blamed the delay ___ traffic.|on
criticise for|chỉ trích vì|They criticised him ___ arriving late.|for
forget about|quên về|Do not forget ___ the meeting.|about
forgive for|tha thứ vì|She forgave him ___ the error.|for
invite to|mời đến|They invited us ___ the festival.|to
punish for|phạt vì|He was punished ___ breaking a rule.|for
share with|chia sẻ với|Share your ideas ___ the group.|with
smile at|mỉm cười với|She smiled ___ the guest.|at`,
'A community event','Local residents organised a charity event at the youth club. They wanted to celebrate a cultural tradition and help their community. A group of teenagers prepared the room, and responsible volunteers welcomed visitors. People shared food and stories. The event was peaceful, and the residents planned to stay in touch afterwards.',
'Cư dân tổ chức sự kiện từ thiện tại câu lạc bộ thanh thiếu niên. Họ muốn kỷ niệm truyền thống văn hóa và giúp cộng đồng. Nhóm thanh thiếu niên chuẩn bị phòng, tình nguyện viên có trách nhiệm đón khách. Mọi người chia sẻ đồ ăn và câu chuyện. Sự kiện ôn hòa và cư dân định giữ liên lạc sau đó.',
`
The event took place at a youth club.|True|Câu đầu.
They wanted to help the community.|True|Câu hai.
No teenagers participated.|False|Nhóm thiếu niên chuẩn bị phòng.
Visitors shared stories.|True|Câu bốn.
The event was violent.|False|Sự kiện peaceful.
The event raised one thousand pounds.|Not Given|Không nêu số tiền.`,
'Describe a tradition or event in your community.','My neighbourhood has a small community event every year. Local residents meet to celebrate a tradition and support a charity. Young people help prepare the activities, while older residents share stories about local culture. The event is a good opportunity to meet people who have different daily routines. I think responsible citizens can make society friendlier by taking part in events and helping one another.',
'What do you like about your neighbourhood?','Bạn thích điều gì ở khu dân cư?','I like the friendly community. Residents often help each other and organise social events.',
'Describe a community event you enjoyed.','Mô tả sự kiện cộng đồng bạn thích.','I visited a charity event at our local youth club. Residents prepared food and shared stories. It was peaceful and friendly. I met new people and learnt about a local tradition.'),

'unit-27':v('Working and earning',`
ambition|æmˈbɪʃən|hoài bão|Her ambition is to teach.|Hoài bão của cô là giảng dạy.
application|ˌæplɪˈkeɪʃən|đơn ứng tuyển|Submit your application today.|Nộp đơn hôm nay.
bank account|ˈbæŋk əkaʊnt|tài khoản ngân hàng|I opened a bank account.|Tôi mở tài khoản ngân hàng.
boss|bɒs|sếp|My boss is supportive.|Sếp tôi hay hỗ trợ.
career|kəˈrɪə|sự nghiệp|She wants a career in design.|Cô muốn sự nghiệp thiết kế.
colleague|ˈkɒliːɡ|đồng nghiệp|I asked a colleague for help.|Tôi nhờ đồng nghiệp giúp.
company|ˈkʌmpəni|công ty|He joined a small company.|Anh vào công ty nhỏ.
contract|ˈkɒntrækt|hợp đồng|Read the contract carefully.|Đọc hợp đồng kỹ.
department|dɪˈpɑːtmənt|phòng ban|She works in the IT department.|Cô làm ở phòng IT.
deserve|dɪˈzɜːv|xứng đáng|You deserve recognition.|Bạn xứng đáng được công nhận.
earn|ɜːn|kiếm tiền|They earn a regular income.|Họ kiếm thu nhập đều.
fame|feɪm|danh tiếng|Fame is not her goal.|Danh tiếng không phải mục tiêu cô.
goal|ɡəʊl|mục tiêu|Set a realistic goal.|Đặt mục tiêu thực tế.
impress|ɪmˈpres|gây ấn tượng|His work impressed the manager.|Công việc của anh gây ấn tượng với quản lý.
income|ˈɪnkʌm|thu nhập|Her income is stable.|Thu nhập của cô ổn định.
industry|ˈɪndəstri|ngành công nghiệp|He works in the technology industry.|Anh làm ngành công nghệ.
interview|ˈɪntəvjuː|phỏng vấn|She attended an interview.|Cô dự phỏng vấn.
leader|ˈliːdə|người lãnh đạo|The team chose a leader.|Nhóm chọn trưởng nhóm.
manager|ˈmænɪdʒə|quản lý|The manager explained the plan.|Quản lý giải thích kế hoạch.
pension|ˈpenʃən|lương hưu|He receives a pension.|Ông nhận lương hưu.
poverty|ˈpɒvəti|nghèo đói|Education can help reduce poverty.|Giáo dục có thể giúp giảm nghèo.
pressure|ˈpreʃə|áp lực|I work well under pressure.|Tôi làm tốt dưới áp lực.
previous|ˈpriːviəs|trước đây|Tell us about your previous job.|Kể về công việc trước.
profession|prəˈfeʃən|nghề chuyên môn|Teaching is her profession.|Dạy học là nghề của cô.
retire|rɪˈtaɪə|nghỉ hưu|He plans to retire next year.|Ông định nghỉ hưu năm tới.
salary|ˈsæləri|lương|The job offers a monthly salary.|Công việc trả lương hàng tháng.
staff|stɑːf|nhân viên|The staff attended training.|Nhân viên dự đào tạo.
strike|straɪk|cuộc đình công|The workers went on strike.|Công nhân đình công.
tax|tæks|thuế|People pay income tax.|Mọi người đóng thuế thu nhập.
wealthy|ˈwelθi|giàu có|He grew up in a wealthy family.|Anh lớn lên trong gia đình giàu có.`,`
call off|hủy|They decided to ___ the meeting.
give back|trả lại|Please ___ the borrowed laptop.
go on|diễn ra|What will ___ during the conference?
put off|hoãn|We may ___ the interview until Friday.
set up|thành lập|She wants to ___ a small business.
stay up|thức khuya|He sometimes has to ___ to finish a project.
take away|lấy đi|Please ___ the empty boxes.
take over|tiếp quản|The new manager will ___ the department.`,`
at the moment|hiện tại|I am working on a report ___.
in charge of|chịu trách nhiệm quản lý|Mai is ___ this team.
on business|đi công tác|He travels to Hanoi ___.
on strike|đình công|The workers are ___.
on time|đúng giờ|Please arrive ___.
on duty|đang làm nhiệm vụ|A receptionist is ___ today.`,`
assist|assistant|trợ lý|The manager has an ___.
beg|beggar|người ăn xin|The charity supported a homeless ___.
boss|bossy|hống hách|He sometimes sounds too ___.
employ|employee|nhân viên|Every ___ received training.
famous|fame|danh tiếng|She is not interested in ___.
occupy|occupation|nghề nghiệp|Write your ___ on the form.
office|officer|viên chức|The police ___ answered our question.
retire|retirement|sự nghỉ hưu|He enjoys his ___.
safe|safety|sự an toàn|Workplace ___ is important.
succeed|success|sự thành công|Their project was a great ___.`,`
careful with|cẩn thận với|Be careful ___ important documents.|with
difficult for|khó đối với|The task was difficult ___ beginners.|for
fed up with|chán ngấy|She is fed up ___ the noise.|with
ready for|sẵn sàng cho|Are you ready ___ the interview?|for
responsible for|chịu trách nhiệm về|He is responsible ___ the report.|for
apply for|ứng tuyển|I applied ___ a job.|for
depend on|phụ thuộc vào|The result depends ___ preparation.|on
inform about|thông báo về|Please inform us ___ the changes.|about
refer to|tham chiếu|Refer ___ the instructions.|to
work as|làm nghề|She works ___ a designer.|as
work for|làm cho|He works ___ a company.|for`,
'A new career','Hoa applied for a position at a technology company. She prepared for the interview by reviewing her previous projects. The manager was impressed by her skills and offered her a contract. She now works in a small department and learns from her colleagues. Her goal is to develop her career through regular training.',
'Hoa ứng tuyển vị trí công ty công nghệ. Cô chuẩn bị phỏng vấn bằng cách xem lại dự án trước đây. Quản lý ấn tượng với kỹ năng và đề nghị hợp đồng. Cô làm ở phòng ban nhỏ và học từ đồng nghiệp. Mục tiêu của cô là phát triển sự nghiệp qua đào tạo thường xuyên.',
`
Hoa applied for a job.|True|Câu đầu.
She reviewed her previous projects.|True|Câu hai.
The manager rejected her application.|False|Quản lý đề nghị hợp đồng.
She works alone without colleagues.|False|Cô học hỏi đồng nghiệp.
She wants to develop her career.|True|Câu cuối.
Her salary is thirty thousand pounds.|Not Given|Không nêu lương.`,
'Describe your future career goals.','My ambition is to work in the technology industry. I want to develop practical skills and prepare a strong application for my first professional job. Before an interview, I would review my projects and practise explaining my experience. I hope to join a company where colleagues support one another and staff receive useful training. A good salary is welcome, but learning and career development are also important to me.',
'What kind of job would you like?','Bạn muốn công việc nào?','I would like a job in technology where I can work on interesting projects and learn from experienced colleagues.',
'Describe a goal related to your career.','Mô tả mục tiêu nghề nghiệp.','My goal is to become a developer. I am learning programming and English so that I can explain my projects in interviews. I want to join a supportive team and gain experience.'),

'unit-30':v('Body and lifestyle',`
affect|əˈfekt|ảnh hưởng|Noise can affect sleep.|Tiếng ồn có thể ảnh hưởng giấc ngủ.
balance|ˈbæləns|sự cân bằng|She kept her balance on the bus.|Cô ấy giữ thăng bằng trên xe buýt.
benefit|ˈbenɪfɪt|lợi ích|Fresh air is one benefit of living here.|Không khí trong lành là một lợi ích khi sống ở đây.
breathe|briːð|thở|We breathe air.|Chúng ta hít thở không khí.
chew|tʃuː|nhai|The child chewed the bread.|Đứa trẻ nhai bánh mì.
chop|tʃɒp|chặt, thái nhỏ|Chop the onion for the soup.|Thái hành cho món súp.
contain|kənˈteɪn|chứa|The box contains five apples.|Hộp chứa năm quả táo.
cough|kɒf|ho|He coughed during the film.|Anh ấy ho trong lúc xem phim.
cure|kjʊə|phương pháp chữa khỏi, chữa khỏi|The story is about a search for a cure.|Câu chuyện về việc tìm phương pháp chữa khỏi.
exercise|ˈeksəsaɪz|tập thể dục, bài tập|They exercise in the park.|Họ tập thể dục trong công viên.
flu|fluː|bệnh cúm|She stayed home with the flu.|Cô ấy ở nhà vì cúm.
have an operation|hæv ən ˌɒpəˈreɪʃən|trải qua ca phẫu thuật|He had an operation last year.|Năm ngoái anh ấy trải qua ca phẫu thuật.
healthy|ˈhelθi|khỏe mạnh|The plants look healthy.|Những cây trông khỏe mạnh.
ignore|ɪɡˈnɔː|phớt lờ|Do not ignore the sign.|Đừng phớt lờ biển báo.
infection|ɪnˈfekʃən|nhiễm trùng|The doctor discussed the infection.|Bác sĩ thảo luận về tình trạng nhiễm trùng.
ingredient|ɪnˈɡriːdiənt|nguyên liệu|Rice is the main ingredient.|Gạo là nguyên liệu chính.
injury|ˈɪndʒəri|chấn thương|The player missed the match because of an injury.|Cầu thủ bỏ lỡ trận đấu vì chấn thương.
limit|ˈlɪmɪt|giới hạn|There is a time limit for the quiz.|Bài kiểm tra có giới hạn thời gian.
meal|miːl|bữa ăn|We cooked a meal together.|Chúng tôi cùng nấu một bữa ăn.
pill|pɪl|viên thuốc|The label describes the pill.|Nhãn mô tả viên thuốc.
recover|rɪˈkʌvə|hồi phục|The player hopes to recover soon.|Cầu thủ hy vọng sớm hồi phục.
salty|ˈsɔːlti|mặn|The soup tastes salty.|Súp có vị mặn.
slice|slaɪs|lát, thái lát|I cut a slice of bread.|Tôi cắt một lát bánh mì.
sour|ˈsaʊə|chua|The lemon tastes sour.|Quả chanh có vị chua.
spicy|ˈspaɪsi|cay|My friend likes spicy soup.|Bạn tôi thích súp cay.
stir|stɜː|khuấy|Stir the sauce with a spoon.|Khuấy nước sốt bằng thìa.
suffer|ˈsʌfə|chịu đựng|The characters suffer from loneliness.|Các nhân vật chịu đựng sự cô đơn.
taste|teɪst|nếm, vị|Taste the sauce.|Hãy nếm nước sốt.
treatment|ˈtriːtmənt|sự điều trị|The doctor explained the treatment.|Bác sĩ giải thích phương pháp điều trị.
vitamin|ˈvɪtəmɪn|vitamin|The lesson discusses different vitamins.|Bài học nói về các loại vitamin.
`,`
cut down on|giảm bớt|We want to ___ unnecessary meetings.
fall down|ngã xuống|Be careful not to ___.
get over|vượt qua, hồi phục|It took him time to ___ the disappointment.
go off|bị ôi, hỏng (thức ăn)|Fresh food can ___.
lie down|nằm xuống|The cat likes to ___ on the sofa.
put on|tăng thêm (cân nặng), mặc|Please ___ your coat.
sit down|ngồi xuống|Come in and ___.
stand up|đứng lên|Please ___ when your name is called.
`,`
at night|vào ban đêm|Owls are active ___.
at risk|có nguy cơ|Rare species are ___.
in addition to|ngoài ra, thêm vào|We bought bread ___ fruit.
in comparison with|so với|This room is small ___ the hall.
in shape|trong tình trạng thể lực tốt|The phrase ___ describes physical fitness.
on a diet|đang theo chế độ ăn|The expression ___ refers to a selected eating plan.
`,`
bake|baker|thợ làm bánh|The ___ makes fresh bread.
bend|bent|bị cong|The ___ wire needs replacing.
cook|cooker|bếp nấu|Our new ___ is electric.
intend|intention|dự định|What was your ___?
jog|jogging|chạy bộ chậm|She enjoys ___ in the park.
medicine|medical|thuộc y khoa|He reads a ___ journal.
pain|painful|đau đớn|It was a ___ experience.
reduce|reduction|sự giảm|We noticed a ___ in noise.
sense|sensible|hợp lý|That is a ___ choice.
weigh|weight|trọng lượng|What is the ___ of the parcel?
`,`
addicted to|nghiện, lệ thuộc vào|He is addicted ___ video games.|to
allergic to|dị ứng với|She is allergic ___ peanuts.|to
covered in|phủ đầy|The table was covered ___ dust.|in
pleased with|hài lòng với|We are pleased ___ the result.|with
combine with|kết hợp với|Milk can combine ___ flour in a recipe.|with
complain about|phàn nàn về|They complained ___ the noise.|about
die from|chết do|The novel describes plants that die ___ disease.|from
fight against|chống lại|They fight ___ unfair treatment.|against
recover from|hồi phục sau|She recovered ___ her injury.|from
smell of|có mùi|The kitchen smells ___ bread.|of
cure for|cách chữa khỏi|Scientists study a cure ___ the disease.|for
recipe for|công thức món|Here is a recipe ___ soup.|for
`,
'A cooking class','On Saturday, Mai joined a cooking class at the community centre. The teacher showed everyone how to chop onions, slice bread and stir a sauce. Rice was the main ingredient in the meal. Mai tasted the soup and found it slightly spicy. Her friend preferred a sour sauce. Everyone learned new English words for the different ingredients and enjoyed preparing a meal together. Mai wrote the recipe in her notebook and plans to share it with her family.','Thứ Bảy, Mai tham gia lớp nấu ăn tại trung tâm cộng đồng. Giáo viên chỉ mọi người cách thái hành, cắt lát bánh mì và khuấy nước sốt. Gạo là nguyên liệu chính. Mai nếm súp và thấy hơi cay. Bạn cô thích nước sốt chua hơn. Mọi người học các từ tiếng Anh mới về nguyên liệu và thích cùng chuẩn bị bữa ăn. Mai ghi công thức vào sổ và định chia sẻ với gia đình.',`
The class took place on Saturday.|True|Câu đầu nêu On Saturday.
Mai attended a swimming class.|False|Đó là cooking class.
Rice was the main ingredient.|True|Bài đọc xác nhận trực tiếp.
Mai found the soup extremely sweet.|False|Cô thấy súp slightly spicy.
The class cost twenty pounds.|Not Given|Không nêu giá.
Mai plans to share the recipe.|True|Câu cuối nêu kế hoạch đó.
`,
'Describe a meal you enjoy preparing.','One meal I enjoy preparing is vegetable soup. I chop several vegetables into small pieces and put them in a pot. I stir the soup and taste it when it is ready. My family sometimes helps me prepare the ingredients, so cooking becomes a social activity. The best part is sitting down together and talking about our day. I also use cooking as an opportunity to learn English vocabulary.',
'Do you enjoy cooking?','Bạn có thích nấu ăn không?','Yes, I enjoy cooking with my family. We try new recipes and learn the names of ingredients together.',
'Describe an activity you enjoy doing with your family.','Mô tả hoạt động bạn thích làm với gia đình.','I enjoy preparing meals with my family. We choose a recipe, share the work and talk while we cook. I often chop vegetables and stir the sauce. I like the time we spend together.'),
'unit-33':v('Creating and building',`
ancient|ˈeɪnʃənt|cổ xưa|We saw an ancient tower.|Chúng tôi thấy một tòa tháp cổ.
checked|tʃekt|có họa tiết ô vuông|He wore a checked shirt.|Anh ấy mặc áo họa tiết ô vuông.
cotton|ˈkɒtən|vải bông|This T-shirt is made of cotton.|Áo này làm từ vải bông.
create|kriˈeɪt|tạo ra|They create beautiful objects.|Họ tạo ra các đồ vật đẹp.
design|dɪˈzaɪn|thiết kế|She designed a small house.|Cô ấy thiết kế một ngôi nhà nhỏ.
fix|fɪks|sửa chữa|Can you fix this chair?|Bạn sửa ghế này được không?
fold|fəʊld|gấp|Fold the paper in half.|Gấp đôi tờ giấy.
gallery|ˈɡæləri|phòng trưng bày|We visited an art gallery.|Chúng tôi thăm phòng trưng bày nghệ thuật.
improvement|ɪmˈpruːvmənt|sự cải tiến|This is a big improvement.|Đây là một cải tiến lớn.
loose|luːs|rộng, lỏng|I prefer loose shirts.|Tôi thích áo rộng.
maintain|meɪnˈteɪn|bảo trì, duy trì|We maintain the old building.|Chúng tôi bảo trì tòa nhà cũ.
match|mætʃ|hợp với|These shoes match your coat.|Giày hợp với áo của bạn.
material|məˈtɪəriəl|vật liệu|Wood is a common building material.|Gỗ là vật liệu xây dựng phổ biến.
notice|ˈnəʊtɪs|chú ý, nhận thấy|Did you notice the pattern?|Bạn có nhận thấy họa tiết không?
pattern|ˈpætən|họa tiết, mẫu|The dress has a floral pattern.|Váy có họa tiết hoa.
pile|paɪl|chồng, đống|There is a pile of books.|Có một chồng sách.
practical|ˈpræktɪkəl|thiết thực|This bag is very practical.|Túi này rất thiết thực.
rough|rʌf|thô ráp|The stone feels rough.|Viên đá có bề mặt thô ráp.
shape|ʃeɪp|hình dạng|The table has a round shape.|Bàn có hình tròn.
silk|sɪlk|lụa|The scarf is made of silk.|Khăn làm bằng lụa.
sleeve|sliːv|tay áo|The shirt has long sleeves.|Áo có tay dài.
smooth|smuːð|nhẵn, mịn|The glass feels smooth.|Kính có bề mặt nhẵn.
stretch|stretʃ|kéo giãn|This material can stretch.|Vật liệu này có thể co giãn.
striped|straɪpt|có sọc|She bought a striped scarf.|Cô ấy mua khăn sọc.
style|staɪl|phong cách|I like the simple style.|Tôi thích phong cách đơn giản.
suit|suːt|hợp với, bộ vest|That colour suits you.|Màu đó hợp với bạn.
suitable|ˈsuːtəbl|phù hợp|The room is suitable for a meeting.|Phòng phù hợp để họp.
tear|teə|xé, vết rách|Do not tear the paper.|Đừng xé tờ giấy.
tight|taɪt|chật|These shoes are too tight.|Giày này quá chật.
tool|tuːl|công cụ|A hammer is a useful tool.|Búa là công cụ hữu ích.
`,`
cut off|cắt rời|Use scissors to ___ the extra fabric.
do up|cài, buộc chặt|Can you ___ the buttons?
fill up|làm đầy|Please ___ the glass with water.
have on|đang mặc|What clothes does she ___?
leave out|bỏ sót, không cho vào|Do not ___ your name.
put on|mặc vào|Please ___ your jacket.
take off|cởi ra|Please ___ your shoes at the door.
try on|mặc thử|Can I ___ this coat before buying it?
`,`
at the back of|ở phía sau|The office is ___ the building.
at the end of|ở cuối|There is a review ___ the chapter.
in fashion|đang thịnh hành|These colours are ___ this year.
in front of|ở phía trước|A tree stands ___ the house.
in the corner of|ở góc|A lamp stands ___ the room.
out of fashion|lỗi mốt|That style is now ___.
`,`
art|artist|nghệ sĩ|The ___ painted a landscape.
break|broken|bị vỡ|The ___ cup was replaced.
compose|composer|nhà soạn nhạc|The ___ wrote a song.
exhibit|exhibition|triển lãm|We visited a new ___.
free|freedom|sự tự do|Everyone values ___.
hand|handful|một nắm|Add a ___ of rice.
imagine|imagination|trí tưởng tượng|Stories develop our ___.
intelligent|intelligence|trí thông minh|The puzzle tests ___.
perfect|perfection|sự hoàn hảo|The artist does not expect ___.
prepare|preparation|sự chuẩn bị|Good ___ is important.
`,`
amazed at|kinh ngạc trước|We were amazed ___ the detail.|at
disappointed with|thất vọng với|She was disappointed ___ her result.|with
familiar with|quen thuộc với|I am familiar ___ this design.|with
involved in|tham gia vào|He is involved ___ the project.|in
similar to|tương tự|Your bag is similar ___ mine.|to
change into|biến thành|The room changed ___ a studio.|into
describe as|mô tả là|They describe the chair ___ modern.|as
explain to|giải thích cho|Please explain the plan ___ me.|to
remind of|gợi nhớ tới|This painting reminds me ___ my home.|of
remove from|loại bỏ khỏi|Remove the paper ___ the table.|from
influence on|ảnh hưởng đến|The teacher had an influence ___ her style.|on
picture of|bức ảnh về|This is a picture ___ a mountain.|of
`,
'A student design show','A group of students created useful objects for an exhibition. Linh made a bag from old cotton material. She chose a striped pattern and added a loose handle. Her friend designed a small wooden table with a smooth surface. They used simple tools and fixed several problems before opening the exhibition. At the gallery, visitors were amazed at the designs. The students were pleased with their improvement and decided to create more practical objects.','Một nhóm học sinh tạo ra đồ vật hữu ích cho triển lãm. Linh làm túi từ vải bông cũ. Cô chọn họa tiết sọc và thêm quai lỏng. Bạn cô thiết kế bàn gỗ nhỏ có mặt nhẵn. Họ dùng công cụ đơn giản và sửa vài lỗi trước khi mở triển lãm. Tại phòng trưng bày, khách kinh ngạc trước thiết kế. Học sinh hài lòng với tiến bộ và quyết định tạo thêm đồ vật thiết thực.',`
The students made objects for an exhibition.|True|Câu mở đầu nêu rõ mục đích.
Linh made a silk bag.|False|Cô dùng cotton.
The table had a smooth surface.|True|Thông tin nêu trực tiếp.
The exhibition opened on Sunday.|Not Given|Không nêu ngày mở triển lãm.
Visitors were amazed at the designs.|True|Bài đọc nêu trực tiếp visitors were amazed at the designs.
The group won a prize.|Not Given|Bài đọc không đề cập giải thưởng.
`,
'Describe an object you would like to design.','I would like to design a practical bag for students. It should have a simple style and a strong cotton material. I would add several pockets for books, a phone and a water bottle. The bag should be comfortable to carry and suitable for everyday use. I would first draw a pattern, then create a model. Finally, I would ask my friends for feedback and make improvements.',
'Do you enjoy creative activities?','Bạn có thích hoạt động sáng tạo không?','Yes, I enjoy designing simple objects. I like turning an idea into something practical.',
'Describe a piece of clothing you like.','Mô tả một món đồ mặc mà bạn thích.','My favourite item is a loose cotton shirt. It has a simple striped pattern and is comfortable. I wear it when I meet friends. I like its practical design and natural colour.'),
'unit-36':v('Nature and the universe',`
amazing|əˈmeɪzɪŋ|tuyệt vời, đáng kinh ngạc|The view was amazing.|Phong cảnh thật tuyệt vời.
climate|ˈklaɪmət|khí hậu|The region has a warm climate.|Khu vực có khí hậu ấm.
countryside|ˈkʌntrisaɪd|vùng nông thôn|They live in the countryside.|Họ sống ở nông thôn.
environment|ɪnˈvaɪrənmənt|môi trường|We should protect the environment.|Chúng ta nên bảo vệ môi trường.
extinct|ɪkˈstɪŋkt|tuyệt chủng|Dinosaurs are extinct.|Khủng long đã tuyệt chủng.
forecast|ˈfɔːkɑːst|dự báo|I checked the weather forecast.|Tôi xem dự báo thời tiết.
freezing|ˈfriːzɪŋ|rét cóng|It was freezing outside.|Ngoài trời rét cóng.
global|ˈɡləʊbəl|toàn cầu|Pollution is a global issue.|Ô nhiễm là vấn đề toàn cầu.
heatwave|ˈhiːtweɪv|đợt nắng nóng|The city experienced a heatwave.|Thành phố trải qua đợt nắng nóng.
insect|ˈɪnsekt|côn trùng|A bee is an insect.|Ong là côn trùng.
lightning|ˈlaɪtnɪŋ|tia chớp|We saw lightning in the distance.|Chúng tôi thấy chớp ở xa.
litter|ˈlɪtə|rác vứt bừa bãi|Please do not drop litter.|Xin đừng xả rác.
local|ˈləʊkəl|địa phương|We visited a local park.|Chúng tôi thăm công viên địa phương.
locate|ləʊˈkeɪt|xác định vị trí|We located the village on a map.|Chúng tôi xác định vị trí làng trên bản đồ.
mammal|ˈmæməl|động vật có vú|A whale is a mammal.|Cá voi là động vật có vú.
mild|maɪld|ôn hòa|The winter was mild.|Mùa đông ôn hòa.
name|neɪm|tên, đặt tên|They named the plant after a scientist.|Họ đặt tên cây theo nhà khoa học.
origin|ˈɒrɪdʒɪn|nguồn gốc|We studied the origin of the river.|Chúng tôi nghiên cứu nguồn gốc dòng sông.
planet|ˈplænɪt|hành tinh|Earth is a planet.|Trái Đất là một hành tinh.
preserve|prɪˈzɜːv|bảo tồn|The park helps preserve wildlife.|Công viên giúp bảo tồn động vật hoang dã.
recycle|ˌriːˈsaɪkəl|tái chế|We recycle paper at school.|Chúng tôi tái chế giấy ở trường.
reptile|ˈreptaɪl|động vật bò sát|A snake is a reptile.|Rắn là bò sát.
rescue|ˈreskjuː|cứu hộ|They rescued an injured bird.|Họ cứu một con chim bị thương.
satellite|ˈsætəlaɪt|vệ tinh|A satellite sends images of Earth.|Vệ tinh gửi hình ảnh Trái Đất.
shower|ˈʃaʊə|mưa rào, vòi sen|A short shower cooled the air.|Một cơn mưa rào làm không khí mát hơn.
solar system|ˈsəʊlə ˌsɪstəm|hệ Mặt Trời|We studied the solar system.|Chúng tôi học về hệ Mặt Trời.
species|ˈspiːʃiːz|loài|Many species live in the forest.|Nhiều loài sống trong rừng.
thunder|ˈθʌndə|sấm|We heard thunder last night.|Chúng tôi nghe sấm tối qua.
wild|waɪld|hoang dã|Wild animals live here.|Động vật hoang dã sống ở đây.
wildlife|ˈwaɪldlaɪf|sinh vật hoang dã|The reserve protects wildlife.|Khu bảo tồn bảo vệ sinh vật hoang dã.
`,`
blow up|thổi phồng|They will ___ balloons for the party.
build up|tích tụ, xây dựng dần|Clouds began to ___ over the hills.
clear up|quang đãng, tốt lên|We hope the weather will ___.
go out|tắt (đèn)|The lights suddenly ___.
keep out|ngăn không cho vào|This fence helps ___ stray animals.
put down|đặt xuống|Please ___ the box.
put out|dập tắt|The story says they managed to ___ the fire.
put up|dựng, treo lên|The group will ___ a tent.
`,`
at most|nhiều nhất|The walk takes two hours ___.
at the top of|trên đỉnh|There is snow ___ the mountain.
in the beginning|lúc ban đầu|___, the project seemed difficult.
in the distance|ở phía xa|We saw mountains ___.
in total|tổng cộng|We planted ten trees ___.
on top of|ở trên|There is a bird ___ the roof.
`,`
centre|central|ở trung tâm|We met in the ___ square.
circle|circular|hình tròn|They followed a ___ route.
danger|dangerous|nguy hiểm|The road can be ___.
deep|depth|độ sâu|What is the ___ of the pool?
destroy|destruction|sự phá hủy|We discussed forest ___.
fog|foggy|có sương mù|It was a ___ morning.
garden|gardener|người làm vườn|The ___ planted flowers.
invade|invasion|sự xâm lấn|The film describes an ___.
nature|natural|tự nhiên|This is a ___ lake.
pollute|pollution|ô nhiễm|Air ___ is a problem.
`,`
afraid of|sợ|She is afraid ___ snakes.|of
aware of|nhận thức về|We are aware ___ the problem.|of
enthusiastic about|hào hứng về|They are enthusiastic ___ astronomy.|about
serious about|nghiêm túc với|He is serious ___ the project.|about
short of|thiếu|We are short ___ time.|of
escape from|thoát khỏi|The bird escaped ___ its cage.|from
prevent from|ngăn không cho|Rain prevented us ___ leaving.|from
save from|cứu khỏi|They saved the bird ___ danger.|from
think about|suy nghĩ về|Think ___ your next project.|about
worry about|lo lắng về|They worry ___ pollution.|about
damage to|tổn hại đối với|The storm caused damage ___ the roof.|to
increase in|sự gia tăng về|We saw an increase ___ visitors.|in
`,
'A visit to a nature reserve','Our class visited a local nature reserve on a mild spring day. A guide showed us several species of insects and explained how the reserve protects wildlife. We saw a small reptile near the river and watched birds in the distance. The guide asked us not to drop litter and explained why recycling matters. Later, clouds began to build up, but the weather cleared up before we left. Everyone agreed that preserving the environment is important.','Lớp tôi thăm khu bảo tồn địa phương vào một ngày xuân ôn hòa. Hướng dẫn viên cho chúng tôi xem vài loài côn trùng và giải thích cách khu bảo tồn bảo vệ sinh vật. Chúng tôi thấy một loài bò sát nhỏ gần sông và quan sát chim ở xa. Hướng dẫn viên dặn không xả rác và giải thích tầm quan trọng của tái chế. Sau đó mây tích tụ, nhưng trời quang trước khi chúng tôi rời đi. Mọi người đồng ý bảo tồn môi trường rất quan trọng.',`
The visit took place in spring.|True|Câu đầu nêu a mild spring day.
The guide showed students insects.|True|Bài đọc nêu several species of insects.
They saw a whale in the river.|Not Given|Không đề cập cá voi.
The guide encouraged dropping litter.|False|Hướng dẫn viên dặn không xả rác.
The weather improved before they left.|True|The weather cleared up before we left.
The reserve opened in 2010.|Not Given|Không nêu năm.
`,
'Write about a way to protect your local environment.','One simple way to protect our local environment is to organise a community cleaning event. Volunteers can collect litter in public spaces and recycle suitable materials. The event can also help people learn about local species and why wildlife needs protection. Students could make posters and share their knowledge with neighbours. Together, these small actions can make our surroundings cleaner and more pleasant for everyone.',
'Do you like spending time in nature?','Bạn có thích dành thời gian trong thiên nhiên không?','Yes. I enjoy walking in the countryside because I can see wildlife and relax away from busy streets.',
'Describe a natural place you enjoyed visiting.','Mô tả một nơi thiên nhiên bạn thích đến.','I visited a local nature reserve with friends. We watched birds and learned about different species. The countryside was peaceful and the view was amazing. I hope to visit again.'),
'unit-39':v('Laughing and crying',`
amusing|əˈmjuːzɪŋ|gây cười|The film was amusing.|Bộ phim gây cười.
annoy|əˈnɔɪ|làm khó chịu|Loud music can annoy neighbours.|Nhạc lớn có thể làm hàng xóm khó chịu.
attitude|ˈætɪtjuːd|thái độ|She has a positive attitude.|Cô ấy có thái độ tích cực.
bad-tempered|ˌbæd ˈtempəd|hay cáu kỉnh|He was bad-tempered that morning.|Anh ấy cáu kỉnh vào sáng đó.
behave|bɪˈheɪv|cư xử|The children behaved well.|Các em cư xử tốt.
bully|ˈbʊli|bắt nạt, kẻ bắt nạt|It is wrong to bully others.|Bắt nạt người khác là sai.
calm|kɑːm|bình tĩnh|She remained calm.|Cô ấy vẫn bình tĩnh.
celebrate|ˈselɪbreɪt|ăn mừng|We celebrate her success.|Chúng tôi ăn mừng thành công của cô.
character|ˈkærəktə|tính cách, nhân vật|The main character is kind.|Nhân vật chính tốt bụng.
depressed|dɪˈprest|buồn chán, trầm cảm tùy ngữ cảnh|The character felt depressed.|Nhân vật cảm thấy buồn chán.
embarrassing|ɪmˈbærəsɪŋ|gây xấu hổ|It was an embarrassing moment.|Đó là khoảnh khắc gây xấu hổ.
emotion|ɪˈməʊʃən|cảm xúc|Music can express emotion.|Âm nhạc có thể biểu đạt cảm xúc.
enthusiastic|ɪnˌθjuːziˈæstɪk|nhiệt tình|She is enthusiastic about art.|Cô ấy nhiệt tình với nghệ thuật.
feeling|ˈfiːlɪŋ|cảm giác|It was a wonderful feeling.|Đó là cảm giác tuyệt vời.
glad|ɡlæd|vui mừng|I am glad you came.|Tôi rất vui vì bạn đến.
hurt|hɜːt|làm đau, tổn thương|His words hurt her feelings.|Lời anh ấy làm tổn thương cảm xúc cô.
miserable|ˈmɪzərəbl|khổ sở|The character felt miserable.|Nhân vật cảm thấy khổ sở.
naughty|ˈnɔːti|nghịch ngợm|The naughty puppy hid a shoe.|Chú cún nghịch giấu một chiếc giày.
noisy|ˈnɔɪzi|ồn ào|The street was noisy.|Đường phố ồn ào.
polite|pəˈlaɪt|lịch sự|Please be polite to guests.|Hãy lịch sự với khách.
react|riˈækt|phản ứng|How did she react?|Cô ấy phản ứng thế nào?
regret|rɪˈɡret|hối tiếc|I regret my rude comment.|Tôi hối tiếc về lời nhận xét thô lỗ.
ridiculous|rɪˈdɪkjələs|nực cười, vô lý|That excuse sounds ridiculous.|Lời bào chữa đó nghe vô lý.
romantic|rəʊˈmæntɪk|lãng mạn|They watched a romantic film.|Họ xem phim lãng mạn.
rude|ruːd|thô lỗ|It was a rude reply.|Đó là lời đáp thô lỗ.
sense of humour|ˌsens əv ˈhjuːmə|khiếu hài hước|She has a great sense of humour.|Cô ấy có khiếu hài hước tuyệt vời.
shy|ʃaɪ|rụt rè|He was shy at first.|Ban đầu anh ấy rụt rè.
stress|stres|căng thẳng|Exams can cause stress.|Kỳ thi có thể gây căng thẳng.
tell a joke|tel ə dʒəʊk|kể chuyện cười|My uncle likes to tell a joke.|Chú tôi thích kể chuyện cười.
upset|ʌpˈset|buồn, khó chịu|She was upset about the news.|Cô ấy buồn về tin đó.
`,`
calm down|bình tĩnh lại|He needed a moment to ___.
cheer up|vui lên|Her message helped him ___.
come on|thôi nào, nhanh lên|___, we are going to be late!
go on|tiếp tục|Please ___ with your story.
hang on|chờ một chút|___ a moment while I find the book.
run away|chạy bỏ đi|The frightened rabbit tried to ___.
shut up|im đi (rất bất lịch sự)|The rude character shouted: ___!
speak up|nói to hơn|Please ___ so everyone can hear.
`,`
at first|ban đầu|___, I was shy.
at least|ít nhất|There were ten people ___.
at times|đôi lúc|Everyone feels nervous ___.
in secret|bí mật|They planned the surprise ___.
in spite of|mặc dù|We enjoyed the picnic ___ the rain.
in tears|đang khóc|The actor left the stage ___.
`,`
bore|bored|cảm thấy chán|The students looked ___.
comedy|comedian|diễn viên hài|The ___ told a joke.
emotion|emotional|đầy cảm xúc|It was an ___ scene.
energy|energetic|tràn đầy năng lượng|The puppy is very ___.
excite|excitement|sự hào hứng|There was great ___ before the show.
feel|feeling|cảm giác|It was a strange ___.
happy|happiness|hạnh phúc|Friendship brings ___.
hate|hatred|sự căm ghét|The novel explores ___.
noise|noisy|ồn ào|The room was too ___.
sympathy|sympathetic|cảm thông|The teacher was ___ towards him.
`,`
ashamed of|xấu hổ vì|He felt ashamed ___ his behaviour.|of
embarrassed about|ngượng về|She was embarrassed ___ her mistake.|about
frightened of|sợ|The child is frightened ___ spiders.|of
happy with|hài lòng với|I am happy ___ my result.|with
nervous about|lo lắng về|He is nervous ___ the interview.|about
scared of|sợ|She is scared ___ heights.|of
sorry for|cảm thông với|I feel sorry ___ the lonely character.|for
surprised at|ngạc nhiên trước|I was surprised ___ the news.|at
tired of|chán vì|They are tired ___ the same joke.|of
congratulate on|chúc mừng về|I congratulated her ___ her success.|on
laugh at|cười vì, cười nhạo|They laughed ___ the joke.|at
joke about|trò đùa về|He told a joke ___ school.|about
`,
'A school comedy show','Our school organised a comedy show. At first, Minh was shy and nervous about performing. His friend told an amusing joke and helped him calm down. When Minh finally stepped onto the stage, he made a small mistake but the audience reacted kindly. He continued his story and soon everyone was laughing. After the show, his classmates congratulated him on his performance. Minh was glad that he had tried something new.','Trường tôi tổ chức một buổi diễn hài. Ban đầu Minh rụt rè và lo lắng khi biểu diễn. Bạn cậu kể một chuyện cười và giúp cậu bình tĩnh. Khi Minh bước lên sân khấu, cậu mắc một lỗi nhỏ nhưng khán giả phản ứng tử tế. Cậu tiếp tục câu chuyện và mọi người sớm bật cười. Sau buổi diễn, các bạn chúc mừng màn biểu diễn của cậu. Minh vui vì đã thử điều mới.',`
Minh was nervous at first.|True|Câu thứ hai xác nhận.
His friend told a joke.|True|Câu thứ ba nói điều đó.
Minh left the stage immediately after his mistake.|False|Cậu tiếp tục kể chuyện.
The audience reacted unkindly.|False|Khán giả phản ứng kindly.
Minh received a cash prize.|Not Given|Không nói giải tiền mặt.
His classmates congratulated him.|True|Thông tin được nêu ở cuối.
`,
'Describe something that made you laugh.','Last weekend, I watched a comedy with my friends. One character had a wonderful sense of humour and often said unexpected things. At first, the story seemed quite ordinary, but it soon became very amusing. We laughed together and forgot our busy schedules for a while. After the film, we talked about our favourite scenes. I think sharing a funny experience can help people feel closer to each other.',
'What usually makes you laugh?','Điều gì thường khiến bạn cười?','Funny stories from my friends usually make me laugh. They often describe ordinary events in amusing ways.',
'Describe an amusing experience.','Mô tả một trải nghiệm vui nhộn.','I watched a comedy show at school. A shy classmate told a funny story and the whole audience laughed. I enjoyed seeing him become more confident. It was a great experience.'),
'unit-42':v('Problems and solutions',`
accident|ˈæksɪdənt|tai nạn, sự tình cờ|I deleted the note by accident.|Tôi vô tình xóa ghi chú.
assume|əˈsjuːm|giả định|Do not assume everyone agrees.|Đừng giả định mọi người đều đồng ý.
cause|kɔːz|nguyên nhân, gây ra|What caused the problem?|Điều gì gây ra vấn đề?
claim|kleɪm|tuyên bố, cho rằng|He claims the plan will work.|Anh ấy cho rằng kế hoạch sẽ hiệu quả.
complain|kəmˈpleɪn|phàn nàn|Customers complained about delays.|Khách phàn nàn về sự chậm trễ.
convince|kənˈvɪns|thuyết phục|She convinced me to try again.|Cô ấy thuyết phục tôi thử lại.
criticise|ˈkrɪtɪsaɪz|chỉ trích|They criticised the decision.|Họ chỉ trích quyết định.
deny|dɪˈnaɪ|phủ nhận|He denied breaking the vase.|Anh ấy phủ nhận làm vỡ lọ.
discussion|dɪˈskʌʃən|cuộc thảo luận|We had a useful discussion.|Chúng tôi có cuộc thảo luận hữu ích.
doubt|daʊt|nghi ngờ|I doubt that this is correct.|Tôi nghi ngờ điều này đúng.
encourage|ɪnˈkʌrɪdʒ|khuyến khích|Teachers encourage us to ask questions.|Giáo viên khuyến khích chúng tôi đặt câu hỏi.
get rid of|ɡet ˈrɪd əv|loại bỏ|We got rid of unwanted papers.|Chúng tôi bỏ những giấy tờ không cần.
gossip|ˈɡɒsɪp|chuyện phiếm|They avoid gossip at work.|Họ tránh chuyện phiếm ở nơi làm việc.
ideal|aɪˈdɪəl|lý tưởng|This room is ideal for study.|Phòng này lý tưởng để học.
insult|ɪnˈsʌlt|xúc phạm|Do not insult other people.|Đừng xúc phạm người khác.
investigate|ɪnˈvestɪɡeɪt|điều tra|They investigated the cause of the error.|Họ tìm hiểu nguyên nhân lỗi.
negative|ˈneɡətɪv|tiêu cực|He received negative feedback.|Anh ấy nhận phản hồi tiêu cực.
positive|ˈpɒzətɪv|tích cực|Her feedback was positive.|Phản hồi của cô ấy tích cực.
praise|preɪz|khen ngợi|She praised their teamwork.|Cô ấy khen tinh thần làm việc nhóm.
pretend|prɪˈtend|giả vờ|He pretended to be asleep.|Anh ấy giả vờ ngủ.
purpose|ˈpɜːpəs|mục đích|What is the purpose of this tool?|Mục đích của công cụ này là gì?
refuse|rɪˈfjuːz|từ chối|She refused to sign the form.|Cô ấy từ chối ký mẫu đơn.
result|rɪˈzʌlt|kết quả|We were happy with the result.|Chúng tôi hài lòng với kết quả.
rumour|ˈruːmə|tin đồn|The rumour was false.|Tin đồn không đúng.
sensible|ˈsensəbl|hợp lý|That sounds sensible.|Điều đó nghe hợp lý.
serious|ˈsɪəriəs|nghiêm trọng, nghiêm túc|The team discussed a serious problem.|Nhóm thảo luận vấn đề nghiêm trọng.
spare|speə|dự phòng, rảnh|I have a spare pen.|Tôi có bút dự phòng.
theory|ˈθɪəri|lý thuyết|We tested our theory.|Chúng tôi kiểm tra lý thuyết.
thought|θɔːt|suy nghĩ|She shared her thoughts.|Cô ấy chia sẻ suy nghĩ.
warn|wɔːn|cảnh báo|The sign warns visitors about the steps.|Biển cảnh báo khách về bậc thang.
`,`
hang up|treo lên|Please ___ your coat.
pick up|nhặt lên|Could you ___ that paper?
put back|đặt lại chỗ cũ|Please ___ the book after reading it.
run out of|hết, cạn|We must not ___ paper.
share out|chia đều|Let's ___ the tasks between us.
sort out|giải quyết, sắp xếp|We need to ___ the problem.
watch out|cẩn thận|___ for the step.
work out|tìm ra, tính ra|Can you ___ the answer?
`,`
by accident|vô tình|I closed the document ___.
in a mess|bừa bộn, hỗn loạn|The room was ___.
in danger of|có nguy cơ|The project is ___ being cancelled.
in my view|theo quan điểm tôi|___, the plan is sensible.
in trouble|gặp rắc rối|The character is ___.
under pressure|chịu áp lực|The team worked ___.
`,`
advice|advise|khuyên|I would ___ you to check the instructions.
confuse|confusion|sự nhầm lẫn|The new rule caused ___.
except|exception|ngoại lệ|There is one ___ to the rule.
help|helpful|hữu ích|Your explanation was very ___.
luck|luckily|may mắn thay|___, we found the missing file.
prefer|preference|sở thích, ưu tiên|What is your ___?
recommend|recommendation|lời đề xuất|Her ___ was useful.
refuse|refusal|sự từ chối|We discussed his ___.
solve|solution|giải pháp|We need a ___ to the problem.
suggest|suggestion|lời đề nghị|Thank you for your ___.
`,`
sure about|chắc chắn về|Are you sure ___ the answer?|about
advise against|khuyên không nên|I advise ___ rushing the decision.|against
agree with|đồng ý với|I agree ___ your suggestion.|with
approve of|tán thành|They approve ___ the plan.|of
believe in|tin vào|We believe ___ teamwork.|in
deal with|xử lý|She knows how to deal ___ complaints.|with
happen to|xảy đến với|What happened ___ your computer?|to
hide from|giấu, trốn khỏi|He hid the gift ___ his sister.|from
insist on|khăng khăng đòi|She insists ___ checking the result.|on
rely on|dựa vào|We rely ___ each other.|on
solution to|giải pháp cho|We found a solution ___ the problem.|to
advantage of|lợi thế của|What is the advantage ___ this method?|of
`,
'A team solves a problem','A group of students were preparing a presentation when their computer stopped working. At first, they assumed that all their work was lost. Instead of criticising each other, they had a calm discussion and investigated the cause. Linh suggested using a spare computer, and another student found a saved copy of the slides. The team shared out the remaining tasks and worked out a solution. In the end, the presentation went well and the teacher praised their positive attitude.','Một nhóm học sinh đang chuẩn bị bài thuyết trình thì máy tính ngừng hoạt động. Ban đầu họ cho rằng toàn bộ công việc đã mất. Thay vì chỉ trích nhau, họ bình tĩnh thảo luận và tìm nguyên nhân. Linh đề nghị dùng máy dự phòng, một bạn khác tìm được bản lưu của slide. Nhóm chia nhiệm vụ còn lại và tìm ra giải pháp. Cuối cùng bài thuyết trình diễn ra tốt đẹp và giáo viên khen thái độ tích cực.',`
The team was preparing a presentation.|True|Câu mở đầu xác nhận.
They criticised one another.|False|Instead of criticising each other cho biết họ không làm thế.
Linh suggested using a spare computer.|True|Thông tin được nêu trực tiếp.
They found no copy of the slides.|False|Một học sinh tìm bản lưu.
The teacher gave them full marks.|Not Given|Chỉ nói giáo viên khen, không nêu điểm.
The presentation went well.|True|Câu cuối xác nhận.
`,
'Write about a problem you solved with a friend.','Last month, my friend and I had a problem with a school project. We could not find an important file before a presentation. At first, we felt under pressure, but we decided to investigate the cause. My friend suggested checking our backups, and I searched our shared folder. Luckily, we found an earlier copy. We learned that regular backups and calm discussions are useful when dealing with unexpected problems.',
'How do you usually deal with problems?','Bạn thường xử lý vấn đề như thế nào?','I try to understand the cause first. Then I discuss possible solutions with someone I trust.',
'Describe a difficult problem you solved.','Mô tả vấn đề khó bạn đã giải quyết.','I once lost part of a computer project. I checked my files and asked a friend for advice. We found a saved copy and restored the project. It taught me to keep backups and remain calm.'),
};
