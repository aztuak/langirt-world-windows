# Langırt World

![Langırt World — 3D foosball](docs/0.webp)

**[Play in your browser](https://langirt-world.onrender.com) · [Download for Windows](https://aztuak.itch.io/langirt-world) · [Report a bug](https://github.com/aztuak/langirt-world-windows/issues/new/choose)**

[![Windows build](https://github.com/aztuak/langirt-world-windows/actions/workflows/windows.yml/badge.svg)](https://github.com/aztuak/langirt-world-windows/actions/workflows/windows.yml) [![License MIT](https://img.shields.io/badge/license-MIT-b9fc54)](LICENSE)

Free 3D foosball by **tuluga**. First to five wins. Take on the computer, share a keyboard or meet a friend online. The current public game uses a Turkish interface.

| Night stadium | Wood | Neon |
|:---:|:---:|:---:|
| ![Stadium table](docs/1.webp) | ![Wood table](docs/2.webp) | ![Neon table](docs/3.webp) |

## Hızlı başlangıç

**[Tarayıcıda oyna](https://langirt-world.onrender.com)** veya [Windows ZIP paketini indir](https://aztuak.itch.io/langirt-world). ZIP’in tamamını bir klasöre çıkarıp **LangirtWorld.exe** dosyasını aç. Tek kişilik ve aynı klavyede iki kişilik maçlar çevrimdışı çalışır.

- **Arkadaşınla oyna** — Ağ maçı → Özel oda aç. Altı haneli kodu arkadaşına gönder. Arkadaşın Ağ maçı → Odaya katıl seçeneğini kullansın. Sunucunun ilk açılışı biraz sürebilir.
- **Kariyer** — Beş maçta 12 puan topla veya art arda üç maç kazanarak kupayı al.
- **Geri bildirim** — [Türkçe veya İngilizce hata bildir](https://github.com/aztuak/langirt-world-windows/issues/new/choose). Lütfen kişisel bilgilerini ve oda kodlarını paylaşma.

## Play on Windows

Extract the **entire ZIP** and launch **LangirtWorld.exe**. Requires Windows x64 and [Microsoft Edge WebView2 Runtime](https://developer.microsoft.com/microsoft-edge/webview2/). Local play works offline. To invite a friend, open **Ağ maçı → Özel oda aç** and share the six-digit code privately. Your friend enters it under **Ağ maçı → Odaya katıl**.

| Action | Player 1 | Player 2 |
|---|---|---|
| Move | W / S | ↑ / ↓ |
| Shoot | Space | Enter |

**F11** toggles fullscreen. **Esc** pauses a local match or leaves an online match.

## Road to 1.0

Planned priorities are English menus, clearer match feedback and testing keyboard controls. The itch.io download is the current development build. [See build results](https://github.com/aztuak/langirt-world-windows/actions) or [suggest a change](https://github.com/aztuak/langirt-world-windows/issues/new).


## Build from source
Use Windows x64 with .NET Framework 4.8, Python 3.10+ on PATH and PowerShell. From the repository root run:

    .\Build-Windows.ps1

The script downloads a pinned Microsoft WebView2 SDK from NuGet and checks SHA-256 before extracting it. It assembles the game, embeds it in the executable, and creates the bin folder. Run bin/LangirtWorld.exe with Microsoft Edge WebView2 Runtime installed. Keep the DLLs and notices beside the executable. The --test option opens a local match and closes with exit code zero on success.

Remove the portable build by closing the game and deleting its extracted folder. Progress remains in %LOCALAPPDATA%\LangirtWorld\Profile until you delete the profile.

## Code signing policy
Current builds are unsigned. No sponsorship or certificate has been granted. The maintainer [aztuak](https://github.com/aztuak) reviews changes and approves releases. Only the first-party LangirtWorld.exe built from this repository is a signing candidate. Do not sign third-party libraries. Review external contributions before merging.

## Privacy
Offline games run locally. Preferences, club name and progress are stored on the device. Choosing online play connects to langirt-world.onrender.com. The host receives connection information including IP address. The match server processes room codes, movement and shot inputs in memory to pair players and synchronize the match. Hosting logs may be retained by [Render](https://render.com/privacy). The desktop app uses [Microsoft WebView2](https://privacy.microsoft.com/privacystatement). Avoid online matches to play offline.

## License
First-party files are MIT licensed. Three.js r160 is bundled under its own MIT license in package/LICENSE. Microsoft WebView2 components are obtained separately during the build and retain their own license and notices. This repository covers the Windows client. It contains no production credentials.

