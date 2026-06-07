// ==============================
// LAUTLESE MODULE
// lautlese.js — ElevenLabs TTS (primär) + Browser Web Speech API (Fallback)
// ==============================

(function () {

  // ---- KONFIGURATION ----
  // ElevenLabs direkt vom Browser — kein Server nötig.
  // Da die Seite privat ist (nur für Elias), ist das in Ordnung.
  var ELEVENLABS_API_KEY = 'sk_94524280d5fa7b9d1ed29e89b19efbe08474729b06cefc47';
  var ELEVENLABS_VOICE_ID = 'XB0fDUnXU5powFXDhCwa'; // Charlotte
  var ELEVENLABS_MODEL = 'eleven_multilingual_v2';
  var NETLIFY_TTS = ''; // nicht mehr verwendet

  // ---- STATE ----
  var isReading       = false;
  var isPaused        = false;
  var sentenceEls     = [];
  var currentIdx      = 0;
  var audioQueue      = [];   // Array of { text, sentenceIdx }
  var currentAudio    = null; // HTMLAudioElement
  var useElevenLabs   = false; // wird beim ersten Aufruf geprüft
  var serverChecked   = false;

  // ---- Browser TTS Fallback ----
  var synth         = window.speechSynthesis;
  var selectedVoice = null;
  var voicesLoaded  = false;

  function pickVoice(voices) {
    var de = voices.filter(function (v) { return v.lang && v.lang.startsWith('de'); });
    if (!de.length) return null;
    var anna = de.find(function (v) { return v.name === 'Anna'; });
    if (anna) return anna;
    var annaFuzzy = de.find(function (v) { return v.name.toLowerCase().includes('anna'); });
    if (annaFuzzy) return annaFuzzy;
    var deDE = de.filter(function (v) { return v.lang === 'de-DE'; });
    return deDE.length ? deDE[0] : de[0];
  }

  function loadVoices(cb) {
    var voices = synth ? synth.getVoices() : [];
    if (voices.length) { selectedVoice = pickVoice(voices); voicesLoaded = true; if (cb) cb(); return; }
    if (synth) synth.onvoiceschanged = function () {
      voices = synth.getVoices();
      selectedVoice = pickVoice(voices);
      voicesLoaded = true;
      if (cb) cb();
    };
  }

  // ---- ElevenLabs Check ----
  function checkServer(cb) {
    if (serverChecked) { cb(useElevenLabs); return; }
    // API Key vorhanden?
    useElevenLabs = (ELEVENLABS_API_KEY && ELEVENLABS_API_KEY !== 'DEIN_API_KEY_HIER');
    serverChecked = true;
    updateVoiceInfo();
    cb(useElevenLabs);
  }

  // ---- Text → Sentence Spans ----
  function renderSentences(text) {
    var box = document.getElementById('lese-text-box');
    if (!box) return;
    var paragraphs = text.split(/\n+/);
    var html = '';
    var idx = 0;
    sentenceEls = [];
    paragraphs.forEach(function (para, pi) {
      if (!para.trim()) return;
      // Split on sentence-ending punctuation
      var parts = [];
      var re = /[^.!?]*[.!?]+/g;
      var match;
      var last = 0;
      while ((match = re.exec(para)) !== null) {
        parts.push(match[0].trim());
        last = re.lastIndex;
      }
      if (last < para.length) {
        var tail = para.slice(last).trim();
        if (tail) parts.push(tail);
      }
      if (!parts.length) parts = [para];

      parts.forEach(function (sentence) {
        var s = sentence.trim();
        if (!s) return;
        html += '<span class="lese-sentence" data-sidx="' + idx + '">' + escHtml(s) + ' </span>';
        sentenceEls.push(s);
        idx++;
      });
      if (pi < paragraphs.length - 1) html += '\n';
    });
    box.innerHTML = html;
  }

  function escHtml(str) {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function highlightSentence(idx) {
    document.querySelectorAll('.lese-sentence').forEach(function (el) { el.classList.remove('reading-active'); });
    var el = document.querySelector('.lese-sentence[data-sidx="' + idx + '"]');
    if (el) { el.classList.add('reading-active'); el.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
  }

  function clearHighlight() {
    document.querySelectorAll('.lese-sentence').forEach(function (el) { el.classList.remove('reading-active'); });
  }

  // ---- UI State ----
  function setUIState(state) {
    var playBtn   = document.getElementById('lautlese-play-btn');
    var stopBtn   = document.getElementById('lautlese-stop-btn');
    var playIcon  = document.getElementById('lautlese-play-icon');
    var pauseIcon = document.getElementById('lautlese-pause-icon');
    var label     = document.getElementById('lautlese-btn-label');
    if (!playBtn) return;
    if (state === 'idle') {
      playBtn.classList.remove('paused');
      playIcon.style.display = ''; pauseIcon.style.display = 'none';
      label.textContent = 'Vorlesen';
      if (stopBtn) stopBtn.style.display = 'none';
    } else if (state === 'playing') {
      playBtn.classList.remove('paused');
      playIcon.style.display = 'none'; pauseIcon.style.display = '';
      label.textContent = 'Pause';
      if (stopBtn) stopBtn.style.display = 'inline-flex';
    } else if (state === 'paused') {
      playBtn.classList.add('paused');
      playIcon.style.display = ''; pauseIcon.style.display = 'none';
      label.textContent = 'Weiter';
      if (stopBtn) stopBtn.style.display = 'inline-flex';
    }
  }

  function updateVoiceInfo() {
    var el = document.getElementById('lautlese-voice-info');
    if (!el) return;
    if (!serverChecked) { el.textContent = '🔊 Stimme wird geprüft…'; return; }
    if (useElevenLabs)  { el.textContent = '🔊 ElevenLabs · Charlotte'; return; }
    if (selectedVoice)  { el.textContent = '🔊 ' + selectedVoice.name + ' (Fallback)'; return; }
    el.textContent = '🔊 Browser-Stimme (Fallback)';
  }

  // ============================================================
  // ELEVENLABS PLAYBACK — iOS-kompatibel mit AudioContext
  // Spielt Sätze nacheinander über einen gemeinsamen AudioContext ab
  // ============================================================

  var audioCtx = null;
  var audioBufferQueue = [];
  var isPlayingQueue = false;

  function getAudioContext() {
    if (!audioCtx || audioCtx.state === 'closed') {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') audioCtx.resume();
    return audioCtx;
  }

  function fetchAudioBuffer(text, cb) {
    fetch('https://api.elevenlabs.io/v1/text-to-speech/' + ELEVENLABS_VOICE_ID, {
      method: 'POST',
      headers: {
        'xi-api-key':   ELEVENLABS_API_KEY,
        'Content-Type': 'application/json',
        'Accept':       'audio/mpeg'
      },
      body: JSON.stringify({
        text: text,
        model_id: ELEVENLABS_MODEL,
        voice_settings: { stability: 0.60, similarity_boost: 0.80, style: 0.20, use_speaker_boost: true, speed: 0.90 }
      })
    })
    .then(function(res) {
      if (!res.ok) { cb(null); return; }
      return res.arrayBuffer();
    })
    .then(function(arrayBuf) {
      if (!arrayBuf) { cb(null); return; }
      getAudioContext().decodeAudioData(arrayBuf, function(decoded) {
        cb(decoded);
      }, function() { cb(null); });
    })
    .catch(function() { cb(null); });
  }

  function speakElevenLabs(startIdx) {
    isReading = true;
    isPaused  = false;
    setUIState('playing');
    audioBufferQueue = [];
    isPlayingQueue = false;

    var sentences = sentenceEls.slice(startIdx);
    var loaded = new Array(sentences.length).fill(null);
    var loadedCount = 0;
    var playIdx = 0;

    highlightSentence(startIdx);
    currentIdx = startIdx;

    // Aktiviere AudioContext sofort (muss im User-Gesture-Kontext sein)
    var ctx = getAudioContext();

    function playBufferAt(i) {
      if (!isReading || i >= sentences.length) {
        isReading = false; isPaused = false;
        setUIState('idle'); clearHighlight();
        return;
      }
      var buf = loaded[i];
      if (!buf) {
        // Noch nicht geladen — kurz warten
        setTimeout(function() { playBufferAt(i); }, 200);
        return;
      }
      currentIdx = startIdx + i;
      highlightSentence(currentIdx);
      var source = ctx.createBufferSource();
      source.buffer = buf;
      source.connect(ctx.destination);
      source.onended = function() {
        if (isReading) playBufferAt(i + 1);
      };
      source.start(0);
    }

    // Alle Sätze parallel laden
    sentences.forEach(function(text, i) {
      fetchAudioBuffer(text, function(buf) {
        loaded[i] = buf;
        loadedCount++;
        // Starte Wiedergabe sobald der erste Satz geladen ist
        if (loadedCount === 1 && i === 0) {
          playBufferAt(0);
        }
        // Fallback: wenn erster Satz fehlt aber zweiter da ist
        if (!isPlayingQueue && loadedCount >= 1) {
          isPlayingQueue = true;
          playBufferAt(0);
        }
      });
    });

    // Fallback nach 15s wenn gar nichts geladen hat
    setTimeout(function() {
      if (!isPlayingQueue && isReading) {
        console.warn('[Lautlese] Timeout — Fallback auf Browser-TTS');
        useElevenLabs = false;
        updateVoiceInfo();
        speakBrowserFromIdx(startIdx);
      }
    }, 15000);
  }

  // ============================================================
  // BROWSER TTS FALLBACK PLAYBACK
  // ============================================================

  function speakBrowserFromIdx(startIdx) {
    if (!synth) { isReading = false; setUIState('idle'); return; }
    synth.cancel();
    isReading = true; isPaused = false;
    setUIState('playing');

    function speakNext(idx) {
      if (!isReading || idx >= sentenceEls.length) {
        isReading = false; isPaused = false;
        setUIState('idle'); clearHighlight(); return;
      }
      var utt = new SpeechSynthesisUtterance(sentenceEls[idx]);
      utt.lang = 'de-DE'; utt.rate = 0.92; utt.pitch = 1.05;
      if (selectedVoice) utt.voice = selectedVoice;
      utt.onstart = function () { currentIdx = idx; highlightSentence(idx); };
      utt.onend   = function () { if (!isPaused && isReading) speakNext(idx + 1); };
      utt.onerror = function (e) { if (e.error !== 'interrupted' && e.error !== 'canceled' && isReading) speakNext(idx + 1); };
      synth.speak(utt);
    }
    speakNext(startIdx);
  }

  // ============================================================
  // PUBLIC API
  // ============================================================

  window.lautleseToggle = function () {
    checkServer(function (eleven) {
      if (!isReading && !isPaused) {
        // Start
        currentIdx = 0;
        if (eleven) speakElevenLabs(0);
        else         speakBrowserFromIdx(0);
        return;
      }
      if (isReading && !isPaused) {
        // Pause
        isPaused = true; isReading = false;
        if (currentAudio) { currentAudio.pause(); }
        else if (synth)   { synth.cancel(); }
        clearHighlight(); setUIState('paused');
        return;
      }
      if (isPaused) {
        // Resume from current position
        if (eleven || useElevenLabs) speakElevenLabs(currentIdx);
        else                          speakBrowserFromIdx(currentIdx);
      }
    });
  };

  window.lautleseStop = function () {
    isReading = false; isPaused = false; currentIdx = 0;
    isPlayingQueue = false;
    if (currentAudio) { currentAudio.pause(); currentAudio = null; }
    if (audioCtx) { try { audioCtx.close(); } catch(e){} audioCtx = null; }
    if (synth) synth.cancel();
    clearHighlight(); setUIState('idle');
  };

  window.lautleseLoadText = function (text) {
    window.lautleseStop();
    serverChecked = false; // re-check on next play
    renderSentences(text);
    // Kick off server check immediately so voice-info updates
    checkServer(function () { updateVoiceInfo(); });
  };

  window.lautleseOnLeave = function () {
    window.lautleseStop();
  };

  // ---- Init ----
  document.addEventListener('DOMContentLoaded', function () {
    loadVoices(function () { updateVoiceInfo(); });
    updateVoiceInfo();
  });

})();
