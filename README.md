# ShowEmote Local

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
