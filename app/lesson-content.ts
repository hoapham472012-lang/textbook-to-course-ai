import { buildRemainingLessons } from './lessons/more-lessons';
import { type Lesson, type Question, type LessonSection } from './learning-data';
import { data } from './unit03-data';
import { cards, explanations, readingVI, translationModels, speaking, part2 } from './enrichment';

const q = (prompt: string, options: string[], answer: string, explanation: string): Question =>
  ({ prompt, options, answer, explanation });

const unit01: Lesson = {
  minutes: 75,
  objectives: [
    'Distinguish habits and temporary actions — Phân biệt thói quen và hành động tạm thời.',
    'Use do/does and am/is/are correctly — Dùng đúng trợ động từ.',
    'Recognise stative verbs — Nhận diện động từ trạng thái.'
  ],
  sections: [
    {
      id: '0', title: 'Present Simple — Hiện tại đơn',
      theory: [
        'Use the present simple for habits, routines, facts and permanent situations. Dùng cho thói quen, lịch sinh hoạt, sự thật và tình huống ổn định.',
        'Khẳng định: S + V(s/es). Phủ định: S + do/does not + V. Câu hỏi: Do/Does + S + V?',
        'Với he/she/it, thêm -s/-es ở câu khẳng định. Sau does/doesn’t dùng động từ nguyên mẫu.',
        'Dấu hiệu thường gặp: usually, often, every day. Trạng từ tần suất đứng trước động từ thường, sau be.',
        'Example: My sister studies English every evening. — Chị tôi học tiếng Anh mỗi tối.'
      ],
      questions: [
        q('Hoa ___ English every morning.', ['study','studies','is studying'], 'studies', 'Every morning chỉ thói quen. Hoa là ngôi thứ ba số ít nên study → studies.'),
        q('My friends ___ live near the school.', ['does not','are not','do not'], 'do not', 'Friends là chủ ngữ số nhiều; phủ định hiện tại đơn dùng do not + V.'),
        q('___ your brother play tennis on Sundays?', ['Does','Do','Is'], 'Does', 'Brother là ngôi thứ ba số ít. Sau does, dùng play nguyên mẫu.'),
        q('She usually ___ (finish) work at five.', [], 'finishes', 'Finish kết thúc bằng -sh, ngôi thứ ba số ít thêm -es.')
      ]
    },
    {
      id: '1', title: 'Present Continuous — Hiện tại tiếp diễn',
      theory: [
        'Use the present continuous for actions happening now, temporary situations and repeated annoying behaviour. Dùng cho hành động đang diễn ra, tình huống tạm thời và hành vi gây khó chịu lặp lại (thường với always).',
        'Khẳng định: S + am/is/are + V-ing. Phủ định: S + am/is/are not + V-ing. Câu hỏi: Am/Is/Are + S + V-ing?',
        'Example: I am working from home this week. — Tuần này tôi đang làm việc tại nhà.',
        'Compare: I work in Hanoi. (ổn định) / I am working in Da Nang this month. (tạm thời).'
      ],
      questions: [
        q('Listen! Someone ___ the piano.', ['plays','is playing','play'], 'is playing', 'Listen! cho biết hành động đang xảy ra. Someone đi với is.'),
        q('We ___ a new project this week.', ['are developing','develops','am developing'], 'are developing', 'This week diễn tả một tình huống tạm thời; we đi với are.'),
        q('Why ___ you laughing?', ['do','is','are'], 'are', 'You + are + V-ing.'),
        q('Please be quiet. She ___ (sleep) now.', [], 'is sleeping', 'Now và yêu cầu giữ im lặng cho biết hành động đang diễn ra.')
      ]
    },
    {
      id: '2', title: 'Stative Verbs — Động từ trạng thái',
      theory: [
        'Stative verbs describe states, not actions. Chúng diễn tả trạng thái, cảm xúc, ý kiến hoặc sở hữu và thường không dùng ở dạng tiếp diễn.',
        'Các từ thường gặp: know, believe, understand, like, love, prefer, need, want, belong, own.',
        'Example: I understand the lesson. — Tôi hiểu bài. Không dùng I am understanding trong ngữ cảnh này.',
        'Một số động từ có thể đổi nghĩa: I think it is useful (ý kiến) / I am thinking about my project (đang suy nghĩ); I have a book (sở hữu) / I am having lunch (đang ăn trưa).'
      ],
      questions: [
        q('I ___ your answer.', ['am understanding','understand','understands'], 'understand', 'Understand diễn tả trạng thái nhận thức.'),
        q('She ___ a new laptop.', ['has','is having','have'], 'has', 'Have mang nghĩa sở hữu, dùng hiện tại đơn.'),
        q('He ___ about moving to another city right now.', ['thinks','is thinking','think'], 'is thinking', 'Think about ở đây là hoạt động đang suy nghĩ, có thể dùng tiếp diễn.'),
        q('This bag ___ to my sister.', ['is belonging','belong','belongs'], 'belongs', 'Belong chỉ quan hệ sở hữu và không thường dùng tiếp diễn.')
      ]
    },
    {
      id: '3', title: 'Reading — A new study routine',
      theory: ['Đọc để nhận diện tình huống ổn định và tạm thời. Gạch chân những động từ ở hiện tại đơn hoặc tiếp diễn.'],
      reading: {
        english: 'Lan studies English every evening. She works in an office and usually gets home at six. This month, she is preparing for a language exam. She is taking an online course and practising with a friend. She believes regular practice is important.',
        vietnamese: 'Lan học tiếng Anh mỗi tối. Cô ấy làm việc ở văn phòng và thường về nhà lúc sáu giờ. Tháng này cô ấy đang chuẩn bị cho một kỳ thi ngoại ngữ. Cô đang học một khóa trực tuyến và luyện tập với một người bạn. Cô tin rằng luyện tập đều đặn rất quan trọng.'
      },
      questions: [
        q('When does Lan usually get home?', ['At five','At six','At seven'], 'At six', 'Câu thứ hai nêu rõ she usually gets home at six.'),
        q('Why is Lan taking an online course this month?', ['To prepare for an exam','To find a new office','To teach English'], 'To prepare for an exam', 'Cô ấy đang chuẩn bị cho kỳ thi ngoại ngữ trong tháng này.')
      ]
    },
    {
      id: '4', title: 'Writing & Speaking — Daily routine',
      theory: ['Kết hợp hiện tại đơn để nói về thói quen và hiện tại tiếp diễn để nói về việc đang thực hiện.'],
      writing: {
        prompt: 'Describe your daily routine and what you are doing differently this week.',
        guidance: 'Viết 60–100 từ. Dùng ít nhất 3 câu hiện tại đơn và 2 câu hiện tại tiếp diễn.',
        min: 60, max: 100,
        model: 'I usually get up at seven and have breakfast at home. I study English for thirty minutes every morning. After work, I often read a book or listen to music. This week, I am preparing for an interview, so I am spending more time on speaking practice. I am also working on a small website. I believe a good routine helps me learn more effectively.'
      },
      speaking: [
        {key:'speaking-0', prompt:'What do you usually do in the morning?', translation:'Bạn thường làm gì vào buổi sáng?', guidance:'Answer + detail + example (20–30 giây).', model:'I usually have breakfast and study English. I try to learn five new words every morning because I want to improve my vocabulary.'},
        {key:'speaking2', prompt:'Describe a change you are making to your daily routine.', translation:'Mô tả một thay đổi bạn đang thực hiện trong thói quen hằng ngày.', guidance:'Chuẩn bị 1 phút. Nói về thói quen cũ, thay đổi hiện tại và lý do.', model:'I usually study late at night, but this week I am trying a different routine. I am waking up earlier and practising English before breakfast. I think this will help me concentrate better.'}
      ]
    }
  ]
};

const unit02: Lesson = {
  minutes: 75,
  objectives: [
    'Describe completed past events — Kể về sự kiện đã xảy ra.',
    'Combine past simple and past continuous — Kết hợp hai thì quá khứ.',
    'Describe past habits with used to — Nói về thói quen trong quá khứ.'
  ],
  sections: [
    {
      id: '0', title: 'Past Simple — Quá khứ đơn',
      theory: [
        'Use the past simple for finished events and past states. Dùng cho sự kiện hoặc trạng thái đã kết thúc trong quá khứ.',
        'Khẳng định: S + V-ed/V2. Phủ định: S + did not + V. Câu hỏi: Did + S + V?',
        'Với be: I/he/she/it was; you/we/they were. Không dùng did với was/were.',
        'Example: I visited my grandmother last Sunday. — Chủ nhật trước tôi đến thăm bà.',
        'Dấu hiệu: yesterday, last week, two days ago. Sau did/didn’t dùng nguyên mẫu.'
      ],
      questions: [
        q('We ___ to the library yesterday.', ['go','went','were going'], 'went', 'Yesterday và sự kiện hoàn tất: go → went.'),
        q('Did she ___ the match?', ['watched','watch','watches'], 'watch', 'Sau did dùng động từ nguyên mẫu.'),
        q('They ___ at home last night.', ['were','was','are'], 'were', 'They đi với were trong quá khứ.'),
        q('He ___ (finish) his homework last night.', [], 'finished', 'Động từ có quy tắc thêm -ed.')
      ]
    },
    {
      id: '1', title: 'Past Continuous — Quá khứ tiếp diễn',
      theory: [
        'Use past continuous for actions in progress at a particular past time. Dùng cho hành động đang diễn ra tại một thời điểm trong quá khứ.',
        'Công thức: S + was/were + V-ing. Phủ định thêm not; câu hỏi đảo was/were lên trước chủ ngữ.',
        'Khi đang làm một việc thì việc khác chen vào: While I was reading, the phone rang. — Khi tôi đang đọc sách thì điện thoại reo.',
        'Hai hành động đang diễn ra song song: While I was cooking, my brother was studying.'
      ],
      questions: [
        q('At 8 p.m. yesterday, I ___ dinner.', ['am cooking','was cooking','cook'], 'was cooking', 'Một hoạt động đang diễn ra tại thời điểm quá khứ.'),
        q('While we ___ home, it started to rain.', ['were walking','walk','are walking'], 'were walking', 'Hành động đi bộ đang diễn ra khi mưa bắt đầu.'),
        q('What ___ you doing when I called?', ['did','was','were'], 'were', 'You + were + V-ing.'),
        q('She was reading when the lights ___.', ['went out','go out','are going out'], 'went out', 'Sự kiện đột ngột chen vào dùng quá khứ đơn.')
      ]
    },
    {
      id: '2', title: 'Used to — Thói quen trong quá khứ',
      theory: [
        'Used to + base verb describes a past habit or state that is no longer true. Used to + V chỉ thói quen hoặc trạng thái từng tồn tại nhưng nay không còn.',
        'Khẳng định: S + used to + V. Phủ định: S + did not use to + V. Câu hỏi: Did + S + use to + V?',
        'Example: I used to play football every weekend, but now I play tennis. — Tôi từng chơi bóng đá mỗi cuối tuần nhưng giờ chơi tennis.',
        'Phân biệt be used to + N/V-ing (quen với điều gì) và used to + V (từng làm).'
      ],
      questions: [
        q('I ___ collect stamps when I was a child.', ['used to','use to','am used to'], 'used to', 'Thói quen trước đây dùng used to + V.'),
        q('Did your father ___ work here?', ['used to','use to','uses to'], 'use to', 'Sau did, dùng use to.'),
        q('She didn’t ___ like vegetables.', ['used to','use to','using to'], 'use to', 'Didn’t + use to + V.'),
        q('I am used to ___ early.', ['get up','getting up','got up'], 'getting up', 'Be used to + danh từ/V-ing, nghĩa là đã quen.')
      ]
    },
    {
      id: '3', title: 'Reading — An unexpected evening',
      theory: ['Đọc và xác định hành động đang diễn ra, sự kiện chen vào và thói quen trong quá khứ.'],
      reading: {
        english: 'Last Friday, Minh was walking home when he met an old friend. They used to play basketball together at school, but they had very different routines after graduation. They went to a café and talked for an hour. Minh decided to join a sports club again.',
        vietnamese: 'Thứ Sáu trước, Minh đang đi bộ về nhà thì gặp một người bạn cũ. Họ từng chơi bóng rổ cùng nhau ở trường nhưng có thói quen rất khác nhau sau khi tốt nghiệp. Họ đến quán cà phê và trò chuyện một giờ. Minh quyết định tham gia câu lạc bộ thể thao trở lại.'
      },
      questions: [
        q('What was Minh doing when he met his friend?', ['Walking home','Playing basketball','Drinking coffee'], 'Walking home', 'Đoạn mở đầu nói Minh was walking home.'),
        q('What did they use to do together?', ['Study at a café','Play basketball','Join a language class'], 'Play basketball', 'Câu thứ hai nêu thói quen chơi bóng rổ.')
      ]
    },
    {
      id: '4', title: 'Writing & Speaking — A memory',
      theory: ['Sắp xếp câu chuyện theo mốc thời gian. Dùng while/when để kết nối hành động nền và sự kiện.'],
      writing: {
        prompt: 'Write about an enjoyable day you remember.',
        guidance: '60–100 từ. Dùng quá khứ đơn, quá khứ tiếp diễn và used to ít nhất một lần.',
        min:60, max:100,
        model:'Last summer, I visited my childhood friend. We used to play board games together after school. While we were having lunch, we remembered many funny stories from our school days. Then we walked around the town and took some photos. We bought ice cream in a small shop near the park. I enjoyed the day because it reminded me of a happy time in my life.'
      },
      speaking:[
        {key:'speaking-0', prompt:'What did you do last weekend?', translation:'Bạn đã làm gì cuối tuần trước?', guidance:'Trả lời trực tiếp, thêm thời gian, hoạt động và cảm nhận.', model:'I went to a café with my friends. We talked about our study plans and played a board game. I really enjoyed it.'},
        {key:'speaking2', prompt:'Describe a hobby you used to enjoy.', translation:'Mô tả một sở thích trước đây của bạn.', guidance:'Nói về sở thích, thời gian, người cùng tham gia và lý do dừng lại.', model:'I used to play badminton with my classmates after school. We met twice a week and often played until it got dark. I stopped when I became busy with university, but I still remember those days.'}
      ]
    }
  ]
};

// Chuyển dữ liệu cũ của Unit 03 sang schema dùng chung. Giữ ID của
// từng nhóm câu hỏi, bài viết, ghi chú Speaking và các chỉ số Flashcard.
const u3Quiz = (g: number): Question[] => data.groups[g].map((question, i) => ({
  ...question, explanation: explanations[g][i]
}));
const vocabularySections: LessonSection[] = [
  {
    id:'0', title:'Vocabulary — Từ vựng chủ đề',
    theory:['Đọc từ, nghe phát âm, đoán nghĩa trước khi lật thẻ. Sau đó đặt câu và chọn từ phù hợp trong ngữ cảnh.'],
    cards:data.words.map(([word, meaning], i)=>({
      word, meaning, ipa:cards[i][0], example:cards[i][1], translation:cards[i][2]
    })),
    questions:u3Quiz(0)
  },
  {
    id:'1', title:'Phrasal Verbs — Cụm động từ',
    theory:[
      'Học cụm động từ như một đơn vị nghĩa: give up (từ bỏ), take up (bắt đầu), carry on (tiếp tục).',
      'Give up, take up, carry on có thể dùng với V-ing. I want to take up swimming. — Tôi muốn bắt đầu học bơi.',
      'Turn down/up chỉ giảm/tăng âm lượng; send off chỉ đuổi cầu thủ khỏi sân.'
    ],
    table:data.tables[0], questions:u3Quiz(1)
  },
  {
    id:'2', title:'Prepositional Phrases — Cụm giới từ',
    theory:['Học cả cụm: for a long time, for fun, in the middle of, in time for, on CD/DVD/video, on stage.',
    'In time: kịp lúc; on time: đúng giờ theo lịch.'],
    table:[['for a long time','trong một thời gian dài'],['for fun','cho vui'],['in the middle of','ở giữa'],['in time for','kịp lúc'],['on CD/DVD/video','trên đĩa/video'],['on stage','trên sân khấu']],
    questions:u3Quiz(2)
  },
  {
    id:'3', title:'Word Formation — Cấu tạo từ',
    theory:['Xác định loại từ cần điền: a/an/the + cụm danh từ; tính từ bổ nghĩa cho danh từ; very + tính từ/trạng từ.',
      'She is an active person. — Cô ấy năng động. He is a famous actor. — Anh ấy là diễn viên nổi tiếng.'],
    table:[['act','action, (in)active, actor'],['athlete','athletic, athletics'],['child','children, childhood'],['collect','collection, collector'],['entertain','entertainment'],['hero','heroic, heroine'],['music','musical, musician'],['play','player, playful'],['sail','sailing, sailor'],['sing','sang, sung, song, singer, singing']],
    questions:u3Quiz(3)
  },
  {
    id:'4', title:'Word Patterns — Cấu trúc cố định',
    theory:['Học giới từ đi kèm tính từ, động từ và danh từ. Sau giới từ có thể dùng danh từ hoặc V-ing: interested in learning, good at playing.'],
    table:data.tables[1], questions:u3Quiz(4)
  },
  {
    id:'5', title:'Reading — The importance of hobbies',
    theory:['True: thông tin đúng theo bài. False: trái ngược với bài. Not Given: bài không cung cấp đủ thông tin.'],
    reading:{english:data.passage, vietnamese:readingVI.join('\n\n')},
    questions:u3Quiz(5)
  },
  {
    id:'6', title:'Writing — My favourite hobby',
    theory:['Topic sentence → Frequency → Reason → Benefit → Conclusion.',
      'My favourite hobby is... / I usually... in my free time. / I enjoy it because... / It helps me... / In the future, I want to...'],
    translations:data.translations.map((prompt,i)=>({prompt,model:translationModels[i]})),
    writing:{prompt:'My favourite hobby',guidance:'Viết 60–100 từ về sở thích, tần suất, lý do và lợi ích.',model:data.model,min:60,max:100}
  },
  {
    id:'7', title:'Speaking — Hobbies and leisure',
    theory:['Part 1: Answer + Reason + Example (20–30 giây). Part 2: chuẩn bị 1 phút, nói 1–2 phút.'],
    speaking:[
      ...speaking.map(([prompt,translation,model],i)=>({key:'speaking-'+i,prompt,translation,model,guidance:'Speaking Part 1 · Answer + Reason + Example'})),
      {key:'speaking2',prompt:'Describe a hobby you enjoy.',translation:'Mô tả một sở thích bạn yêu thích.',guidance:'Speaking Part 2 · What it is / When you started / How often / Why you enjoy it.',model:part2}
    ]
  }
];
const unit03: Lesson = {
  minutes:120,
  objectives:['Ghi nhớ 30 từ chủ đề với IPA và ví dụ song ngữ.', 'Vận dụng cụm động từ, giới từ, cấu tạo từ và cấu trúc cố định.', 'Dùng từ đã học trong Reading, Writing và Speaking.'],
  sections:vocabularySections
};

// Review dùng dữ liệu từ các Unit — không cần tạo một trang JSX riêng.
const review01: Lesson = {
  minutes:35,
  objectives:['Ôn hiện tại đơn, hiện tại tiếp diễn, quá khứ đơn, quá khứ tiếp diễn, used to và từ vựng giải trí.'],
  sections:[
    {id:'0',title:'Review — Present tenses',theory:['Ôn Unit 01: thói quen và trạng thái dùng hiện tại đơn; hành động đang diễn ra dùng tiếp diễn.'],questions:unit01.sections.slice(0,3).flatMap(s=>s.questions!.slice(0,2))},
    {id:'1',title:'Review — Past tenses',theory:['Ôn Unit 02: sự kiện hoàn tất dùng quá khứ đơn, hành động nền dùng tiếp diễn; used to cho thói quen cũ.'],questions:unit02.sections.slice(0,3).flatMap(s=>s.questions!.slice(0,2))},
    {id:'2',title:'Review — Fun and games',theory:['Ôn các từ chủ đề và cụm động từ ở Unit 03 trước khi nộp bài.'],questions:[...u3Quiz(0).slice(0,4),...u3Quiz(1).slice(0,4)]}
  ]
};

const baseLessons: Record<string, Lesson> = {
  'unit-01':unit01, 'unit-02':unit02, 'unit-03':unit03, 'review-01':review01
};

export const lessons: Record<string, Lesson> = {
  ...baseLessons,
  ...buildRemainingLessons(baseLessons),
};
