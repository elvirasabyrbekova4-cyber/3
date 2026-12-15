import { Lang, RouteId } from '../types';

export interface NavItem {
  id: RouteId;
  label: string;
}

export interface Dictionary {
  brandShort: string;
  brandFull: string;
  brandSub: string;
  applyCta: string;
  nav: NavItem[];
  hero: {
    kicker: string;
    title: string;
    subtitle: string;
    primaryBtn: string;
    secondaryBtn: string;
    caption: string;
  };
  stats: {
    value: string;
    label: string;
    detail: string;
  }[];
  home: {
    institutesKicker: string;
    institutesTitle: string;
    institutesLead: string;
    allFacultiesBtn: string;
    newsKicker: string;
    newsTitle: string;
    allNewsBtn: string;
    readMore: string;
    admissionBannerTitle: string;
    admissionBannerDesc: string;
    admissionBannerBtn: string;
  };
  pages: Record<
    Exclude<RouteId, 'home'>,
    {
      kicker: string;
      title: string;
      lead: string;
    }
  >;
  footer: {
    addressLabel: string;
    addressValue: string;
    admissionsPhoneLabel: string;
    admissionsPhoneValue: string;
    emailLabel: string;
    sectionsTitle: string;
    contactsTitle: string;
    hoursLabel: string;
    hoursValue: string;
    copyright: string;
    accreditationNote: string;
  };
  common: {
    close: string;
    backToTop: string;
    programsCount: string;
    departmentsCount: string;
    bachelor: string;
    master: string;
    phd: string;
    somPerYear: string;
    ortFrom: string;
  };
}

export const DICTIONARY: Record<Lang, Dictionary> = {
  ru: {
    brandShort: 'НИУ КЭУ',
    brandFull: 'Кыргызский экономический университет им. М. Рыскулбекова',
    brandSub: 'Научно-исследовательский университет · Основан в 1953 году · г. Бишкек',
    applyCta: 'Подать документы',
    nav: [
      { id: 'home', label: 'Главная' },
      { id: 'about', label: 'О вузе' },
      { id: 'faculties', label: 'Факультеты' },
      { id: 'applicants', label: 'Абитуриентам' },
      { id: 'students', label: 'Студентам' },
      { id: 'science', label: 'Наука' },
      { id: 'international', label: 'Международное' },
      { id: 'news', label: 'Новости' },
      { id: 'contacts', label: 'Контакты' },
    ],
    hero: {
      kicker: 'Научно-исследовательский университет · Бишкек',
      title: 'Кыргызский экономический университет им. М. Рыскулбекова',
      subtitle:
        'Флагман экономического образования и прикладных исследований в Кыргызской Республике. Готовим лидеров экономики, финансов, цифровой аналитики и международного бизнеса с 1953 года.',
      primaryBtn: 'Подобрать программу по ОРТ',
      secondaryBtn: 'Институты и кафедры',
      caption: 'Кампус НИУ КЭУ им. М. Рыскулбекова, ул. Тоголок Молдо, 58',
    },
    stats: [
      { value: '1953', label: 'Год основания', detail: 'Более 70 лет академических традиций' },
      { value: '7 200+', label: 'Студентов и аспирантов', detail: 'Обучение по программам СПО, ВО и PhD' },
      { value: 'НИУ', label: 'Национальный статус', detail: 'Научно-исследовательский университет КР' },
      { value: '45+', label: 'Зарубежных вузов-партнёров', detail: 'Двойные дипломы и обмены Erasmus+' },
    ],
    home: {
      institutesKicker: 'Академическая структура',
      institutesTitle: 'Институты и факультеты университета',
      institutesLead:
        'Четыре профильных образовательных кластера, объединяющих фундаментальную экономическую школу, цифровые технологии, сферу гостеприимства и непрерывное обучение.',
      allFacultiesBtn: 'Все направления подготовки',
      newsKicker: 'Хроника университета',
      newsTitle: 'Последние новости и объявления',
      allNewsBtn: 'Все публикации',
      readMore: 'Читать полностью',
      admissionBannerTitle: 'Приёмная кампания 2026–2027',
      admissionBannerDesc:
        'Рассчитайте шансы на поступление по баллам ОРТ, узнайте проходные пороги и получите персональный список подходящих специальностей НИУ КЭУ.',
      admissionBannerBtn: 'Открыть калькулятор ОРТ',
    },
    pages: {
      about: {
        kicker: 'История и управление',
        title: 'Об университете',
        lead: 'От Фрунзенского техникума советской торговли 1953 года до ведущего Научно-исследовательского экономического университета Кыргызской Республики.',
      },
      faculties: {
        kicker: 'Образовательные программы',
        title: 'Факультеты, институты и кафедры',
        lead: 'Многоуровневая подготовка кадров: бакалавриат, магистратура, докторантура PhD и программы переподготовки.',
      },
      applicants: {
        kicker: 'Поступление в НИУ КЭУ',
        title: 'Абитуриентам',
        lead: 'Правила приёма, пороговые баллы ОРТ, этапы регистрации, пакет документов и интерактивный калькулятор подбора программы.',
      },
      students: {
        kicker: 'Академическая среда',
        title: 'Студентам',
        lead: 'Актуальное расписание занятий, стипендиальные программы, общежитие, научная библиотека и студенческие объединения.',
      },
      science: {
        kicker: 'Исследования и публикации',
        title: 'Наука и исследования',
        lead: 'Приоритетные научные школы, журнал «Вестник КЭУ», диссертационные советы, международные гранты и ежегодные форумы.',
      },
      international: {
        kicker: 'Глобальная интеграция',
        title: 'Международное сотрудничество',
        lead: 'Программы академической мобильности Erasmus+, совместные дипломы с вузами СНГ, Европы и Азии, поддержка иностранных студентов.',
      },
      news: {
        kicker: 'События и пресс-центр',
        title: 'Новости и объявления',
        lead: 'Официальные сообщения ректората, научные достижения, анонсы конференций и важная информация для абитуриентов.',
      },
      contacts: {
        kicker: 'Связь с университетом',
        title: 'Контакты и обратная связь',
        lead: 'Главный кампус в центре Бишкека, телефоны подразделений, график работы и форма электронного обращения.',
      },
    },
    footer: {
      addressLabel: 'Главный корпус',
      addressValue: '720033, Кыргызская Республика, г. Бишкек, ул. Тоголок Молдо, 58',
      admissionsPhoneLabel: 'Приёмная комиссия',
      admissionsPhoneValue: '+996 (312) 32-55-08 · +996 (555) 32-55-08',
      emailLabel: 'Электронная почта',
      sectionsTitle: 'Разделы портала',
      contactsTitle: 'Контакты и приём',
      hoursLabel: 'Режим работы',
      hoursValue: 'Пн–Пт: 08:30–17:30 · Сб: 09:00–14:00 (Приёмная комиссия)',
      copyright: '© 2026 НИУ «Кыргызский экономический университет им. М. Рыскулбекова». Все права защищены.',
      accreditationNote: 'Лицензия МОиН КР № LD200001482 · Статус НИУ присвоен Постановлением Кабинета Министров КР',
    },
    common: {
      close: 'Закрыть',
      backToTop: 'Наверх',
      programsCount: 'Программы',
      departmentsCount: 'Кафедры',
      bachelor: 'Бакалавриат',
      master: 'Магистратура',
      phd: 'Докторантура PhD',
      somPerYear: 'сом / год',
      ortFrom: 'ОРТ от',
    },
  },
  kg: {
    brandShort: 'ИИУ КЭУ',
    brandFull: 'М. Рыскулбеков атындагы Кыргыз экономикалык университети',
    brandSub: 'Илим-изилдөө университети · 1953-жылы негизделген · Бишкек ш.',
    applyCta: 'Документ тапшыруу',
    nav: [
      { id: 'home', label: 'Башкы бет' },
      { id: 'about', label: 'Университет' },
      { id: 'faculties', label: 'Факультеттер' },
      { id: 'applicants', label: 'Абитуриенттерге' },
      { id: 'students', label: 'Студенттерге' },
      { id: 'science', label: 'Илим' },
      { id: 'international', label: 'Эл аралык' },
      { id: 'news', label: 'Жаңылыктар' },
      { id: 'contacts', label: 'Байланыш' },
    ],
    hero: {
      kicker: 'Илим-изилдөө университети · Бишкек',
      title: 'М. Рыскулбеков атындагы Кыргыз экономикалык университети',
      subtitle:
        'Кыргыз Республикасындагы экономикалык билим берүүнүн жана колдонмо изилдөөлөрдүн флагманы. 1953-жылдан бери экономика, каржы, санариптик аналитика жана эл аралык бизнес лидерлерин даярдайбыз.',
      primaryBtn: 'ЖРТ баллы боюнча тандоо',
      secondaryBtn: 'Институттар жана кафедралар',
      caption: 'М. Рыскулбеков атындагы ИИУ КЭУ кампусу, Тоголок Молдо көч., 58',
    },
    stats: [
      { value: '1953', label: 'Негизделген жылы', detail: '70 жылдан ашык академиялык салт' },
      { value: '7 200+', label: 'Студенттер жана аспиранттар', detail: 'ОРТ кесиптик, ЖОЖ жана PhD программалары' },
      { value: 'ИИУ', label: 'Улуттук статус', detail: 'Илим-изилдөө университети' },
      { value: '45+', label: 'Чет элдик өнөктөштөр', detail: 'Кош дипломдор жана Erasmus+ алмашуу' },
    ],
    home: {
      institutesKicker: 'Академиялык түзүм',
      institutesTitle: 'Университеттин институттары жана факультеттери',
      institutesLead:
        'Фундаменталдык экономикалык мектепти, санариптик технологияларды, меймандостук тармагын жана үзгүлтүксүз билим берүүнү бириктирген төрт кластер.',
      allFacultiesBtn: 'Бардык даярдоо багыттары',
      newsKicker: 'Университет турмушу',
      newsTitle: 'Соңку жаңылыктар жана кулактандыруулар',
      allNewsBtn: 'Бардык жарыялар',
      readMore: 'Толук окуу',
      admissionBannerTitle: '2026–2027 кабыл алуу өнөктүгү',
      admissionBannerDesc:
        'ЖРТ баллыңыз боюнча окууга өтүү мүмкүнчүлүгүн эсептеп, ИИУ КЭУнун ылайыктуу адистиктеринин тизмесин алыңыз.',
      admissionBannerBtn: 'ЖРТ калькуляторун ачуу',
    },
    pages: {
      about: {
        kicker: 'Тарых жана башкаруу',
        title: 'Университет жөнүндө',
        lead: '1953-жылдагы Фрунзе советтик соода техникумунан Кыргыз Республикасынын алдыңкы Илим-изилдөө экономикалык университетине чейин.',
      },
      faculties: {
        kicker: 'Билим берүү программалары',
        title: 'Факультеттер, институттар жана кафедралар',
        lead: 'Көп баскычтуу даярдоо: бакалавриат, магистратура, PhD докторантура жана квалификацияны жогорулатуу.',
      },
      applicants: {
        kicker: 'ИИУ КЭУга тапшыруу',
        title: 'Абитуриенттерге',
        lead: 'Кабыл алуу эрежелери, ЖРТ босого баллдары, каттоо баскычтары, документтердин тизмеси жана интерактивдүү калькулятор.',
      },
      students: {
        kicker: 'Академиялык чөйрө',
        title: 'Студенттерге',
        lead: 'Сабактардын жадыбалы, стипендиялар, жатакана, илимий китепкана жана студенттик уюмдар.',
      },
      science: {
        kicker: 'Изилдөөлөр жана басылмалар',
        title: 'Илим жана изилдөөлөр',
        lead: 'Илимий мектептер, «КЭУ жарчысы» журналы, диссертациялык кеңештер, эл аралык гранттар жана конференциялар.',
      },
      international: {
        kicker: 'Эл аралык кызматташтык',
        title: 'Эл аралык байланыштар',
        lead: 'Erasmus+ мобилдүүлүк программалары, КМШ, Европа жана Азия ЖОЖдору менен кош дипломдор.',
      },
      news: {
        kicker: 'Иш-чаралар жана басма сөз',
        title: 'Жаңылыктар жана кулактандыруулар',
        lead: 'Ректораттын расмий билдирүүлөрү, илимий жетишкендиктер, конференциялардын анонстору.',
      },
      contacts: {
        kicker: 'Байланыш',
        title: 'Байланыштар жана кайтарым байланыш',
        lead: 'Бишкектин борборундагы башкы кампус, бөлүмдөрдүн телефондору, иш тартиби жана электрондук кайрылуу формасы.',
      },
    },
    footer: {
      addressLabel: 'Башкы корпус',
      addressValue: '720033, Кыргыз Республикасы, Бишкек ш., Тоголок Молдо көч., 58',
      admissionsPhoneLabel: 'Кабыл алуу комиссиясы',
      admissionsPhoneValue: '+996 (312) 32-55-08 · +996 (555) 32-55-08',
      emailLabel: 'Электрондук почта',
      sectionsTitle: 'Портал бөлүмдөрү',
      contactsTitle: 'Байланыш маалыматтары',
      hoursLabel: 'Иш убактысы',
      hoursValue: 'Дш–Жм: 08:30–17:30 · Иш: 09:00–14:00 (Кабыл алуу комиссиясы)',
      copyright: '© 2026 М. Рыскулбеков атындагы ИИУ «Кыргыз экономикалык университети». Бардык укуктар корголгон.',
      accreditationNote: 'КР ББжИМ лицензиясы № LD200001482 · ИИУ статусу КР Министрлер Кабинетинин токтому менен ыйгарылган',
    },
    common: {
      close: 'Жабуу',
      backToTop: 'Жогору',
      programsCount: 'Программалар',
      departmentsCount: 'Кафедралар',
      bachelor: 'Бакалавриат',
      master: 'Магистратура',
      phd: 'PhD докторантура',
      somPerYear: 'сом / жыл',
      ortFrom: 'ЖРТ',
    },
  },
  en: {
    brandShort: 'NIU KEU',
    brandFull: 'Kyrgyz Economic University named after M. Ryskulbekov',
    brandSub: 'Research University · Est. 1953 · Bishkek, Kyrgyz Republic',
    applyCta: 'Apply Now',
    nav: [
      { id: 'home', label: 'Home' },
      { id: 'about', label: 'About' },
      { id: 'faculties', label: 'Faculties' },
      { id: 'applicants', label: 'Admissions' },
      { id: 'students', label: 'Students' },
      { id: 'science', label: 'Research' },
      { id: 'international', label: 'International' },
      { id: 'news', label: 'News' },
      { id: 'contacts', label: 'Contacts' },
    ],
    hero: {
      kicker: 'National Research University · Bishkek',
      title: 'Kyrgyz Economic University named after M. Ryskulbekov',
      subtitle:
        'The flagship institution for economic education and applied research in the Kyrgyz Republic. Preparing leaders in economics, finance, digital analytics, and international business since 1953.',
      primaryBtn: 'ORT Program Finder',
      secondaryBtn: 'Explore Institutes',
      caption: 'NIU KEU Main Campus, 58 Togolok Moldo St., Bishkek',
    },
    stats: [
      { value: '1953', label: 'Founded', detail: 'Over 70 years of academic heritage' },
      { value: '7,200+', label: 'Students & Researchers', detail: 'Undergraduate, Master & PhD tracks' },
      { value: 'NIU', label: 'Research Status', detail: 'National Research University of KR' },
      { value: '45+', label: 'Global Partners', detail: 'Double degrees & Erasmus+ mobility' },
    ],
    home: {
      institutesKicker: 'Academic Structure',
      institutesTitle: 'Institutes and Faculties',
      institutesLead:
        'Four specialized academic divisions uniting classical economic theory, digital transformation, tourism entrepreneurship, and lifelong education.',
      allFacultiesBtn: 'View All Programs',
      newsKicker: 'University Chronicle',
      newsTitle: 'Latest News & Announcements',
      allNewsBtn: 'All Publications',
      readMore: 'Read article',
      admissionBannerTitle: 'Admissions 2026–2027',
      admissionBannerDesc:
        'Calculate your admission eligibility using your ORT score, check threshold requirements, and discover matching academic programs at NIU KEU.',
      admissionBannerBtn: 'Open ORT Calculator',
    },
    pages: {
      about: {
        kicker: 'Heritage & Governance',
        title: 'About the University',
        lead: 'From the Frunze Trade Technical College established in 1953 to the premier Economic Research University of the Kyrgyz Republic.',
      },
      faculties: {
        kicker: 'Academic Portfolio',
        title: 'Faculties, Institutes & Departments',
        lead: 'Multi-tier academic degrees across Bachelor, Master, PhD, and continuing professional programs.',
      },
      applicants: {
        kicker: 'Join NIU KEU',
        title: 'Admissions & Applicants',
        lead: 'Admission rules, ORT thresholds, enrollment rounds, required documents, tuition fees, and interactive ORT program matcher.',
      },
      students: {
        kicker: 'Campus Experience',
        title: 'Student Portal',
        lead: 'Interactive class schedules, merit scholarships, residence hall, research library, and student organizations.',
      },
      science: {
        kicker: 'Research & Innovation',
        title: 'Science & Research',
        lead: 'Priority research clusters, Vestnik KEU journal, dissertation councils, international grants, and annual symposia.',
      },
      international: {
        kicker: 'Global Cooperation',
        title: 'International Relations',
        lead: 'Erasmus+ exchange tracks, double-degree programs across CIS, Europe, and Asia, and international student support.',
      },
      news: {
        kicker: 'Press & Events',
        title: 'News & Announcements',
        lead: 'Official university updates, research milestones, upcoming conferences, and admission alerts.',
      },
      contacts: {
        kicker: 'Get in Touch',
        title: 'Contacts & Inquiries',
        lead: 'Central Bishkek campus directory, working hours, interactive campus map, and official inquiry submission form.',
      },
    },
    footer: {
      addressLabel: 'Main Campus',
      addressValue: '720033, Kyrgyz Republic, Bishkek, 58 Togolok Moldo St.',
      admissionsPhoneLabel: 'Admissions Office',
      admissionsPhoneValue: '+996 (312) 32-55-08 · +996 (555) 32-55-08',
      emailLabel: 'Official Email',
      sectionsTitle: 'Navigation',
      contactsTitle: 'Directory & Hours',
      hoursLabel: 'Office Hours',
      hoursValue: 'Mon–Fri: 08:30–17:30 · Sat: 09:00–14:00 (Admissions)',
      copyright: '© 2026 NIU Kyrgyz Economic University named after M. Ryskulbekov. All rights reserved.',
      accreditationNote: 'MoES KR License No. LD200001482 · Research University Status by Cabinet of Ministers of KR',
    },
    common: {
      close: 'Close',
      backToTop: 'Back to top',
      programsCount: 'Programs',
      departmentsCount: 'Departments',
      bachelor: 'Bachelor',
      master: 'Master',
      phd: 'PhD',
      somPerYear: 'KGS / year',
      ortFrom: 'ORT min',
    },
  },
};
