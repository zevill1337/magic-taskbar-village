<p align="center">
  <img src="assets/img/banner.png" alt="Magic Taskbar Village" width="100%">
</p>

<h1 align="center">Magic Taskbar Village</h1>

<p align="center">
  A small pixel winter village that lives on your Windows, macOS, and Linux desktop and open windows.
</p>

<p align="center">
  <a href="https://zevill1337.github.io/magic-taskbar-village/">Website (EN)</a> ·
  <a href="https://zevill1337.github.io/magic-taskbar-village/?lang=ru">Website (RU)</a> ·
  <a href="https://github.com/zevill1337/magic-taskbar-village/releases/latest/download/MagicTaskbarVillage-Windows-x64.zip">Windows</a> ·
  <a href="https://github.com/zevill1337/magic-taskbar-village/releases/latest/download/MagicTaskbarVillage-macOS-AppleSilicon.zip">macOS (Apple Silicon)</a> ·
  <a href="https://github.com/zevill1337/magic-taskbar-village/releases/latest/download/MagicTaskbarVillage-macOS-Intel.zip">macOS (Intel)</a> ·
  <a href="https://github.com/zevill1337/magic-taskbar-village/releases/latest/download/MagicTaskbarVillage-Linux-x64.tar.gz">Linux (x64)</a> ·
  <a href="https://github.com/zevill1337/magic-taskbar-village/releases/latest/download/MagicTaskbarVillage-Linux-arm64.tar.gz">Linux (ARM64)</a> ·
  <a href="https://github.com/zevill1337/magic-taskbar-village/issues">Bugs &amp; Ideas</a>
</p>

## About

I made this app through vibe-coding with Antigravity just for myself, with no real plans to release it. Friends and people around me saw it on my screen and asked for a copy, so I put it online for anyone who wants it.

## What it does

Snow falls onto your taskbar, macOS Dock, and open windows while a little villager comes out of his cabin to shovel it away. Every now and then something odd shows up, like penguins or a UFO, along with other events I would rather leave as surprises. Anything you see gets saved in the Event Album.

All builds are self-contained and portable, with no installer, no account, and offline support. It pauses automatically during fullscreen games or videos, and both English and Russian are built in. An optional built-in update check reads one static `version.json` file on GitHub Pages with no telemetry, downloads only when you click Update, and can be switched off in the tray or menu bar.

## Controls

- Drag the villager to move him onto any open window or back down to the taskbar or Dock.
- Double-click the villager to make him build a snowman.
- Click or right-click the cabin to knock on the door or interact with whoever lives inside.
- Shake an open window to knock snow off its roof, or minimize a window while the villager is standing on it.
- Open the icon in your system tray or macOS Menu Bar near the clock for the Event Album, world scale, language, sound, snowfall settings, and autostart.

## Windows

Because this is a personal project without a paid code-signing certificate, Windows SmartScreen will probably warn you on the first run.

1. Unzip `MagicTaskbarVillage-Windows-x64.zip`.
2. Run `MagicTaskbarVillage.exe`.
3. Click "More info", then "Run anyway".

## macOS (Apple Silicon & Intel)

Requires macOS 12 or newer. Choose `MagicTaskbarVillage-macOS-AppleSilicon.zip` for M1/M2/M3/M4 Macs, or `MagicTaskbarVillage-macOS-Intel.zip` for Intel Macs.

1. Unzip the archive.
2. Open `First_Launch_macOS.command` next to the app (if double-click is blocked by Gatekeeper, right-click it and choose **Open**). It clears the quarantine flag and launches the village.
   Terminal alternative:
   ```bash
   xattr -cr "Magic Taskbar Village.app" && open "Magic Taskbar Village.app"
   ```
3. The icon appears in the top-right Menu Bar without taking up space in the Dock. Snow settles on open windows without asking for Screen Recording permission.
4. Move `Magic Taskbar Village.app` into **Applications** if you want to keep it around and enable Launch at Login.

## Linux (x64 & ARM64)

1. Extract the archive and launch `./run.sh`:
   ```bash
   tar -xzf MagicTaskbarVillage-Linux-x64.tar.gz
   cd MagicTaskbarVillage-Linux-x64
   ./run.sh
   ```
   *(Use `MagicTaskbarVillage-Linux-arm64.tar.gz` for Raspberry Pi or ARM64 laptops.)*
2. **X11** (Mint, XFCE, KDE X11, Ubuntu X11): full support, including snow on open windows and mouse snow interaction.
3. **Wayland** (GNOME, KDE 6 Wayland, Hyprland): runs via XWayland with snow and all events along the bottom edge of the screen. On vanilla GNOME, right-click the cabin directly if system tray icons are hidden.

## Links

- [itch.io](https://zevill1337.itch.io/magic-taskbar-village)
- [YouTube](https://www.youtube.com/channel/UCUExL3EDgrlsbg90raruAkw)
- [TikTok](https://www.tiktok.com/@m.taskbar.village)
- [Support on DonationAlerts](https://www.donationalerts.com/r/magictaskbarvillage)

Found a bug or have an idea for a new event? Open a thread in [Issues](https://github.com/zevill1337/magic-taskbar-village/issues).
