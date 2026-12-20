// ===== ShowEmote Local – settings =====
// Edit this file, then refresh the OBS browser source.
window.SHOWEMOTE_CONFIG = {
  channel: "yourchannel",     // your Twitch channel name (lowercase)
  command: "!show",           // chat command

  duration: 5000,             // how long images stay on screen (ms)
  maxVideoDuration: 30000,    // videos/audio stop after this even if longer (ms)
  volume: 0.5,                // 0.0 – 1.0 for videos and audio

  position: "center",         // "center" or "random"
  maxWidth: "60vw",           // largest size an image/video may be
  maxHeight: "60vh",

  maxOnScreen: 1,             // how many can show at once (rest wait in a queue)
  maxQueue: 10,               // extra requests beyond this are dropped

  globalCooldown: 0,          // ms between any two !show uses
  userCooldown: 10000,        // ms between uses by the same person
  modsBypassCooldown: true,   // mods/broadcaster ignore cooldowns

  randomWhenEmpty: true,      // plain "!show" with no name shows a random file
  refreshListEvery: 10000,    // re-read media-list.js every N ms (0 = never)

  debug: false,               // true = show a log box on the overlay
};
