/**
 * GeniusArtMathEdu (G.A.M.E.) — Warm Acoustic Baby Synthesizer & Smart Bilingual TTS
 * Zero external MP3 dependencies. 100% Procedural Web Audio API + Filtered Marimba BGM + Ducking TTS.
 * Supports UMD (window.GameAudio & module.exports).
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.GameAudio = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function () {
  'use strict';

  var NOTE_FREQS = [261.63, 293.66, 329.63, 349.23, 392.00, 440.00, 493.88, 523.25];

  var BILINGUAL_PHRASES = {
    red_car: { en: 'Red Car!', ko: '빨간 자동차 부릉부릉!' },
    fire_truck: { en: 'Fire Truck!', ko: '용감한 소방차 삐뽀삐뽀!' },
    police_car: { en: 'Police Car!', ko: '출동 경찰차 위잉위잉!' },
    dump_truck: { en: 'Dump Truck!', ko: '힘센 덤프트럭 영차!' },
    rainbow_car: { en: 'Rainbow Car!', ko: '반짝반짝 무지개 자동차!' },
    color_red: { en: 'Red!', ko: '새빨간 물감 팡!' },
    color_yellow: { en: 'Yellow!', ko: '샛노란 물감 팡!' },
    color_blue: { en: 'Blue!', ko: '시원한 파란 물감 팡!' },
    color_orange: { en: 'Orange!', ko: '빨강이랑 노랑이 만나 주황색!' },
    color_green: { en: 'Green!', ko: '노랑이랑 파랑이 만나 초록색!' },
    color_purple: { en: 'Purple!', ko: '빨강이랑 파랑이 만나 보라색!' },
    color_rainbow: { en: 'Rainbow!', ko: '우와~ 무지개 스페셜 부릉이 완성!' },
    count_1: { en: 'One!', ko: '하나! 과일 연료 하나!' },
    count_2: { en: 'Two!', ko: '둘! 과일 연료 둘!' },
    count_3: { en: 'Three!', ko: '셋! 과일 연료 셋!' },
    count_4: { en: 'Four!', ko: '넷! 과일 연료 넷!' },
    count_5: { en: 'Five! Let\'s Go!', ko: '다섯! 풀충전 출발!' },
    shape_circle: { en: 'Circle!', ko: '동그라미 바퀴 착!' },
    shape_triangle: { en: 'Triangle!', ko: '세모 표지판 착!' },
    shape_square: { en: 'Square!', ko: '네모 다리 착!' },
    shape_star: { en: 'Star!', ko: '반짝반짝 별 블록 착!' },
    shape_heart: { en: 'Heart!', ko: '사랑해 하트!' },
    friend_lupa: { en: 'Lupa!', ko: '핑크 루파 꺄르르!' },
    friend_mossi: { en: 'Mossi!', ko: '신나는 강아지 모시 멍멍!' },
    phonics_A: { en: 'A! Apple!', ko: '에이! 아삭아삭 사과!' },
    phonics_B: { en: 'B! Banana!', ko: '비! 달콤한 바나나!' },
    phonics_C: { en: 'C! Car!', ko: '씨! 부릉부릉 자동차!' },
    phonics_D: { en: 'D! Dump Truck!', ko: '디! 힘센 덤프트럭!' },
    phonics_E: { en: 'E! Engine!', ko: '이! 부릉 엔진 출발!' },
    phonics_F: { en: 'F! Fire Truck!', ko: '에프! 출동 소방차!' },
    phonics_G: { en: 'G! Gift!', ko: '쥐! 깜짝 선물상자!' },
    phonics_H: { en: 'H! Horn!', ko: '에이치! 빵빵 경적 나팔!' },
    phonics_I: { en: 'I! Bubble!', ko: '아이! 반짝 비눗방울!' },
    phonics_J: { en: 'J! Jump!', ko: '제이! 폴짝 점프!' },
    phonics_K: { en: 'K! Car Wash!', ko: '케이! 보글보글 세차!' },
    phonics_L: { en: 'L! Lupa!', ko: '엘! 핑크 친구 루파!' },
    phonics_M: { en: 'M! Mossi!', ko: '엠! 민트 강아지 모시!' },
    phonics_N: { en: 'N! Number!', ko: '엔! 하나 둘 셋 숫자!' },
    phonics_O: { en: 'O! Orange!', ko: '오! 상큼한 주황색!' },
    phonics_P: { en: 'P! Police Car!', ko: '피! 삐뽀 경찰차!' },
    phonics_Q: { en: 'Q! Quick!', ko: '큐! 쌩쌩 빠른 레이서!' },
    phonics_R: { en: 'R! Rainbow!', ko: '알! 알록달록 무지개!' },
    phonics_S: { en: 'S! Strawberry!', ko: '에스! 새콤달콤 딸기!' },
    phonics_T: { en: 'T! Trophy!', ko: '티! 반짝 황금 트로피!' },
    phonics_U: { en: 'U! Up!', ko: '유! 높이높이 점프!' },
    phonics_V: { en: 'V! Vroomy!', ko: '브이! 우리의 친구 부릉이!' },
    phonics_W: { en: 'W! Wheel!', ko: '더블유! 데구르르 바퀴!' },
    phonics_X: { en: 'X! Xylophone!', ko: '엑스! 딩동댕 실로폰!' },
    phonics_Y: { en: 'Y! Yellow Duck!', ko: '와이! 꽥꽥 노란 오리!' },
    phonics_Z: { en: 'Z! Zoom!', ko: '지! 슈웅 터보 출발!' },
    sun_hello: { en: 'Sun! Bright Sun!', ko: '반짝반짝 해님 안녕!' },
    cloud_bubbles: { en: 'Cloud! Pop Bubbles!', ko: '몽글몽글 구름 비눗방울!' },
    traffic_go: { en: 'Green Light! Go!', ko: '초록불! 출발 부릉부릉!' },
    traffic_stop: { en: 'Red Light! Stop!', ko: '빨간불! 잠깐 멈춰요!' },
    tree_fruit: { en: 'Tree! Yummy Apple!', ko: '나무에서 사과가 뚝뚝!' },
    peek_lion: { en: 'Peek-a-boo! Baby Lion!', ko: '까꿍! 아기 사자 어흥!' },
    peek_elephant: { en: 'Peek-a-boo! Elephant!', ko: '까꿍! 코끼리 뿌우!' },
    peek_bunny: { en: 'Peek-a-boo! Pink Bunny!', ko: '까꿍! 깡충깡충 토끼!' },
    peek_dino: { en: 'Peek-a-boo! Dinosaur!', ko: '까꿍! 귀여운 아기 공룡!' },
    peek_duck: { en: 'Peek-a-boo! Yellow Duck!', ko: '까꿍! 꽥꽥 아기 오리!' },
    peek_panda: { en: 'Peek-a-boo! Panda!', ko: '까꿍! 동글동글 판다!' },
    treat_strawberry: { en: 'Strawberry Ice Cream!', ko: '달콤한 딸기 아이스크림!' },
    treat_banana: { en: 'Banana Ice Cream!', ko: '노란 바나나 아이스크림!' },
    treat_mint: { en: 'Mint Ice Cream!', ko: '시원한 민트 아이스크림!' },
    treat_blueberry: { en: 'Blueberry Ice Cream!', ko: '상큼한 블루베리 아이스크림!' },
    treat_donut: { en: 'Pink Donut!', ko: '동글동글 핑크 도넛!' },
    treat_cherry: { en: 'Cherry on top!', ko: '반짝 체리 쏙!' },
    treat_cookie: { en: 'Star Cookie!', ko: '바삭바삭 별 쿠키!' },
    treat_yummy: { en: 'Yummy! Delicious!', ko: '냠냠! 정말 맛있어!' },
    logic_snap: { en: 'Great fit!', ko: '딱 맞았어요! 최고!' },
    logic_sort: { en: 'Nice sorting!', ko: '색깔을 딱 맞췄어요!' },
    logic_size: { en: 'Perfect order!', ko: '크기 순서가 딱 맞아요!' },
    logic_pair: { en: 'You found a pair!', ko: '짝꿍을 찾았어요!' }
  };

  var ctx = null;
  var masterFilter = null;
  var muted = false;
  var bgmTimer = null;
  var bgmStep = 0;
  var currentBgmMode = 'town_hub';
  var speechDuckUntil = 0;
  var lastSpeakTimestamp = 0;
  var playerName = '';
  var cachedEnVoice = null;
  var cachedKoVoice = null;

  function setPlayerName(nameStr) {
    playerName = typeof nameStr === 'string' ? nameStr.trim() : '';
    return playerName;
  }

  function getPlayerName() {
    return playerName;
  }

  function getKoreanVocative(nameStr) {
    if (!nameStr) return '';
    var lastCode = nameStr.charCodeAt(nameStr.length - 1);
    if (lastCode >= 0xAC00 && lastCode <= 0xD7A3) {
      var hasBatchim = (lastCode - 0xAC00) % 28 !== 0;
      return nameStr + (hasBatchim ? '아' : '야');
    }
    return nameStr;
  }

  function refreshPreferredVoices() {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;
    try {
      var voices = window.speechSynthesis.getVoices() || [];
      for (var i = 0; i < voices.length; i++) {
        var v = voices[i];
        var lang = (v.lang || '').toLowerCase();
        var name = (v.name || '').toLowerCase();
        if (lang.indexOf('en') === 0) {
          if (!cachedEnVoice || name.indexOf('natural') !== -1 || name.indexOf('google') !== -1 || name.indexOf('aria') !== -1 || name.indexOf('jenny') !== -1) {
            cachedEnVoice = v;
          }
        } else if (lang.indexOf('ko') === 0) {
          if (!cachedKoVoice || name.indexOf('natural') !== -1 || name.indexOf('sunhi') !== -1 || name.indexOf('google') !== -1) {
            cachedKoVoice = v;
          }
        }
      }
    } catch (e) {}
  }

  if (typeof window !== 'undefined' && window.speechSynthesis) {
    try {
      refreshPreferredVoices();
      window.speechSynthesis.onvoiceschanged = refreshPreferredVoices;
    } catch (e) {}
  }

  function getContext() {
    if (muted) return null;
    if (!ctx && typeof window !== 'undefined') {
      var AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        try {
          ctx = new AudioCtx();
          masterFilter = ctx.createBiquadFilter();
          masterFilter.type = 'lowpass';
          masterFilter.frequency.value = 3400;
          masterFilter.Q.value = 0.7;
          masterFilter.connect(ctx.destination);
        } catch (e) {
          ctx = null;
        }
      }
    }
    if (ctx && ctx.state === 'suspended') {
      try {
        ctx.resume();
      } catch (e) {}
    }
    return ctx;
  }

  function getOutputNode(ac) {
    return masterFilter || ac.destination;
  }

  function playTone(freq, type, durationSec, delaySec, peakGain, endFreq) {
    var ac = getContext();
    if (!ac) return;
    var now = ac.currentTime + (delaySec || 0);
    var osc = ac.createOscillator();
    var gain = ac.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(Math.max(30, freq), now);
    if (typeof endFreq === 'number' && endFreq > 20) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + durationSec);
    }
    var g = peakGain || 0.14;
    gain.gain.setValueAtTime(0.0008, now);
    gain.gain.linearRampToValueAtTime(g, now + 0.014);
    gain.gain.exponentialRampToValueAtTime(0.0006, now + durationSec);

    osc.connect(gain);
    gain.connect(getOutputNode(ac));
    osc.start(now);
    osc.stop(now + durationSec + 0.025);
  }

  // Warm wooden marimba strike (fundamental + 4th harmonic wood overtone)
  function playWarmMarimba(freq, delaySec, gainLevel, durSec) {
    var d = durSec || 0.34;
    var g = gainLevel || 0.16;
    playTone(freq, 'sine', d, delaySec || 0, g);
    playTone(freq * 2, 'triangle', d * 0.45, delaySec || 0, g * 0.25);
    playTone(freq * 4, 'sine', 0.055, delaySec || 0, g * 0.14);
  }

  function playVroom() {
    playTone(82, 'sawtooth', 0.2, 0, 0.11, 195);
    playTone(175, 'triangle', 0.24, 0.15, 0.12, 118);
  }

  function playCarVroom() {
    playVroom();
  }

  function playHonk() {
    playTone(349.23, 'triangle', 0.13, 0, 0.18, 354);
    playTone(440.00, 'sine', 0.13, 0, 0.16, 445);
    playTone(349.23, 'triangle', 0.17, 0.16, 0.2, 354);
    playTone(440.00, 'sine', 0.17, 0.16, 0.18, 445);
  }

  function playHornHonk() {
    playHonk();
  }

  function playSiren(type) {
    if (type === 'police_car') {
      playTone(490, 'sine', 0.2, 0, 0.14, 740);
      playTone(740, 'sine', 0.2, 0.2, 0.14, 490);
    } else {
      playTone(659.25, 'triangle', 0.17, 0, 0.15);
      playTone(493.88, 'triangle', 0.17, 0.18, 0.15);
      playTone(659.25, 'triangle', 0.17, 0.36, 0.15);
    }
  }

  function playPop() {
    playTone(440, 'sine', 0.085, 0, 0.19, 1120);
  }

  function playBubblePop() {
    playPop();
  }

  function playGiggle() {
    var notes = [523.25, 659.25, 783.99, 1046.5];
    for (var i = 0; i < notes.length; i++) {
      playWarmMarimba(notes[i], i * 0.055, 0.13, 0.14);
    }
  }

  function playBubbleScrub() {
    playTone(520, 'sine', 0.065, 0, 0.11, 940);
    playTone(680, 'sine', 0.065, 0.05, 0.11, 1180);
  }

  function playWaterSpray() {
    var ac = getContext();
    if (!ac) return;
    try {
      var len = Math.floor(ac.sampleRate * 0.14);
      var buf = ac.createBuffer(1, len, ac.sampleRate);
      var data = buf.getChannelData(0);
      for (var i = 0; i < len; i++) {
        data[i] = (Math.random() * 2 - 1) * 0.35 * (1 - i / len);
      }
      var src = ac.createBufferSource();
      var bp = ac.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 1850;
      bp.Q.value = 1.2;
      var g = ac.createGain();
      g.gain.setValueAtTime(0.14, ac.currentTime);
      g.gain.exponentialRampToValueAtTime(0.005, ac.currentTime + 0.14);
      src.buffer = buf;
      src.connect(bp);
      bp.connect(g);
      g.connect(getOutputNode(ac));
      src.start();
    } catch (e) {}
  }

  function playPaintSplash() {
    var chord = [523.25, 659.25, 783.99, 987.77, 1046.5];
    for (var i = 0; i < chord.length; i++) {
      playWarmMarimba(chord[i], i * 0.042, 0.14, 0.24);
    }
  }

  function playFuelGlug(count) {
    var idx = Math.max(0, Math.min(7, (count || 1) - 1));
    var baseFreq = NOTE_FREQS[idx];
    playTone(baseFreq * 0.75, 'sine', 0.085, 0, 0.18, baseFreq * 1.25);
    playWarmMarimba(baseFreq * 1.5, 0.07, 0.16, 0.18);
  }

  function playMagneticSnap() {
    playWarmMarimba(587.33, 0, 0.18, 0.12);
    playWarmMarimba(1174.66, 0.055, 0.2, 0.2);
  }

  function playTowerCrash() {
    var ac = getContext();
    if (!ac) return;
    try {
      var bufferSize = Math.floor(ac.sampleRate * 0.24);
      var buffer = ac.createBuffer(1, bufferSize, ac.sampleRate);
      var data = buffer.getChannelData(0);
      for (var i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ac.sampleRate * 0.075));
      }
      var noise = ac.createBufferSource();
      var gain = ac.createGain();
      gain.gain.setValueAtTime(0.2, ac.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.008, ac.currentTime + 0.23);
      noise.buffer = buffer;
      noise.connect(gain);
      gain.connect(getOutputNode(ac));
      noise.start();
    } catch (e) {}

    for (var n = 0; n < NOTE_FREQS.length; n++) {
      playWarmMarimba(NOTE_FREQS[n], 0.04 + n * 0.032, 0.14, 0.16);
    }
  }

  function playXylophoneNote(noteIndex, soundMode) {
    var idx = ((noteIndex || 0) % NOTE_FREQS.length + NOTE_FREQS.length) % NOTE_FREQS.length;
    var f = NOTE_FREQS[idx];
    if (soundMode === 'horn') {
      // Brass musical car horn harmony!
      playTone(f, 'triangle', 0.24, 0, 0.19, f * 1.01);
      playTone(f * 1.25, 'sawtooth', 0.22, 0.01, 0.07, f * 1.26);
    } else if (soundMode === 'animal') {
      // Cute bouncy duck/puppy pitch-chirp on the musical scale!
      playTone(f * 1.15, 'triangle', 0.11, 0, 0.18, f * 1.55);
      playTone(f * 1.45, 'sine', 0.14, 0.09, 0.18, f);
    } else {
      playWarmMarimba(f, 0, 0.22, 0.38);
    }
  }

  function playFanfare() {
    var notes = [523.25, 659.25, 783.99, 1046.5];
    var delays = [0, 0.09, 0.18, 0.29];
    var durs = [0.15, 0.15, 0.15, 0.44];
    for (var i = 0; i < notes.length; i++) {
      playWarmMarimba(notes[i], delays[i], 0.19, durs[i]);
    }
  }

  function playBoosterZoom() {
    playTone(130, 'sawtooth', 0.36, 0, 0.13, 560);
    playFanfare();
  }

  function playSunChime() {
    var notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    for (var i = 0; i < notes.length; i++) {
      playWarmMarimba(notes[i], i * 0.06, 0.16, 0.24);
    }
  }

  function playCloudRain() {
    var drops = [880, 987.77, 783.99, 1174.66, 1046.5];
    for (var i = 0; i < drops.length; i++) {
      playTone(drops[i], 'sine', 0.09, i * 0.055, 0.12, drops[i] * 1.18);
    }
  }

  function playTrafficDing(isGreen) {
    if (isGreen) {
      playWarmMarimba(659.25, 0, 0.2, 0.16);
      playWarmMarimba(880.0, 0.11, 0.22, 0.26);
    } else {
      playWarmMarimba(493.88, 0, 0.18, 0.18);
      playWarmMarimba(392.0, 0.12, 0.18, 0.24);
    }
  }

  function playFruitPluck() {
    playTone(340, 'triangle', 0.12, 0, 0.18, 620);
    playWarmMarimba(659.25, 0.07, 0.16, 0.18);
  }

  var BGM_PATTERNS = {
    town_hub: [
      { mel: 523.25, bass: 130.81 }, { mel: 659.25, bass: 0 },
      { mel: 783.99, bass: 196.00 }, { mel: 659.25, bass: 0 },
      { mel: 698.46, bass: 174.61 }, { mel: 587.33, bass: 0 },
      { mel: 659.25, bass: 196.00 }, { mel: 523.25, bass: 0 },
      { mel: 587.33, bass: 146.83 }, { mel: 698.46, bass: 0 },
      { mel: 659.25, bass: 164.81 }, { mel: 523.25, bass: 0 },
      { mel: 587.33, bass: 196.00 }, { mel: 493.88, bass: 0 },
      { mel: 523.25, bass: 130.81 }, { mel: 0, bass: 0 }
    ],
    art_carwash: [
      { mel: 587.33, bass: 146.83 }, { mel: 739.99, bass: 0 },
      { mel: 880.00, bass: 220.00 }, { mel: 739.99, bass: 0 },
      { mel: 783.99, bass: 196.00 }, { mel: 659.25, bass: 0 },
      { mel: 739.99, bass: 146.83 }, { mel: 587.33, bass: 0 },
      { mel: 659.25, bass: 164.81 }, { mel: 783.99, bass: 0 },
      { mel: 880.00, bass: 220.00 }, { mel: 659.25, bass: 0 },
      { mel: 739.99, bass: 146.83 }, { mel: 659.25, bass: 0 },
      { mel: 587.33, bass: 146.83 }, { mel: 0, bass: 0 }
    ],
    math_fuel: [
      { mel: 523.25, bass: 130.81 }, { mel: 587.33, bass: 0 },
      { mel: 659.25, bass: 164.81 }, { mel: 783.99, bass: 0 },
      { mel: 880.00, bass: 174.61 }, { mel: 783.99, bass: 0 },
      { mel: 659.25, bass: 130.81 }, { mel: 523.25, bass: 0 },
      { mel: 698.46, bass: 174.61 }, { mel: 659.25, bass: 0 },
      { mel: 587.33, bass: 146.83 }, { mel: 659.25, bass: 0 },
      { mel: 783.99, bass: 196.00 }, { mel: 659.25, bass: 0 },
      { mel: 523.25, bass: 130.81 }, { mel: 0, bass: 0 }
    ],
    math_bridge: [
      { mel: 392.00, bass: 130.81 }, { mel: 523.25, bass: 0 },
      { mel: 659.25, bass: 196.00 }, { mel: 523.25, bass: 0 },
      { mel: 587.33, bass: 146.83 }, { mel: 698.46, bass: 0 },
      { mel: 783.99, bass: 196.00 }, { mel: 659.25, bass: 0 },
      { mel: 523.25, bass: 130.81 }, { mel: 659.25, bass: 0 },
      { mel: 783.99, bass: 196.00 }, { mel: 880.00, bass: 0 },
      { mel: 783.99, bass: 196.00 }, { mel: 587.33, bass: 0 },
      { mel: 523.25, bass: 130.81 }, { mel: 0, bass: 0 }
    ],
    art_xylophone: [
      { mel: 0, bass: 130.81 }, { mel: 0, bass: 0 },
      { mel: 0, bass: 196.00 }, { mel: 0, bass: 0 },
      { mel: 0, bass: 174.61 }, { mel: 0, bass: 0 },
      { mel: 0, bass: 196.00 }, { mel: 0, bass: 0 }
    ],
    peekaboo_safari: [
      { mel: 659.25, bass: 164.81 }, { mel: 783.99, bass: 0 },
      { mel: 880.00, bass: 220.00 }, { mel: 783.99, bass: 0 },
      { mel: 659.25, bass: 130.81 }, { mel: 523.25, bass: 0 },
      { mel: 587.33, bass: 196.00 }, { mel: 659.25, bass: 0 }
    ],
    kitchen_treats: [
      { mel: 523.25, bass: 174.61 }, { mel: 659.25, bass: 0 },
      { mel: 698.46, bass: 174.61 }, { mel: 880.00, bass: 0 },
      { mel: 783.99, bass: 196.00 }, { mel: 659.25, bass: 0 },
      { mel: 587.33, bass: 146.83 }, { mel: 523.25, bass: 0 }
    ]
  };

  function setBgmMode(modeId) {
    if (modeId && BGM_PATTERNS[modeId]) {
      currentBgmMode = modeId;
    }
  }

  // Soft Acoustic Music-Box & Pizzicato Bass Loop (Auto-ducks during TTS speech!)
  function startHappyBgm(modeId) {
    if (modeId && BGM_PATTERNS[modeId]) {
      currentBgmMode = modeId;
    }
    if (bgmTimer || muted || typeof window === 'undefined') return;
    bgmTimer = window.setInterval(function () {
      if (muted) return;
      var nowMs = Date.now();
      var isDucked = nowMs < speechDuckUntil;
      var chordProg = BGM_PATTERNS[currentBgmMode] || BGM_PATTERNS.town_hub;
      var step = chordProg[bgmStep % chordProg.length];
      bgmStep += 1;
      var melGain = isDucked ? 0.008 : 0.026;
      var bassGain = isDucked ? 0.006 : 0.022;
      if (step.mel > 0) {
        playWarmMarimba(step.mel, 0, melGain, 0.28);
      }
      if (step.bass > 0) {
        playTone(step.bass, 'triangle', 0.24, 0, bassGain);
      }
    }, 340);
  }

  function stopBgm() {
    if (bgmTimer && typeof window !== 'undefined') {
      window.clearInterval(bgmTimer);
      bgmTimer = null;
    }
  }

  function toggleMute() {
    muted = !muted;
    if (muted) {
      stopBgm();
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        try {
          window.speechSynthesis.cancel();
        } catch (e) {}
      }
    }
    return muted;
  }

  function speakBilingual(enTextOrKey, koText, options) {
    if (muted || typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return false;
    }
    var opts = options || {};
    var now = Date.now();
    // Throttle rapid toddler mashing (< 550ms) unless priority cheer/greeting
    if (!opts.priority && now - lastSpeakTimestamp < 550) {
      return false;
    }
    lastSpeakTimestamp = now;
    speechDuckUntil = now + 2400;

    var en = enTextOrKey;
    var ko = koText;
    if (!ko && BILINGUAL_PHRASES[enTextOrKey]) {
      en = BILINGUAL_PHRASES[enTextOrKey].en;
      ko = BILINGUAL_PHRASES[enTextOrKey].ko;
    }

    try {
      if (!cachedEnVoice || !cachedKoVoice) {
        refreshPreferredVoices();
      }
      window.speechSynthesis.cancel();
      if (en) {
        var uEn = new window.SpeechSynthesisUtterance(en);
        uEn.lang = 'en-US';
        if (cachedEnVoice) uEn.voice = cachedEnVoice;
        uEn.pitch = 1.15;
        uEn.rate = 0.98;
        uEn.volume = 0.95;
        window.speechSynthesis.speak(uEn);
      }
      if (ko) {
        var uKo = new window.SpeechSynthesisUtterance(ko);
        uKo.lang = 'ko-KR';
        if (cachedKoVoice) uKo.voice = cachedKoVoice;
        uKo.pitch = 1.14;
        uKo.rate = 1.0;
        uKo.volume = 0.98;
        window.speechSynthesis.speak(uKo);
      }
      return true;
    } catch (e) {
      return false;
    }
  }

  function greetPlayer(customName) {
    if (typeof customName === 'string') {
      setPlayerName(customName);
    }
    var voc = getKoreanVocative(playerName);
    playFanfare();
    if (!voc) {
      return speakBilingual('Hello!', '안녕! 부릉이와 루파, 모시랑 신나게 놀아볼까!', { priority: true });
    }
    return speakBilingual('', voc + ' 안녕! 부릉이랑 루파, 모시와 함께 신나게 놀아볼까!', { priority: true });
  }

  function cheerPlayerWithReason(reasonKo) {
    var voc = getKoreanVocative(playerName);
    var prefix = voc ? (voc + ', ') : '';
    return speakBilingual('', prefix + (reasonKo || '우와 정말 잘했어! 최고야!'), { priority: true });
  }

  var SIMPLE_WORD_PHRASES = {
    APPLE: { en: 'Apple!', ko: '사과!' },
    BANANA: { en: 'Banana!', ko: '바나나!' },
    STRAWBERRY: { en: 'Strawberry!', ko: '딸기!' },
    CAR: { en: 'Car!', ko: '자동차!' },
    'FIRE TRUCK': { en: 'Fire Truck!', ko: '소방차!' },
    'POLICE CAR': { en: 'Police Car!', ko: '경찰차!' },
    'DUMP TRUCK': { en: 'Dump Truck!', ko: '덤프트럭!' },
    'RAINBOW CAR': { en: 'Rainbow Car!', ko: '무지개 자동차!' },
    STAR: { en: 'Star!', ko: '반짝반짝 별!' },
    WHEEL: { en: 'Wheel!', ko: '데구르르 바퀴!' },
    LUPA: { en: 'Lupa!', ko: '루파!' },
    MOSSI: { en: 'Mossi!', ko: '모시!' }
  };

  function speakSimpleWord(wordEn, wordKo) {
    var upper = typeof wordEn === 'string' ? wordEn.toUpperCase() : 'CAR';
    var entry = SIMPLE_WORD_PHRASES[upper];
    var en = entry ? entry.en : (wordEn + '!');
    var ko = wordKo ? (wordKo + '!') : (entry ? entry.ko : '');
    return speakBilingual(en, ko);
  }

  function speakByKey(voiceKey) {
    var item = BILINGUAL_PHRASES[voiceKey] || BILINGUAL_PHRASES.red_car;
    return speakBilingual(item.en, item.ko);
  }

  function playPhonicsChant(letter, soundMode) {
    var upper = typeof letter === 'string' ? letter.toUpperCase() : 'A';
    var code = upper.charCodeAt(0) - 65;
    var noteIdx = ((code % 8) + 8) % 8;
    playXylophoneNote(noteIdx, soundMode || 'xylophone');
    playWarmMarimba(NOTE_FREQS[noteIdx] * 1.25, 0.13, 0.15, 0.16);
    playWarmMarimba(NOTE_FREQS[noteIdx] * 1.5, 0.25, 0.17, 0.24);
    return speakByKey('phonics_' + upper);
  }

  return {
    BILINGUAL_PHRASES: BILINGUAL_PHRASES,
    NOTE_FREQS: NOTE_FREQS,
    playVroom: playVroom,
    playCarVroom: playCarVroom,
    playHonk: playHonk,
    playHornHonk: playHornHonk,
    playSiren: playSiren,
    playPop: playPop,
    playBubblePop: playBubblePop,
    playGiggle: playGiggle,
    playBubbleScrub: playBubbleScrub,
    playWaterSpray: playWaterSpray,
    playPaintSplash: playPaintSplash,
    playFuelGlug: playFuelGlug,
    playMagneticSnap: playMagneticSnap,
    playTowerCrash: playTowerCrash,
    playXylophoneNote: playXylophoneNote,
    playPhonicsChant: playPhonicsChant,
    playFanfare: playFanfare,
    playBoosterZoom: playBoosterZoom,
    playSunChime: playSunChime,
    playCloudRain: playCloudRain,
    playTrafficDing: playTrafficDing,
    playFruitPluck: playFruitPluck,
    setBgmMode: setBgmMode,
    startHappyBgm: startHappyBgm,
    stopBgm: stopBgm,
    toggleMute: toggleMute,
    speakBilingual: speakBilingual,
    speakByKey: speakByKey,
    speakSimpleWord: speakSimpleWord,
    setPlayerName: setPlayerName,
    getPlayerName: getPlayerName,
    getKoreanVocative: getKoreanVocative,
    greetPlayer: greetPlayer,
    cheerPlayerWithReason: cheerPlayerWithReason
  };
});
