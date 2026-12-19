import type { Lang } from './site';
import type { Section } from './services';

// 分店所在地区的本地内容（为地区关键字写的）。地点都在 Google 地图上核对过。
type LocalSection = Section & {
  links?: [label: string, slug: string][];
  source?: [label: string, url: string];
};
const fairyParkBatuPahat = 'https://www.fairypark.asia/en/contact-us/';
const tiongHuaJohorBahru = 'https://www.jb-tionghua.org.my/main/wp-content/uploads/2026/10/HX73.pdf#page=36';
export type LocalGuide = { intro: string; sections: LocalSection[]; faqs: [string, string][] };

export const localGuides: Record<string, Record<Lang, LocalGuide>> = {
  'batu-pahat': {
    zh: {
      intro: '祥鹤殡仪服务有限公司是一家位于峇株巴辖的 24 小时殡仪服务公司。总店就在峇株巴辖（也有人写作峇株吧辖，英文 Batu Pahat，大家常叫 BP）Taman Dagang（13, Jalan Zamrud），2020 年从这里开始，半夜打来也有人接。家里有人走了，不管是在医院、在家里还是在疗养院，打 016-777 3883 或 WhatsApp 我们，我们马上安排人和车过去。',
      sections: [
        { h: '在峇株巴辖办丧事，祥鹤从头陪到尾', links: [['峇株巴辖丧礼流程', 'funeral-guide']], p: [
          '从接遗体、布置灵堂、安排法事和司仪，到出殡、火化或土葬，祥鹤都可以一手包办。家里不懂规矩没关系，每一步要做什么、什么时候做，我们会在旁边提醒。',
          '佛教、道教、基督教、天主教和自由信仰的丧礼，我们都办过。同一个家庭里信仰不一样，也可以一起商量出大家都能接受的做法。',
        ] },
        { h: '峇株巴辖殡仪馆与灵堂怎么选？', p: ['先看亲友来往是否方便、会来多少人、打算守灵几晚，再问场地是否有空、总费用包含什么。'], source: ['仙境集团官方地址资料', fairyParkBatuPahat], steps: [
          ['仙境生命纪念馆（Fairy Park Funeral Parlour）', 'Lot PTB 4896, Jalan Dapat, 83000 Batu Pahat。可先确认灵堂档期、容量和场地费。'],
          ['柔佛诚敬善堂', 'Jalan Jenang, Kampung Pegawai，峇株巴辖市区的殡仪场地。'],
          ['会馆礼堂', '有些会馆可以借来办丧事，例如 Jalan Sultanah 的云诏东会馆，后面就有办白事的场地。'],
          ['自己家里', '有地房屋可以在家门口搭棚设灵堂，亲戚邻居来往方便。'],
        ] },
        { h: '峇株巴辖火化与土葬安排', links: [['直接火化与守灵后火化', 'cremation'], ['土葬流程与墓地选择', 'burial']], p: [
          '火化地点可选麻坡巴莪（Pagoh）的仙境山庄火化馆，由祥鹤峇株巴辖总店协助订时间和安排接送。选土葬的话，峇株巴辖有华人义山（Jalan Tanjong Laboh），也有 Banang Memorial Park 这类有人管理的纪念园。',
          '每个地方的空档、收费和规矩都不一样，家属不用自己一间一间去问，跟我们讲家里的想法，我们帮你安排。',
        ] },
        { h: '峇株巴辖周边地区，我们一样过去', p: [
          '除了峇株巴辖市区，龙引、亚依淡、巴力士隆、巴罗一带的家庭，家里有人走了，一样打 016-777 3883，我们从总店派人和车过去，24 小时都可以。',
        ] },
        { h: '峇株巴辖县内还有新文龙分店', p: [
          '住在新文龙一带的家庭，可以直接找祥鹤新文龙分店，一样 24 小时。新山也有分店，家里有人在新山走了，一样可以找我们。',
        ] },
      ],
      faqs: [
        ['祥鹤殡仪是哪里的公司？', '祥鹤殡仪服务有限公司是一家位于峇株巴辖的 24 小时殡仪服务公司，2020 年在峇株巴辖创办，总店在 Taman Dagang，新山、新文龙也有分店。'],
        ['龙引、亚依淡、巴力士隆、巴罗一带，也可以叫你们吗？', '可以。峇株巴辖周边地区我们都会过去，24 小时打 016-777 3883，我们从总店派人和车过去。'],
        ['峇株巴辖半夜有人走了，可以马上打来吗？', '可以。祥鹤峇株巴辖总店 24 小时有人接，电话 016-777 3883，也可以直接 WhatsApp。'],
        ['祥鹤在峇株巴辖哪里？', '总店地址是 13, Jalan Zamrud, Taman Dagang, 83000 Batu Pahat, Johor。峇株巴辖县内另有新文龙分店。'],
        ['峇株巴辖的灵堂一般设在哪里？', '常见的有仙境生命纪念馆、柔佛诚敬善堂、会馆礼堂，或者在自己家里（有地房屋）。我们会看人数和家里方便，帮你安排。'],
        ['在峇株巴辖可以火化吗？', '可以。火化、土葬都可以安排，例如巴莪仙境山庄火葬场，或者峇株巴辖的华人义山和纪念园。'],
        ['峇株巴辖殡葬一条龙多少钱？', '费用会随灵堂地点、守灵天数、寿板、仪式以及火化或土葬而变。打 016-777 3883 或 WhatsApp 告诉我们家里的需要，我们会列明配套包含什么、哪些费用另计。'],
        ['峇株巴辖有宠物殡葬吗？', '有。祥鹤也做宠物殡葬，包括接送、告别仪式、单独火化和骨灰安放，宠物专线 018-909 3883。'],
      ],
    },
    en: {
      intro: 'Seong Hoe Funeral Service is a 24-hour funeral service company based in Batu Pahat (BP), Johor. Our headquarters is in Taman Dagang (13, Jalan Zamrud). We started here in 2020 and answer the phone 24 hours a day. If someone in your family has passed away, at hospital, at home or in a care home, call +60 16-777 3883 or WhatsApp us and we will send our team and vehicle straight away.',
      sections: [
        { h: 'A funeral in Batu Pahat, handled from start to finish', links: [['What to do first in Batu Pahat', 'funeral-guide']], p: [
          'From collecting the deceased and setting up the wake to arranging rites, a master of ceremonies, the funeral procession, cremation or burial, Seong Hoe can take care of everything. If you are unsure of the customs, we will tell you what to do and when, step by step.',
          'We have arranged Buddhist, Taoist, Christian, Catholic and freethinker funerals. When family members hold different beliefs, we help you agree on an arrangement everyone is comfortable with.',
        ] },
        { h: 'Funeral parlours and wake venues in Batu Pahat', p: ['Consider where relatives are travelling from, how many guests you expect and how many nights you need. Check hall availability and ask what is included in the venue fee.'], source: ['Fairy Park’s official address listing', fairyParkBatuPahat], steps: [
          ['Fairy Park Funeral Parlour (仙境生命纪念馆)', 'Lot PTB 4896, Jalan Dapat, 83000 Batu Pahat. Check hall availability, capacity and venue fees before deciding.'],
          ['Johore Seng Keng Sian T\'ng (柔佛诚敬善堂)', 'Jalan Jenang, Kampung Pegawai, in Batu Pahat town.'],
          ['Clan association halls', 'Some associations make their halls available for funerals, such as Hoon Cheow Tong on Jalan Sultanah, which has a funeral space at the back.'],
          ['At home', 'Landed homes can set up a tent at the front of the house for the wake, which makes it easy for relatives and neighbours to visit.'],
        ] },
        { h: 'Cremation and burial arrangements in Batu Pahat', links: [['Direct cremation or a wake before cremation', 'cremation'], ['Burial and cemetery plots', 'burial']], p: [
          'Our Batu Pahat team can help arrange transport and a time at the Fairy Park Johor Memorial Park crematorium in Pagoh, Muar (巴莪仙境山庄). For burial, Batu Pahat has the Chinese cemetery on Jalan Tanjong Laboh and managed memorial parks such as Banang Memorial Park.',
          'Availability, fees and rules differ at each place. You do not need to call around yourself: tell us what your family has in mind and we will arrange it.',
        ] },
        { h: 'We also serve the areas around Batu Pahat', p: [
          'Besides Batu Pahat town, families in Yong Peng, Ayer Hitam, Parit Sulong and Parit Raja can call +60 16-777 3883 at any hour. We send our team and vehicle from our HQ.',
        ] },
        { h: 'Also in Batu Pahat district: our Senggarang branch', p: [
          'Families around Senggarang can contact our Senggarang branch directly, also open 24 hours. We also have a branch in Johor Bahru.',
        ] },
      ],
      faqs: [
        ['Where is Seong Hoe based?', 'Seong Hoe Funeral Service is a 24-hour funeral service company based in Batu Pahat, Johor. It was founded in Batu Pahat in 2020, with its HQ in Taman Dagang and branches in Johor Bahru and Senggarang.'],
        ['Do you also serve Yong Peng, Ayer Hitam, Parit Sulong and Parit Raja?', 'Yes. We serve the areas around Batu Pahat. Call +60 16-777 3883 any time and we will send our team and vehicle from our HQ.'],
        ['Someone has passed away in Batu Pahat at night. Can I call now?', 'Yes. Our Batu Pahat HQ answers 24 hours a day on +60 16-777 3883, or you can WhatsApp us.'],
        ['Where is Seong Hoe in Batu Pahat?', 'Our HQ is at 13, Jalan Zamrud, Taman Dagang, 83000 Batu Pahat, Johor. We also have a branch in Senggarang, within Batu Pahat district.'],
        ['Where are wakes usually held in Batu Pahat?', 'Common choices are Fairy Park Funeral Parlour, Johore Seng Keng Sian T\'ng, clan association halls, or at home for landed houses. We will help you choose based on your family and the number of visitors.'],
        ['Can I arrange a cremation in Batu Pahat?', 'Yes. We arrange both cremation and burial, for example at the Fairy Park crematorium in Pagoh, Muar, or at Batu Pahat\'s Chinese cemetery and memorial parks.'],
        ['How much does a funeral package cost in Batu Pahat?', 'It depends on the wake venue, number of nights, casket, rites and whether you choose cremation or burial. Call +60 16-777 3883 or WhatsApp for an itemised quote showing which fees are included.'],
        ['Do you offer pet funerals in Batu Pahat?', 'Yes. Seong Hoe also provides pet funerals, including collection, a farewell ceremony, individual cremation and an ash resting place. Pet hotline: +60 18-909 3883.'],
      ],
    },
  },
  'johor-bahru': {
    zh: {
      intro: '祥鹤在新山（Johor Bahru，JB）提供 24 小时殡葬一条龙服务。家属可拨新山专线 013-288 3883，安排接遗体、华人丧礼、灵堂、火化或土葬。分店在依斯干达公主城（Iskandar Puteri，也称 Nusajaya）SILC，服务新山市区、士古来和振林山。',
      sections: [
        { h: '在新山，家人刚过世怎么办？', links: [['新山丧礼流程', 'funeral-guide']], p: [
          '先打新山专线 013-288 3883，告诉我们家人是在医院、家里还是护理院过世，以及所在地点。我们会先说明眼下要做什么，再按家属需要安排接送与后续丧礼。',
        ] },
        { h: '新山华人殡葬一条龙包括什么？', p: [
          '从接遗体、布置灵堂、安排法事和司仪，到出殡、火化或土葬，祥鹤新山分店都可以一手包办。佛教、道教、基督教、天主教和自由信仰的丧礼都可以安排，家里不懂规矩也没关系，每一步我们会在旁边提醒。',
        ], links: [['佛教丧礼', 'buddhist-funeral'], ['道教丧礼', 'taoist-funeral'], ['基督教与天主教丧礼', 'christian-funeral']] },
        { h: '新山中华公会绵裕亭殡仪馆与其他灵堂', links: [['新山殡仪馆、灵堂怎么选', 'funeral-parlours']], p: ['安排守灵时，先确认亲友前往是否方便、要用哪一间厅、守灵几晚，以及场地费包含哪些设施。祥鹤新山分店可协助向场地方确认。'], source: ['新山中华公会墓园官方联络资料', tiongHuaJohorBahru], steps: [
          ['中华公会绵裕亭殡仪馆', '地址是 1A, Jalan Ulu Air Molek, 80300 Johor Bahru，由新山中华公会管理。出发前先确认礼厅号码和开放时间。'],
          ['士古来一带的殡仪馆', '如果亲友多住在士古来一带，可以请我们帮忙了解合适的场地和档期。'],
          ['自己家里', '如家里是有地住宅，可以先让我们了解现场，再讨论搭棚和灵堂布置。'],
        ] },
        { h: '新山火化、火葬和土葬安排', p: [
          '绵裕亭有殡仪馆和火化场，振林山中华山庄是墓园，也有安置骨灰的设施。告诉我们家里要安排守灵、火化还是安葬，我们会协助确认场地、费用和当天的目的地。',
        ], links: [['了解新山火化与捡骨流程', 'cremation'], ['了解新山土葬与墓地安排', 'burial']] },
        { h: '新山周边地区，我们一样过去', p: [
          '新山市区，以及士古来（Skudai）和振林山（Gelang Patah）一带，家里有人走了，一样打 013-288 3883，我们从新山分店派人和车过去。',
        ] },
        { h: '新山分店有展示厅', p: [
          '寿板可以到新山分店的展示厅看实物，先打 013-288 3883 或 WhatsApp 约时间。',
        ], links: [['新山长生店：4 种木料怎么选', 'caskets']] },
      ],
      faqs: [
        ['依斯干达公主城、士古来、振林山一带，也可以叫你们吗？', '可以。新山分店就在依斯干达公主城 SILC，去士古来、振林山和新山市区都方便，24 小时打 013-288 3883。'],
        ['新山半夜有人走了，可以马上打来吗？', '可以。祥鹤新山分店 24 小时有人接，专线 013-288 3883，也可以 WhatsApp。'],
        ['祥鹤新山分店在哪里？', '17, Jalan SILC 2/16, Kawasan Perindustrian SILC, Iskandar Puteri, 79150 Johor。'],
        ['新山中华公会绵裕亭殡仪馆在哪里？', '地址是 1A, Jalan Ulu Air Molek, 80300 Johor Bahru。若家属正安排守灵，祥鹤新山分店可协助确认礼厅档期与费用。'],
        ['新山可以火化吗？', '可以，例如新山中华公会辖下的墓园，或者富贵山庄这类私人纪念园。'],
        ['新山殡葬一条龙多少钱？', '费用视守灵天数、灵堂地点、棺木、仪式以及火化或土葬而定。可拨新山分店 013-288 3883，告诉我们家里的安排，先索取逐项报价。'],
        ['新山分店可以看寿板吗？', '可以，新山分店有展示厅，先约时间。'],
        ['新加坡人在新山过世，可以找你们吗？', '可以。打新山专线 013-288 3883，告诉我们人在哪里。可以在新山办丧礼，也可以跟我们商量把遗体运回新加坡，祥鹤有安排跨国运送遗体。'],
        ['可以把遗体从新山运回新加坡办丧事吗？', '可以，祥鹤有安排跨国运送遗体。告诉我们人在哪里、丧礼打算在哪里办，我们会先把步骤和要准备的文件讲清楚。'],
      ],
    },
    en: {
      intro: 'Seong Hoe provides 24-hour funeral services in Johor Bahru (JB), including transfers, Chinese funeral arrangements, wake setup, cremation and burial. Call our Iskandar Puteri branch at +60 13-288 3883. Based in the SILC industrial area in Iskandar Puteri (formerly Nusajaya), we serve JB town, Skudai and Gelang Patah.',
      sections: [
        { h: 'What to do after a death in Johor Bahru', links: [['A family\'s guide to funerals in JB', 'funeral-guide']], p: [
          'Call +60 13-288 3883 and tell us whether your loved one passed away in hospital, at home or in a care facility, and where they are. We’ll explain the immediate next step and help arrange the transfer and funeral.',
        ] },
        { h: 'What a full Chinese funeral service includes', p: [
          'From collecting the deceased and setting up the wake to rites, a master of ceremonies, the procession, cremation or burial, our JB branch can take care of everything. We arrange Buddhist, Taoist, Christian, Catholic and freethinker funerals, and guide you through every custom.',
        ], links: [['Buddhist funerals', 'buddhist-funeral'], ['Taoist funerals', 'taoist-funeral'], ['Christian and Catholic funerals', 'christian-funeral']] },
        { h: 'Funeral parlours and wake venues in Johor Bahru', links: [['How to choose a funeral parlour in JB', 'funeral-parlours']], p: ['Check which hall is available, how many nights you need and what the venue fee covers. Our Iskandar Puteri branch can help you compare options and contact the venue.'], source: ['Johor Bahru Tiong Hua Association contact details', tiongHuaJohorBahru], steps: [
          ['Tiong Hua Memorial Park funeral parlour (绵裕亭殡仪馆)', 'At 1A, Jalan Ulu Air Molek, 80300 Johor Bahru, and managed by the Johor Bahru Tiong Hua Association. Check the hall number and visiting hours before setting out.'],
          ['Funeral parlours around Skudai', 'If many of your relatives live nearby, ask us to help check which local venues have a suitable hall available.'],
          ['At home', 'If your family lives in a landed home, tell us about the space so we can discuss the tent and wake setup.'],
        ] },
        { h: 'Cremation and burial in Johor Bahru', p: [
          'The Tiong Hua Association’s Jalan Ulu Air Molek site has a funeral parlour and crematorium. Its Tiong Hua Memorial Park near Gelang Patah has burial and columbarium facilities. Tell us which arrangements you need and we can confirm the venue, fees and address for the day.',
        ], links: [['Cremation in Johor Bahru', 'cremation'], ['Burial and cemetery arrangements in Johor Bahru', 'burial']] },
        { h: 'We also serve the areas around Johor Bahru', p: [
          'Besides JB town, families in Skudai and Gelang Patah can call +60 13-288 3883 at any hour, and we will send our team and vehicle from our Iskandar Puteri branch.',
        ] },
        { h: 'A showroom at our JB branch', p: [
          'You can see our caskets at the JB branch showroom. Call +60 13-288 3883 or WhatsApp us to book a time.',
        ], links: [['Caskets in Johor Bahru: 4 woods compared', 'caskets']] },
      ],
      faqs: [
        ['Do you also serve Iskandar Puteri, Skudai and Gelang Patah?', 'Yes. Our JB branch is in SILC, Iskandar Puteri, close to Skudai, Gelang Patah and JB town. Call +60 13-288 3883, 24 hours a day.'],
        ['Someone has passed away in Johor Bahru at night. Can I call now?', 'Yes. Our JB branch answers 24 hours a day on +60 13-288 3883, or WhatsApp us.'],
        ['Where is your Johor Bahru branch?', '17, Jalan SILC 2/16, Kawasan Perindustrian SILC, Iskandar Puteri, 79150 Johor.'],
        ['Where is the Tiong Hua Memorial Park funeral parlour in Johor Bahru?', 'The funeral parlour is at 1A, Jalan Ulu Air Molek, 80300 Johor Bahru. If your family is arranging a wake, our branch can help check hall availability and fees.'],
        ['Can we arrange a cremation in Johor Bahru?', 'Yes, for example at the Tiong Hua Association cemeteries or a private memorial park such as Nirvana.'],
        ['How much does a funeral package cost in Johor Bahru?', 'The cost depends on the venue, wake duration, casket, rites, and whether you choose cremation or burial. Call the JB branch on +60 13-288 3883 to discuss the arrangements and ask for an itemised quote.'],
        ['Can we see caskets at the JB branch?', 'Yes, our JB branch has a showroom. Book a time first.'],
        ['A Singaporean has passed away in Johor Bahru. Can you help?', 'Yes. Call our JB branch on +60 13-288 3883 and tell us where your loved one is. We can arrange the funeral in Johor Bahru, or talk you through bringing your loved one home to Singapore. Seong Hoe arranges repatriation of remains to and from overseas.'],
        ['Can you bring a loved one from Johor Bahru back to Singapore for the funeral?', 'Yes, we arrange international repatriation of remains. Tell us where your loved one is and where the funeral will be held, and we will explain the steps and documents first.'],
      ],
    },
  },
  senggarang: {
    zh: {
      intro: '祥鹤新文龙分店在 Taman Sri Bahagia（1, Jalan Sri Bahagia 1），24 小时有人接电话。新文龙一带的家庭，有人走了不用从峇株巴辖市区叫人，打 016-777 3883 或 WhatsApp 我们，我们就近安排人和车过去。',
      sections: [
        { h: '在地分店，离家近', p: [
          '家里有人走了，最怕等。新文龙分店就在附近，接到电话就能安排；需要更多人手、寿板或法事安排，峇株巴辖总店就在附近支援。',
          '从接遗体、布置灵堂、法事，到出殡、火化或土葬，祥鹤都可以一手包办，不懂规矩没关系，每一步我们会提醒。',
        ] },
        { h: '新文龙的灵堂', p: [
          '新文龙不少家庭是有地房屋，可以在家门口搭棚设灵堂，亲戚邻居来往方便。想在殡仪馆办的，也可以到峇株巴辖市区，例如仙境生命纪念馆。',
        ] },
        { h: '火化和土葬', p: [
          '新文龙家属可选择麻坡巴莪（Pagoh）的仙境山庄火化馆。土葬可以选新文龙的广福义山（Perkuburan Bukit Batu Senggarang），或者峇株巴辖的华人义山和 Banang Memorial Park。',
        ] },
      ],
      faqs: [
        ['新文龙有人走了，可以马上打来吗？', '可以，新文龙分店 24 小时有人接，电话 016-777 3883，也可以 WhatsApp。'],
        ['祥鹤新文龙分店在哪里？', '1, Jalan Sri Bahagia 1, Taman Sri Bahagia, 83200 Senggarang, Johor。'],
        ['新文龙可以在家里办丧事吗？', '可以，有地房屋可以在家门口搭棚设灵堂。'],
        ['新文龙火化去哪里？', '新文龙家属可选择麻坡巴莪（Pagoh）的仙境山庄火化馆。'],
      ],
    },
    en: {
      intro: 'Our Senggarang branch is in Taman Sri Bahagia (1, Jalan Sri Bahagia 1), open 24 hours. Families around Senggarang do not need to call someone from Batu Pahat town: call +60 16-777 3883 or WhatsApp us and we will send our team from nearby.',
      sections: [
        { h: 'A local branch, close to home', p: [
          'When someone passes away, waiting is the hardest part. Our Senggarang branch is close by and can respond quickly, with our Batu Pahat HQ nearby for extra support, caskets and rites.',
          'From collecting the deceased and setting up the wake to rites, the procession, cremation or burial, we take care of everything and guide you through every custom.',
        ] },
        { h: 'Wakes in Senggarang', p: [
          'Many Senggarang families live in landed homes and hold the wake under a tent at the front of the house. Families who prefer a funeral parlour can use one in Batu Pahat town, such as Fairy Park Funeral Parlour.',
        ] },
        { h: 'Cremation and burial', p: [
          'Families in Senggarang can arrange cremation at the Fairy Park crematorium in Pagoh, Muar (巴莪仙境山庄). For burial, there is Perkuburan Bukit Batu Senggarang (广福义山) in Senggarang, or Batu Pahat\'s Chinese cemetery and Banang Memorial Park.',
        ] },
      ],
      faqs: [
        ['Someone has passed away in Senggarang. Can I call now?', 'Yes. Our Senggarang branch answers 24 hours a day on +60 16-777 3883, or WhatsApp us.'],
        ['Where is your Senggarang branch?', '1, Jalan Sri Bahagia 1, Taman Sri Bahagia, 83200 Senggarang, Johor.'],
        ['Can we hold the wake at home in Senggarang?', 'Yes, landed homes can set up a tent at the front of the house.'],
        ['Where are cremations for Senggarang held?', 'One option for families in Senggarang is the Fairy Park crematorium in Pagoh, Muar.'],
      ],
    },
  },
};
