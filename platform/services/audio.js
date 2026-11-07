/* Audio service. Levels call speak(text); the service picks a recorded clip when one exists, otherwise the device voice.
   CP will plug its clip index (voicekey + packs) in as `clipFor`. Nothing else in the app should call speechSynthesis.
   Options: { clipFor(text) -> Promise<function play()>|null, speech: SpeechSynthesis-like, lang: 'fr-FR' } */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else { root.KN = root.KN || {}; root.KN.audio = factory(); }
})(typeof self !== 'undefined' ? self : this, function () {
  function createAudio(o) {
    o = o || {}; var speech = o.speech || (typeof speechSynthesis !== 'undefined' ? speechSynthesis : null);
    var Utter = o.Utterance || (typeof SpeechSynthesisUtterance !== 'undefined' ? SpeechSynthesisUtterance : null);
    var stopClip = null;
    return {
      available: function () { return !!(o.clipFor || (speech && Utter)); },
      speak: async function (text, opt) {
        opt = opt || {}; this.stop();
        if (o.clipFor) { var clip = await o.clipFor(text); if (clip) { stopClip = clip.stop || null; await clip.play(opt.rate); return 'clip'; } }
        if (!speech || !Utter) return 'none';
        return new Promise(function (res) {
          var u = new Utter(text); u.lang = opt.lang || o.lang || 'fr-FR'; u.rate = opt.rate || 0.85;
          u.onend = u.onerror = function () { res('device'); }; speech.speak(u);
        });
      },
      stop: function () { try { if (stopClip) stopClip(); if (speech) speech.cancel(); } catch (e) {} stopClip = null; }
    };
  }
  return { createAudio: createAudio };
});
