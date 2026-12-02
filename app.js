(() => {
  "use strict";

  const CONFIG = window.SITE_CONFIG || {};
  const LINKS = CONFIG.links || {};

  /* ========================================================================
     1. Translations (RU / EN)
     ======================================================================== */
  const I18N = {
    ru: {
      pageTitle: "Magic Taskbar Village — Уютная пиксельная деревня на панели задач Windows",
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
      heroEyebrow: "★ Уютная зимняя игрушка для Windows 10 / 11",
      heroSubtitle:
        "Небольшая живая пиксельная деревня прямо на панели задач и открытых окнах Windows. Пока ты работаешь, падает снег, мужик расчищает сугробы, а иногда заглядывают неожиданные гости.",
      pillFree: "Бесплатно",
      pillPortable: "Один .exe · без установки",
      pillEvents: "Секретные события и Альбом",
      pillOffline: "Работает оффлайн",
      downloadBtn: "Скачать для Windows",
      openItch: "Открыть на itch.io",
      openTg: "Telegram-канал",
      smartScreenHintLink: "Если Windows показал SmartScreen?",
      coverAlt:
        "Magic Taskbar Village — пиксельный деревенский домик, ёлка, снеговик, кот и мужик с лопатой на заснеженной панели задач Windows",
      demoAria: "Интерактивная мини-сцена деревни на панели задач",
      demoHint: "Потяни мужика, кликни 2 раза (снеговик!) или нажми на НЛО ↓",
      actorUfo: "НЛО",
      actorHouse: "Домик",
      actorCat: "Кот",
      actorMan: "Деревенский мужик с лопатой — можно перетаскивать и дважды кликнуть для снеговика",
      actorDog: "Собака",
      trailersTitle: "Посмотри, как это работает",
      trailersLead:
        "Короткие ролики сняты прямо в приложении — воспроизводятся напрямую на сайте без VPN и YouTube.",
      trailer1Tag: "Трейлер #1 · 22 сек",
      trailer1Title: "Обзор деревни и событий",
      trailer1Desc:
        "Небольшой взгляд на снег на окнах, уютный домик и нескольких гостей, которые иногда заглядывают в деревню.",
      trailer2Tag: "Трейлер #2 · 14 сек",
      trailer2Title: "Уборка на крыше окна и парашют",
      trailer2Desc:
        "Что произойдёт, если свернуть окно прямо в тот момент, когда мужик чистит на нём снег?",
      featuresTitle: "Что живёт на твоей панели задач",
      featuresLead:
        "Тихая зимняя сценка поверх Windows — обычные клики проходят насквозь, а вокруг деревни спрятано немало забавных мелочей.",
      feat1Title: "Снег на окнах и панели задач",
      feat1Desc:
        "Снежинки ложатся на панель задач и открытые окна. Потряси окно — сугроб разлетится в стороны, а если свернуть его под мужиком — он раскроет парашют.",
      feat2Title: "Случайные события и Альбом",
      feat2Desc:
        "Пингвины, НЛО и ещё много секретных событий появляются в неожиданные моменты. Все встречи собираются в Альбоме — без спойлеров, интереснее увидеть самому.",
      feat3Title: "Уютные питомцы",
      feat3Desc:
        "Некоторые редкие гости со временем могут поселиться в домике, выходить погулять и по-своему реагировать на всё происходящее вокруг.",
      feat4Title: "Живой домик и хозяин",
      feat4Desc:
        "Мужик выходит чистить снег, греется с чаем, лепит снеговиков и комментирует происходящее в пиксельных облачках реплик.",
      feat5Title: "Ретро-звуки и автопауза",
      feat5Desc:
        "Лёгкие 8-битные звуки, настройка снега и автоматическая пауза в полноэкранных играх и фильмах — всё собрано в аккуратной иконке в трее.",
      feat6Title: "Портативно и оффлайн",
      feat6Desc:
        "Распакуй MagicTaskbarVillage.exe и запускай — без установщика, без регистрации и без интернета. Внутри есть русский и английский языки.",
      controlsTitle: "Основное управление",
      controlsLead:
        "С деревней можно играть прямо поверх рабочего стола — плюс внутри спрятано ещё несколько пасхалок.",
      ctrl1Badge: "ЛКМ + тяни мужика",
      ctrl1Title: "Перетаскивай мужика",
      ctrl1Desc:
        "Схвати мужика мышкой и пересади на крышу любого открытого окна или отпусти с высоты.",
      ctrl2Badge: "2× ЛКМ по мужику",
      ctrl2Title: "Слепить снеговика",
      ctrl2Desc:
        "Дважды кликни по мужику, и он тут же скатает нового пиксельного снеговика прямо на панели задач.",
      ctrl3Badge: "ЛКМ / ПКМ по домику",
      ctrl3Title: "Взаимодействие с домиком",
      ctrl3Desc:
        "ЛКМ — постучать в дверь, а по ПКМ по домику можно общаться с открытыми обитателями.",
      ctrl4Badge: "Потрясти / свернуть окно",
      ctrl4Title: "Играй со снегом и окнами",
      ctrl4Desc:
        "Потряси окно, чтобы стряхнуть сугробы с его крыши, или сверни его, когда наверху стоит мужик.",
      ctrl5Badge: "Кликай по гостям",
      ctrl5Title: "Находи маленькие реакции",
      ctrl5Desc:
        "Попробуй кликать или перетаскивать питомцев и некоторых гостей — многие штуки в деревне реагируют на курсор.",
      ctrl6Badge: "ПКМ по иконке в трее",
      ctrl6Title: "Альбом и настройки",
      ctrl6Desc:
        "Нажми правой кнопкой по иконке рядом с часами — там Альбом событий, язык, звук, настройки снега и автозапуск.",
      aboutTitle: "Пара слов о том, как это появилось",
      aboutBody:
        "Это приложение было сделано вайбкодингом с помощью Antigravity для личного пользования, без каких-то серьёзных намерений. Но друзьям и знакомым понравилось, и по их просьбе я выложил его в общий доступ.",
      faqTitle: "Установка и частые вопросы",
      faqLead: "Просто распакуй архив и запусти MagicTaskbarVillage.exe.",
      faq1Q: "Windows показал синее окно SmartScreen — это безопасно?",
      faq1A1:
        "Да. Windows по умолчанию показывает это предупреждение для любых новых независимых программ без платной цифровой подписи.",
      faq1A2:
        "Чтобы запустить приложение, нажмите «Подробнее» (More info) → «Выполнить в любом случае» (Run anyway). Программа работает локально, не требует интернета и ничего не устанавливает в систему.",
      faq2Q: "Будет ли мешать работе или играм?",
      faq2A:
        "Обычные клики мыши проходят сквозь оверлей на рабочий стол, а при запуске полноэкранных игр и видео приложение автоматически ставится на паузу.",
      faq3Q: "Где открыть Альбом событий и настройки?",
      faq3A:
        "Нажмите правой кнопкой мыши по иконке деревни в трее Windows (рядом с часами) — там собраны Альбом событий, язык (RU/EN), звук, настройки снега и автозапуск.",
      faq4Q: "Что нужно для запуска?",
      faq4A:
        "Windows 10 или Windows 11 (64-bit). Всё уже упаковано в один портативный файл, ничего дополнительно скачивать и устанавливать не нужно.",
      communityTitle: "Следи за обновлениями и новыми событиями",
      communityLead:
        "Выкладываем короткие ролики, делимся новыми пиксельными событиями и собираем идеи от игроков.",
      footerIssues: "Сообщить о баге / предложить идею",
      closeDialog: "Закрыть",
      dialogOk: "Понятно",
      smartScreenTitle: "Как обойти предупреждение Windows SmartScreen",
      smartScreenHtml:
        "<p>Поскольку это независимый хобби-проект без платной цифровой подписи, Windows может показать предупреждение при первом запуске:</p><ol><li>Распакуйте <code>MagicTaskbarVillage_Public_Portable.zip</code> в любую папку.</li><li>Запустите <code>MagicTaskbarVillage.exe</code>.</li><li>Нажмите <strong>«Подробнее»</strong> (More info), затем <strong>«Выполнить в любом случае»</strong> (Run anyway).</li></ol><p>Приложение работает локально и не требует подключения к сети.</p>",
      noReleaseTitle: "Ссылка на скачивание ещё подключается",
      noReleaseHtml:
        "<p>Этот локальный предпросмотр сайта готов к публикации. Как только в <code>config.js</code> будет указан GitHub-репозиторий, кнопка начнёт скачивать <code>MagicTaskbarVillage_Public_Portable.zip</code> напрямую из GitHub Releases.</p>",
      versionMeta: (ver, size, dl) =>
        dl != null
          ? `${ver} · Windows x64 · ~${size} МБ · ${dl.toLocaleString("ru-RU")} скачиваний`
          : `${ver} · Windows x64 · ~${size} МБ`,
      quotesMan: [
        "Опять всё замело…",
        "Только почистил, и снова сугроб!",
        "Свернёшь окно — полечу с парашютом!",
        "Чайку бы горячего…",
        "Эй, там НЛО над браузером!"
      ],
      quoteDrag: "Эй-эй, аккуратнее! Не урони!",
      quoteSnowman: "Готово! Держи снеговика ☃",
      quotesHouse: ["В домике тепло ☕", "ПКМ по домику в игре — сюрприз!"],
      quotesCat: ["Мур-р…", "Где там пингвины?"],
      quotesDog: ["Гав! 🐾", "Пошли в снег!"],
      quotesUfo: ["Бззз-бип… 🛸", "Сканируем сугробы…"]
    },
    en: {
      pageTitle: "Magic Taskbar Village — Cozy Pixel Village on Your Windows Taskbar",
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
      heroEyebrow: "★ Cozy Desktop Toy for Windows 10 / 11",
      heroSubtitle:
        "A small living pixel village sitting right on your Windows taskbar and open windows. Snow gathers while you work, a villager shovels drifts away, and unexpected winter guests drop by from time to time.",
      pillFree: "Free",
      pillPortable: "Single .exe · No Install",
      pillEvents: "Secret Events & Album",
      pillOffline: "Works Offline",
      downloadBtn: "Download for Windows",
      openItch: "Open on itch.io",
      openTg: "Telegram Channel",
      smartScreenHintLink: "Saw a Windows SmartScreen prompt?",
      coverAlt:
        "Magic Taskbar Village — pixel log cabin, pine tree, snowman, cat, and snow-shoveling villager on a snowy Windows taskbar",
      demoAria: "Interactive mini village preview on a Windows taskbar",
      demoHint: "Drag the villager, double-click for a snowman, or tap the UFO ↓",
      actorUfo: "UFO",
      actorHouse: "Log Cabin",
      actorCat: "Cat",
      actorMan: "Villager with shovel — drag him around or double-click to build a snowman",
      actorDog: "Dog",
      trailersTitle: "See how it works",
      trailersLead:
        "Short clips captured directly in-engine — played natively right here with zero third-party embeds.",
      trailer1Tag: "Trailer #1 · 22 sec",
      trailer1Title: "Village & Events Preview",
      trailer1Desc:
        "A quick peek at snow on open windows, the cozy cabin, and a few of the guests that drop by.",
      trailer2Tag: "Trailer #2 · 14 sec",
      trailer2Title: "Rooftop Shoveling & Parachute",
      trailer2Desc:
        "What happens if you minimize a window while the villager is busy clearing snow on top of it?",
      featuresTitle: "What lives on your taskbar",
      featuresLead:
        "A quiet little winter scene floating over Windows — click-through where it matters, with fun details hidden around the village.",
      feat1Title: "Snow on Windows & Taskbar",
      feat1Desc:
        "Snow settles on your taskbar and open windows. Shake a window to toss snowdrifts flying, or minimize it under the villager to see him pop a parachute.",
      feat2Title: "Surprise Events & Event Album",
      feat2Desc:
        "Penguins, a UFO, and plenty of secret visitors show up when you least expect it. Every encounter unlocks a collectible card in your Event Album — no spoilers here.",
      feat3Title: "Cozy Companions",
      feat3Desc:
        "Some rare guests can eventually settle into the cabin, wander outside on their own, and react in fun ways to what happens around the village.",
      feat4Title: "Living Cabin & Villager",
      feat4Desc:
        "The villager steps out to clear snow, warms up with tea, rolls snowmen, and drops little remarks in pixel speech bubbles.",
      feat5Title: "Retro Sounds & Smart Pause",
      feat5Desc:
        "Light 8-bit sound effects, adjustable snowfall, and automatic pause in fullscreen games or videos — all tucked neatly into the system tray.",
      feat6Title: "Portable & Offline",
      feat6Desc:
        "Unzip MagicTaskbarVillage.exe and run — no installer, no account, works offline. Built-in English and Russian languages.",
      controlsTitle: "Basic Controls",
      controlsLead:
        "You can play around with the village right on your desktop — and find a few extra secrets along the way.",
      ctrl1Badge: "Drag Villager",
      ctrl1Title: "Pick Up & Move Him",
      ctrl1Desc:
        "Hold left-click on the villager and drop him onto any open window rooftop, or let go from up high.",
      ctrl2Badge: "2× Click Villager",
      ctrl2Title: "Build a Snowman",
      ctrl2Desc:
        "Double-click the villager and he will roll up a new pixel snowman right on your taskbar.",
      ctrl3Badge: "Click / Right-Click Cabin",
      ctrl3Title: "Interact with the Cabin",
      ctrl3Desc:
        "Knock on the door with a left-click, or right-click the cabin to interact with unlocked companions.",
      ctrl4Badge: "Shake / Minimize Window",
      ctrl4Title: "Play with Snow & Windows",
      ctrl4Desc:
        "Shake any window to scatter the snow off its roof, or minimize it while the villager is standing on top.",
      ctrl5Badge: "Click Guests & Pets",
      ctrl5Title: "Discover Little Reactions",
      ctrl5Desc:
        "Try clicking or dragging companions and some special guests — plenty of things in the village react back.",
      ctrl6Badge: "Right-Click Tray Icon",
      ctrl6Title: "Album & Settings",
      ctrl6Desc:
        "Right-click the village icon near your Windows clock for the Event Album, language, sound, snow settings, and autostart.",
      aboutTitle: "A quick note on how this was made",
      aboutBody:
        "This app was vibe-coded together with Antigravity purely for personal use, without any serious ambitions behind it. Friends and people who saw it on my screen liked it and asked me to share it — so I decided to put it out in public for anyone to enjoy.",
      faqTitle: "Install & FAQ",
      faqLead: "Just unzip the archive and run MagicTaskbarVillage.exe.",
      faq1Q: "Windows SmartScreen showed a blue warning — is it safe?",
      faq1A1:
        "Yes. Windows shows this warning by default for new independent apps that don't have a paid digital signature.",
      faq1A2:
        "To launch it, click \"More info\" → \"Run anyway\". The app runs locally, doesn't need internet access, and installs nothing into Windows.",
      faq2Q: "Will it get in the way of work or games?",
      faq2A:
        "The overlay passes regular mouse clicks straight through to your desktop, and automatically pauses when you open fullscreen games or videos.",
      faq3Q: "Where are the Event Album and settings?",
      faq3A:
        "Right-click the village icon in your Windows system tray (near the clock) to open the Event Album, toggle sound or language (EN/RU), adjust snowfall, or enable autostart.",
      faq4Q: "What do I need to run it?",
      faq4A:
        "Windows 10 or Windows 11 (64-bit). Everything is bundled inside a single portable file, so no extra downloads or installers are needed.",
      communityTitle: "Follow development & upcoming events",
      communityLead:
        "Short dev clips, new pixel-art events, and community ideas — pick your favorite platform.",
      footerIssues: "Report a bug / Suggest an event",
      closeDialog: "Close",
      dialogOk: "Got it",
      smartScreenTitle: "How to pass Windows SmartScreen",
      smartScreenHtml:
        "<p>Because this is an independent hobby project without a paid digital signature, Windows may show a prompt on first launch:</p><ol><li>Unzip <code>MagicTaskbarVillage_Public_Portable.zip</code> to any folder.</li><li>Run <code>MagicTaskbarVillage.exe</code>.</li><li>Click <strong>More info</strong>, then <strong>Run anyway</strong>.</li></ol><p>The app runs locally and doesn't need an internet connection.</p>",
      noReleaseTitle: "Download link coming right up",
      noReleaseHtml:
        "<p>This local preview is ready to publish. Once <code>githubRepo</code> is configured in <code>config.js</code>, this button will download <code>MagicTaskbarVillage_Public_Portable.zip</code> directly from GitHub Releases.</p>",
      versionMeta: (ver, size, dl) =>
        dl != null
          ? `${ver} · Windows x64 · ~${size} MB · ${dl.toLocaleString("en-US")} downloads`
          : `${ver} · Windows x64 · ~${size} MB`,
      quotesMan: [
        "Snowed in again…",
        "Just shoveled that drift!",
        "Minimize a window & watch me parachute!",
        "Time for hot tea…",
        "Hey! There's a UFO above your browser!"
      ],
      quoteDrag: "Whoa! Easy there, don't drop me!",
      quoteSnowman: "Done! Fresh snowman for you ☃",
      quotesHouse: ["Cozy inside ☕", "Right-click the cabin in-app for a surprise!"],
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
    if (!el) return;
    el.textContent = I18N[currentLang].versionMeta(liveVersion, CONFIG.fileSizeMB || "62.8", liveDownloads);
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

  document.getElementById("open-smartscreen-btn")?.addEventListener("click", () => {
    const dict = I18N[currentLang];
    openInfoModal(dict.smartScreenTitle, dict.smartScreenHtml);
  });

  const getDownloadUrl = () => {
    if (CONFIG.directDownloadUrl && CONFIG.directDownloadUrl.trim()) {
      return CONFIG.directDownloadUrl.trim();
    }
    if (CONFIG.githubRepo && CONFIG.githubRepo.trim()) {
      const repo = CONFIG.githubRepo.trim().replace(/^\/+|\/+$/g, "");
      const asset = encodeURIComponent(CONFIG.releaseAssetName || "MagicTaskbarVillage_Public_Portable.zip");
      return `https://github.com/${repo}/releases/latest/download/${asset}`;
    }
    return "";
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

    const footerCopy = document.getElementById("footer-copy");
    if (footerCopy) {
      const year = new Date().getFullYear();
      const author = CONFIG.authorName || "Magic Taskbar Village";
      footerCopy.textContent = `© ${year} ${author} · Windows Desktop Companion`;
    }

    const issuesLink = document.getElementById("footer-issues-link");
    if (issuesLink && CONFIG.githubRepo && CONFIG.githubRepo.trim()) {
      const repo = CONFIG.githubRepo.trim().replace(/^\/+|\/+$/g, "");
      issuesLink.href = `https://github.com/${repo}/issues`;
      issuesLink.hidden = false;
    }

    // Optional live GitHub Releases tag + download count lookup
    if (CONFIG.githubRepo && CONFIG.githubRepo.trim()) {
      const repo = CONFIG.githubRepo.trim().replace(/^\/+|\/+$/g, "");
      fetch(`https://api.github.com/repos/${repo}/releases/latest`, {
        headers: { Accept: "application/vnd.github+json" }
      })
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (!data) return;
          if (data.tag_name) liveVersion = data.tag_name;
          if (Array.isArray(data.assets)) {
            const total = data.assets.reduce((acc, a) => acc + (a.download_count || 0), 0);
            if (total > 0) liveDownloads = total;
          }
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
    { key: "tiktokRu", labelRu: "TikTok (RU)", labelEn: "TikTok (RU)", color: "#4ef2c4" },
    { key: "tiktokEn", labelRu: "TikTok (EN)", labelEn: "TikTok (EN)", color: "#ff6b9d" },
    { key: "boosty", labelRu: "Поддержать на Boosty", labelEn: "Support on Boosty", color: "#f15f2c" },
    { key: "reddit", labelRu: "Reddit", labelEn: "Reddit", color: "#ff6b35" },
    { key: "vk", labelRu: "VK", labelEn: "VK", color: "#4c9aff" }
  ];

  const renderSocialLinks = () => {
    const section = document.getElementById("community");
    const grid = document.getElementById("social-grid");
    const navItem = document.getElementById("nav-community-item");
    if (!section || !grid) return;

    const active = [];
    for (const def of SOCIAL_DEFS) {
      const url = LINKS[def.key] && LINKS[def.key].trim();
      if (url) {
        active.push({
          url,
          label: currentLang === "ru" ? def.labelRu : def.labelEn,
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
