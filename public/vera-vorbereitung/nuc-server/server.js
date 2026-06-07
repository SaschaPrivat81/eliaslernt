// ============================================================
// VERA Vorbereitung — ElevenLabs TTS Proxy Server
// Läuft auf dem NUC (Windows), leitet TTS-Anfragen an
// ElevenLabs weiter und cached die Ergebnisse lokal.
//
// Start: node server.js
// ============================================================

const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

// ---- KONFIGURATION ----
// Trage hier deinen ElevenLabs API-Key und die Voice-ID ein
// (Anleitung: siehe README / PDF)
const CONFIG = {
  ELEVENLABS_API_KEY: process.env.ELEVENLABS_API_KEY || 'DEIN_API_KEY_HIER',
  VOICE_ID:          process.env.VOICE_ID          || 'XB0fDUnXU5powFXDhCwa', // "Charlotte" (DE, freundlich)
  MODEL_ID:          'eleven_multilingual_v2',
  PORT:              3456,
  CACHE_DIR:         path.join(__dirname, 'tts-cache'),
};

// Voice-Einstellungen (für natürliches, langsames Vorlesen für Kinder)
const VOICE_SETTINGS = {
  stability:         0.60,   // Konsistenz der Stimme
  similarity_boost:  0.80,   // Nähe zur Originalstimme
  style:             0.20,   // Etwas Ausdrucksstärke
  use_speaker_boost: true,
  speed:             0.90,   // Etwas langsamer — gut für Kinder
};

// ---- CACHE ----
if (!fs.existsSync(CONFIG.CACHE_DIR)) {
  fs.mkdirSync(CONFIG.CACHE_DIR, { recursive: true });
  console.log('Cache-Ordner erstellt:', CONFIG.CACHE_DIR);
}

function getCacheKey(text, voiceId) {
  return crypto.createHash('md5').update(voiceId + '::' + text).digest('hex');
}

function getCachePath(key) {
  return path.join(CONFIG.CACHE_DIR, key + '.mp3');
}

function isCached(key) {
  return fs.existsSync(getCachePath(key));
}

function readCache(key) {
  return fs.readFileSync(getCachePath(key));
}

function writeCache(key, data) {
  fs.writeFileSync(getCachePath(key), data);
}

// ---- ELEVENLABS API CALL ----
function fetchTTS(text, voiceId, modelId, callback) {
  const body = JSON.stringify({
    text: text,
    model_id: modelId,
    voice_settings: VOICE_SETTINGS,
  });

  const options = {
    hostname: 'api.elevenlabs.io',
    port: 443,
    path: `/v1/text-to-speech/${voiceId}`,
    method: 'POST',
    headers: {
      'xi-api-key':     CONFIG.ELEVENLABS_API_KEY,
      'Content-Type':   'application/json',
      'Accept':         'audio/mpeg',
      'Content-Length': Buffer.byteLength(body),
    },
  };

  const req = https.request(options, function(res) {
    if (res.statusCode !== 200) {
      let errBody = '';
      res.on('data', function(d) { errBody += d; });
      res.on('end', function() {
        callback(new Error('ElevenLabs API Fehler ' + res.statusCode + ': ' + errBody));
      });
      return;
    }

    const chunks = [];
    res.on('data', function(chunk) { chunks.push(chunk); });
    res.on('end', function() {
      callback(null, Buffer.concat(chunks));
    });
  });

  req.on('error', function(e) { callback(e); });
  req.write(body);
  req.end();
}

// ---- HTTP SERVER ----
const server = http.createServer(function(req, res) {

  // CORS — erlaubt Zugriff von der Webseite (auch lokal)
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  // GET /health — Statuscheck (damit die Webseite weiß ob der Server läuft)
  if (req.method === 'GET' && req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'ok', version: '1.0' }));
    return;
  }

  // POST /tts — Hauptendpunkt
  if (req.method === 'POST' && req.url === '/tts') {
    let body = '';
    req.on('data', function(chunk) { body += chunk; });
    req.on('end', function() {
      let parsed;
      try { parsed = JSON.parse(body); }
      catch(e) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Ungültiges JSON' }));
        return;
      }

      const text    = (parsed.text    || '').trim();
      const voiceId = parsed.voice_id || CONFIG.VOICE_ID;
      const modelId = parsed.model_id || CONFIG.MODEL_ID;

      if (!text) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Kein Text angegeben' }));
        return;
      }

      if (CONFIG.ELEVENLABS_API_KEY === 'DEIN_API_KEY_HIER') {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'API-Key nicht konfiguriert. Bitte server.js bearbeiten.' }));
        return;
      }

      const cacheKey = getCacheKey(text, voiceId);

      // Cache-Hit?
      if (isCached(cacheKey)) {
        console.log('[Cache] Treffer für:', text.substring(0, 50));
        const audio = readCache(cacheKey);
        res.writeHead(200, {
          'Content-Type':   'audio/mpeg',
          'Content-Length': audio.length,
          'X-Cache':        'HIT',
        });
        res.end(audio);
        return;
      }

      // Cache-Miss → ElevenLabs anfragen
      console.log('[API]   Anfrage für:', text.substring(0, 50));
      fetchTTS(text, voiceId, modelId, function(err, audioBuffer) {
        if (err) {
          console.error('[Fehler]', err.message);
          res.writeHead(502, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: err.message }));
          return;
        }

        writeCache(cacheKey, audioBuffer);
        console.log('[OK]    Audio gespeichert, Größe:', audioBuffer.length, 'bytes');

        res.writeHead(200, {
          'Content-Type':   'audio/mpeg',
          'Content-Length': audioBuffer.length,
          'X-Cache':        'MISS',
        });
        res.end(audioBuffer);
      });
    });
    return;
  }

  // 404 für alles andere
  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: 'Nicht gefunden' }));
});

server.listen(CONFIG.PORT, '0.0.0.0', function() {
  console.log('');
  console.log('✅ VERA TTS-Server läuft auf Port', CONFIG.PORT);
  console.log('');
  if (CONFIG.ELEVENLABS_API_KEY === 'DEIN_API_KEY_HIER') {
    console.log('⚠️  WICHTIG: API-Key noch nicht eingetragen!');
    console.log('   Öffne server.js und trage deinen ElevenLabs API-Key ein.');
  } else {
    console.log('   API-Key:  ✓ konfiguriert');
    console.log('   Voice-ID: ', CONFIG.VOICE_ID);
    console.log('   Modell:   ', CONFIG.MODEL_ID);
  }
  console.log('');
  console.log('   Statuscheck: http://localhost:' + CONFIG.PORT + '/health');
  console.log('');
});

server.on('error', function(e) {
  if (e.code === 'EADDRINUSE') {
    console.error('❌ Port', CONFIG.PORT, 'ist bereits belegt. Bitte einen anderen Port wählen.');
  } else {
    console.error('❌ Server-Fehler:', e.message);
  }
});
