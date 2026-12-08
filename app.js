(() => {
  "use strict";

  const CONFIG = window.SITE_CONFIG || {};
  const LINKS = CONFIG.links || {};

  /* ========================================================================
     1. Translations (RU / EN)
     ======================================================================== */
  const I18N = {
    ru: {
      pageTitle: "Magic Taskbar Village | Пиксельная деревня для Windows, macOS и Linux",
      skipToContent: "Перейти к содержимому",
      navLabel: "Основная навигация",
      navTrailers: "Трейлеры",
      navFeatures: "Возможности",
      navControls: "Управление",
      navFaq: "Установка и FAQ",
      navCommunity: "Соцсети",
      langSwitchLabel: "Выбор языка",
      snowPause: "Пауза снега",
      snowPlay: "Включить снег",
      heroEyebrow: "Зимняя игрушка для Windows, macOS и Linux",
      heroSubtitle:
        "Небольшая пиксельная деревня, которая живёт на рабочем столе и открытых окнах Windows, macOS и Linux. Пока ты работаешь, падает снег, мужик выходит чистить сугробы, а иногда заглядывают случайные гости.",
      pillFree: "Бесплатно",
      pillPortable: "Портативно, без установки",
      pillEvents: "Секретные события и Альбом",
      pillOffline: "Работает оффлайн",
      downloadBtn: "Скачать для Windows",
      downloadMacBtn: "Скачать для macOS",
      downloadLinuxBtn: "Скачать для Linux",
      openItch: "Открыть на itch.io",
      openTg: "Telegram-канал",
      openDonate: "Поддержать",
      smartScreenHintLink: "Windows SmartScreen?",
      gatekeeperHintLink: "Первый запуск на macOS?",
      macosDialogTitle: "Скачать для macOS",
      macosDialogLead: "Выбери процессор Mac (macOS 12+, автономный архив .zip, .NET ставить не нужно):",
      macosArm64Title: "macOS Apple Silicon",
      macosArm64Badge: "M1 / M2 / M3 / M4",
      macosArm64Desc: "Mac от 2020 года и новее на чипах Apple M-серии",
      macosX64Title: "macOS Intel (x64)",
      macosX64Desc: "Более старые Mac на процессорах Intel",
      macosDialogNote:
        "Иконка появится в верхнем меню (Menu Bar) рядом с часами и не занимает Dock. Если захочешь включить автозапуск, перенеси Magic Taskbar Village.app в папку Программы.",
      linuxDialogTitle: "Скачать для Linux",
      linuxDialogLead: "Выбери архитектуру процессора (автономный архив .tar.gz, .NET ставить не нужно):",
      linuxX64Title: "Linux x64 (64-bit)",
      linuxX64Badge: "Большинство ПК",
      linuxX64Desc: "Обычные ПК и ноутбуки Intel / AMD, Steam Deck",
      linuxArm64Title: "Linux ARM64",
      linuxArm64Desc: "Raspberry Pi 4/5 и ARM-ноутбуки (64-bit)",
      linuxDialogNote:
        "На X11 снег ложится и на панель, и на открытые окна. На Wayland работает через XWayland вдоль нижней кромки. В чистом GNOME открыть меню можно правым кликом по домику.",
      coverAlt:
        "Magic Taskbar Village: пиксельный домик, ёлка, снеговик, кот и мужик с лопатой на заснеженной панели задач Windows",
      demoAria: "Интерактивная мини-сцена деревни на панели задач",
      demoHint: "Потяни мужика, кликни по нему 2 раза для снеговика или нажми на НЛО",
      actorUfo: "НЛО",
      actorHouse: "Домик",
      actorCat: "Кот",
      actorMan: "Деревенский мужик с лопатой, которого можно перетаскивать или дважды кликнуть для снеговика",
      actorDog: "Собака",
      trailersTitle: "Посмотри, как это работает",
      trailersLead:
        "Короткие ролики записаны прямо из приложения. Они открываются на этой странице, так что YouTube и VPN не нужны.",
      trailer1Tag: "Трейлер 1 · 22 сек",
      trailer1Title: "Деревня и события",
      trailer1Desc:
        "Снег на окнах, домик и пара гостей, которые иногда заглядывают в деревню.",
      trailer2Tag: "Трейлер 2 · 14 сек",
      trailer2Title: "Уборка на крыше окна",
      trailer2Desc:
        "Что случится, если свернуть окно прямо в тот момент, когда мужик чистит на нём снег?",
      featuresTitle: "Что живёт на твоей панели задач",
      featuresLead:
        "Деревня рисуется поверх рабочего стола, но пропускает обычные клики насквозь. Вокруг спрятано немало забавных мелочей.",
      feat1Title: "Снег на окнах и панели задач",
      feat1Desc:
        "Снег ложится на панель задач, Dock в macOS и открытые окна. Потряси окно, чтобы стряхнуть сугроб с крыши, или сверни его под мужиком и посмотри, как он раскроет парашют.",
      feat2Title: "Случайные события и Альбом",
      feat2Desc:
        "Время от времени заглядывают пингвины, НЛО и другие странные гости. Всё увиденное сохраняется в Альбоме событий, а подробности лучше оставить сюрпризом.",
      feat3Title: "Обитатели домика",
      feat3Desc:
        "Некоторые редкие гости со временем поселяются в домике, сами выходят погулять и реагируют на то, что происходит вокруг.",
      feat4Title: "Домик и хозяин",
      feat4Desc:
        "Мужик выходит чистить сугробы, пьёт чай у крыльца, лепит снеговиков и иногда ворчит в пиксельных облачках реплик.",
      feat5Title: "Звуки и пауза в играх",
      feat5Desc:
        "Простые 8-битные звуки, настройка снега и автоматическая пауза в полноэкранных играх и видео. Всё управляется из трея или строки меню.",
      feat6Title: "Портативно и оффлайн",
      feat6Desc:
        "Распакуй и запускай на Windows (один .exe), macOS (First_Launch_macOS.command) или Linux (./run.sh). Установщик и аккаунт не нужны, работает оффлайн, внутри русский и английский языки.",
      controlsTitle: "Основное управление",
      controlsLead:
        "С деревней можно играть прямо на рабочем столе, а заодно найти пару скрытых мелочей.",
      ctrl1Badge: "Тяни мужика",
      ctrl1Title: "Перетаскивай мужика",
      ctrl1Desc:
        "Зажми ЛКМ на мужике и пересади его на крышу любого окна или отпусти с высоты.",
      ctrl2Badge: "2× ЛКМ по мужику",
      ctrl2Title: "Слепи снеговика",
      ctrl2Desc:
        "Дважды кликни по мужику, и он скатает пиксельного снеговика на панели задач.",
      ctrl3Badge: "ЛКМ / ПКМ по домику",
      ctrl3Title: "Постучи в домик",
      ctrl3Desc:
        "Левый клик стучит в дверь. Правый клик по домику открывает действия с его обитателями.",
      ctrl4Badge: "Потрясти / свернуть окно",
      ctrl4Title: "Играй со снегом и окнами",
      ctrl4Desc:
        "Потряси окно, чтобы сбить снег с его крыши, или сверни его, когда наверху стоит мужик.",
      ctrl5Badge: "Кликай по гостям",
      ctrl5Title: "Проверяй реакции",
      ctrl5Desc:
        "Питомцы и некоторые гости реагируют, если по ним кликнуть или попробовать перетащить.",
      ctrl6Badge: "Иконка в трее / Menu Bar",
      ctrl6Title: "Альбом и настройки",
      ctrl6Desc:
        "Открой иконку рядом с часами в трее или в строке меню macOS, чтобы зайти в Альбом событий, сменить масштаб мира, язык, звук, снег или автозапуск.",
      aboutTitle: "О проекте",
      aboutBody:
        "Я сделал это приложение вайбкодингом с помощью Antigravity просто для себя, без планов куда-то его выкладывать. Друзья и знакомые увидели его у меня на экране и попросили поделиться, поэтому я выложил его в общий доступ.",
      faqTitle: "Установка и FAQ",
      faqLead: "На Windows распакуй архив и запусти MagicTaskbarVillage.exe, на macOS открой First_Launch_macOS.command, на Linux распакуй .tar.gz и запусти ./run.sh.",
      faq1Q: "Windows SmartScreen показал предупреждение. Это безопасно?",
      faq1A1:
        "Да. Windows показывает такое окно при первом запуске любых новых программ без платной цифровой подписи.",
      faq1A2:
        "Нажмите «Подробнее», затем «Выполнить в любом случае». Приложение работает локально, не выходит в интернет и ничего не устанавливает в систему.",
      faq2Q: "Будет ли мешать работе или играм?",
      faq2A:
        "Обычные клики проходят сквозь оверлей на рабочий стол, а в полноэкранных играх и видео приложение ставится на паузу.",
      faq3Q: "Где открыть Альбом событий и настройки?",
      faq3A:
        "Открой иконку деревни в трее рядом с часами (или в верхней строке меню на macOS). Там доступны Альбом событий, масштаб мира, смена языка (RU/EN), звук, настройки снега и автозапуск.",
      faq4Q: "Какие системы поддерживаются?",
      faq4A:
        "64-битные Windows 10/11, macOS 12+ (Apple Silicon M1..M4 и Intel) и Linux (x64 и ARM64). Все сборки полностью автономные, устанавливать .NET или дополнительные библиотеки не нужно.",
      faqMacQ: "Как установить и запустить на macOS?",
      faqMacA:
        "Скачай архив под свой процессор (Apple Silicon M1..M4 или Intel), распакуй и запусти First_Launch_macOS.command (если macOS не даёт открыть двойным кликом, нажми правой кнопкой и выбери Открыть). Скрипт снимет карантин Gatekeeper и запустит деревню. Иконка появится в верхнем меню рядом с часами без Dock, а снег на окнах работает без запроса доступа к записи экрана.",
      faq5Q: "Как приложение работает на Linux (X11 и Wayland)?",
      faq5A:
        "Распакуй архив .tar.gz и запусти ./run.sh. На X11 снег ложится и на панель задач, и на открытые окна. На Wayland работает через XWayland (снег и все события внизу экрана, так как Wayland ограничивает чтение чужих окон). В чистом GNOME меню всегда можно открыть правым кликом по домику.",
      communityTitle: "Обновления и новые события",
      communityLead:
        "Здесь будут короткие ролики, обновления и сбор идей для новых событий.",
      footerIssues: "Сообщить о баге / предложить идею",
      closeDialog: "Закрыть",
      dialogOk: "Понятно",
      smartScreenTitle: "Как обойти предупреждение Windows SmartScreen",
      smartScreenHtml:
        "<p>Поскольку это личный проект без платной цифровой подписи, Windows, скорее всего, покажет предупреждение при первом запуске:</p><ol><li>Распакуйте <code>MagicTaskbarVillage-Windows-x64.zip</code> в любую папку.</li><li>Запустите <code>MagicTaskbarVillage.exe</code>.</li><li>Нажмите <strong>«Подробнее»</strong> (More info), затем <strong>«Выполнить в любом случае»</strong> (Run anyway).</li></ol><p>Приложение работает локально и не требует интернета.</p>",
      gatekeeperTitle: "Первый запуск на macOS (Gatekeeper)",
      gatekeeperHtml:
        "<p>Так как это бесплатный личный проект без платного сертификата Apple Developer, macOS при первом запуске может показать предупреждение Gatekeeper:</p><ol><li>Распакуйте архив (<code>AppleSilicon.zip</code> для M1..M4 или <code>Intel.zip</code> для Intel Mac).</li><li>Откройте <code>First_Launch_macOS.command</code> рядом с приложением (если двойной клик заблокирован, нажмите по нему правой кнопкой мыши и выберите <strong>«Открыть»</strong>).</li><li>Скрипт снимет флаг карантина и запустит деревню. Иконка появится в правом верхнем углу экрана (Menu Bar).</li></ol><p>Через Терминал можно сделать то же самое вручную: <code>xattr -cr \"Magic Taskbar Village.app\" &amp;&amp; open \"Magic Taskbar Village.app\"</code>.</p>",
      linuxGuideTitle: "Как запустить на Linux",
      linuxGuideHtml:
        "<p>Сборка полностью автономная (.NET не требуется). Для обычных ПК и Steam Deck подходит <code>Linux-x64</code>, для Raspberry Pi и ARM-ноутбуков — <code>Linux-arm64</code>:</p><ol><li>Распакуйте архив: <code>tar -xzf MagicTaskbarVillage-Linux-x64.tar.gz</code></li><li>Перейдите в папку и запустите: <code>cd MagicTaskbarVillage-Linux-x64 &amp;&amp; ./run.sh</code></li></ol><p>На <strong>X11</strong> снег ложится и на панель задач, и на открытые окна. На <strong>Wayland</strong> работает через XWayland вдоль нижней кромки экрана. В GNOME открыть меню и Альбом всегда можно правым кликом по домику.</p>",
      noReleaseTitle: "Ссылка на скачивание ещё не подключена",
      noReleaseHtml:
        "<p>Когда в <code>config.js</code> указан GitHub-репозиторий, эта кнопка скачивает актуальную сборку из GitHub Releases.</p>",
      versionMeta: (ver, size, dl) =>
        dl != null
          ? `${ver} · Windows, macOS и Linux · ~${size} МБ · ${dl.toLocaleString("ru-RU")} скачиваний`
          : `${ver} · Windows, macOS и Linux · ~${size} МБ`,
      quotesMan: [
        "Опять всё замело…",
        "Только почистил, и снова сугроб!",
        "Свернёшь окно, и я полечу на парашюте!",
        "Чайку бы горячего…",
        "Эй, там НЛО над браузером!"
      ],
      quoteDrag: "Эй, аккуратнее, не урони!",
      quoteSnowman: "Готово, держи снеговика ☃",
      quotesHouse: ["В домике тепло ☕", "Попробуй ПКМ по домику в игре"],
      quotesCat: ["Мур-р…", "Где там пингвины?"],
      quotesDog: ["Гав! 🐾", "Пошли в снег!"],
      quotesUfo: ["Бззз-бип… 🛸", "Сканируем сугробы…"]
    },
    en: {
      pageTitle: "Magic Taskbar Village | Pixel winter village for Windows, macOS & Linux",
      skipToContent: "Skip to content",
      navLabel: "Main navigation",
      navTrailers: "Trailers",
      navFeatures: "Features",
      navControls: "Controls",
      navFaq: "Install & FAQ",
      navCommunity: "Community",
      langSwitchLabel: "Language selector",
      snowPause: "Pause Snow",
      snowPlay: "Play Snow",
      heroEyebrow: "Desktop toy for Windows, macOS, and Linux",
      heroSubtitle:
        "A small pixel village that sits on your Windows, macOS, or Linux desktop and open windows. Snow piles up while you work, a villager comes out to shovel it, and random winter visitors show up now and then.",
      pillFree: "Free",
      pillPortable: "Portable, no installer",
      pillEvents: "Secret events and Album",
      pillOffline: "Works offline",
      downloadBtn: "Download for Windows",
      downloadMacBtn: "Download for macOS",
      downloadLinuxBtn: "Download for Linux",
      openItch: "Open on itch.io",
      openTg: "Telegram Channel",
      openDonate: "Support",
      smartScreenHintLink: "Windows SmartScreen?",
      gatekeeperHintLink: "macOS first launch?",
      macosDialogTitle: "Download for macOS",
      macosDialogLead: "Choose your Mac processor (macOS 12+, self-contained .zip, no .NET install needed):",
      macosArm64Title: "macOS Apple Silicon",
      macosArm64Badge: "M1 / M2 / M3 / M4",
      macosArm64Desc: "Macs from 2020 and newer with Apple Silicon chips",
      macosX64Title: "macOS Intel (x64)",
      macosX64Desc: "Older Macs with Intel processors",
      macosDialogNote:
        "The icon lives in the top-right Menu Bar without cluttering the Dock. Move Magic Taskbar Village.app to Applications if you want to enable Launch at Login.",
      linuxDialogTitle: "Download for Linux",
      linuxDialogLead: "Choose your Linux architecture (self-contained .tar.gz, no .NET install needed):",
      linuxX64Title: "Linux x64 (64-bit)",
      linuxX64Badge: "Most PCs",
      linuxX64Desc: "Intel / AMD desktops, laptops, Steam Deck",
      linuxArm64Title: "Linux ARM64",
      linuxArm64Desc: "Raspberry Pi 4/5, ARM laptops (64-bit)",
      linuxDialogNote:
        "X11 supports snow on open windows and panel; Wayland runs via XWayland along the bottom edge. On vanilla GNOME, right-click the cabin directly if tray icons are hidden.",
      coverAlt:
        "Magic Taskbar Village: pixel log cabin, pine tree, snowman, cat, and villager with a shovel on a snowy Windows taskbar",
      demoAria: "Interactive mini village preview on a Windows taskbar",
      demoHint: "Drag the villager, double-click him for a snowman, or click the UFO",
      actorUfo: "UFO",
      actorHouse: "Log Cabin",
      actorCat: "Cat",
      actorMan: "Villager with shovel, draggable and double-clickable for a snowman",
      actorDog: "Dog",
      trailersTitle: "See how it works",
      trailersLead:
        "Short clips recorded directly from the app. They play right on this page, so you do not need YouTube or a VPN.",
      trailer1Tag: "Trailer 1 · 22 sec",
      trailer1Title: "Village and events",
      trailer1Desc:
        "Snow on open windows, the cabin, and a couple of guests that wander in.",
      trailer2Tag: "Trailer 2 · 14 sec",
      trailer2Title: "Shoveling on a window",
      trailer2Desc:
        "What happens if you minimize a window while the villager is still clearing snow on top of it?",
      featuresTitle: "What lives on your taskbar",
      featuresLead:
        "The village floats over your desktop and lets regular clicks pass right through, with a bunch of little details to stumble across.",
      feat1Title: "Snow on windows and taskbar",
      feat1Desc:
        "Snow settles on your taskbar, macOS Dock, and open windows. Shake a window to toss snow off its roof, or minimize it under the villager to see him pop a parachute.",
      feat2Title: "Random events and Album",
      feat2Desc:
        "Penguins, a UFO, and other weird visitors show up at random. Anything you run into unlocks a card in the Event Album, and I would rather leave the rest as surprises.",
      feat3Title: "Cabin companions",
      feat3Desc:
        "Some rare guests can eventually move into the cabin, step outside on their own, and react to what is going on around them.",
      feat4Title: "Cabin and villager",
      feat4Desc:
        "The villager heads out to clear drifts, drinks tea by the door, builds snowmen, and occasionally grumbles in pixel speech bubbles.",
      feat5Title: "Sounds and fullscreen pause",
      feat5Desc:
        "Simple 8-bit sounds, adjustable snowfall, and automatic pause during fullscreen games or videos. Everything lives in the tray or menu bar.",
      feat6Title: "Portable and offline",
      feat6Desc:
        "Unzip and run on Windows (single .exe), macOS (First_Launch_macOS.command), or Linux (./run.sh). No installer, no account, works offline with English and Russian built in.",
      controlsTitle: "Basic controls",
      controlsLead:
        "You can mess around with the village right on your desktop, and there are a few extra things to find on your own.",
      ctrl1Badge: "Drag villager",
      ctrl1Title: "Pick him up and move him",
      ctrl1Desc:
        "Hold left-click on the villager and drop him onto any open window roof, or let go from up high.",
      ctrl2Badge: "2× click villager",
      ctrl2Title: "Build a snowman",
      ctrl2Desc:
        "Double-click the villager and he will build a pixel snowman on your taskbar.",
      ctrl3Badge: "Click / right-click cabin",
      ctrl3Title: "Knock on the cabin",
      ctrl3Desc:
        "Left-click the cabin to knock on the door. Right-click it to interact with unlocked companions.",
      ctrl4Badge: "Shake / minimize window",
      ctrl4Title: "Play with snow and windows",
      ctrl4Desc:
        "Shake any window to knock snow off its roof, or minimize it while the villager is standing on top.",
      ctrl5Badge: "Click guests and pets",
      ctrl5Title: "Try clicking around",
      ctrl5Desc:
        "Companions and some of the visiting events react when you click or drag them.",
      ctrl6Badge: "Tray / Menu Bar icon",
      ctrl6Title: "Album and settings",
      ctrl6Desc:
        "Click the icon in your system tray or macOS Menu Bar near the clock for the Event Album, world scale, language, sound, snowfall settings, and autostart.",
      aboutTitle: "About this project",
      aboutBody:
        "I made this app through vibe-coding with Antigravity just for myself, with no real plans to release it. Friends and people around me saw it on my screen and asked for a copy, so I put it online for anyone who wants it.",
      faqTitle: "Install and FAQ",
      faqLead: "Unzip and run MagicTaskbarVillage.exe on Windows, open First_Launch_macOS.command on macOS, or extract the .tar.gz and launch ./run.sh on Linux.",
      faq1Q: "Windows SmartScreen showed a warning. Is it safe?",
      faq1A1:
        "Yes. Windows shows that warning on any new independent app that does not have a paid digital signature.",
      faq1A2:
        "Click \"More info\", then \"Run anyway\". The app runs locally, does not connect to the internet, and installs nothing into Windows.",
      faq2Q: "Will it get in the way of work or games?",
      faq2A:
        "Regular mouse clicks pass straight through to your desktop, and the app pauses when you open fullscreen games or videos.",
      faq3Q: "Where are the Event Album and settings?",
      faq3A:
        "Open the village icon in your system tray or top-right macOS Menu Bar near the clock for the Event Album, world scale, language (EN/RU), sound, snowfall settings, and autostart.",
      faq4Q: "What systems are supported?",
      faq4A:
        "64-bit Windows 10/11, macOS 12+ (Apple Silicon M1 to M4 and Intel), and 64-bit Linux (x64 and ARM64). All builds are self-contained, so you do not need to install .NET or any extra runtime.",
      faqMacQ: "How do I install and run it on macOS?",
      faqMacA:
        "Download the Apple Silicon (M1 to M4) or Intel archive, unzip it, and open First_Launch_macOS.command (if macOS blocks double-click, right-click it and choose Open). It clears the Gatekeeper quarantine flag and starts the app. The icon appears in the top-right Menu Bar without cluttering the Dock, and snow works on open windows without Screen Recording permission.",
      faq5Q: "How does it work on Linux (X11 vs Wayland)?",
      faq5A:
        "Extract the .tar.gz archive and run ./run.sh. On X11, snow settles on both the taskbar and open windows. On Wayland, it runs via XWayland with snow and all events along the bottom of the screen (Wayland restricts apps from reading other window positions). On GNOME, right-click the cabin directly if tray icons are hidden.",
      communityTitle: "Updates and upcoming events",
      communityLead:
        "Short clips, updates, and a place to share ideas for new events.",
      footerIssues: "Report a bug / Suggest an event",
      closeDialog: "Close",
      dialogOk: "Got it",
      smartScreenTitle: "How to pass Windows SmartScreen",
      smartScreenHtml:
        "<p>Because this is a personal project without a paid digital signature, Windows will probably warn you on the first run:</p><ol><li>Unzip <code>MagicTaskbarVillage-Windows-x64.zip</code> to any folder.</li><li>Run <code>MagicTaskbarVillage.exe</code>.</li><li>Click <strong>More info</strong>, then <strong>Run anyway</strong>.</li></ol><p>The app runs locally and does not need an internet connection.</p>",
      gatekeeperTitle: "First launch on macOS (Gatekeeper)",
      gatekeeperHtml:
        "<p>Because this is a free personal project without a paid Apple Developer certificate, macOS Gatekeeper may warn you on the first run:</p><ol><li>Unzip the archive (<code>AppleSilicon.zip</code> for M1 to M4, or <code>Intel.zip</code> for Intel Macs).</li><li>Open <code>First_Launch_macOS.command</code> next to the app (if double-click is blocked, right-click it and pick <strong>Open</strong>).</li><li>The script removes the quarantine flag and starts the village. The icon appears in the top-right Menu Bar.</li></ol><p>Terminal alternative: <code>xattr -cr \"Magic Taskbar Village.app\" &amp;&amp; open \"Magic Taskbar Village.app\"</code>.</p>",
      linuxGuideTitle: "How to run on Linux",
      linuxGuideHtml:
        "<p>Self-contained build (no .NET install needed). Use <code>Linux-x64</code> for PCs, laptops, and Steam Deck, or <code>Linux-arm64</code> for Raspberry Pi and ARM laptops:</p><ol><li>Extract: <code>tar -xzf MagicTaskbarVillage-Linux-x64.tar.gz</code></li><li>Launch: <code>cd MagicTaskbarVillage-Linux-x64 &amp;&amp; ./run.sh</code></li></ol><p>On <strong>X11</strong>, snow settles on open windows and the panel. On <strong>Wayland</strong>, it runs via XWayland along the bottom edge. On vanilla GNOME, right-click the cabin directly if tray icons are hidden.</p>",
      noReleaseTitle: "Download link not configured yet",
      noReleaseHtml:
        "<p>Once <code>githubRepo</code> is set in <code>config.js</code>, this button downloads the latest build from GitHub Releases.</p>",
      versionMeta: (ver, size, dl) =>
        dl != null
          ? `${ver} · Windows, macOS & Linux · ~${size} MB · ${dl.toLocaleString("en-US")} downloads`
          : `${ver} · Windows, macOS & Linux · ~${size} MB`,
      quotesMan: [
        "Snowed in again…",
        "Just shoveled that drift!",
        "Minimize a window and watch me parachute!",
        "Time for hot tea…",
        "Hey, there is a UFO above your browser!"
      ],
      quoteDrag: "Whoa, easy there, don't drop me!",
      quoteSnowman: "Done, fresh snowman for you ☃",
      quotesHouse: ["Warm inside ☕", "Try right-clicking the cabin in-app"],
      quotesCat: ["Purr…", "Spotted any penguins?"],
      quotesDog: ["Woof! 🐾", "Snow zoomies!"],
      quotesUfo: ["Bzzzt-beep… 🛸", "Scanning snowdrifts…"]
    }
  };

  /* ========================================================================
     2. Language & Video Sync
     ======================================================================== */
  const detectInitialLang = () => {
    try {
      const params = new URLSearchParams(window.location.search);
      const urlLang = (params.get("lang") || "").toLowerCase();
      if (urlLang === "ru" || urlLang === "en") return urlLang;
    } catch {
      /* ignore URL parsing errors */
    }
    try {
      const saved = localStorage.getItem("mtv_lang");
      if (saved === "ru" || saved === "en") return saved;
    } catch {
      /* ignore storage errors */
    }
    return "en";
  };

  let currentLang = detectInitialLang();
  let liveVersion = CONFIG.fallbackVersion || "v1.0.0";
  let liveDownloads = null;

  const updateVersionMeta = () => {
    const el = document.getElementById("version-meta");
    if (el) {
      el.textContent = I18N[currentLang].versionMeta(liveVersion, CONFIG.fileSizeMB || "38.0", liveDownloads);
    }
    const unit = currentLang === "ru" ? "МБ" : "MB";
    const x64SizeEl = document.getElementById("linux-x64-size");
    if (x64SizeEl) x64SizeEl.textContent = `⬇ ~${CONFIG.linuxX64SizeMB || "38.9"} ${unit}`;
    const arm64SizeEl = document.getElementById("linux-arm64-size");
    if (arm64SizeEl) arm64SizeEl.textContent = `⬇ ~${CONFIG.linuxArm64SizeMB || "37.1"} ${unit}`;
    const macArmSizeEl = document.getElementById("macos-arm64-size");
    if (macArmSizeEl) macArmSizeEl.textContent = `⬇ ~${CONFIG.macosArm64SizeMB || "40.8"} ${unit}`;
    const macX64SizeEl = document.getElementById("macos-x64-size");
    if (macX64SizeEl) macX64SizeEl.textContent = `⬇ ~${CONFIG.macosX64SizeMB || "42.4"} ${unit}`;
  };

  const syncVideoLanguage = (lang) => {
    const mapping = [
      {
        id: "video-overview",
        src: `assets/video/trailer1_${lang}.mp4`,
        poster: `assets/img/trailer1_poster_${lang}.jpg`
      },
      {
        id: "video-parachute",
        src: `assets/video/trailer2_${lang}.mp4`,
        poster: `assets/img/trailer2_poster_${lang}.jpg`
      }
    ];
    for (const item of mapping) {
      const video = document.getElementById(item.id);
      if (!video) continue;
      if (video.dataset.poster) {
        video.dataset.poster = item.poster;
      } else {
        video.setAttribute("poster", item.poster);
      }
      const source = video.querySelector("source");
      if (!source) continue;
      if (source.getAttribute("src") !== item.src) {
        const wasPlaying = !video.paused && !video.ended;
        const prevTime = video.currentTime || 0;
        source.setAttribute("src", item.src);
        video.load();
        if (prevTime > 0) {
          video.addEventListener(
            "loadedmetadata",
            () => {
              video.currentTime = Math.min(prevTime, video.duration || prevTime);
              if (wasPlaying) video.play().catch(() => {});
            },
            { once: true }
          );
        }
      }
    }
  };

  const applyLanguage = (lang) => {
    currentLang = lang === "en" ? "en" : "ru";
    const dict = I18N[currentLang];
    document.documentElement.lang = currentLang;
    document.title = dict.pageTitle;

    try {
      localStorage.setItem("mtv_lang", currentLang);
    } catch {
      /* ignore */
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && typeof dict[key] === "string") {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      if (key && typeof dict[key] === "string") {
        el.setAttribute("aria-label", dict[key]);
      }
    });

    document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
      const key = el.getAttribute("data-i18n-alt");
      if (key && typeof dict[key] === "string") {
        el.setAttribute("alt", dict[key]);
      }
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.setAttribute("aria-pressed", btn.dataset.lang === currentLang ? "true" : "false");
    });

    syncSnowLabel();
    updateVersionMeta();
    syncVideoLanguage(currentLang);
    renderSocialLinks();
  };

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  /* ========================================================================
     3. Download Button, Dynamic Links & GitHub Releases Metadata
     ======================================================================== */
  const infoDialog = document.getElementById("info-dialog");
  const dialogTitle = document.getElementById("dialog-title");
  const dialogBody = document.getElementById("dialog-body");

  const openInfoModal = (title, html) => {
    if (!infoDialog || !dialogTitle || !dialogBody) return;
    dialogTitle.textContent = title;
    dialogBody.innerHTML = html;
    if (typeof infoDialog.showModal === "function") {
      infoDialog.showModal();
    } else {
      infoDialog.setAttribute("open", "");
    }
  };

  // Light-dismiss fallback for browsers without native dialog closedby="any" (e.g. Safari)
  if (!("closedBy" in HTMLDialogElement.prototype)) {
    const isOutsideDialog = (e, dlg) => {
      const r = dlg.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    document.querySelectorAll('dialog[closedby="any"]').forEach((dlg) => {
      let pressedOutside = false;
      dlg.addEventListener("pointerdown", (e) => {
        pressedOutside = isOutsideDialog(e, dlg);
      });
      dlg.addEventListener("pointerup", (e) => {
        if (pressedOutside && isOutsideDialog(e, dlg)) dlg.close();
      });
    });
  }

  // Fallback for browsers without native Invoker Commands (command="show-modal" / commandfor)
  if (!("commandForElement" in HTMLButtonElement.prototype)) {
    document.querySelectorAll('button[command="show-modal"][commandfor]').forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetId = btn.getAttribute("commandfor");
        const dlg = targetId ? document.getElementById(targetId) : null;
        if (!dlg) return;
        if (typeof dlg.showModal === "function") {
          dlg.showModal();
        } else {
          dlg.setAttribute("open", "");
        }
      });
    });
  }

  document.getElementById("open-smartscreen-btn")?.addEventListener("click", () => {
    const dict = I18N[currentLang];
    openInfoModal(dict.smartScreenTitle, dict.smartScreenHtml);
  });

  document.getElementById("open-gatekeeper-btn")?.addEventListener("click", () => {
    const dict = I18N[currentLang];
    openInfoModal(dict.gatekeeperTitle, dict.gatekeeperHtml);
  });

  const getAssetUrl = (assetName) => {
    if (CONFIG.githubRepo && CONFIG.githubRepo.trim() && assetName) {
      const repo = CONFIG.githubRepo.trim().replace(/^\/+|\/+$/g, "");
      return `https://github.com/${repo}/releases/latest/download/${encodeURIComponent(assetName)}`;
    }
    return "";
  };

  const getDownloadUrl = () => {
    if (CONFIG.directDownloadUrl && CONFIG.directDownloadUrl.trim()) {
      return CONFIG.directDownloadUrl.trim();
    }
    return getAssetUrl(CONFIG.releaseAssetName || "MagicTaskbarVillage-Windows-x64.zip");
  };

  const setupDownloadAndQuickLinks = () => {
    const dlBtn = document.getElementById("download-btn");
    const dlUrl = getDownloadUrl();

    if (dlBtn) {
      if (dlUrl) {
        dlBtn.href = dlUrl;
        dlBtn.setAttribute("download", "");
      } else {
        dlBtn.href = "#faq";
        dlBtn.addEventListener("click", (e) => {
          e.preventDefault();
          const dict = I18N[currentLang];
          openInfoModal(dict.noReleaseTitle, dict.noReleaseHtml);
        });
      }
    }

    const linuxX64Link = document.getElementById("linux-dl-x64");
    const linuxUrl = getAssetUrl(CONFIG.linuxX64AssetName || "MagicTaskbarVillage-Linux-x64.tar.gz");
    if (linuxX64Link && linuxUrl) {
      linuxX64Link.href = linuxUrl;
    }

    const linuxArmLink = document.getElementById("linux-dl-arm64");
    const linuxArmUrl = getAssetUrl(CONFIG.linuxArm64AssetName || "MagicTaskbarVillage-Linux-arm64.tar.gz");
    if (linuxArmLink && linuxArmUrl) {
      linuxArmLink.href = linuxArmUrl;
    }

    const macArmLink = document.getElementById("macos-dl-arm64");
    const macArmUrl = getAssetUrl(CONFIG.macosArm64AssetName || "MagicTaskbarVillage-macOS-AppleSilicon.zip");
    if (macArmLink && macArmUrl) {
      macArmLink.href = macArmUrl;
    }

    const macX64Link = document.getElementById("macos-dl-x64");
    const macX64Url = getAssetUrl(CONFIG.macosX64AssetName || "MagicTaskbarVillage-macOS-Intel.zip");
    if (macX64Link && macX64Url) {
      macX64Link.href = macX64Url;
    }

    const x64SizeEl = document.getElementById("linux-x64-size");
    if (x64SizeEl && CONFIG.linuxX64SizeMB) {
      x64SizeEl.textContent = `⬇ ~${CONFIG.linuxX64SizeMB} MB`;
    }
    const arm64SizeEl = document.getElementById("linux-arm64-size");
    if (arm64SizeEl && CONFIG.linuxArm64SizeMB) {
      arm64SizeEl.textContent = `⬇ ~${CONFIG.linuxArm64SizeMB} MB`;
    }

    const itchBtn = document.getElementById("hero-itch-btn");
    if (itchBtn && LINKS.itch && LINKS.itch.trim()) {
      itchBtn.href = LINKS.itch.trim();
      itchBtn.hidden = false;
    }

    const tgBtn = document.getElementById("hero-tg-btn");
    if (tgBtn && LINKS.telegram && LINKS.telegram.trim()) {
      tgBtn.href = LINKS.telegram.trim();
      tgBtn.hidden = false;
    }

    const donateBtn = document.getElementById("hero-donate-btn");
    if (donateBtn && LINKS.donationAlerts && LINKS.donationAlerts.trim()) {
      donateBtn.href = LINKS.donationAlerts.trim();
      donateBtn.hidden = false;
    }

    const footerCopy = document.getElementById("footer-copy");
    if (footerCopy) {
      const year = new Date().getFullYear();
      const author = CONFIG.authorName || "Magic Taskbar Village";
      footerCopy.textContent = `© ${year} ${author} · Windows, macOS & Linux Desktop Companion`;
    }

    const issuesLink = document.getElementById("footer-issues-link");
    if (issuesLink && CONFIG.githubRepo && CONFIG.githubRepo.trim()) {
      const repo = CONFIG.githubRepo.trim().replace(/^\/+|\/+$/g, "");
      issuesLink.href = `https://github.com/${repo}/issues`;
      issuesLink.hidden = false;
    }

    // Optional live GitHub Releases tag + cumulative download count across ALL releases
    if (CONFIG.githubRepo && CONFIG.githubRepo.trim()) {
      const repo = CONFIG.githubRepo.trim().replace(/^\/+|\/+$/g, "");
      fetch(`https://api.github.com/repos/${repo}/releases?per_page=100`, {
        headers: { Accept: "application/vnd.github+json" }
      })
        .then((res) => (res.ok ? res.json() : null))
        .then((releases) => {
          if (!Array.isArray(releases) || releases.length === 0) return;
          const latest = releases.find((r) => !r.draft && !r.prerelease) || releases[0];
          if (latest && latest.tag_name) liveVersion = latest.tag_name;
          const total = releases.reduce((sum, rel) => {
            if (!Array.isArray(rel.assets)) return sum;
            return sum + rel.assets.reduce((acc, a) => acc + (a.download_count || 0), 0);
          }, 0);
          if (total > 0) liveDownloads = total;
          updateVersionMeta();
        })
        .catch(() => {
          /* keep static fallback silently */
        });
    }
  };

  const SOCIAL_DEFS = [
    { key: "itch", labelRu: "itch.io", labelEn: "itch.io", color: "#fa5c5c" },
    { key: "telegram", labelRu: "Telegram-канал", labelEn: "Telegram", color: "#2aabee" },
    { key: "youtube", labelRu: "YouTube", labelEn: "YouTube", color: "#ff4e4e" },
    { key: "tiktokEn", labelRu: "TikTok (EN)", labelEn: "TikTok (EN)", singleLabel: "TikTok", color: "#ff6b9d" },
    { key: "tiktokRu", labelRu: "TikTok (RU)", labelEn: "TikTok (RU)", singleLabel: "TikTok", color: "#4ef2c4" },
    { key: "donationAlerts", labelRu: "Поддержать (DonationAlerts)", labelEn: "Support (DonationAlerts)", color: "#ffae34" },
    { key: "boosty", labelRu: "Поддержать на Boosty", labelEn: "Support on Boosty", color: "#f15f2c" },
    { key: "reddit", labelRu: "Reddit", labelEn: "Reddit", color: "#ff6b35" },
    { key: "vk", labelRu: "VK", labelEn: "VK", color: "#4c9aff" }
  ];

  const renderSocialLinks = () => {
    const section = document.getElementById("community");
    const grid = document.getElementById("social-grid");
    const navItem = document.getElementById("nav-community-item");
    if (!section || !grid) return;

    const bothTiktoks = Boolean(
      LINKS.tiktokEn && LINKS.tiktokEn.trim() && LINKS.tiktokRu && LINKS.tiktokRu.trim()
    );

    const active = [];
    for (const def of SOCIAL_DEFS) {
      const url = LINKS[def.key] && LINKS[def.key].trim();
      if (url) {
        const useSingle = def.singleLabel && !bothTiktoks;
        active.push({
          url,
          label: useSingle ? def.singleLabel : (currentLang === "ru" ? def.labelRu : def.labelEn),
          color: def.color
        });
      }
    }

    // Also show GitHub Releases page inside community block if configured and at least 1 other link exists
    if (CONFIG.githubRepo && CONFIG.githubRepo.trim()) {
      const repo = CONFIG.githubRepo.trim().replace(/^\/+|\/+$/g, "");
      active.push({
        url: `https://github.com/${repo}/releases`,
        label: currentLang === "ru" ? "GitHub Releases" : "GitHub Releases",
        color: "#b7c9e8"
      });
    }

    if (active.length === 0) {
      section.hidden = true;
      if (navItem) navItem.hidden = true;
      return;
    }

    section.hidden = false;
    if (navItem) navItem.hidden = false;

    grid.innerHTML = "";
    for (const item of active) {
      const a = document.createElement("a");
      a.className = "social-link";
      a.href = item.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.style.setProperty("--social-accent", item.color);

      const dot = document.createElement("span");
      dot.className = "social-dot";
      dot.setAttribute("aria-hidden", "true");

      const text = document.createElement("span");
      text.textContent = item.label;

      a.append(dot, text);
      grid.append(a);
    }
  };

  /* ========================================================================
     4. Pixel Snowfall Background (Respects Reduced Motion + Pause Control)
     ======================================================================== */
  const canvas = document.getElementById("snow-canvas");
  const ctx = canvas ? canvas.getContext("2d") : null;
  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  let snowPaused = reducedMotionQuery.matches;
  let rafId = 0;
  let flakes = [];

  const syncSnowLabel = () => {
    const labelEl = document.getElementById("snow-toggle-label");
    if (!labelEl) return;
    const dict = I18N[currentLang];
    labelEl.textContent = snowPaused ? dict.snowPlay : dict.snowPause;
  };

  const initFlakes = () => {
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.min(85, Math.max(36, Math.floor((w * h) / 19000)));
    flakes = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      size: Math.random() < 0.7 ? 2 : 3,
      speedY: 16 + Math.random() * 28,
      driftPhase: Math.random() * Math.PI * 2,
      driftAmp: 10 + Math.random() * 18,
      alpha: 0.35 + Math.random() * 0.55
    }));
  };

  const drawStaticSnow = () => {
    if (!ctx || !canvas) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    ctx.clearRect(0, 0, w, h);
    for (const f of flakes) {
      ctx.fillStyle = `rgba(225, 242, 255, ${f.alpha.toFixed(2)})`;
      ctx.fillRect(Math.round(f.x), Math.round(f.y), f.size, f.size);
    }
  };

  let lastTs = 0;
  const tickSnow = (ts) => {
    if (snowPaused) return;
    const dt = lastTs ? Math.min(0.05, (ts - lastTs) / 1000) : 0.016;
    lastTs = ts;

    const w = window.innerWidth;
    const h = window.innerHeight;
    if (ctx) {
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.y += f.speedY * dt;
        f.driftPhase += dt * 1.15;
        f.x += Math.sin(f.driftPhase) * f.driftAmp * dt;
        if (f.y > h + 6) {
          f.y = -6;
          f.x = Math.random() * w;
        }
        if (f.x < -6) f.x = w + 4;
        if (f.x > w + 6) f.x = -4;

        ctx.fillStyle = `rgba(225, 242, 255, ${f.alpha.toFixed(2)})`;
        ctx.fillRect(Math.round(f.x), Math.round(f.y), f.size, f.size);
      }
    }
    rafId = requestAnimationFrame(tickSnow);
  };

  const startSnow = () => {
    if (snowPaused) {
      drawStaticSnow();
      return;
    }
    lastTs = 0;
    cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(tickSnow);
  };

  document.getElementById("snow-toggle")?.addEventListener("click", () => {
    snowPaused = !snowPaused;
    syncSnowLabel();
    if (snowPaused) {
      cancelAnimationFrame(rafId);
      drawStaticSnow();
    } else {
      startSnow();
    }
  });

  reducedMotionQuery.addEventListener("change", (event) => {
    if (event.matches) {
      snowPaused = true;
      cancelAnimationFrame(rafId);
      drawStaticSnow();
      syncSnowLabel();
    }
  });

  window.addEventListener("resize", () => {
    initFlakes();
    if (snowPaused) drawStaticSnow();
  });

  /* ========================================================================
     5. Interactive Mini-Taskbar Village Demo
     ======================================================================== */
  const bubbleTimers = new WeakMap();
  const quoteIndices = {};

  const showBubble = (bubbleEl, text, actorEl) => {
    if (!bubbleEl) return;
    bubbleEl.textContent = text;
    bubbleEl.classList.add("visible");

    if (actorEl) {
      actorEl.classList.remove("is-bouncing");
      void actorEl.offsetWidth;
      actorEl.classList.add("is-bouncing");
    }

    clearTimeout(bubbleTimers.get(bubbleEl));
    const timer = setTimeout(() => {
      bubbleEl.classList.remove("visible");
    }, 2800);
    bubbleTimers.set(bubbleEl, timer);
  };

  const manSprites = [
    "assets/sprites/man_shovel.png",
    "assets/sprites/man_idle.png",
    "assets/sprites/man_tea.png"
  ];

  const bindActor = (buttonId, bubbleId, quoteKey, onInteract) => {
    const btn = document.getElementById(buttonId);
    const bubble = document.getElementById(bubbleId);
    if (!btn || !bubble) return;

    btn.addEventListener("click", () => {
      const list = I18N[currentLang][quoteKey] || [];
      if (list.length === 0) return;
      const idx = quoteIndices[quoteKey] || 0;
      showBubble(bubble, list[idx % list.length], btn);
      quoteIndices[quoteKey] = (idx + 1) % list.length;
      if (onInteract) onInteract(idx);
    });
  };

  // Villager supports click (quote + pose), double-click (spawn pixel snowman), and drag!
  (() => {
    const manBtn = document.getElementById("actor-man");
    const manBubble = document.getElementById("bubble-man");
    const manImg = document.getElementById("man-sprite");
    const sky = document.getElementById("demo-sky");
    const snowmenLayer = document.getElementById("demo-snowmen-layer");
    if (!manBtn || !manBubble || !sky) return;

    let offsetX = 0;
    let offsetY = 0;
    let dragging = false;
    let movedDuringPointer = false;
    let startClientX = 0;
    let startClientY = 0;
    let baseOffsetX = 0;
    let baseOffsetY = 0;
    let lastClickMs = 0;
    let spawnedCount = 0;

    const applyManTransform = () => {
      manBtn.style.translate = `${Math.round(offsetX)}px ${Math.round(offsetY)}px`;
    };

    const spawnDemoSnowman = () => {
      if (!snowmenLayer) return;
      const skyRect = sky.getBoundingClientRect();
      const manRect = manBtn.getBoundingClientRect();
      const relX = Math.min(
        skyRect.width - 36,
        Math.max(36, manRect.left - skyRect.left + manRect.width * 0.5 + (spawnedCount % 2 === 0 ? -48 : 48))
      );

      // Cap spawned snowmen at 4 to keep strip clean
      while (snowmenLayer.children.length >= 4) {
        snowmenLayer.firstElementChild.remove();
      }

      const img = document.createElement("img");
      img.className = "spawned-snowman";
      img.src = spawnedCount % 2 === 0 ? "assets/sprites/snowman_classic.png" : "assets/sprites/snowman_scarf.png";
      img.alt = "";
      img.width = 54;
      img.height = 72;
      img.draggable = false;
      img.style.left = `${Math.round(relX)}px`;
      snowmenLayer.append(img);
      spawnedCount += 1;

      showBubble(manBubble, I18N[currentLang].quoteSnowman, manBtn);
    };

    manBtn.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      dragging = true;
      movedDuringPointer = false;
      startClientX = e.clientX;
      startClientY = e.clientY;
      baseOffsetX = offsetX;
      baseOffsetY = offsetY;
      manBtn.setPointerCapture(e.pointerId);
    });

    manBtn.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const dx = e.clientX - startClientX;
      const dy = e.clientY - startClientY;
      if (!movedDuringPointer && Math.hypot(dx, dy) >= 8) {
        movedDuringPointer = true;
        manBtn.classList.add("is-dragging");
        showBubble(manBubble, I18N[currentLang].quoteDrag);
      }
      if (!movedDuringPointer) return;

      const skyRect = sky.getBoundingClientRect();
      const maxLeft = -(skyRect.width * 0.52);
      const maxRight = skyRect.width * 0.24;
      offsetX = Math.max(maxLeft, Math.min(maxRight, baseOffsetX + dx));
      offsetY = Math.max(-54, Math.min(0, baseOffsetY + dy));
      applyManTransform();
    });

    const endDrag = (e) => {
      if (!dragging) return;
      dragging = false;
      if (manBtn.hasPointerCapture(e.pointerId)) {
        manBtn.releasePointerCapture(e.pointerId);
      }
      manBtn.classList.remove("is-dragging");

      if (movedDuringPointer) {
        // Settle gently back onto the snowdrift vertically while keeping horizontal spot
        offsetY = 0;
        applyManTransform();
        return;
      }

      const now = Date.now();
      if (now - lastClickMs <= 420) {
        lastClickMs = 0;
        spawnDemoSnowman();
      } else {
        lastClickMs = now;
        const list = I18N[currentLang].quotesMan || [];
        const idx = quoteIndices.quotesMan || 0;
        if (list.length) {
          showBubble(manBubble, list[idx % list.length], manBtn);
          quoteIndices.quotesMan = (idx + 1) % list.length;
        }
        if (manImg) manImg.src = manSprites[(idx + 1) % manSprites.length];
      }
    };

    manBtn.addEventListener("pointerup", endDrag);
    manBtn.addEventListener("pointercancel", endDrag);

    // Keyboard activation (Enter / Space) stays accessible
    manBtn.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        spawnDemoSnowman();
      }
    });
  })();

  bindActor("actor-house", "bubble-house", "quotesHouse");
  bindActor("actor-cat", "bubble-cat", "quotesCat");
  bindActor("actor-dog", "bubble-dog", "quotesDog");
  bindActor("actor-ufo", "bubble-ufo", "quotesUfo", () => {
    const wrap = document.getElementById("demo-ufo-wrap");
    if (!wrap) return;
    wrap.classList.add("beam-on");
    setTimeout(() => wrap.classList.remove("beam-on"), 2400);
  });

  // Live local clock on mock Windows taskbar
  const updateDemoClock = () => {
    const el = document.getElementById("demo-clock");
    if (!el) return;
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    el.textContent = `${hh}:${mm}`;
  };
  updateDemoClock();
  setInterval(updateDemoClock, 30000);

  /* ========================================================================
     6. Lazy Video Fallback (IntersectionObserver for Firefox/Safari)
     ======================================================================== */
  const supportsLazyMedia = Object.hasOwn(HTMLMediaElement.prototype, "loading");
  if (!supportsLazyMedia && "IntersectionObserver" in window) {
    const lazyVideos = document.querySelectorAll('video[loading="lazy"]');
    const observer = new IntersectionObserver(
      (entries, obs) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const media = entry.target;
          if (media.dataset.poster) {
            media.poster = media.dataset.poster;
            delete media.dataset.poster;
          }
          if (media.dataset.preload) {
            media.preload = media.dataset.preload;
            delete media.dataset.preload;
          }
          media.load();
          obs.unobserve(media);
        }
      },
      { rootMargin: "220px 0px" }
    );

    for (const video of lazyVideos) {
      if (video.hasAttribute("poster")) {
        video.dataset.poster = video.getAttribute("poster");
        video.removeAttribute("poster");
      }
      if (video.hasAttribute("preload") && video.getAttribute("preload") !== "none") {
        video.dataset.preload = video.getAttribute("preload");
      }
      video.preload = "none";
      observer.observe(video);
    }
  }

  /* ========================================================================
     7. Boot
     ======================================================================== */
  setupDownloadAndQuickLinks();
  applyLanguage(currentLang);
  initFlakes();
  startSnow();
})();
