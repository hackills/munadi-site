export type Lang = 'en' | 'ar';

export interface Feature {
  icon: string;
  title: string;
  body: string;
}

export interface FaqItem {
  q: string;
  a: string;
  link?: { href: string; label: string };
}

export interface LandingContent {
  meta: {
    title: string;
    description: string;
  };
  brand: string;
  nav: {
    features: string;
    privacy: string;
    licenses: string;
    releases: string;
    download: string;
    menu: string;
    otherLang: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    body: string;
    primary: string;
    secondary: string;
    badge: string;
    trust: string[];
  };
  strip: string[];
  features: {
    eyebrow: string;
    title: string;
    body: string;
    items: Feature[];
  };
  qatar: {
    eyebrow: string;
    title: string;
    body: string;
    points: string[];
    regionsLink: string;
    quote: string;
    stat: string;
    statLabel: string;
    label: string;
  };
  bilingual: {
    eyebrow: string;
    title: string;
    body: string;
    chips: string[];
    imageAlt: string;
  };
  download: {
    eyebrow: string;
    title: string;
    body: string;
    button: string;
    notes: string;
    versionLabel: string;
    android: string;
    verify: string;
    install: string;
    signed: string;
  };
  privacy: {
    eyebrow: string;
    title: string;
    body: string;
    link: string;
    stats: { value: string; label: string }[];
  };
  faq: {
    eyebrow: string;
    title: string;
    items: FaqItem[];
  };
  support: {
    eyebrow: string;
    title: string;
    body: string;
    button: string;
  };
  footer: {
    tagline: string;
    productTitle: string;
    trustTitle: string;
    moreTitle: string;
    releases: string;
    github: string;
    issue: string;
    copyright: string;
    made: string;
  };
}

export const content: Record<Lang, LandingContent> = {
  en: {
    meta: {
      title: 'Munadi | Prayer times, offline and private',
      description:
        'A simple, beautiful, private prayer-times app that began in Qatar and has since expanded across the Gulf, Egypt, Türkiye, Indonesia and more: offline timings, iqamah, qibla, adhan and widget. No ads, and we don’t track you.',
    },
    brand: 'Munadi',
    nav: {
      features: 'Features',
      privacy: 'Privacy',
      licenses: 'Licenses',
      releases: 'Releases',
      download: 'Download APK',
      menu: 'Menu',
      otherLang: 'العربية',
    },
    hero: {
      eyebrow: 'Began in Qatar · now across the Gulf, North Africa and beyond · offline',
      title: 'Prayer times.',
      titleAccent: 'Offline and private.',
      body: 'Accurate prayer times that work offline, with iqamah, qibla, adhan and a home-screen widget. In Arabic, English and Urdu, with no ads, and we don’t track you.',
      primary: 'Download for Android',
      secondary: 'See what’s inside',
      badge: 'Private by default',
      trust: ['No ads', 'We don’t track you', 'Android 8+'],
    },
    strip: [
      'Qatar Calendar House',
      'Official timetables and methods',
      'Works offline',
      'Arabic, English & Urdu',
      'Iqamah for every prayer',
      'Home-screen widget',
    ],
    features: {
      eyebrow: 'What’s inside',
      title: 'Everything you need. Nothing you don’t.',
      body: 'A small, deliberate app for the five prayers and the quiet time around them.',
      items: [
        {
          icon: 'cloud-off',
          title: 'Offline, always',
          body: 'Qatar’s official timetable is inside the app; everywhere else, times are calculated on your phone. No network needed.',
        },
        {
          icon: 'clock',
          title: 'Iqamah, your way',
          body: 'Set the minutes between adhan and iqamah for each prayer.',
        },
        {
          icon: 'spark',
          title: 'The next prayer, clear',
          body: 'A calm countdown, with the current prayer highlighted and the next one at a glance.',
        },
        {
          icon: 'compass',
          title: 'Qibla, one permission, no extras',
          body: 'A gold needle points to Makkah, corrected to true north, using approximate location only.',
        },
        {
          icon: 'volume',
          title: 'Adhan you choose',
          body: 'Bundled adhans, short alerts, silence or your own audio, starting softly. A priority mode for phones that delay alarms, and Wear OS support.',
        },
        {
          icon: 'calendar',
          title: 'A month at a glance',
          body: 'Tap the date to see the whole month of prayer times, with Hijri days.',
        },
        {
          icon: 'pin',
          title: 'Find a mosque in Qatar',
          body: '1,360 mosques from the Ministry of Awqaf, nearest first, with Friday-prayer and ladies-section filters and an optional map.',
        },
        {
          icon: 'moon',
          title: 'Quiet when it matters',
          body: 'Silence the adhan with the volume keys or by turning the phone over, and turn on Do Not Disturb at iqamah if you want. When you travel, Munadi offers the nearby city.',
        },
        {
          icon: 'widget',
          title: 'A widget that waits',
          body: 'Next prayer, iqamah, time left and the Hijri date on your home screen, in six colours and every size.',
        },
        {
          icon: 'globe',
          title: 'Arabic, English and Urdu',
          body: 'Full Arabic and Urdu interfaces, properly right-to-left, alongside English.',
        },
        {
          icon: 'shield',
          title: 'Private by design',
          body: 'No accounts, no ads, and we don’t track you. Your settings and location stay on your device.',
        },
      ],
    },
    qatar: {
      eyebrow: 'Began in Qatar · Now across the Gulf, North Africa and beyond',
      title: 'The timetable is the app.',
      body: 'In Qatar, Munadi carries the official Qatar Calendar House table, so every time is the published Qatari time, even in airplane mode. Elsewhere, times are calculated on your phone with each country’s method.',
      points: [
        'Qatar: the official Qatar Calendar House annual table',
        'The Gulf, Egypt, Türkiye, Indonesia and more: on your phone, with each country’s method',
        'A mosque finder for Qatar: 1,360 mosques, nearest first, with an optional map',
        'Iqamah defaults for Qatar and the UAE, editable per prayer',
        'Islamic midnight and the last third of the night',
        '12/24-hour time, following Android or your choice',
      ],
      regionsLink: 'See all supported regions',
      quote: 'No network. No lookup. No waiting.',
      stat: '365',
      statLabel: 'days of Qatar timings inside the app',
      label: 'Qatar Calendar House',
    },
    bilingual: {
      eyebrow: 'One app · Three languages',
      title: 'English. العربية. اردو. Yours.',
      body: 'The whole interface is available in Arabic, English and Urdu, with a true right-to-left layout for Arabic and Urdu, not a translation bolted on.',
      chips: ['العربية', 'English', 'اردو'],
      imageAlt: 'Munadi home screen in Arabic',
    },
    download: {
      eyebrow: 'Download',
      title: 'Take the quiet with you.',
      body: 'The latest signed APK, direct from GitHub. Free, no ads, and we don’t track you, with update checks you control and settings that move with you.',
      button: 'Download latest APK',
      notes: 'Release notes & checksum',
      versionLabel: 'Version',
      android: 'Android 8.0+',
      verify: 'SHA-256',
      install:
        'Android may ask you to allow installs from your browser. Munadi is not yet available on the Google Play Store or the Apple App Store.',
      signed: 'Signed release',
    },
    privacy: {
      eyebrow: 'Privacy',
      title: 'Your data stays yours.',
      body: 'No accounts, no ads, and we don’t track you. Approximate location is used for the qibla, place name and prayer-time area; precise location only when you tap “Use precise location”. Your settings stay on your device.',
      link: 'Read the privacy policy',
      stats: [
        { value: '0', label: 'accounts' },
        { value: '0', label: 'ads' },
        { value: '0', label: 'data sent to us' },
      ],
    },
    faq: {
      eyebrow: 'Questions',
      title: 'Good to know.',
      items: [
        {
          q: 'Is Munadi free?',
          a: 'Yes. Munadi is free and has no ads. If it helps you, you can support its development on Ko-fi.',
        },
        {
          q: 'How do I install the APK?',
          a: 'Download the APK on your phone and open it. Android will ask you to allow installs from your browser once. Munadi needs Android 8.0 or newer.',
        },
        {
          q: 'Is it safe to install from outside an app store?',
          a: 'Every release is signed and published on GitHub with its SHA-256 checksum, so you can check the file you downloaded is the one we released.',
          link: { href: '#download', label: 'See the checksum' },
        },
        {
          q: 'Is Munadi on Google Play?',
          a: 'Not yet. A Google Play version is in testing and should be released soon. Until then, you can install the APK from this page.',
        },
        {
          q: 'How do I get updates?',
          a: 'Turn on update checks in the app and Munadi will tell you when a new release is out and install it for you. You can also download the latest APK here at any time.',
        },
        {
          q: 'Does it need the internet?',
          a: 'No. Prayer times, the adhan, qibla and the widget all work offline. The internet is used only for optional update checks and the optional maps.',
        },
        {
          q: 'How are the prayer times worked out?',
          a: 'In Qatar they come from the official Qatar Calendar House table stored in the app. Elsewhere they are calculated on your phone with each country’s method, so they may differ by a minute or two from your local mosque.',
          link: { href: '/regions/', label: 'See supported regions' },
        },
        {
          q: 'Is there an iPhone version?',
          a: 'Not yet. Munadi is available for Android only.',
        },
        {
          q: 'My city or country isn’t supported. What can I do?',
          a: 'Tell us on GitHub which place you need and which timetable your mosques follow.',
          link: { href: 'https://github.com/hackills/munadi-apks/issues', label: 'Open an issue' },
        },
      ],
    },
    support: {
      eyebrow: 'Support the developer',
      title: 'Free, with no ads.',
      body: 'If you find Munadi useful, you can support its continued development. Every contribution is voluntary.',
      button: 'Support on Ko-fi',
    },
    footer: {
      tagline: 'A simple prayer times app. Developed in Qatar.',
      productTitle: 'Product',
      trustTitle: 'Trust',
      moreTitle: 'More',
      releases: 'Releases',
      github: 'GitHub',
      issue: 'Report an issue',
      copyright: '© 2026 HStudios. Munadi is proprietary software.',
      made: 'Began in Qatar · now across the Gulf, North Africa and beyond',
    },
  },
  ar: {
    meta: {
      title: 'منادي | مواقيت الصلاة، دون اتصال وبخصوصية',
      description:
        'تطبيق بسيط وجميل وخاص لمواقيت الصلاة، بدأ في قطر ثم توسّع في الخليج ومصر وتركيا وإندونيسيا ودول أخرى: مواقيت دون اتصال، والإقامة والقبلة والأذان والودجة بالعربية والإنجليزية والأردية. بلا إعلانات، ولا نتتبعك.',
    },
    brand: 'منادي',
    nav: {
      features: 'المزايا',
      privacy: 'الخصوصية',
      licenses: 'التراخيص',
      releases: 'الإصدارات',
      download: 'تحميل التطبيق',
      menu: 'القائمة',
      otherLang: 'English',
    },
    hero: {
      eyebrow: 'بدأ في قطر · الآن في الخليج وشمال إفريقيا وما بعدها · دون اتصال',
      title: 'مواقيت الصلاة.',
      titleAccent: 'دون اتصال، وبخصوصية.',
      body: 'مواقيت صلاة دقيقة تعمل دون اتصال، مع الإقامة والقبلة والأذان وودجة للشاشة الرئيسية. بالعربية والإنجليزية والأردية، بلا إعلانات، ولا نتتبعك.',
      primary: 'حمّل لأندرويد',
      secondary: 'اكتشف التطبيق',
      badge: 'الخصوصية أساس التصميم',
      trust: ['بلا إعلانات', 'لا نتتبعك', 'أندرويد 8+'],
    },
    strip: [
      'تقويم قطر الدائم',
      'جداول وطرق حساب رسمية',
      'يعمل دون اتصال',
      'بالعربية والإنجليزية والأردية',
      'إقامة لكل صلاة',
      'ودجة للشاشة الرئيسية',
    ],
    features: {
      eyebrow: 'داخل التطبيق',
      title: 'كل ما تحتاجه. دون زوائد.',
      body: 'تطبيق صغير ومتعمّد للصلوات الخمس وللوقت الهادئ حولها.',
      items: [
        {
          icon: 'cloud-off',
          title: 'يعمل دون اتصال',
          body: 'جدول قطر الرسمي داخل التطبيق، وفي البلدان الأخرى تُحسب المواقيت على هاتفك. لا حاجة إلى شبكة.',
        },
        {
          icon: 'clock',
          title: 'الإقامة كما تريد',
          body: 'حدّد الدقائق بين الأذان والإقامة لكل صلاة.',
        },
        {
          icon: 'spark',
          title: 'الصلاة القادمة بوضوح',
          body: 'عدّاد هادئ، مع إبراز الصلاة الحالية والصلاة القادمة في لمحة.',
        },
        {
          icon: 'compass',
          title: 'القبلة بإذن واحد، بلا أذونات إضافية',
          body: 'إبرة ذهبية تشير إلى مكة، مصحّحة للشمال الحقيقي، باستخدام موقعك التقريبي فقط.',
        },
        {
          icon: 'volume',
          title: 'الأذان الذي تختاره',
          body: 'أذانات مضمّنة، أو تنبيهات قصيرة، أو صمت، أو ملفك الصوتي، يبدأ بصوت خافت. مع وضع أولوية للهواتف التي تؤخّر المنبّهات، ودعم Wear OS.',
        },
        {
          icon: 'calendar',
          title: 'شهر في لمحة',
          body: 'اضغط على التاريخ لترى مواقيت الشهر كاملًا مع الأيام الهجرية.',
        },
        {
          icon: 'pin',
          title: 'ابحث عن مسجد في قطر',
          body: '1,360 مسجدًا من وزارة الأوقاف، الأقرب أولًا، مع مرشحات لصلاة الجمعة ومصلى النساء وخريطة اختيارية.',
        },
        {
          icon: 'moon',
          title: 'هدوء حين يلزم',
          body: 'أوقف الأذان بمفتاحي الصوت أو بقلب الهاتف، وفعّل عدم الإزعاج عند الإقامة إن أردت. وعند السفر يقترح منادي المدينة القريبة.',
        },
        {
          icon: 'widget',
          title: 'ودجة تنتظرك',
          body: 'الصلاة القادمة والإقامة والوقت المتبقي والتاريخ الهجري على شاشتك الرئيسية، بستة ألوان وبكل الأحجام.',
        },
        {
          icon: 'globe',
          title: 'بالعربية والإنجليزية والأردية',
          body: 'واجهتان عربية وأردية كاملتان من اليمين إلى اليسار، إلى جانب الإنجليزية.',
        },
        {
          icon: 'shield',
          title: 'الخصوصية أساس التصميم',
          body: 'لا حسابات، ولا إعلانات، ولا نتتبعك. إعداداتك وموقعك يبقيان على جهازك.',
        },
      ],
    },
    qatar: {
      eyebrow: 'بدأ في قطر · والآن في الخليج وشمال إفريقيا وما بعدها',
      title: 'الجدول هو التطبيق.',
      body: 'في قطر يحمل منادي جدول تقويم قطر الدائم داخل التطبيق، فتكون كل المواقيت هي المواقيت القطرية المنشورة، حتى في وضع الطيران. وفي غيرها تُحسب المواقيت على هاتفك بطريقة كل بلد.',
      points: [
        'جدول تقويم قطر الدائم السنوي',
        'الدوحة أساسًا، مع فروق أبو سمرة ودخان والشمال',
        'باحث مساجد لقطر: 1,360 مسجدًا، الأقرب أولًا، مع خريطة اختيارية',
        'إقامة قطر والإمارات الافتراضية، قابلة للتعديل لكل صلاة',
        'الخليج ومصر وتركيا وإندونيسيا وغيرها: تُحسب على هاتفك بطريقة كل بلد',
        'منتصف الليل الإسلامي والثلث الأخير من الليل',
        'تنسيق 12/24 ساعة، حسب أندرويد أو اختيارك',
      ],
      regionsLink: 'عرض جميع المناطق المدعومة',
      quote: 'لا شبكة. لا بحث. لا انتظار.',
      stat: '365',
      statLabel: 'يومًا من مواقيت قطر داخل التطبيق',
      label: 'تقويم قطر الدائم',
    },
    bilingual: {
      eyebrow: 'تطبيق واحد · ثلاث لغات',
      title: 'English. العربية. اردو. لك.',
      body: 'الواجهة كاملة بالعربية والإنجليزية والأردية، باتجاه حقيقي من اليمين إلى اليسار للعربية والأردية، لا ترجمة مُلصقة.',
      chips: ['العربية', 'English', 'اردو'],
      imageAlt: 'شاشة منادي الرئيسية بالعربية',
    },
    download: {
      eyebrow: 'تحميل',
      title: 'خذ الهدوء معك.',
      body: 'أحدث إصدار موقّع مباشرة من GitHub. مجاني، بلا إعلانات، ولا نتتبعك، مع تحقق من التحديثات تتحكم فيه، وإعداداتك تنتقل معك.',
      button: 'حمّل أحدث إصدار',
      notes: 'ملاحظات الإصدار والبصمة',
      versionLabel: 'الإصدار',
      android: 'Android 8.0+',
      verify: 'SHA-256',
      install:
        'قد يطلب أندرويد السماح بالتثبيت من متصفحك. منادي ليس متوفرًا بعد على متجر جوجل بلاي أو متجر آب ستور.',
      signed: 'إصدار موقّع',
    },
    privacy: {
      eyebrow: 'الخصوصية',
      title: 'بياناتك تبقى لك.',
      body: 'لا حسابات، ولا إعلانات، ولا نتتبعك. يُستخدم الموقع التقريبي للقبلة واسم المكان ومنطقة المواقيت، والموقع الدقيق فقط عند الضغط على «استخدام الموقع الدقيق». وتبقى إعداداتك على جهازك.',
      link: 'اقرأ سياسة الخصوصية',
      stats: [
        { value: '0', label: 'حسابات' },
        { value: '0', label: 'إعلانات' },
        { value: '0', label: 'بيانات تُرسل إلينا' },
      ],
    },
    faq: {
      eyebrow: 'أسئلة',
      title: 'معلومات تهمّك.',
      items: [
        {
          q: 'هل منادي مجاني؟',
          a: 'نعم. منادي مجاني وبلا إعلانات. وإن أفادك، يمكنك دعم تطويره عبر Ko-fi.',
        },
        {
          q: 'كيف أثبّت ملف APK؟',
          a: 'حمّل الملف على هاتفك وافتحه. سيطلب أندرويد مرة واحدة السماح بالتثبيت من متصفحك. يحتاج منادي إلى أندرويد 8.0 أو أحدث.',
        },
        {
          q: 'هل التثبيت من خارج المتجر آمن؟',
          a: 'كل إصدار موقّع ومنشور على GitHub مع بصمة SHA-256، لتتأكد أن الملف الذي حمّلته هو نفسه الذي نشرناه.',
          link: { href: '#download', label: 'عرض البصمة' },
        },
        {
          q: 'هل منادي متوفر على جوجل بلاي؟',
          a: 'ليس بعد. نسخة جوجل بلاي قيد الاختبار ومن المتوقع إصدارها قريبًا. وحتى ذلك الحين، يمكنك تثبيت ملف APK من هذه الصفحة.',
        },
        {
          q: 'كيف أحصل على التحديثات؟',
          a: 'فعّل التحقق من التحديثات في التطبيق، وسيخبرك منادي عند صدور إصدار جديد ويثبّته لك. ويمكنك أيضًا تحميل أحدث إصدار من هنا في أي وقت.',
        },
        {
          q: 'هل يحتاج إلى الإنترنت؟',
          a: 'لا. المواقيت والأذان والقبلة والودجة كلها تعمل دون اتصال. ويُستخدم الإنترنت فقط للتحقق الاختياري من التحديثات وللخرائط الاختيارية.',
        },
        {
          q: 'كيف تُحسب مواقيت الصلاة؟',
          a: 'في قطر تأتي من جدول تقويم قطر الدائم الرسمي المخزّن في التطبيق. وفي غيرها تُحسب على هاتفك بطريقة كل بلد، لذا قد تختلف بدقيقة أو اثنتين عن مسجدك.',
          link: { href: '/ar/regions/', label: 'عرض المناطق المدعومة' },
        },
        {
          q: 'هل يوجد إصدار للآيفون؟',
          a: 'ليس بعد. منادي متوفر لأندرويد فقط.',
        },
        {
          q: 'مدينتي أو بلدي غير مدعوم. ماذا أفعل؟',
          a: 'أخبرنا على GitHub بالمكان الذي تحتاجه والجدول الذي تتبعه مساجدكم.',
          link: { href: 'https://github.com/hackills/munadi-apks/issues', label: 'افتح بلاغًا' },
        },
      ],
    },
    support: {
      eyebrow: 'ادعم المطوّر',
      title: 'مجاني، وبلا إعلانات.',
      body: 'إن وجدت منادي مفيدًا، يمكنك دعم استمرار تطويره. كل مساهمة اختيارية.',
      button: 'ادعم عبر Ko-fi',
    },
    footer: {
      tagline: 'تطبيق مواقيت صلاة بسيط. طُوِّر في قطر.',
      productTitle: 'المنتج',
      trustTitle: 'الثقة',
      moreTitle: 'المزيد',
      releases: 'الإصدارات',
      github: 'GitHub',
      issue: 'الإبلاغ عن مشكلة',
      copyright: '© 2026 HStudios. منادي برنامج خاص.',
      made: 'بدأ في قطر · والآن في الخليج وشمال إفريقيا وما بعدها',
    },
  },
};
