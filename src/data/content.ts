export type Lang = 'en' | 'ar';

export interface Feature {
  icon: string;
  title: string;
  body: string;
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
      body: 'Simple and lightweight, beautifully designed, and privacy-focused by default: accurate offline prayer times that began in Qatar and have since expanded across the Gulf, Egypt, Türkiye, Indonesia and more, with iqamah, qibla, adhan and widget all in one. Available in Arabic, English and Urdu, with no ads, and we don’t track you.',
      primary: 'Download for Android',
      secondary: 'See what’s inside',
      badge: 'Private by default',
      trust: ['No ads', 'We don’t track you', 'Android 8+'],
    },
    strip: [
      'Qatar Calendar House',
      'Qatar areas · cities across the Gulf, North Africa and beyond',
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
          body: 'In Qatar the full Qatar Calendar House timetable ships inside the app; in the other supported countries the times are calculated on your phone. No network, no lookup, no waiting.',
        },
        {
          icon: 'clock',
          title: 'Iqamah, your way',
          body: 'Set how many minutes pass between the adhan and iqamah for each prayer. Changes apply instantly.',
        },
        {
          icon: 'spark',
          title: 'The next prayer, clear',
          body: 'A calm countdown, the current prayer highlighted, and the next prayer and adhan time at a glance. Tap the date for a month view with Hijri days.',
        },
        {
          icon: 'compass',
          title: 'Qibla, one permission, no extras',
          body: 'A gold needle points to Makkah, corrected to true north, using approximate location alone, with no extra permissions requested.',
        },
        {
          icon: 'volume',
          title: 'Adhan you choose',
          body: 'Bundled adhans, short alerts, a beep, silence, or your own audio file. There is also a highest-priority mode for phones that delay alarms. Every adhan starts softly and rises to full volume, and on a Wear OS watch it can show as a Live Update you stop from your wrist.',
        },
        {
          icon: 'calendar',
          title: 'A month at a glance',
          body: 'Tap the date on Home to see the whole month of prayer times with Hijri days, today highlighted and the timetable source shown.',
        },
        {
          icon: 'pin',
          title: 'Find a mosque in Qatar',
          body: 'A directory of 1,360 mosques from the Ministry of Awqaf, nearest first, with Friday-prayer and ladies-section filters, favourites and an optional street map. Precise location is asked for only when you tap “Use precise location”.',
        },
        {
          icon: 'moon',
          title: 'Quiet when it matters',
          body: 'Stop the adhan with the volume keys or by turning the phone face down, and optionally turn on Do Not Disturb at the iqamah for the prayers you choose, with Jumu’ah given its own length. Those three are off until you turn them on. If you travel and the times no longer fit where you are, Munadi tells you and offers the nearby city in one tap.',
        },
        {
          icon: 'widget',
          title: 'A widget that waits',
          body: 'Next prayer and iqamah on your home screen, with a timeline that shows time passing and the time left to the next prayer, the Hijri date and sizes for every layout. One color for every widget: Dynamic, Munadi, Maroon, Sand, Ocean or Rose.',
        },
        {
          icon: 'globe',
          title: 'Arabic, English and Urdu',
          body: 'Complete Arabic and Urdu interfaces with a proper right-to-left layout, alongside English.',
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
      body: 'In Qatar, Munadi carries the official Qatar Calendar House annual table inside the app, so every time is the published Qatari time, even in airplane mode. In the Gulf and the other supported regions, times are calculated on your phone using each country’s official method. See every supported region on the regions page. Either way, no network is needed.',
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
      body: 'No accounts. No ads. We don’t track you. Approximate location is used for the qibla compass, place name and prayer-time area, precise location is asked for only when you tap “Use precise location” in the qibla map or the Qatar mosque finder, times outside Qatar are calculated on your device, and your settings stay on your device.',
      link: 'Read the privacy policy',
      stats: [
        { value: '0', label: 'accounts' },
        { value: '0', label: 'ads' },
        { value: '0', label: 'data sent to us' },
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
      body: 'بسيط وخفيف، مصمم بعناية، والخصوصية أساسه: مواقيت دقيقة دون اتصال، بدأت في قطر ثم توسّعت في الخليج ومصر وتركيا وإندونيسيا ودول أخرى، مع الإقامة والقبلة والأذان والودجة، كل ذلك في تطبيق واحد، بالعربية والإنجليزية والأردية، بلا إعلانات، ولا نتتبعك.',
      primary: 'حمّل لأندرويد',
      secondary: 'اكتشف التطبيق',
      badge: 'الخصوصية أساس التصميم',
      trust: ['بلا إعلانات', 'لا نتتبعك', 'أندرويد 8+'],
    },
    strip: [
      'تقويم قطر الدائم',
      'مناطق قطر · مدن الخليج وشمال إفريقيا وما بعدها',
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
          body: 'في قطر يأتي جدول تقويم قطر الدائم كاملًا داخل التطبيق، وفي بقية البلدان المدعومة تُحسب المواقيت على هاتفك. لا شبكة، لا بحث، ولا انتظار.',
        },
        {
          icon: 'clock',
          title: 'الإقامة كما تريد',
          body: 'حدّد عدد الدقائق بين الأذان والإقامة لكل صلاة. تُطبّق التغييرات فورًا.',
        },
        {
          icon: 'spark',
          title: 'الصلاة القادمة بوضوح',
          body: 'عدّاد هادئ، وإبراز للصلاة الحالية، والصلاة القادمة ووقت الأذان في لمحة. اضغط على التاريخ لعرض الشهر مع الأيام الهجرية.',
        },
        {
          icon: 'compass',
          title: 'القبلة بإذن واحد، بلا أذونات إضافية',
          body: 'إبرة قلم ذهبية تشير إلى مكة، مصححة للشمال الحقيقي، باستخدام موقعك التقريبي فقط، دون طلب أي أذونات إضافية.',
        },
        {
          icon: 'volume',
          title: 'الأذان الذي تختاره',
          body: 'أذانات مضمّنة، تنبيهات قصيرة، نغمة، صمت، أو ملفك الصوتي الخاص. وهناك أيضًا وضع أعلى أولوية للهواتف التي تؤخر المنبّهات. يبدأ كل أذان بصوت خافت ثم يرتفع إلى الصوت الكامل، ويمكن أن يظهر على ساعة Wear OS كتحديث مباشر توقفه من معصمك.',
        },
        {
          icon: 'calendar',
          title: 'شهر في لمحة',
          body: 'اضغط على التاريخ في الرئيسية لترى مواقيت الشهر كاملًا مع الأيام الهجرية وتمييز اليوم وعرض مصدر الجدول.',
        },
        {
          icon: 'pin',
          title: 'ابحث عن مسجد في قطر',
          body: 'دليل يضم 1,360 مسجدًا من وزارة الأوقاف، الأقرب أولًا، مع مرشحات لصلاة الجمعة ومصلى النساء، والمفضلة، وخريطة شوارع اختيارية. لا يُطلب الموقع الدقيق إلا عند الضغط على «استخدام الموقع الدقيق».',
        },
        {
          icon: 'moon',
          title: 'هدوء حين يلزم',
          body: 'أوقف الأذان بمفتاحي الصوت أو بقلب الهاتف على وجهه، وفعّل اختياريًا عدم الإزعاج عند الإقامة للصلوات التي تختارها، مع مدة خاصة لصلاة الجمعة. هذه الخيارات الثلاثة معطّلة حتى تفعّلها. وإذا سافرت ولم تعد المواقيت تناسب مكانك، ينبّهك منادي ويقترح المدينة القريبة بلمسة واحدة.',
        },
        {
          icon: 'widget',
          title: 'ودجة تنتظرك',
          body: 'الصلاة القادمة والإقامة على شاشتك الرئيسية، مع خط زمني يُظهر مرور الوقت والوقت المتبقي للصلاة القادمة، والتاريخ الهجري وأحجام تناسب كل تخطيط. لون واحد لجميع الودجات: ديناميكي، منادي، عنابي، رملي، محيطي أو وردي.',
        },
        {
          icon: 'globe',
          title: 'بالعربية والإنجليزية والأردية',
          body: 'واجهتان عربية وأردية كاملتان باتجاه صحيح من اليمين إلى اليسار، إلى جانب الإنجليزية.',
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
      body: 'في قطر لا يخمّن منادي مواقيت الصلاة من موقع الشمس. بل يحمل جدول تقويم قطر الدائم السنوي داخل التطبيق، لتكون كل مواقيت هي المواقيت القطرية المنشورة، حتى في وضع الطيران. الدوحة هي الجدول الأساسي، مع فروق الفجر والمغرب المنشورة لأبو سمرة ودخان والشمال. ثم توسّع منادي إلى الخليج ومناطق أخرى، حيث تُحسب المواقيت على هاتفك بطريقة كل بلد.',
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
      body: 'لا حسابات. لا إعلانات. لا نتتبعك. يُستخدم الموقع التقريبي لبوصلة القبلة واسم المكان ومنطقة مواقيت الصلاة، ولا يُطلب الموقع الدقيق إلا عند الضغط على «استخدام الموقع الدقيق» في خريطة القبلة أو باحث المساجد بقطر، وتُحسب المواقيت خارج قطر على جهازك، وتبقى إعداداتك على جهازك.',
      link: 'اقرأ سياسة الخصوصية',
      stats: [
        { value: '0', label: 'حسابات' },
        { value: '0', label: 'إعلانات' },
        { value: '0', label: 'بيانات تُرسل إلينا' },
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
