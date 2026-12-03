/**
 * Magic Taskbar Village — Site Configuration
 *
 * Как добавлять ссылки позже:
 * 1. Просто вставь URL в нужное поле (вместо "").
 * 2. Пустые поля ("") автоматически скрываются на сайте — никаких битых кнопок!
 * 3. Сохрани файл и запушь изменения на GitHub.
 */
window.SITE_CONFIG = {
  // Формат: "username/repo-name" (например, "zevill1337/magic-taskbar-village").
  // Когда указано, кнопка «Скачать» автоматически ведёт на последний GitHub Release.
  githubRepo: "zevill1337/magic-taskbar-village",

  // Имя архива в GitHub Releases и текущая версия (обновится автоматически с GitHub API, если указан githubRepo)
  releaseAssetName: "MagicTaskbarVillage_Public_Portable.zip",
  fallbackVersion: "v1.0.0",
  fileSizeMB: "63.2",

  // Прямая альтернативная ссылка на скачивание (если захочешь указать зеркало вручную; иначе берётся из githubRepo)
  directDownloadUrl: "",

  // Имя автора / мини-студии в подвале сайта
  authorName: "zevill1337",

  // Ссылки на площадки и соцсети — оставь "" пока аккаунт не создан
  links: {
    itch: "",         // Например: "https://yourname.itch.io/magic-taskbar-village"
    telegram: "",     // Например: "https://t.me/magictaskbarvillage"
    youtube: "https://www.youtube.com/channel/UCUExL3EDgrlsbg90raruAkw",
    tiktokEn: "https://www.tiktok.com/@m.taskbar.village",
    tiktokRu: "",     // Например: "https://www.tiktok.com/@..."
    donationAlerts: "https://www.donationalerts.com/r/magictaskbarvillage",
    boosty: "",       // Например: "https://boosty.to/..."
    reddit: "",       // Например: "https://www.reddit.com/user/..."
    vk: "",           // Например: "https://vk.com/..."
  }
};
