# ShowEmote Local

<p>
<img src="https://img.shields.io/github/stars/mjp509/showemote-local?style=for-the-badge&label=stars&color=f47ee4&labelColor=1d181d&logo=github" alt="stars">
<img src="https://img.shields.io/github/forks/mjp509/showemote-local?style=for-the-badge&label=forks&color=f47ee4&labelColor=1d181d&logo=github" alt="forks">
<img src="https://img.shields.io/github/last-commit/mjp509/showemote-local?style=for-the-badge&label=last%20commit&color=f47ee4&labelColor=1d181d" alt="last commit">
<img src="https://img.shields.io/github/languages/code-size/mjp509/showemote-local?style=for-the-badge&label=code%20size&color=f47ee4&labelColor=1d181d" alt="code size">
<img src="https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fmjp509%2Fmjp509%2Fmain%2Fprofile%2Fbadges%2Fshowemote-local-views.json&style=for-the-badge&cacheSeconds=3600" alt="views">
<img src="https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fmjp509%2Fmjp509%2Fmain%2Fprofile%2Fbadges%2Fshowemote-local-clones.json&style=for-the-badge&cacheSeconds=3600" alt="clones">
</p>
<p>
<img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
<img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
<img src="https://img.shields.io/badge/CSS-663399?style=for-the-badge&logo=css&logoColor=white" alt="CSS">
<img src="https://img.shields.io/badge/PowerShell-5391FE?style=for-the-badge" alt="PowerShell">
<img src="https://img.shields.io/badge/Twitch%20chat-9146FF?style=for-the-badge&logo=twitch&logoColor=white" alt="Twitch chat">
<img src="https://img.shields.io/badge/OBS%20Studio-302E31?style=for-the-badge&logo=obsstudio&logoColor=white" alt="OBS Studio">
</p>

A Twitch chat overlay for OBS: viewers type `!show <name>` and an image, GIF, video, or sound from **your own folder** pops up on stream. Inspired by [showemote-overlay](https://github.com/EwYouStinky/showemote-overlay).

No web server, no .exe, no accounts — just files. The only network connection is an anonymous, read-only connection to Twitch chat.

![Four viewers use !show and !cats, and each image pops up at a random spot on stream](screenshot.png)

## Setup

1. Put your files in `media/` — subfolders (and subfolders of subfolders) are fine.
2. Double-click `update-media-list.bat` (or leave `watch-media-folder.bat` running so new files are picked up automatically).
3. Double-click `edit-settings.bat` (or right-click `config.js` → **Edit**) and set `channel` to your Twitch channel name. Don't double-click `config.js` itself: Windows tries to *run* `.js` files instead of opening them.
4. In OBS: add a **Browser** source → tick **Local file** → pick `overlay.html`. Size it to your canvas (e.g. 1920×1080).

## Chat usage

| Command | Result |
|---|---|
| `!show cat` | shows a file named `cat.*` from any folder |
| `!show memes/cat` | exact path (use when two files share a name) |
| `!show memes` | random file from the `memes` folder and its subfolders |
| `!show` | random file from everything (toggle with `randomWhenEmpty`) |
| `!cats` | random file from the `cats` folder: make your own under `folderCommands` in `config.js` |

Supported: png, gif, jpg, jpeg, webp, avif, apng, svg, bmp, mp4, webm, mov, m4v, mp3, wav, ogg, m4a.

## Settings

All in `config.js`: display time, max video length, volume, size, center/random position, queue size, global and per-user cooldowns, and a `debug` log box.

To restrict who can use the command, edit `canUse(user)` in `overlay.html`.

## Credits

Inspired by Stinky's [showemote-overlay](https://github.com/EwYouStinky/showemote-overlay) ([@EwYouStinky](https://github.com/EwYouStinky)). This version swaps online emotes for your own local files and folders.
