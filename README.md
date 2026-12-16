# Langırt World
Free 3D foosball for Windows x64 by tuluga. Play against the computer, share a keyboard or join an online match. The interface is in Turkish.

[Download the Windows game](https://aztuak.itch.io/langirt-world)

## Play
First to five goals wins. Move with W/S and shoot with Space. The second local player uses the arrow keys and Enter. F11 toggles fullscreen. Escape pauses a local game or leaves an online match.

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
