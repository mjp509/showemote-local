// ===== ShowEmote Local – settings =====
// To edit: right-click this file > "Edit" or "Open with > Notepad"
// (or double-click edit-settings.bat). Save, then refresh the OBS browser source.
var SETTINGS = {
  channel: "yourchannel",     // your Twitch channel name (lowercase)
  command: "!show",           // chat command

  // Extra commands that each show a random file from one folder inside "media".
  // Add as many as you like: "!command": "folder name" (subfolders: "memes/dogs").
  folderCommands: {
    "!cats": "cats",
    "!memes": "memes"
  },

  duration: 5000,             // how long images stay on screen (ms)
  maxVideoDuration: 30000,    // videos/audio stop after this even if longer (ms)
  volume: 0.5,                // 0.0 - 1.0 for videos and audio

  position: "center",         // "center" or "random"
  maxWidth: "60vw",           // largest size an image/video may be
  maxHeight: "60vh",

  maxOnScreen: 5,             // how many can show at once (rest wait in a queue)
  maxQueue: 10,               // extra requests beyond this are dropped

  globalCooldown: 0,          // ms between any two !show uses
  userCooldown: 10000,        // ms between uses by the same person
  modsBypassCooldown: true,   // mods/broadcaster ignore cooldowns

  randomWhenEmpty: true,      // plain "!show" with no name shows a random file
  refreshListEvery: 10000,    // re-read media-list.js every N ms (0 = never)

  debug: false                // true = show a log box on the overlay (keep this the last line, no comma)
};

// ----- leave this part alone -----
// Double-clicking a .js file on Windows runs it instead of opening it, so explain that.
if (typeof window !== "undefined") {
  window.SHOWEMOTE_CONFIG = SETTINGS;
} else if (typeof WScript !== "undefined") {
  WScript.Echo("This is the ShowEmote settings file - it isn't meant to be run.\n\n" +
    "To change settings: right-click config.js > Edit (or Open with > Notepad),\n" +
    "or double-click edit-settings.bat.");
}
