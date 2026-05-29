// SBTI性格测试题库数据

const testQuestions = [
    // E/I维度 - 内向/外向 (1-16)
    {
        id: 1,
        dimension: 'EI',
        tendency: 'E',
        text: '在社交活动中，你会感到精力充沛和兴奋。',
        category: 'social'
    },
    {
        id: 2,
        dimension: 'EI',
        tendency: 'I',
        text: '你更喜欢一对一的深入对话而不是大型聚会。',
        category: 'social'
    },
    {
        id: 3,
        dimension: 'EI',
        tendency: 'E',
        text: '你经常主动与陌生人开始对话。',
        category: 'social'
    },
    {
        id: 4,
        dimension: 'EI',
        tendency: 'I',
        text: '独自工作时你感到最放松。',
        category: 'work'
    },
    {
        id: 5,
        dimension: 'EI',
        tendency: 'E',
        text: '你希望经常与同事互动和协作。',
        category: 'work'
    },
    {
        id: 6,
        dimension: 'EI',
        tendency: 'I',
        text: '你需要安静的时间来恢复能量。',
        category: 'personal'
    },
    {
        id: 7,
        dimension: 'EI',
        tendency: 'E',
        text: '你在聚会或活动中认识很多朋友。',
        category: 'social'
    },
    {
        id: 8,
        dimension: 'EI',
        tendency: 'I',
        text: '你倾向于思考后再发言。',
        category: 'communication'
    },
    {
        id: 9,
        dimension: 'EI',
        tendency: 'E',
        text: '你喜欢在众人面前表现自己。',
        category: 'presentation'
    },
    {
        id: 10,
        dimension: 'EI',
        tendency: 'I',
        text: '在团队会议中，你比较安静和保留。',
        category: 'work'
    },
    {
        id: 11,
        dimension: 'EI',
        tendency: 'E',
        text: '你经常参加各种社交活动和聚会。',
        category: 'social'
    },
    {
        id: 12,
        dimension: 'EI',
        tendency: 'I',
        text: '你有一个小而亲密的朋友圈。',
        category: 'relationships'
    },
    {
        id: 13,
        dimension: 'EI',
        tendency: 'E',
        text: '你是聚会中的"社交蝴蝶"。',
        category: 'social'
    },
    {
        id: 14,
        dimension: 'EI',
        tendency: 'I',
        text: '你更喜欢线上交流而不是面对面交流。',
        category: 'communication'
    },
    {
        id: 15,
        dimension: 'EI',
        tendency: 'E',
        text: '你快速建立新的关系和连接。',
        category: 'relationships'
    },
    {
        id: 16,
        dimension: 'EI',
        tendency: 'I',
        text: '你在大型活动中感到疲惫。',
        category: 'personal'
    },

    // S/N维度 - 感知/直觉 (17-32)
    {
        id: 17,
        dimension: 'SN',
        tendency: 'S',
        text: '你关注现在而不是未来的可能性。',
        category: 'thinking'
    },
    {
        id: 18,
        dimension: 'SN',
        tendency: 'N',
        text: '你经常看到事物之间隐藏的联系和含义。',
        category: 'thinking'
    },
    {
        id: 19,
        dimension: 'SN',
        tendency: 'S',
        text: '你倾向于使用常识而不是直觉。',
        category: 'decision'
    },
    {
        id: 20,
        dimension: 'SN',
        tendency: 'N',
        text: '你对新思想和创意充满热情。',
        category: 'interests'
    },
    {
        id: 21,
        dimension: 'SN',
        tendency: 'S',
        text: '你更关心现实而不是理论。',
        category: 'thinking'
    },
    {
        id: 22,
        dimension: 'SN',
        tendency: 'N',
        text: '你经常陷入思考"假如"的问题中。',
        category: 'thinking'
    },
    {
        id: 23,
        dimension: 'SN',
        tendency: 'S',
        text: '你喜欢遵循既定的程序和规则。',
        category: 'work'
    },
    {
        id: 24,
        dimension: 'SN',
        tendency: 'N',
        text: '你对细节感到厌烦。',
        category: 'work'
    },
    {
        id: 25,
        dimension: 'SN',
        tendency: 'S',
        text: '你是一个注重细节的人。',
        category: 'work'
    },
    {
        id: 26,
        dimension: 'SN',
        tendency: 'N',
        text: '你经常在白日梦中迷失。',
        category: 'personal'
    },
    {
        id: 27,
        dimension: 'SN',
        tendency: 'S',
        text: '你依赖过去的经验来做决定。',
        category: 'decision'
    },
    {
        id: 28,
        dimension: 'SN',
        tendency: 'N',
        text: '你对模式和象征意义很敏感。',
        category: 'thinking'
    },
    {
        id: 29,
        dimension: 'SN',
        tendency: 'S',
        text: '你是一个务实的人。',
        category: 'personal'
    },
    {
        id: 30,
        dimension: 'SN',
        tendency: 'N',
        text: '你经常看到隐喻和类比。',
        category: 'thinking'
    },
    {
        id: 31,
        dimension: 'SN',
        tendency: 'S',
        text: '你喜欢按计划进行。',
        category: 'personal'
    },
    {
        id: 32,
        dimension: 'SN',
        tendency: 'N',
        text: '你更喜欢灵活性而不是结构。',
        category: 'personal'
    },

    // T/F维度 - 思考/情感 (33-48)
    {
        id: 33,
        dimension: 'TF',
        tendency: 'T',
        text: '你基于逻辑而不是情感做决定。',
        category: 'decision'
    },
    {
        id: 34,
        dimension: 'TF',
        tendency: 'F',
        text: '你在决定时考虑他人的感受。',
        category: 'decision'
    },
    {
        id: 35,
        dimension: 'TF',
        tendency: 'T',
        text: '你被称为冷静和客观的人。',
        category: 'personality'
    },
    {
        id: 36,
        dimension: 'TF',
        tendency: 'F',
        text: '你被称为富有同情心和体贴的人。',
        category: 'personality'
    },
    {
        id: 37,
        dimension: 'TF',
        tendency: 'T',
        text: '你不受个人偏见的影响。',
        category: 'thinking'
    },
    {
        id: 38,
        dimension: 'TF',
        tendency: 'F',
        text: '你经常被他人的问题所困扰。',
        category: 'emotions'
    },
    {
        id: 39,
        dimension: 'TF',
        tendency: 'T',
        text: '你认为真相比感情更重要。',
        category: 'values'
    },
    {
        id: 40,
        dimension: 'TF',
        tendency: 'F',
        text: '你在冲突中倾向于寻求和谐。',
        category: 'relationships'
    },
    {
        id: 41,
        dimension: 'TF',
        tendency: 'T',
        text: '你喜欢批判性地分析事物。',
        category: 'thinking'
    },
    {
        id: 42,
        dimension: 'TF',
        tendency: 'F',
        text: '你优先考虑人际关系和协调。',
        category: 'relationships'
    },
    {
        id: 43,
        dimension: 'TF',
        tendency: 'T',
        text: '你在处理困难情况时保持距离。',
        category: 'emotions'
    },
    {
        id: 44,
        dimension: 'TF',
        tendency: 'F',
        text: '你在为团队做出牺牲时感到满意。',
        category: 'values'
    },
    {
        id: 45,
        dimension: 'TF',
        tendency: 'T',
        text: '你欣赏能力和效率。',
        category: 'values'
    },
    {
        id: 46,
        dimension: 'TF',
        tendency: 'F',
        text: '你欣赏忠诚和品质。',
        category: 'values'
    },
    {
        id: 47,
        dimension: 'TF',
        tendency: 'T',
        text: '你在工作中是直率的。',
        category: 'work'
    },
    {
        id: 48,
        dimension: 'TF',
        tendency: 'F',
        text: '你在给他人反馈时很体贴。',
        category: 'work'
    },

    // P/J维度 - 知觉/判断 (49-64)
    {
        id: 49,
        dimension: 'PJ',
        tendency: 'P',
        text: '你喜欢保持选择的开放性。',
        category: 'lifestyle'
    },
    {
        id: 50,
        dimension: 'PJ',
        tendency: 'J',
        text: '你喜欢有明确的计划和时间表。',
        category: 'lifestyle'
    },
    {
        id: 51,
        dimension: 'PJ',
        tendency: 'P',
        text: '你认为过度计划会受到限制。',
        category: 'thinking'
    },
    {
        id: 52,
        dimension: 'PJ',
        tendency: 'J',
        text: '你在提交截止日期前完成任务。',
        category: 'work'
    },
    {
        id: 53,
        dimension: 'PJ',
        tendency: 'P',
        text: '你适应能力强，随处可得。',
        category: 'personality'
    },
    {
        id: 54,
        dimension: 'PJ',
        tendency: 'J',
        text: '你更喜欢预先知道期望。',
        category: 'work'
    },
    {
        id: 55,
        dimension: 'PJ',
        tendency: 'P',
        text: '你经常推迟非紧急任务。',
        category: 'work'
    },
    {
        id: 56,
        dimension: 'PJ',
        tendency: 'J',
        text: '你是有组织的并有系统的方法。',
        category: 'personal'
    },
    {
        id: 57,
        dimension: 'PJ',
        tendency: 'P',
        text: '你喜欢即兴创作而不是提前计划。',
        category: 'lifestyle'
    },
    {
        id: 58,
        dimension: 'PJ',
        tendency: 'J',
        text: '你在完成任务时感到满足。',
        category: 'personal'
    },
    {
        id: 59,
        dimension: 'PJ',
        tendency: 'P',
        text: '你的生活空间往往很混乱。',
        category: 'personal'
    },
    {
        id: 60,
        dimension: 'PJ',
        tendency: 'J',
        text: '你的工作空间井井有条。',
        category: 'personal'
    },
    {
        id: 61,
        dimension: 'PJ',
        tendency: 'P',
        text: '你发现长期规划很困难。',
        category: 'thinking'
    },
    {
        id: 62,
        dimension: 'PJ',
        tendency: 'J',
        text: '你制定长期计划并坚持执行。',
        category: 'lifestyle'
    },
    {
        id: 63,
        dimension: 'PJ',
        tendency: 'P',
        text: '你在压力下表现良好。',
        category: 'personal'
    },
    {
        id: 64,
        dimension: 'PJ',
        tendency: 'J',
        text: '你提前计划以避免压力。',
        category: 'lifestyle'
    }
];

const personalityTypes = {
    'ISTJ': {
        name: '物流师',
        shortName: '卫士型',
        description: 'ISTJ是忠诚、勤劳和有责任感的人。他们被称为"物流师"，因为他们擅长组织和执行任务。他们是可靠的、守时的，对细节关注。',
        traits: [
            { title: '优势', description: '责任感强、组织能力强、可靠忠诚、执行力强' },
            { title: '劣势', description: '过于严肃、抗拒变化、可能显得死板、感情表达不足' },
            { title: '工作风格', description: '他们喜欢清晰的指示、结构化的工作环境，并能始终如一地交付成果' },
            { title: '价值观', description: '忠诚、诚信、责任、秩序' }
        ],
        careers: '会计师、审计员、军事人员、警察、项目经理、行政人员',
        relationshipStrengths: '忠诚和可靠的伴侣，看重稳定和承诺',
        relationshipChallenges: '可能需要更多的情感表达和灵活性'
    },
    'ISFJ': {
        name: '后勤官',
        shortName: '卫士型',
        description: 'ISFJ是温和、谨慎的人，他们被称为"后勤官"。他们对周围的人非常关注，乐于帮助他人。他们通常是友善的、体贴的，并能注意到他人的需求。',
        traits: [
            { title: '优势', description: '关心他人、体贴、责任感强、可靠' },
            { title: '劣势', description: '过度敏感、容易受伤、过度给予、缺乏自信' },
            { title: '工作风格', description: '他们喜欢有清晰目标的工作，能与团队协作并提供支持' },
            { title: '价值观', description: '奉献、帮助、忠诚、和谐' }
        ],
        careers: '护士、教师、社工、人力资源、行政秘书、儿童保育',
        relationshipStrengths: '关心、忠诚、支持伴���的需求',
        relationshipChallenges: '可能过于关注他人而忽视自己'
    },
    'INFJ': {
        name: '倡导者',
        shortName: '理想家型',
        description: 'INFJ是深思熟虑、有远见的人。他们被称为"倡导者"，因为他们关心社会正义和他人的成长。他们往往具有神秘感，但内心充满激情。',
        traits: [
            { title: '优势', description: '富有洞察力、关心他人、有原则、能激励他人' },
            { title: '劣势', description: '过于理想主义、容易失望、过度工作、缺乏灵活性' },
            { title: '工作风格', description: '他们寻求有意义的工作，能对世界产生积极影响' },
            { title: '价值观', description: '正义、真实、成长、意义' }
        ],
        careers: '心理咨询师、作家、教师、社会工作者、心理学家、项目协调员',
        relationshipStrengths: '深度连接、富有同情心、支持伴侣的成长',
        relationshipChallenges: '可能期待过高、需要更多空间'
    },
    'INTJ': {
        name: '建筑师',
        shortName: '理性家型',
        description: 'INTJ是战略家和远见卓识者。他们被称为"建筑师"，因为他们能够看到整体画面并制定长期计划。他们独立、自信、充满想象力。',
        traits: [
            { title: '优势', description: '战略性、独立、自信、具有远见' },
            { title: '劣势', description: '傲慢、缺乏同情心、不善于社交、过于批评' },
            { title: '工作风格', description: '他们喜欢复杂的问题和独立工作，需要智力挑战' },
            { title: '价值观', description: '能力、成就、诚实、智慧' }
        ],
        careers: '软件工程师、建筑师、律师、科学家、战略顾问、研究人员',
        relationshipStrengths: '忠诚、支持伴侣的目标',
        relationshipChallenges: '可能过于批评、需要工作情感表达'
    },
    'ISTP': {
        name: '鉴赏家',
        shortName: '工匠型',
        description: 'ISTP是精明、冷静的人。他们被称为"鉴赏家"，因为他们对如何工作有深刻的理解。他们是问题解决者，喜欢亲身体验。',
        traits: [
            { title: '优势', description: '实际、自立、适应能力强、有效率' },
            { title: '劣势', description: '情感冷漠、容易感到厌烦、冒险、不坚持计划' },
            { title: '工作风格', description: '他们喜欢动手工作和解决实际问题' },
            { title: '价值观', description: '独立、效率、能力、自由' }
        ],
        careers: '机械师、工程师、消防员、飞行员、外科医生、侦探',
        relationshipStrengths: '独立、尊重伴侣的自主权',
        relationshipChallenges: '可能显得冷淡、缺乏表达'
    },
    'ISFP': {
        name: '探险家',
        shortName: '工匠型',
        description: 'ISFP是艺术的、感性的人。他们被称为"探险家"，因为他们热爱探索和体验新事物。他们温和但有热情，对美学敏感。',
        traits: [
            { title: '优势', description: '艺术敏感、忠诚、谦虚、关心他人' },
            { title: '劣势', description: '容易受伤、缺乏主见、避免冲突、不愿展望未来' },
            { title: '工作风格', description: '他们喜欢创意工作，能在灵活的环境中茁壮成长' },
            { title: '价值观', description: '美、忠诚、真实、体验' }
        ],
        careers: '艺术家、设计师、摄影师、音乐家、时尚设计师、美发师',
        relationshipStrengths: '忠诚、体贴、欣赏美和艺术',
        relationshipChallenges: '可能容易受伤、需要鼓励'
    },
    'INFP': {
        name: '调解者',
        shortName: '理想家型',
        description: 'INFP是理想主义者和梦想家。他们被称为"调解者"，因为他们寻求和谐并希望帮助他人。他们具有创意、同情心和原则。',
        traits: [
            { title: '优势', description: '富有创意、同情心强、忠诚、富有原则' },
            { title: '劣势', description: '过度敏感、过度理想主义、容易失望、缺乏实际性' },
            { title: '工作风格', description: '他们寻求有意义的工作，能表达创意和帮助他人' },
            { title: '价值观', description: '真实、意义、创意、和谐' }
        ],
        careers: '作家、心理咨询师、教师、艺术家、社会工作者、非营利组织工作者',
        relationshipStrengths: '深度情感连接、富有创意、支持伴侣的梦想',
        relationshipChallenges: '可能过于理想主义、容易受伤'
    },
    'INTP': {
        name: '逻辑学家',
        shortName: '理性家型',
        description: 'INTP是思想家和创新者。他们被称为"逻辑学家"，因为他们喜欢分析和理解事物的工作原理。他们富有创意、好奇心强，但有时显得冷淡。',
        traits: [
            { title: '优势', description: '逻辑强、创新、独立、好奇心强' },
            { title: '劣势', description: '容易分心、缺乏实际性、社交困难、容易陷入过度思考' },
            { title: '工作风格', description: '他们喜欢理论工作和问题解决，需要智力刺激' },
            { title: '价值观', description: '真理、理解、创新、逻辑' }
        ],
        careers: '程序员、数学家、哲学家、研究员、工程师、系统分析师',
        relationshipStrengths: '忠诚、尊重独立思维',
        relationshipChallenges: '可能显得不关心、需要改进沟通'
    },
    'ESTP': {
        name: '企业家',
        shortName: '工匠型',
        description: 'ESTP是冒险家和实干者。他们被称为"企业家"，因为他们快速采取行动并应对挑战。他们充满能量、适应能力强、现实主义。',
        traits: [
            { title: '优势', description: '有活力、实际、自信、快速反应' },
            { title: '劣势', description: '缺乏耐心、容易冒险、可能显得无情、不善于计划' },
            { title: '工作风格', description: '他们喜欢刺激和行动，能在高压环境中表现出色' },
            { title: '价值观', description: '行动、兴奋、成果、自由' }
        ],
        careers: '销售人员、企业家、运动员、军事人员、警察、应急应对人员',
        relationshipStrengths: '充满能量、冒险精神、令人兴奋的伙伴',
        relationshipChallenges: '可能缺乏耐心、需要更多承诺'
    },
    'ESFP': {
        name: '表演者',
        shortName: '工匠型',
        description: 'ESFP是表演者和社交者。他们被称为"表演者"，因为他们热爱舞台和注意力。他们充满活力、友善、富有表达力，总是在聚会中心。',
        traits: [
            { title: '优势', description: '热情、友善、富有表达力、适应能力强' },
            { title: '劣势', description: '缺乏深度思考、容易分心、需要认可、缺乏持久力' },
            { title: '工作风格', description: '他们喜欢与人互动的工作和多样化的活动' },
            { title: '价值观', description: '快乐、人际关系、经历、兴奋' }
        ],
        careers: '演员、主持人、导游、销售代表、活动协调员、娱乐工作者',
        relationshipStrengths: '充满活力、令人兴奋、社交能力强',
        relationshipChallenges: '可能缺乏深度、需要更多承诺'
    },
    'ESFJ': {
        name: '执政官',
        shortName: '卫士型',
        description: 'ESFJ是传统主义者和照顾者。他们被称为"执政官"，因为他们关心社会秩序和他人的福祉。他们是组织者、热情、忠诚。',
        traits: [
            { title: '优势', description: '关心他人、有组织、忠诚、热情' },
            { title: '劣势', description: '过度敏感、容易受伤、过度给予、不喜欢独处' },
            { title: '工作风格', description: '他们喜欢与人合作的工作，能帮助他人' },
            { title: '价值观', description: '家庭、传统、关心、和谐' }
        ],
        careers: '教师、护士、社工、事务员、人力资源、活动��划',
        relationshipStrengths: '关心、忠诚、支持',
        relationshipChallenges: '可能过度投入、需要保持独立'
    },
    'ENFP': {
        name: '竞选者',
        shortName: '理想家型',
        description: 'ENFP是充满热情的创意者。他们被称为"竞选者"，因为他们能激励和鼓励他人。他们热情、创意、适应能力强，对可能性充满热情。',
        traits: [
            { title: '优势', description: '热情、创意、富有启发、好奇心强' },
            { title: '劣势', description: '容易分心、可能不切实际、容易失去兴趣、缺乏持续力' },
            { title: '工作风格', description: '他们需要多样性和创意自由来茁壮成长' },
            { title: '价值观', description: '自由、创新、人际关系、可能性' }
        ],
        careers: '记者、教师、公关专家、心理咨询师、摄影师、创意总监',
        relationshipStrengths: '充满热情、富有创意、令人兴奋',
        relationshipChallenges: '可能不稳定、需要更多承诺'
    },
    'ENFJ': {
        name: '主人公',
        shortName: '理想家型',
        description: 'ENFJ是天生的领导者和鼓舞者。他们被称为"主人公"，因为他们能激励他人达成目标。他们热情、有魅力、富有同情心。',
        traits: [
            { title: '优势', description: '领导能力强、有魅力、关心他人、鼓舞人心' },
            { title: '劣势', description: '可能操纵他人、过度工作、需要认可、难以接受批评' },
            { title: '工作风格', description: '他们是天生的领导者，能激励团队' },
            { title: '价值观', description: '领导、成长、关心、和谐' }
        ],
        careers: '讲师、心理咨询师、人力资源、销售经理、企业主、政治人物',
        relationshipStrengths: '有魅力、支持伴侣成长、具有吸引力',
        relationshipChallenges: '可能过于支配、需要听取意见'
    },
    'ENTJ': {
        name: '指挥官',
        shortName: '理性家型',
        description: 'ENTJ是战略家和领导者。他们被称为"指挥官"，因为他们天生具有领导力和决策能力。他们果断、自信、富有远见。',
        traits: [
            { title: '优势', description: '领导能力强、战略思维、决断力、自信' },
            { title: '劣势', description: '可能专制、缺乏同情心、难以接受失败、过度工作' },
            { title: '工作风格', description: '他们寻求具有挑战��的领导角色' },
            { title: '价值观', description: '成就、权力、效率、实现' }
        ],
        careers: '企业主、首席执行官、战略顾问、律师、项目主管、军事官员',
        relationshipStrengths: '忠诚、支持伴侣成功、承诺',
        relationshipChallenges: '可能过于支配、需要更多情感表达'
    }
};
