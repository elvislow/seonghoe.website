import type { Lang } from './site';

// 服务页内容。
// 祥鹤自己的做法写得比较概括；上线前请祥鹤逐页确认（见 Elvis 的确认清单）。
export type Section = { h: string; p?: string[]; steps?: [string, string][] };
export type Service = {
  slug: string;
  title: Record<Lang, string>;
  intro: Record<Lang, string>;
  body: Record<Lang, Section[]>;
  faqs: Record<Lang, [string, string][]>;
  photo?: string;
  seo?: Record<Lang, { title: string; desc: string; h1?: string; grey?: string }>;
};

export const petWeightBands = {
  zh: ['低于 10 kg', '10–20 kg', '20–30 kg', '超过 30 kg'],
  en: ['Under 10 kg', '10–20 kg', '20–30 kg', 'Over 30 kg'],
};

export const petPackages = [
  {
    name: { zh: '简约告别', en: 'Simple Farewell' },
    prices: [738, 838, 938, 1038],
    includes: {
      zh: '宠物接送、单炉火化、骨灰红布包裹、基本往生纸钱，可安排撒海或骨灰安葬。',
      en: 'Pet collection, individual cremation, ashes wrapped in red cloth, basic offering paper, and arrangements for scattering at sea or burial of the ashes.',
    },
  },
  {
    name: { zh: '告别祭拜', en: 'Farewell & Prayer' },
    prices: [988, 1088, 1188, 1288],
    includes: {
      zh: '宠物接送、单炉火化或安葬、净身整理、灵堂与祭拜仪式、骨灰瓮、怀宠阁首月安放、撒海或安葬、往生被和往生钱、遗照和脚印卡。',
      en: 'Pet collection, individual cremation or burial, cleansing and grooming, a memorial altar and prayer ceremony, an urn, a month at our pet columbarium, scattering or burial, a blanket and offering paper, a portrait and a paw-print card.',
    },
  },
  {
    name: { zh: '纪念珍藏', en: 'Treasured Memories' },
    prices: [1688, 1788, 1888, 1988],
    includes: {
      zh: '包含告别祭拜配套，再加宠物寿棺、往生被和金银纸、鲜花、宠物毛发钥匙圈和照片定制钥匙扣。',
      en: 'Includes Farewell & Prayer, plus a pet casket, blanket and gold and silver paper, flowers, a fur keyring and a custom photo keyring.',
    },
  },
];

export const petStartingPrice = petPackages[0].prices[0];
const petPrayerFee = 600;

export const funeralStartingPrices = { directCremation: 'RM3,800', standard: 'RM9,800' };

export const services: Service[] = [
  {
    slug: 'funeral-planning',
    photo: '/img/work-handover.webp',
    title: { zh: '丧礼策划', en: 'Funeral Planning' },
    intro: {
      zh: '家里有人走了，很多事情要在很短的时间里决定。祥鹤从接到电话开始，陪家属把每一步安排好，一直到出殡、火化或土葬。',
      en: 'When a loved one passes, many decisions have to be made in a short time. From the first call, Seong Hoe walks the family through every step, all the way to the funeral procession, cremation or burial.',
    },
    body: {
      zh: [
        { h: '家里有人走了，第一步做什么', p: [
          '先打给我们，24 小时都有人接。电话里我们会先问几件事：人在医院还是在家里、家里拜什么、打算火化还是土葬。不用一次想好，我们一步一步跟你讲。',
        ] },
        { h: '祥鹤的服务流程', steps: [
          ['咨询', '电话或当面，先了解家里的需要，再建议适合的服务。'],
          ['确认合约', '服务内容和费用讲清楚，双方签合约才开始。'],
          ['遗体处理', '清洁、穿衣、化妆，照家属的需要做。'],
          ['丧礼安排', '灵堂布置、仪式和各种细节，照家里的意思安排。'],
          ['告别仪式', '尊重家里的信仰和习俗，好好送最后一程。'],
          ['火化与捡骨', '选择火化的，陪家属到火化场，之后捡骨。'],
          ['骨灰安置', '骨灰放骨灰塔、墓园，或者海葬，我们帮你一起选。'],
          ['土葬', '选择土葬的，协助准备墓地和下葬。'],
        ] },
        { h: '守灵要几天、在哪里办', p: [
          '在马来西亚，守灵一般是 3 到 7 天，看预算，也看有没有亲戚要从外地赶回来。',
          '守灵可以在殡仪馆、多用途礼堂、住宅区的公共礼堂、自己家里（有地房屋），或者宗教场所办。',
        ] },
        { h: '配套和费用', p: [
          `祥鹤有经济、实惠和量身定做的配套，价格透明。直接火化配套 ${funeralStartingPrices.directCremation} 起，标准配套 ${funeralStartingPrices.standard} 起。`,
          '最后的费用看几样：办几天、灵堂在哪里、选什么棺木、做什么仪式。先 WhatsApp 我们讲一下家里的情况，我们把每一项列出来给你看，你看清楚了再决定。',
        ] },
        { h: '棺木', p: [
          '祥鹤的寿板都是东南亚的好硬木，雕花细致，里面也做得舒服。常用的有四种木，每种的木色、硬度和意思都不一样：',
        ], steps: [
          ['正艾木（Chengal）', '学名 Neobalanocarpus heimii，是东南亚特有的顶级重硬木。天然耐腐、抗虫，对真菌和白蚁抵抗力很强，所以常被叫做「木材之王」。平时用在桥梁、码头这些要扛重、要耐用的地方，做寿板一样稳。'],
          ['柚木（Kayu Jati）', '柚木被叫做「万木之王」。木里面有天然油脂，像一层保护膜，防潮、防霉、防白蚁。它是伸缩最小的木种之一，天气再干再湿也不容易变形开裂。越用越亮，还带一点天然的木香。'],
          ['胭脂梅（Keledang）', '学名 Artocarpus，也叫树波罗、波罗蜜木。木质紧密，颜色是温润的自然红褐色，木纹细，看起来庄重沉稳。耐潮，入土也不容易腐烂，华人传统常拿来做高档的土葬棺木，尤其是梅花棺，象征高寿、福气和子孙孝道。'],
          ['硅化木（Membatu）', 'Membatu 也叫 Batu 或 Red Balau，是东南亚的一种重硬木，密度高、非常坚硬耐久，平时多用在户外地板和重型结构。马来文「Kayu Membatu」直译是「变成石头的木」，所以华人叫它硅化木，取的是像石头一样坚固的意思。'],
        ] },
        { h: '怎样选棺木', p: [
          '火化的家庭，一般不需要选最重最硬的木；土葬的话，耐潮、耐腐的木会比较放心。颜色和雕花看家里喜欢，也可以照长辈的意思。每种木的价钱不一样，想先看实物的，联络我们安排来展示厅看。',
        ] },
      ],
      en: [
        { h: 'What to do first when someone passes', p: [
          'Call us first. Someone answers 24 hours a day. We will ask a few things: whether your loved one is at a hospital or at home, the family’s religion, and whether you plan cremation or burial.',
        ] },
        { h: 'Our service process', steps: [
          ['Consultation', 'By phone or in person, we learn what you need and suggest suitable services.'],
          ['Contract', 'Services and fees are agreed in a signed contract before we begin.'],
          ['Preparing the deceased', 'Cleansing, dressing and make-up, as the family needs.'],
          ['Funeral arrangements', 'Hall set-up, rituals and details, following your family’s wishes.'],
          ['Farewell ceremony', 'Respecting your beliefs and customs.'],
          ['Cremation and bone collection', 'For cremation, we accompany you to the crematorium and the bone collection.'],
          ['Placing the ashes', 'Columbarium, cemetery or sea scattering. We help you choose.'],
          ['Burial', 'For burial, we help prepare the grave and the interment.'],
        ] },
        { h: 'How long the wake lasts and where', p: [
          'In Malaysia a wake usually lasts 3 to 7 days, depending on budget and whether relatives are travelling back.',
          'A wake can be held at a funeral parlour, a multi-purpose hall, a community hall, a landed home or a place of worship.',
        ] },
        { h: 'Packages and cost', p: [
          `We offer economical, affordable and customised packages with transparent pricing. Direct cremation packages start from ${funeralStartingPrices.directCremation} and standard packages from ${funeralStartingPrices.standard}.`,
          'The final cost depends on the number of days, the venue, the casket and the rites. WhatsApp us and we will list every item before you decide.',
        ] },
        { h: 'Caskets', p: [
          'Our caskets are made from fine Southeast Asian hardwoods, with detailed carving and comfortable interiors. We mainly work with four woods, each with its own colour, strength and meaning:',
        ], steps: [
          ['Chengal (正艾木)', 'Neobalanocarpus heimii, a top-grade heavy hardwood found only in Southeast Asia. Naturally resistant to rot, fungi and termites, it is often called the "king of timbers" and is used for bridges and jetties.'],
          ['Teak (Kayu Jati, 柚木)', 'Known as the "king of woods". Its natural oils protect it from damp, mould and termites, and it is one of the most stable woods, resisting warping and cracking. It gains a soft sheen and a light natural scent over time.'],
          ['Keledang (胭脂梅)', 'An Artocarpus hardwood with a dense grain and a warm reddish-brown colour. It resists damp and decay underground, and is a traditional Chinese choice for burial caskets, symbolising long life, blessings and filial piety.'],
          ['Membatu (硅化木)', 'Also called Batu or Red Balau, a dense, very hard and durable Southeast Asian hardwood used for outdoor decking and heavy structures. The Malay name means "turning to stone", a nod to its strength.'],
        ] },
        { h: 'Choosing a casket', p: [
          'For cremation, the heaviest woods are usually not needed; for burial, woods that resist damp and decay give more peace of mind. Colour and carving are up to your family. Prices vary by wood, so contact us to view them in our showroom.',
        ] },
      ],
    },
    faqs: {
      zh: [
        ['半夜家里有人走了，可以马上打来吗？', '可以。祥鹤 24 小时都有人接电话，任何时间打来或 WhatsApp 都可以。'],
        ['家人在家里过世，要怎么办？', '先打我们的 24 小时热线 +60 16-777 3883，我们安排医生过来。医生确认后，我们协助你到警局拿死亡证明，再安排接送遗体和告别的场地。'],
        ['配套大概多少钱？', `直接火化配套 ${funeralStartingPrices.directCremation} 起，标准配套 ${funeralStartingPrices.standard} 起。最后的费用看天数、地点、棺木和仪式，我们会先列清楚给你看。`],
        ['家里每个人拜的不一样，怎么办？', '这种情况很常见。我们会先跟家里人一起商量，照长辈的意思，把大家都顾到。'],
        ['费用会不会越加越多？', '我们会先把每一项列给你看。要加什么，会先跟你讲清楚，你同意了才加。'],
      ],
      en: [
        ['Can I call in the middle of the night?', 'Yes. Someone at Seong Hoe answers 24 hours a day, by phone or WhatsApp.'],
        ['What should I do if my loved one passed away at home?', 'Call our 24-hour line at +60 16-777 3883 and we will arrange a doctor. Once the death is certified, we help you obtain the death certificate from the police station, then arrange the transfer and the venue for the farewell.'],
        ['How much does a package cost?', `Direct cremation packages start from ${funeralStartingPrices.directCremation} and standard packages from ${funeralStartingPrices.standard}. The final cost depends on days, venue, casket and rites, and we list every item first.`],
        ['Our family members follow different religions. What should we do?', 'This is common. We talk it through with the whole family first and follow your elders’ wishes.'],
        ['Will the cost keep going up?', 'We list every item first. Anything extra is explained and only added with your agreement.'],
      ],
    },
  },
  {
    slug: 'funeral-rites',
    photo: '/img/work-taoist.webp',
    title: { zh: '各式法事', en: 'Funeral Rites' },
    intro: {
      zh: '不同宗教、不同籍贯，法事的做法都不一样。祥鹤会先了解家里的信仰和习惯，再安排合适的仪式。',
      en: 'Rites differ by religion and by dialect group. Seong Hoe first learns the family’s beliefs and customs, then arranges the ceremonies that fit.',
    },
    body: {
      zh: [
        { h: '先问清楚，再安排', p: [
          '同样是华人丧礼，福建、潮州、广东、客家的讲究都不一样。祥鹤服务佛教、道教、基督教、天主教和没有宗教信仰的家庭，所以我们第一件事，是问清楚家里拜什么、长辈有什么交代。',
          '家里人意见不一样也不要紧，我们会陪大家一起商量，找一个大家都可以接受的做法。',
        ] },
        { h: '常见的法事和仪式', steps: [
          ['守夜期间的仪式', '灵堂上香、诵经、家属行礼，什么时候做、怎么做，到时有人引导。'],
          ['出殡前的告别', '盖棺前让家属见最后一面，讲完要讲的话。'],
          ['司仪主持', '仪式由司仪带着走，家属照着做就好，不用自己记规矩。'],
          ['做七、百日', '人走后每七天算一个「七」，一共七个七，到七七四十九天，之后还有百日。一般只做单数的头七、三七、五七、七七。\n二七、四七、六七不做。各籍贯做法不同，照长辈的意思就好。'],
        ] },
        { h: '规矩不懂，问我们', p: [
          '盖棺为什么要转身、手边的钱是做什么的、守孝能不能办婚事……这些规矩我们整理成文章放在「习俗知识」。家里正在办事，直接 WhatsApp 问我们会比较快。',
        ] },
      ],
      en: [
        { h: 'We ask first, then arrange', p: [
          'Chinese funerals differ between Hokkien, Teochew, Cantonese and Hakka families. We serve Buddhist, Taoist, Christian, Roman Catholic and freethinker families, so the first thing we do is ask about your beliefs and your elders’ wishes.',
          'If family members disagree, we sit down together and find a way everyone can accept.',
        ] },
        { h: 'Common rites and ceremonies', steps: [
          ['During the wake', 'Offering incense, chanting and family rites, with someone guiding you through each one.'],
          ['Farewell before sealing the coffin', 'A last moment for the family before the coffin is sealed.'],
          ['A master of ceremonies', 'Our MC leads each rite so the family can simply follow.'],
          ['Seventh-day and hundredth-day rites', 'The 49 days after a death are counted in seven "sevens". Usually only the odd ones are held: the 1st, 3rd, 5th and 7th; the 2nd, 4th and 6th are skipped. The 100th day follows. Practices differ by dialect group, so follow your elders’ wishes.'],
        ] },
        { h: 'Not sure about a custom? Ask us', p: [
          'We explain common customs in our Customs articles. If your family is arranging a funeral now, WhatsApp us for a quicker answer.',
        ] },
      ],
    },
    faqs: {
      zh: [
        ['我们什么规矩都不懂，怎么办？', '不用担心，每一步我们都会在旁边提醒，家属照着做就可以。'],
        ['法事可以简化吗？', '可以。做多做少，照家里的意思和长辈的交代决定。'],
        ['做七一定要做满七次吗？', '不用。一共有七个七，一般只做单数的头七、三七、五七、七七。\n二七、四七、六七不做。各籍贯做法也不同，可以跟长辈商量。'],
      ],
      en: [
        ['We do not know any of the customs. What should we do?', 'Do not worry. We remind you at every step, and you simply follow.'],
        ['Can the rites be simplified?', 'Yes. How much to do is up to your family and your elders.'],
        ['Must the seventh-day rites be held seven times?', 'No. Of the seven "sevens", usually only the 1st, 3rd, 5th and 7th are held; the 2nd, 4th and 6th are skipped. Practices differ by dialect group, so check with your elders.'],
      ],
    },
  },
  {
    slug: 'cremation',
    seo: {
      zh: { title: '火葬服务与火化安排｜柔佛峇株巴辖・新山・新文龙｜祥鹤殡仪', h1: '柔佛火葬服务与火化安排', desc: '祥鹤为峇株巴辖、新山及新文龙家属安排火葬服务。了解火化当天流程、费用明细、文件确认和骨灰安置。24小时热线 016-777 3883。' },
      en: { title: 'Cremation Services in Johor | Batu Pahat, Johor Bahru & Senggarang | Seong Hoe', h1: 'Cremation Services in Johor', desc: 'Arrange cremation in Batu Pahat, Johor Bahru or Senggarang. Seong Hoe explains costs, paperwork and options for ashes. Call +60 16-777 3883 anytime.' },
    },
    photo: '/img/work-hearse-classic.webp',
    title: { zh: '火化服务', en: 'Cremation' },
    intro: {
      zh: '在峇株巴辖、新山或新文龙安排火化，您可以先告诉祥鹤家人所在的地点和希望举行告别仪式的地方。我们会和您确认接送、出殡、火化和骨灰安置的安排。',
      en: 'To arrange a cremation in Batu Pahat, Johor Bahru or Senggarang, tell us where your loved one is and where you would like to hold the farewell. We can then discuss transport, the cremation and where to place the ashes.',
    },
    body: {
      zh: [
        { h: '火化当天的流程', steps: [
          ['出殡', '守夜结束后出殡，家属送最后一程。'],
          ['到火化场', '灵车把过世的人送到火化场，家属一起到。'],
          ['最后告别', '火化前家属做最后的告别，有什么规矩到时会提醒。'],
          ['捡骨', '火化完成后，陪家属捡骨。'],
          ['安置骨灰', '放进骨灰塔、纪念园，照家里的意思安排。'],
        ] },
        { h: '骨灰放在哪里', p: [
          '骨灰可以放在骨灰塔、墓园，也可以选择海葬。每个地方的环境和费用都不同，家里想怎么安置，我们帮你一起比较，再做决定。',
        ] },
      ],
      en: [
        { h: 'On the day', steps: [
          ['The procession', 'After the wake, the family accompanies the final journey.'],
          ['To the crematorium', 'The hearse brings your loved one to the crematorium, with the family.'],
          ['The final farewell', 'A last farewell before cremation, with any customs explained.'],
          ['Bone collection', 'After cremation, we guide the family through the bone collection.'],
          ['Placing the ashes', 'In a columbarium or memorial park, as the family wishes.'],
        ] },
        { h: 'Where to place the ashes', p: [
          'Ashes can go to a columbarium or a cemetery, or be scattered at sea. Options differ in setting and cost, and we compare them with you before you decide.',
        ] },
      ],
    },
    faqs: {
      zh: [
        ['火葬服务费用包括什么？', '比较报价时，可以逐项问清楚灵车接送、棺木、火化场收费和骨灰瓮是否已包括。若要办守灵仪式或安放骨灰，也请确认场地和塔位是否另计。'],
        ['火化前要准备哪些文件？', '先告诉我们家人是在家中还是医院离世，以及手上已有的文件。预约前，请与负责安排的分店核对火化场要求的文件、正本或副本，以及由谁办理。'],
        ['火葬和土葬有什么分别？', '火葬后，家属需要决定如何安置骨灰。土葬则要先确认墓地和下葬安排。比较费用时，可把骨灰安置或墓地的费用一起算进去。'],
        ['火化后骨灰一定要放骨灰塔吗？', '不一定。可以放骨灰塔、墓园，也可以海葬，照家里的意思决定，我们帮你一起比较。'],
        ['火化当天家属要做什么？', '家属跟着送最后一程、做最后的告别，其他的事我们会处理，有什么规矩到时会先讲。'],
      ],
      en: [
        ['What does a cremation quote include?', 'Ask whether transport, the coffin, crematorium fees and the urn are included. If you plan a wake or want a columbarium niche, check whether the venue and niche are priced separately.'],
        ['What paperwork should we prepare?', 'Tell the branch whether your loved one died at home or in hospital and which documents you already have. Before booking, confirm what the crematorium requires, whether originals are needed and who will submit them.'],
        ['How do cremation and burial differ?', 'With cremation, you decide where to place the ashes. Burial requires a cemetery plot and arrangements for interment. Include the cost of a niche or burial plot when comparing quotes.'],
        ['Must the ashes go to a columbarium?', 'Not necessarily. A columbarium, a cemetery or sea scattering, as your family wishes. We help you compare.'],
        ['What does the family do on the day?', 'Accompany the final journey and say goodbye. We take care of the rest and explain any customs beforehand.'],
      ],
    },
  },
  {
    slug: 'burial',
    photo: '/img/work-hearse-arch.webp',
    title: { zh: '土葬服务', en: 'Burial' },
    intro: {
      zh: '选择土葬的家庭，祥鹤协助安排墓地、出殡和下葬。',
      en: 'For families who choose burial, Seong Hoe helps arrange the burial plot, the procession and the interment.',
    },
    body: {
      zh: [
        { h: '先决定葬在哪里', p: [
          '土葬第一件事是墓地。可以选义山，也可以选私人纪念园，地点、环境和费用都不一样。有的家庭已经预先买好墓地，有的要现在才找，我们都可以帮忙安排。',
          '墓地定了，才能定出殡的日子和路线，所以这一步越早决定越好。',
        ] },
        { h: '土葬当天的流程', steps: [
          ['出殡', '守夜结束后出殡，家属扶灵送行。'],
          ['到墓地', '灵车把过世的人送到墓地，家属一起到。'],
          ['下葬', '照家里的规矩下葬，什么时候要回避、要做什么，到时会提醒。'],
          ['之后的事', '立碑、扫墓这些，之后有问题还是可以问我们。'],
        ] },
      ],
      en: [
        { h: 'First, choose the burial place', p: [
          'The first decision is the plot: a community cemetery (义山) or a private memorial park, each with a different setting and cost. Some families have bought a plot in advance; others need one now. We can help either way.',
          'The date and route of the procession depend on the plot, so it helps to decide early.',
        ] },
        { h: 'On the day', steps: [
          ['The procession', 'After the wake, the family accompanies the casket.'],
          ['To the cemetery', 'The hearse brings your loved one to the cemetery, with the family.'],
          ['The interment', 'Following your family’s customs, with each step explained beforehand.'],
          ['Afterwards', 'For the headstone and grave visits, you can still ask us.'],
        ] },
      ],
    },
    faqs: {
      zh: [
        ['还没有墓地，来得及吗？', '来得及，我们可以帮你一起找。墓地定了，出殡的日子才能定，所以越早讲越好。'],
        ['义山和私人纪念园有什么不同？', '地点、环境、管理和费用都不一样。家里想要什么，跟我们讲，我们帮你一起比较。'],
      ],
      en: [
        ['We do not have a plot yet. Is there time?', 'Yes. We can help you find one. The procession date depends on the plot, so let us know early.'],
        ['What is the difference between a community cemetery and a private memorial park?', 'Location, setting, management and cost. Tell us what your family wants and we will compare the options with you.'],
      ],
    },
  },
  {
    slug: 'funeral-mc',
    photo: '/img/work-mc.webp',
    title: { zh: '司仪与礼生', en: 'Funeral MC & Ritual Attendants' },
    intro: {
      zh: '奠礼由专业司仪主持、礼生在旁引导，让告别仪式庄重、有序，家属不用担心做错。',
      en: 'Our professional masters of ceremony and ritual attendants lead the farewell with dignity, so the family never has to worry about getting it wrong.',
    },
    body: {
      zh: [
        { h: '为什么要有司仪和礼生', p: [
          '告别仪式只有一次，家属当下都很难过，没办法记住每一个规矩。有司仪主持、礼生在旁边引导，仪式可以照顺序走，家属只要照着做就好。',
        ] },
        { h: '司仪和礼生做什么', steps: [
          ['司仪主持', '带着整场奠礼走，提醒每一步什么时候开始。'],
          ['礼生引导', '在家属旁边，教大家上香、行礼、站位。'],
          ['照家里的信仰', '仪式内容照家里的宗教和习俗安排。'],
        ] },
      ],
      en: [
        { h: 'Why an MC and ritual attendants', p: [
          'A farewell happens only once, and grieving families cannot remember every custom. With an MC leading and attendants guiding, the ceremony runs in order and the family simply follows.',
        ] },
        { h: 'What they do', steps: [
          ['The MC leads', 'Guides the whole ceremony and announces each step.'],
          ['Attendants guide', 'Stand beside the family to show incense offering, bows and positions.'],
          ['Following your beliefs', 'The ceremony follows your family’s religion and customs.'],
        ] },
      ],
    },
    faqs: {
      zh: [['仪式我们不懂，会不会做错？', '不会。司仪和礼生会一直在旁边引导，照着做就可以。']],
      en: [['We do not know the ceremony. Will we get it wrong?', 'No. The MC and attendants guide you throughout.']],
    },
  },
  {
    slug: 'casket-sponsorship',
    photo: '/img/work-casket-check.webp',
    title: { zh: '捐棺助葬守护', en: 'Casket Sponsorship Program' },
    intro: {
      zh: '祥鹤的捐棺助葬计划，帮助有需要的家庭让亲人体面地走完最后一程。',
      en: 'Seong Hoe’s casket sponsorship program helps families in need give their loved ones a dignified farewell.',
    },
    body: {
      zh: [
        { h: '为什么有这个计划', p: [
          '有些家庭，家人走了，却连办一场简单的丧礼都很吃力。祥鹤做的是街坊的生意，我们希望每个人走的时候，都可以走得体面。',
        ] },
        { h: '怎么申请', steps: [
          ['联络我们', 'WhatsApp 或打电话给任何一间分店，讲一下家里的情况。'],
          ['了解情况', '我们会跟你了解家里的需要。'],
          ['安排', '确认后，我们会跟你一起把丧礼安排好。'],
        ] },
        { h: '回馈社会', p: [
          '取之社会，回馈社会。除了捐棺助葬，祥鹤每个月都有慈善活动，像派送物资、为本地医院办捐血活动，也派过免费鸡饭给街坊。',
        ] },
      ],
      en: [
        { h: 'Why this program exists', p: [
          'For some families, even a simple funeral is hard to afford. We serve our neighbours, and we believe everyone deserves a dignified farewell.',
        ] },
        { h: 'How to apply', steps: [
          ['Contact us', 'WhatsApp or call any branch and tell us about your situation.'],
          ['Understanding your needs', 'We will learn about your family’s needs.'],
          ['Arranging the funeral', 'Once confirmed, we arrange the funeral with you.'],
        ] },
        { h: 'Giving back', p: [
          'Besides casket sponsorship, Seong Hoe holds charity activities every month, such as distributing supplies, blood donation drives for local hospitals, and free chicken rice for our neighbours.',
        ] },
      ],
    },
    faqs: {
      zh: [
        ['谁可以申请捐棺助葬？', '家里经济有困难的家庭都可以先联络我们，讲一下情况。'],
        ['要怎么申请？', 'WhatsApp 或打电话给任何一间分店就可以。'],
      ],
      en: [
        ['Who can apply?', 'Families facing financial difficulty can contact us first and tell us their situation.'],
        ['How do we apply?', 'WhatsApp or call any of our branches.'],
      ],
    },
  },
  {
    slug: 'pet-funeral',
    title: { zh: '宠物殡葬・宠物火化（怀宠阁）', en: 'Pet Funeral & Pet Cremation (怀宠阁)' },
    seo: {
      zh: { title: `峇株巴辖宠物火化与殡葬｜RM${petStartingPrice} 起｜祥鹤怀宠阁`, desc: `峇株巴辖怀宠阁提供猫咪、狗狗及兔子单炉火化，可安排上门接送、告别仪式和骨灰安放。RM${petStartingPrice} 起。宠物专线 018-909 3883。`, h1: '峇株巴辖宠物火化与殡葬' },
      en: { title: `Pet Cremation in Batu Pahat | From RM${petStartingPrice} | Seong Hoe`, desc: `Individual pet cremation and pet funeral services in Batu Pahat for cats, dogs and rabbits. Pickup, farewell and ash care. From RM${petStartingPrice}. Call +60 18-909 3883.`, h1: 'Pet Cremation in Batu Pahat' },
    },
    intro: {
      zh: '祥鹤怀宠阁为猫咪、狗狗和兔子安排单炉火化、上门接送、告别仪式和骨灰安放。',
      en: 'Seong Hoe offers individual cremation and pet funeral services for cats, dogs and rabbits. We can arrange home pickup, a farewell ceremony and care for the ashes.',
    },
    body: {
      zh: [
        { h: '我们提供的宠物殡葬服务', steps: [
          ['专业遗体接送', '打电话或 WhatsApp 我们，我们安排接毛孩子。'],
          ['温馨告别仪式', '火化前，主人可以陪它最后一段时间，讲完要讲的话。'],
          ['单炉火化', '每只宠物单独火化，骨灰不会跟其他宠物混在一起。'],
          ['骨灰处理', '火化后可商量领回、安放、撒海或安葬。不同配套的处理方式有别，预约时可确认。'],
          ['怀宠阁骨灰安放', '想让它有个地方安放的，可以放在祥鹤的宠物骨灰阁怀宠阁。'],
        ] },
        { h: '毛孩子走了，主人可以先做这几件事', steps: [
          ['先打宠物专线', '打 018-909 3883 或 WhatsApp 我们，讲一下毛孩子的情况，我们安排时间来接它。'],
          ['用毛巾包好它', '用它平时睡的毛巾或小被子把它包好，放在阴凉通风的地方。'],
          ['准备它喜欢的东西', '它喜欢的玩具、零食，告别的时候可以放在它身边，陪它最后一段路。'],
        ] },
        { h: '峇株巴辖猫咪、狗狗与兔子火化', p: [
          '不管是陪了你十几年的老狗、每天等你回家的猫咪，还是家里的小兔子，在主人心里都是家人。峇株巴辖的宠物殡葬，我们照办人的丧事一样用心，每只毛孩子都单炉火化，骨灰不会跟别的宠物混在一起。',
        ] },
        { h: '怀宠阁宠物骨灰安放', p: [
          '凡由祥鹤协助处理后事的宠物，放在怀宠阁的第一个月费用全免。主人可以先慢慢想清楚，要带它回家，还是让它在怀宠阁安放。',
        ] },
        { h: '峇株巴辖周边地区，宠物殡葬一样过去', p: [
          '峇株巴辖市区，以及龙引、亚依淡、巴力士隆、巴罗一带，毛孩子走了，一样打宠物专线 018-909 3883，我们过去接它。',
        ] },
      ],
      en: [
        { h: 'Our pet funeral services', steps: [
          ['Pet collection', 'Call or WhatsApp us and we will arrange to collect your pet.'],
          ['Farewell ceremony', 'Spend some last moments together before cremation.'],
          ['Individual cremation', 'Each pet is cremated on its own, so the ashes are never mixed.'],
          ['Care for the ashes', 'Ask about taking the ashes home, keeping them at our columbarium, scattering them or arranging burial. We can confirm the options for your package when you book.'],
          ['Pet columbarium (怀宠阁)', 'If you would like a resting place, the ashes can stay at our pet columbarium.'],
        ] },
        { h: 'What to do when your pet passes away', steps: [
          ['Call our pet line', 'Call or WhatsApp +60 18-909 3883 and tell us about your pet. We will arrange a time to collect them.'],
          ['Wrap them gently', 'Wrap your pet in their favourite towel or blanket and keep them in a cool, airy place.'],
          ['Bring their favourite things', 'Their favourite toys or treats can stay beside them for the farewell.'],
        ] },
        { h: 'Cat, dog and rabbit cremation in Batu Pahat', p: [
          'Whether it is a dog who stayed with you for over ten years, a cat who waited for you every evening, or a little rabbit, they are family. We give every pet funeral in Batu Pahat the same care, and every pet is cremated individually, so the ashes are never mixed.',
        ] },
        { h: 'Pet columbarium in Batu Pahat', p: [
          'For every pet we lay to rest, the first month at our pet columbarium is free. Take your time to decide whether to bring them home or let them rest with us.',
        ] },
        { h: 'We also serve the areas around Batu Pahat', p: [
          'Besides Batu Pahat town, pet owners in Yong Peng, Ayer Hitam, Parit Sulong and Parit Raja can call our pet line on +60 18-909 3883 and we will come to collect your pet.',
        ] },
      ],
    },
    faqs: {
      zh: [
        ['龙引、亚依淡、巴力士隆、巴罗也可以办宠物火化吗？', '可以。峇株巴辖周边地区我们都会过去接毛孩子，打宠物专线 018-909 3883。'],
        ['宠物走了，要多快安排火化？', '一般建议尽早安排。先打宠物专线 018-909 3883，我们跟你约好时间来接毛孩子。'],
        ['狗狗、猫咪火化要多少钱？', `RM${petStartingPrice} 起，按体重和配套计算。上方列有各档价格，预约时可提供宠物体重及接送地点确认报价。`],
        ['宠物可以土葬（安葬）吗？', '可以。告别祭拜配套和纪念珍藏配套可以选单炉专属火化或安葬，打宠物专线 018-909 3883 问清楚。'],
        ['可以帮宠物做超度吗？', `可以，宠物超度服务额外 RM${petPrayerFee}，需要先预约。`],
        ['怀宠阁是什么？', '怀宠阁是祥鹤的宠物骨灰阁。不想把骨灰带回家，可以让毛孩子在这里安放，首月免费。'],
        ['峇株巴辖宠物火化是单独火化吗？', '是，祥鹤提供单炉火化，每只宠物单独火化。'],
        ['可以来家里接宠物吗？', '可以，我们提供专业遗体接送，打宠物专线 018-909 3883 安排。'],
        ['骨灰可以带回家吗？', '可以先告诉我们你想领回骨灰。简约告别配套列的是红布包裹，另两档列有骨灰瓮。我们会在预约时确认所选配套的交还方式和费用。'],
        ['什么动物都可以办吗？', '猫、狗、兔子、鱼都可以先联络我们，讲一下情况。'],
        ['新山、新文龙分店有宠物殡葬吗？', '宠物殡葬只在峇株巴辖总店，宠物专线 018-909 3883。'],
      ],
      en: [
        ['Do you offer pet cremation in Yong Peng, Ayer Hitam, Parit Sulong and Parit Raja?', 'Yes. We collect pets from the areas around Batu Pahat. Call our pet line on +60 18-909 3883.'],
        ['How soon should we arrange the cremation?', 'As soon as you can. Call our pet line on +60 18-909 3883 and we will arrange a time to collect your pet.'],
        ['How much does cat or dog cremation cost in Batu Pahat?', `Prices start at RM${petStartingPrice} and vary by weight and package. See the price breakdown above and tell us your pet’s weight and pickup location to confirm the quote.`],
        ['Can my pet be buried instead of cremated?', 'Yes. The Farewell & Prayer and Treasured Memories packages offer individual cremation or burial. Call our pet line on +60 18-909 3883 for details.'],
        ['Can you arrange prayer rites for my pet?', `Yes, for an extra RM${petPrayerFee}, by appointment.`],
        ['What is 怀宠阁?', '怀宠阁 is Seong Hoe’s pet columbarium. If you prefer not to keep the ashes at home, your pet can rest here, with the first month free.'],
        ['Is pet cremation in Batu Pahat done individually?', 'Yes. Each pet is cremated individually.'],
        ['Can you collect my pet from home?', 'Yes. Call our pet hotline on +60 18-909 3883 to arrange collection.'],
        ['Can we take the ashes home?', 'Tell us if you would like to take the ashes home. Simple Farewell lists red cloth wrapping, and the other two packages list an urn. We can confirm the return arrangements and any costs when you book.'],
        ['Which animals can you help with?', 'Cats, dogs, rabbits and fish. Contact us and tell us about your pet.'],
        ['Do the Johor Bahru and Senggarang branches offer pet funerals?', 'Pet funerals are only available at our Batu Pahat HQ. Pet line: +60 18-909 3883.'],
      ],
    },
  },
];

export const serviceIcon: Record<string, string> = {
  'funeral-planning': 'scroll', 'funeral-rites': 'lotus', 'funeral-mc': 'book', cremation: 'flame', burial: 'mountain', 'casket-sponsorship': 'heart', 'pet-funeral': 'paw',
};

// 首页滚动照片墙（家属已同意公开）
export const gallery = [
  { src: '/img/showroom.webp', zh: '棺木展示厅', en: 'Casket showroom' },
  { src: '/img/work-family-walk.webp', zh: '陪家属走最后一程', en: 'Walking with the family' },
  { src: '/img/work-altar.webp', zh: '灵堂布置', en: 'The memorial altar' },
  { src: '/img/work-mc.webp', zh: '司仪主持仪式', en: 'Our master of ceremonies' },
  { src: '/img/work-team-coffin.webp', zh: '团队护送灵柩', en: 'The team moving the casket' },
  { src: '/img/work-hands.webp', zh: '家属最后的整理', en: 'A final touch from the family' },
  { src: '/img/work-team-bw.webp', zh: '一步一步引导家属', en: 'Guiding the family step by step' },
  { src: '/img/work-band.webp', zh: '出殡乐队', en: 'The procession band' },
  { src: '/img/work-coffin-carry.webp', zh: '扶灵出殡', en: 'Carrying the casket out' },
  { src: '/img/work-hearse-classic.webp', zh: '灵车出发', en: 'The hearse sets off' },
  { src: '/img/work-guide.webp', zh: '引导家属行礼', en: 'Guiding the family through the rites' },
  { src: '/img/work-procession.webp', zh: '家属随灵车步行', en: 'Family walking behind the hearse' },
  { src: '/img/work-hearse-low.webp', zh: '最后一程', en: 'The final journey' },
  { src: '/img/founder-showroom.webp', zh: '创办人在棺木展示厅', en: 'Our founder in the casket showroom' },
  { src: '/img/branch-batu-pahat.webp', zh: '峇株巴辖总店', en: 'Batu Pahat HQ' },
  { src: '/img/branch-johor-bahru.webp', zh: '新山分店', en: 'Johor Bahru branch' },
  { src: '/img/founder-standing.webp', zh: '挑选寿板', en: 'Choosing a casket' },
  { src: '/img/work-casket-check.webp', zh: '检查棺木', en: 'Checking the casket' },
  { src: '/img/work-handover.webp', zh: '交给家属', en: 'Handing over to the family' },
  { src: '/img/work-hearse-arch.webp', zh: '祥鹤拱门', en: 'The Seong Hoe arch' },
  { src: '/img/work-white-casket.webp', zh: '团队扶灵', en: 'The team carrying the casket' },
  { src: '/img/work-kowtow-bw.webp', zh: '孝子叩拜', en: 'A son paying respects' },
  { src: '/img/work-silence.webp', zh: '全体默哀', en: 'A moment of silence' },
  { src: '/img/work-lotus-casket.webp', zh: '扶灵出殡', en: 'Carrying the casket to the procession' },
  { src: '/img/work-taoist.webp', zh: '道教法事', en: 'Taoist funeral rites' },
  { src: '/img/work-white-lion.webp', zh: '白狮致哀', en: 'The white lion pays respects' },
  { src: '/img/work-paper-figure.webp', zh: '纸扎', en: 'Paper offerings' },
  { src: '/img/work-rope.webp', zh: '封棺绑绳', en: 'Securing the casket' },
  { src: '/img/work-cortege.webp', zh: '出殡车队', en: 'The funeral cortege' },
  { src: '/img/work-road-kowtow.webp', zh: '路边叩别', en: 'A farewell bow on the road' },
  { src: '/img/work-lotus-elder.webp', zh: '手捧莲花', en: 'Holding a paper lotus' },
  { src: '/img/work-bow.webp', zh: '礼生答谢', en: 'Our attendants bow in thanks' },
];
