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
  releaseAssetName: "MagicTaskbarVillage-Windows-x64.zip",
  fallbackVersion: "v1.2.0",
  fileSizeMB: "38.0",

  // macOS сборки (Apple Silicon и Intel) в GitHub Releases
  macosArm64AssetName: "MagicTaskbarVillage-macOS-AppleSilicon.zip",
  macosArm64SizeMB: "40.7",
  macosX64AssetName: "MagicTaskbarVillage-macOS-Intel.zip",
  macosX64SizeMB: "42.3",

  // Linux сборки (x64 и arm64) в GitHub Releases
  linuxX64AssetName: "MagicTaskbarVillage-Linux-x64.tar.gz",
  linuxX64SizeMB: "38.9",
  linuxArm64AssetName: "MagicTaskbarVillage-Linux-arm64.tar.gz",
  linuxArm64SizeMB: "37.1",

  // Прямая альтернативная ссылка на скачивание (если захочешь указать зеркало вручную; иначе берётся из githubRepo)
  directDownloadUrl: "",

  // Имя автора / мини-студии в подвале сайта
  authorName: "zevill1337",

  // Ссылки на площадки и соцсети — оставь "" пока аккаунт не создан
  links: {
    itch: "https://zevill1337.itch.io/magic-taskbar-village",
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
