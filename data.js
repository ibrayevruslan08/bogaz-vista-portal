/* Özduran Investments · Boğaz Vista agent portal data. Villas come from build/units.json (build/make_units.py); texts are edited here. */
window.CC = {
  updated: '2026-12-20',
  /* Google Apps Script web-app URL (see backend/SETUP.md). */
  api: 'https://script.google.com/macros/s/AKfycbxcDnwY4TolyI10JpN5cCfwwaeN-4iO_4nA4wPfVMl6Lf0eTWI1LXM3WHc42_VYzQDF0g/exec',
  company: {
    name: 'Özduran Investments',
    tag: 'Özduran Investments Ltd · виллы с видом на море и турецким тапу · строительство Peace Construction',
    phones: [],
    emails: [],
    address: 'Atatürk Cad. Stoneworks Apt. No:25 Dük:25/C, Boğaz, İskele, Северный Кипр',
    site: 'https://www.instagram.com/ozduraninvestmentsltd/',
    siteName: 'Instagram @ozduraninvestmentsltd',
    drive: 'https://drive.google.com/drive/folders/10zYayYlwt44lZ3YRB7wvSwxslW7dSbpv'
  },

  /* Payment presets. The developer has not published a payment plan: the instalment preset is an example to agree with Özduran Investments. */
  plans: [
    {id:'own', n:'Рассрочка по согласованию', t:'План оплаты застройщик не публиковал: первый взнос, срок и периодичность согласуйте с Özduran Investments. По умолчанию в расчёте 50% и 12 ежемесячных платежей',
     p:{dep:10000, down:50, downN:1, downIn:1, n:12, every:1, keys:0, after:0}},
    {id:'cash', n:'100% оплата', t:'Бронь, остаток в течение месяца',
     p:{dep:10000, down:100, downIn:1, n:0, every:1, keys:0, after:0}}
  ],

  /* Costs on top of the price (Northern Cyprus purchase costs; amounts are estimates to confirm with the lawyer). */
  extras: [
    {id:'vat', n:'НДС (VAT)', pct:5, when:'до передачи ключей'},
    {id:'stamp', n:'Гербовый сбор (stamp duty)', pct:0.5, when:'в течение 21 дня после подписания договора'},
    {id:'title', n:'Переоформление титула (title deed)', pct:4, pct2:5.5, until:'05.01.2027', when:'при переоформлении титула, по ставке на эту дату'},
    {id:'lawyer', n:'Юрист', gbp:2000, when:'до подписания договора'}
  ],

  projects: [
  {
    id:'bv', name:'Boğaz Vista', sub:'9 частных вилл у моря', place:'Боаз, Искеле', short:'Boğaz Vista',
    status:'В продаже', keys:'', priceDate:'по запросу', plans:['own', 'cash'],
    hero:'el3-exte-afternoon', logo:'',
    lead:'Девять отдельных вилл в 700 метрах от моря в Боазе: Blue View 2+1 и Elegant 3+1, у каждой свой бассейн, сад, гараж и терраса на крыше с видом на море. Турецкий тапу.',
    about:[
      'Boğaz Vista — закрытый комплекс из 9 частных вилл на холме в Боазе (Искеле), в 700 метрах от моря. С крыш открывается панорамный вид на залив Фамагусты.',
      'Две виллы Blue View 2+1 (≈121 м² по комнатам, терраса на крыше 40 м², бассейн 16–22 м²) и семь вилл Elegant 3+1 (≈154 м², терраса на крыше 80 м², бассейн 33–40 м²). Участки от 256 до 426 м².',
      'В каждой вилле: система «умный дом», кондиционирование VRF, двусторонний камин, стальная лестница, алюминиевые окна с двойным стеклопакетом, гидрофор, бойлер с таймером. Террасы с перголой и зоной барбекю.',
      'Опции за доплату: тёплый пол, джакузи на крыше, ландшафтный дизайн, пакет мебели и техники.'
    ],
    facts:[['9','частных вилл'],['700 м','до моря'],['16–40 м²','свой бассейн'],['256–426 м²','участок']],
    amen:['Свой бассейн у каждой виллы','Терраса на крыше с видом на море','Террасы с перголой и барбекю','Гараж','Кладовая','Система «умный дом»','Кондиционирование VRF','Двусторонний камин','Окна с двойным стеклопакетом','Гидрофор и бойлер с таймером','Встроенные шкафы во всех спальнях','Сад и ландшафт'],
    opts:['Тёплый пол','Джакузи на крыше','Ландшафтный дизайн сада','Пакет мебели и бытовой техники'],
    near:[['1 мин','рестораны'],['2 мин','супермаркет Molto'],['5 мин','Long Beach'],['5 мин','медицинский центр'],['15 мин','Фамагуста, госпиталь, университет EMU'],['25 мин','аэропорт Эрджан']],
    inv:[['Всего 9 вилл','камерный комплекс, соседей немного'],['Вид на море','с крыш и вторых этажей'],['Свой бассейн и сад','формат, который ищут для жизни и аренды'],['Турецкий тапу','титул на имя покупателя']],
    gallery:['el3-exte-afternoon','general-from-top','general-front-line','el3-exte-x16','general-street6','bv2-exte-v2','general-street2','el3-inte-x8','el3-exte-teras6','general-street4','el3-exte-night','site-plan-high-view'],
    progress:[['cp-20250505-01','Май 2025'],['cp-20250505-02','Май 2025'],['cp-20250505-05','Май 2025'],['cp-20250505-09','Май 2025'],['cp-20250505-14','Май 2025'],['cp-20250305-10','Март 2025'],['cp-20250305-09','Март 2025'],['cp-20250305-04','Март 2025'],['cp-20250305-02','Март 2025'],['cp-20250217-01','Февраль 2025'],['cp-20250217-02','Февраль 2025'],['cp-20241023-01','Октябрь 2024'],['cp-20241023-05','Октябрь 2024'],['cp-20241017-01','Октябрь 2024']],
    progressFolder:'https://drive.google.com/drive/folders/1mqLvL3jueTWlodHQ54PkWG6iYUdYJjOH',
    progressNote:'Фото с площадки из папки «Construction Progress» на диске застройщика: октябрь 2024 — май 2025. Текущую стадию и срок сдачи уточняйте у Özduran Investments.',
    geo:[35.316667, 33.945556], geoNote:'Координаты участка 35°19′00″ с. ш., 33°56′44″ в. д. (снимок Google Earth в папке «Location»). Море и гавань Боаза — к югу от комплекса.',
    masterplan:'drone-site-plan-m2', masterplan2:'drone-pools-m2', mapNote:'Генплан с площадями участков и бассейнов (по материалам застройщика). Актуальный статус — на интерактивном генплане выше.',
    /* Site plan: crop of the drone render (build/splan.py). shapes = plot outlines, pins = villa numbers, both in image pixels. */
    splan:{img:'splan-bv', img2:'splan-bv-2x', w:1180, h:1030, villas:true, title:'Генплан · 9 частных вилл · участки 256–426\u00a0м²',
      shapes:{'1':'620,622 780,621 790,660 815,720 835,790 837,875 830,900 772,942 730,900 665,810 635,765 630,720 622,660','2':'880,526 1063,526 1063,610 1082,655 1095,700 930,800 902,765 885,710 880,660','3':'552,363 740,363 768,378 777,410 777,617 552,617','4':'863,281 1067,281 1067,522 863,522','5':'307,363 550,363 550,604 307,604','6':'825,48 1080,48 1080,278 866,278 866,210 825,210','7':'598,55 822,55 822,281 632,281 632,212 598,212','8':'406,58 596,58 596,286 452,286 406,242','9':'42,52 322,52 322,228 272,256 42,256'},
      pins:{'1':[740,780],'2':[978,660],'3':[640,468],'4':[965,405],'5':[392,468],'6':[930,165],'7':[690,160],'8':[480,165],'9':[175,160]}},
    folder:'https://drive.google.com/drive/folders/10zYayYlwt44lZ3YRB7wvSwxslW7dSbpv',
    /* Materials page: [title, description, cover image, Drive link] */
    docs:[
      ['Презентация на русском', 'PDF: проект, виллы, планировки, расположение', 'el3-exte-x16', 'https://drive.google.com/file/d/1JN1bjc_GUXlUslo2FcIPuGc---_0KDiN/view'],
      ['Презентация на английском', 'PDF для англоязычных клиентов', 'bv2-exte-rear-view', 'https://drive.google.com/file/d/1kRQRM6gaX93sYLsnAVZwCPY3ZSybGXNY/view'],
      ['Презентация на турецком', 'PDF для турецкоязычных клиентов', 'general-street6', 'https://drive.google.com/file/d/1yvt0iaa8JMGPw4xBtTMc4GPF8x8o4J-D/view'],
      ['Презентация на фарси', 'PDF для клиентов из Ирана', 'el3-exte-night', 'https://drive.google.com/file/d/1uAia7kpVgeeL4yDMmENUgcyAOZLXKqYg/view'],
      ['Blue View 2+1', 'Рендеры, интерьеры и планировки', 'bv2-exte-front-view', 'https://drive.google.com/drive/folders/1Zme0ExsnBDiijgnXuLo9WsZEX2-0EykM'],
      ['Elegant 3+1', 'Рендеры, интерьеры и планировки', 'el3-exte-afternoon', 'https://drive.google.com/drive/folders/1TBmKTVmnLsP2OzuN_Ieo7FoNxe8ndqEb'],
      ['Ход строительства', 'Фото с площадки, октябрь 2024 — май 2025', 'cp-20250505-01', 'https://drive.google.com/drive/folders/1mqLvL3jueTWlodHQ54PkWG6iYUdYJjOH'],
      ['Генплан и дрон', 'Номера вилл, площади участков и бассейнов', 'drone-drone-view', 'https://drive.google.com/drive/folders/1uXSr61XmFTjvez6foKJwSs7vAzbyhQ4U'],
      ['Расположение', 'Снимок Google Earth с координатами', 'general-front-line', 'https://drive.google.com/drive/folders/1zOeauz0fJ-JxFheLUhNJxKAG8Ju11mXB'],
      ['Видео', 'Кухня и холл 3+1, дрон, ход работ', 'el3-inte-x8', 'https://drive.google.com/drive/folders/1s2mdu9orTCkQQorJwIKrGRrNmXGBM77F']
    ],
    types:[
      {id:'bv', name:'Blue View Villa', cat:'Вилла 2+1 с бассейном', blocks:'Виллы 1 и 2',
       desc:'Двухэтажная вилла 2+1 с бассейном 16–22 м² и террасой на крыше 40 м². Первый этаж: прихожая 12 м², гостиная с кухней 55,5 м², спальня 17,5 м², ванная 5 м², кладовая, гараж 20–25 м². Второй этаж: спальня 17,5 м² с балконом 7,7 м², санузел 5 м², полуоткрытая терраса 26,5 м² и открытая терраса 31,5 м².',
       feat:['≈121 м² по комнатам','2 спальни, санузлы на обоих этажах','Терраса на крыше 40 м²','Террасы 26,5 + 31,5 м² на втором этаже','Свой бассейн 16–22 м²','Гараж 20–25 м², 2 кладовые'],
       ext:['bv2-exte-rear-view','bv2-exte-front-view','bv2-exte-night-front','bv2-exte-rear-back','bv2-exte-terrace1','bv2-exte-v2','bv2-exte-terrace2','bv2-exte-k1'],
       int:['bv2-inte-2','bv2-inte-1','bv2-inte-bedroom-first-floor','bv2-inte-bedroom-ground-floor','bv2-inte-21-gf','bv2-inte-21-gi','bv2-inte-siyah-4','bv2-inte-21-ga'],
       plans:[['bv2-floo-1','Первый этаж'],['bv2-floo-2','Второй этаж'],['bv2-floo-3','Терраса на крыше 40 м²']]},
      {id:'el', name:'Elegant Villa', cat:'Вилла 3+1 с бассейном', blocks:'Виллы 3–9',
       desc:'Двухэтажная вилла 3+1 с бассейном 33–40 м² и террасой на крыше 80 м². Первый этаж: прихожая 15,5 м², гостиная 32 м², кухня 29,5 м², гостевой санузел 3,8 м², сквозной гараж 18–25 м², крытая терраса 15–50 м² и бар у бассейна. Второй этаж: мастер-спальня 22 м² с душем, спальня 25,5 м² с гардеробной, детская 12,8 м², ванная 4,5 м², панорамный балкон 21,5 м².',
       feat:['≈154 м² по комнатам','3 спальни, мастер-спальня с душем','Терраса на крыше 80 м²','Панорамный балкон 21,5 м²','Свой бассейн 33–40 м², бар у бассейна','Сквозной гараж 18–25 м²'],
       ext:['el3-exte-afternoon','el3-exte-x16','el3-exte-g1','el3-exte-rear-view','el3-exte-midday','el3-exte-night','el3-exte-e','el3-exte-teras6','el3-exte-teras','el3-exte-x14','el3-exte-front-view'],
       int:['el3-inte-x8','el3-inte-x12','el3-inte-x10','el3-inte-x17','el3-inte-bedroom-sea-view','el3-inte-main-bedroom','el3-inte-bedroom-3','el3-inte-s3','el3-inte-w6','el3-inte-small-bedroom'],
       plans:[['el3-floo-1','Первый этаж'],['el3-floo-2','Второй этаж'],['el3-floo-3','Терраса на крыше 80 м²']]}
    ],
    units:[{"id":"1","label":"№ 1","blk":"1","t":"bv","rooms":"2+1","floor":"Отдельная вилла · 2 этажа и терраса на крыше","net":121,"ter":65.7,"roof":40,"pool":16,"plot":296,"garage":"20–25","price":0,"st":"s","upd":"2026-12-20"},
    {"id":"2","label":"№ 2","blk":"2","t":"bv","rooms":"2+1","floor":"Отдельная вилла · 2 этажа и терраса на крыше","net":121,"ter":65.7,"roof":40,"pool":22,"plot":256,"garage":"20–25","price":0,"st":"s","upd":"2026-12-20"},
    {"id":"3","label":"№ 3","blk":"3","t":"el","rooms":"3+1","floor":"Отдельная вилла · 2 этажа и терраса на крыше","net":154,"ter":21.5,"roof":80,"pool":40,"plot":380,"garage":"18–25","price":0,"st":"a","upd":"2026-12-20"},
    {"id":"4","label":"№ 4","blk":"4","t":"el","rooms":"3+1","floor":"Отдельная вилла · 2 этажа и терраса на крыше","net":154,"ter":21.5,"roof":80,"pool":33,"plot":315,"garage":"18–25","price":0,"st":"a","upd":"2026-12-20"},
    {"id":"5","label":"№ 5","blk":"5","t":"el","rooms":"3+1","floor":"Отдельная вилла · 2 этажа и терраса на крыше","net":154,"ter":21.5,"roof":80,"pool":40,"plot":385,"garage":"18–25","price":0,"st":"a","upd":"2026-12-20"},
    {"id":"6","label":"№ 6","blk":"6","t":"el","rooms":"3+1","floor":"Отдельная вилла · 2 этажа и терраса на крыше","net":154,"ter":21.5,"roof":80,"pool":33,"plot":426,"garage":"18–25","price":0,"st":"r","upd":"2026-12-20"},
    {"id":"7","label":"№ 7","blk":"7","t":"el","rooms":"3+1","floor":"Отдельная вилла · 2 этажа и терраса на крыше","net":154,"ter":21.5,"roof":80,"pool":33,"plot":368,"garage":"18–25","price":0,"st":"a","upd":"2026-12-20"},
    {"id":"8","label":"№ 8","blk":"8","t":"el","rooms":"3+1","floor":"Отдельная вилла · 2 этажа и терраса на крыше","net":154,"ter":21.5,"roof":80,"pool":33,"plot":410,"garage":"18–25","price":0,"st":"a","upd":"2026-12-20"},
    {"id":"9","label":"№ 9","blk":"9","t":"el","rooms":"3+1","floor":"Отдельная вилла · 2 этажа и терраса на крыше","net":154,"ter":21.5,"roof":80,"pool":33,"plot":390,"garage":"18–25","price":0,"st":"s","upd":"2026-12-20"}]
  }
  ]
};
