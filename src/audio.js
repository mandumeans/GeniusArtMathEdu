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
    logic_pair: { en: 'You found a pair!', ko: '짝꿍을 찾았어요!' },
    spooky_dokkaebi_boo: { en: 'Boo! Little Dokkaebi!', ko: '으아악! 까꿍! 장난꾸러기 도깨비다!' },
    spooky_caught: { en: 'Uh-oh! Freeze!', ko: '앗! 들켰다! 얼음!' },
    spooky_king: { en: 'Whoa! Big Dokkaebi King!', ko: '어흥! 대왕 도깨비 납시오!' },
    spooky_warp: { en: 'Whoosh! Teleport!', ko: '슈웅! 보라눈 그림자 순간이동!' },
    spooky_boo: { en: 'Boo! Shy Ghost!', ko: '까꿍! 부끄 유령이다!' },
    spooky_club: { en: 'Magic Club! Abracadabra!', ko: '금 나와라 뚝딱! 도깨비 방망이!' },
    spooky_flame: { en: 'Blue Spirit Flame!', ko: '반짝반짝 푸른 도깨비불!' },
    spooky_egg: { en: 'Mystery Dokkaebi Egg!', ko: '흔들흔들 미스터리 도깨비 알!' },
    spooky_tickle: { en: 'Hehehe! That tickles!', ko: '아이 간지러워~ 꺄르르!' },
    spooky_treasure: { en: 'Gold and Candy! Hooray!', ko: '우와! 금 나와라 뚝딱! 보물이다!' },
    redlight_go: { en: 'Green Light! Sneak!', ko: '무궁화 꽃이 피었습니다! 살금살금!' },
    redlight_freeze: { en: 'Red Light! Freeze!', ko: '피었습니다! 얼음! 움직이지 마!' },
    redlight_caught: { en: 'Aha! You moved! Boo!', ko: '어흥! 움직였다! 들켰다~ 까꿍!' },
    redlight_win: { en: 'You made it! Hooray!', ko: '우와! 도깨비 등 터치 성공! 보물이다!' },
    spooky_spider: { en: 'Fuzzy Spider!', ko: '오싹오싹 보라 거미!' },
    spooky_bat: { en: 'Midnight Bat!', ko: '파닥파닥 꼬마 박쥐!' },
    spooky_pumpkin: { en: 'Pumpkin Ghost!', ko: '반짝반짝 호박 유령!' },
    spooky_skeleton: { en: 'Rattle Skeleton!', ko: '달그락달그락 해골 친구!' },
    spooky_mummy: { en: 'Bandage Mummy!', ko: '붕대 감은 꼬마 미라!' },
    spooky_skeleton_king: { en: 'Skeleton King!', ko: '황금왕관 해골 대왕님!' },
    door_slam: { en: 'Slam! Closed tight!', ko: '쾅! 문 틈을 꽉 막았어요!' },
    door_watch_dawn: { en: 'Morning Sun! We did it!', ko: '우와! 아침 해가 떴어요! 귀신의 집 방어 성공!' },
    cobweb_clear: { en: 'Rip! Cobweb cleared!', ko: '찌익! 거미줄을 찢었어요!' },
    crypt_rattle: { en: 'Clatter! Rattle bones!', ko: '와장창 달그락! 해골이 놀랐어요!' }
  };

  var ctx = null;
  var masterFilter = null;
  var masterCompressor = null;
  var echoInput = null;
  var noiseBufferCache = null;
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

  var MALE_VOICE_KEYWORDS = [
    'david', 'mark', 'george', 'daniel', 'alex', 'guy', 'andrew', 'brian',
    'christopher', 'eric', 'roger', 'ryan', 'steffan', 'thomas', 'james',
    'injoon', 'hyunsu', 'bongjin', 'gookmin'
  ];
  var KO_FEMALE_KEYWORDS = ['sunhi', 'yuna', 'heami', 'sora', 'google 한국의', 'female'];
  var EN_FEMALE_KEYWORDS = ['aria', 'jenny', 'samantha', 'victoria', 'zira', 'karen', 'moira', 'tessa', 'female'];

  function isMaleVoiceName(nameLower) {
    if (/\bmale\b/.test(nameLower)) return true;
    for (var i = 0; i < MALE_VOICE_KEYWORDS.length; i++) {
      if (nameLower.indexOf(MALE_VOICE_KEYWORDS[i]) !== -1) return true;
    }
    return false;
  }

  function hasAnyKeyword(nameLower, list) {
    for (var i = 0; i < list.length; i++) {
      if (nameLower.indexOf(list[i]) !== -1) return true;
    }
    return false;
  }

  function refreshPreferredVoices() {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;
    try {
      var voices = window.speechSynthesis.getVoices() || [];
      cachedKoVoice = null;
      cachedEnVoice = null;
      for (var i = 0; i < voices.length; i++) {
        var v = voices[i];
        var lang = (v.lang || '').toLowerCase();
        var name = (v.name || '').toLowerCase();
        if (isMaleVoiceName(name)) continue;

        if (lang.indexOf('ko') === 0) {
          var isPrefKo = hasAnyKeyword(name, KO_FEMALE_KEYWORDS);
          if (!cachedKoVoice || isPrefKo) {
            cachedKoVoice = v;
          }
        } else if (lang.indexOf('en') === 0) {
          // Only cache explicitly verified non-male female English voices (never fallback male!)
          if (hasAnyKeyword(name, EN_FEMALE_KEYWORDS)) {
            if (!cachedEnVoice || name.indexOf('natural') !== -1 || name.indexOf('aria') !== -1 || name.indexOf('jenny') !== -1 || name.indexOf('samantha') !== -1) {
              cachedEnVoice = v;
            }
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
          // Studio Master Bus: Warm Lowpass -> DynamicsCompressor -> Destination + Subtle Lush Room Echo
          masterFilter = ctx.createBiquadFilter();
          masterFilter.type = 'lowpass';
          masterFilter.frequency.value = 4600;
          masterFilter.Q.value = 0.65;

          masterCompressor = ctx.createDynamicsCompressor();
          masterCompressor.threshold.value = -16;
          masterCompressor.knee.value = 18;
          masterCompressor.ratio.value = 4;
          masterCompressor.attack.value = 0.008;
          masterCompressor.release.value = 0.16;

          masterFilter.connect(masterCompressor);
          masterCompressor.connect(ctx.destination);

          // Subtle warm slapback room echo bus (makes bells, marimba, theremin & magic sound lush!)
          try {
            var delay = ctx.createDelay(0.5);
            delay.delayTime.value = 0.145;
            var fb = ctx.createGain();
            fb.gain.value = 0.24;
            var wetFilter = ctx.createBiquadFilter();
            wetFilter.type = 'lowpass';
            wetFilter.frequency.value = 2200;
            var wetGain = ctx.createGain();
            wetGain.gain.value = 0.22;

            echoInput = ctx.createGain();
            echoInput.gain.value = 1.0;
            echoInput.connect(delay);
            delay.connect(wetFilter);
            wetFilter.connect(fb);
            fb.connect(delay);
            wetFilter.connect(wetGain);
            wetGain.connect(masterCompressor);
          } catch (e2) {
            echoInput = null;
          }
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

  function getNoiseBuffer(ac) {
    if (noiseBufferCache && noiseBufferCache.sampleRate === ac.sampleRate) {
      return noiseBufferCache;
    }
    var len = Math.floor(ac.sampleRate * 1.0);
    var buf = ac.createBuffer(1, len, ac.sampleRate);
    var data = buf.getChannelData(0);
    for (var i = 0; i < len; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    noiseBufferCache = buf;
    return buf;
  }

  function playFilteredNoise(durationSec, delaySec, filterType, startFreq, endFreq, qVal, peakGain, reverseEnv) {
    var ac = getContext();
    if (!ac) return;
    try {
      var now = ac.currentTime + (delaySec || 0);
      var src = ac.createBufferSource();
      src.buffer = getNoiseBuffer(ac);
      var filt = ac.createBiquadFilter();
      filt.type = filterType || 'bandpass';
      filt.frequency.setValueAtTime(Math.max(40, startFreq || 800), now);
      if (typeof endFreq === 'number' && endFreq > 30) {
        filt.frequency.exponentialRampToValueAtTime(endFreq, now + durationSec);
      }
      filt.Q.value = qVal || 1.2;

      var gain = ac.createGain();
      var g = peakGain || 0.14;
      if (reverseEnv) {
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.exponentialRampToValueAtTime(g, now + durationSec * 0.85);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + durationSec);
      } else {
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(g, now + Math.min(0.015, durationSec * 0.18));
        gain.gain.exponentialRampToValueAtTime(0.0008, now + durationSec);
      }

      src.connect(filt);
      filt.connect(gain);
      gain.connect(getOutputNode(ac));
      src.start(now);
      src.stop(now + durationSec + 0.03);
    } catch (e) {}
  }

  function playTone(freq, type, durationSec, delaySec, peakGain, endFreq, opts) {
    var ac = getContext();
    if (!ac) return;
    var o = opts || {};
    var now = ac.currentTime + (delaySec || 0);
    var osc = ac.createOscillator();
    var gain = ac.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(Math.max(28, freq), now);
    if (typeof endFreq === 'number' && endFreq > 20) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + durationSec);
    }

    // Optional LFO vibrato (for lush theremin, horn, and giggle voices!)
    if (o.vibratoHz && o.vibratoDepth) {
      var lfo = ac.createOscillator();
      var lfoGain = ac.createGain();
      lfo.frequency.setValueAtTime(o.vibratoHz, now);
      lfoGain.gain.setValueAtTime(o.vibratoDepth, now);
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);
      lfo.start(now);
      lfo.stop(now + durationSec + 0.04);
    }

    var g = peakGain || 0.14;
    var atk = typeof o.attackSec === 'number' ? o.attackSec : 0.012;
    gain.gain.setValueAtTime(0.0008, now);
    gain.gain.linearRampToValueAtTime(g, now + atk);
    gain.gain.exponentialRampToValueAtTime(0.0006, now + durationSec);

    var tailNode = osc;
    if (o.filterFreq) {
      var flt = ac.createBiquadFilter();
      flt.type = o.filterType || 'lowpass';
      flt.frequency.setValueAtTime(o.filterFreq, now);
      if (o.filterEndFreq) {
        flt.frequency.exponentialRampToValueAtTime(o.filterEndFreq, now + durationSec);
      }
      flt.Q.value = o.filterQ || 1.2;
      osc.connect(flt);
      tailNode = flt;
    }

    tailNode.connect(gain);
    gain.connect(getOutputNode(ac));
    if (o.echo && echoInput) {
      var send = ac.createGain();
      send.gain.value = typeof o.echo === 'number' ? o.echo : 0.45;
      gain.connect(send);
      send.connect(echoInput);
    }

    osc.start(now);
    osc.stop(now + durationSec + 0.03);
  }

  // Warm Studio Wooden Marimba (fundamental + octave warmth + soft mallet click + room air)
  function playWarmMarimba(freq, delaySec, gainLevel, durSec) {
    var d = durSec || 0.34;
    var g = gainLevel || 0.16;
    var dl = delaySec || 0;
    playTone(freq, 'sine', d, dl, g, null, { attackSec: 0.006, echo: 0.32 });
    playTone(freq * 2, 'triangle', d * 0.42, dl, g * 0.24, null, { attackSec: 0.005 });
    playTone(freq * 3.98, 'sine', 0.045, dl, g * 0.16, null, { attackSec: 0.002 });
  }

  // Rich Purring Toy-Car Engine Rev (Detuned Dual-Osc + Filter Sweep + Exhaust Puff)
  function playVroom() {
    playTone(68, 'sawtooth', 0.26, 0, 0.13, 195, {
      filterType: 'lowpass', filterFreq: 260, filterEndFreq: 1150, filterQ: 2.2,
      vibratoHz: 24, vibratoDepth: 10
    });
    playTone(102, 'triangle', 0.28, 0.02, 0.11, 240, {
      filterType: 'lowpass', filterFreq: 420, filterEndFreq: 980
    });
    playTone(172, 'sawtooth', 0.24, 0.22, 0.10, 108, {
      filterType: 'lowpass', filterFreq: 920, filterEndFreq: 310, filterQ: 1.8,
      vibratoHz: 18, vibratoDepth: 7
    });
    playFilteredNoise(0.18, 0.04, 'bandpass', 420, 920, 1.5, 0.07);
  }

  function playCarVroom() {
    playVroom();
  }

  // Authentic Brass Dual-Reed Car Horn ("Bbang! Bbaaang!")
  function playHonk() {
    var chord = [349.23, 440.00, 523.25];
    for (var i = 0; i < chord.length; i++) {
      playTone(chord[i], 'sawtooth', 0.12, 0, 0.085, chord[i] * 1.01, {
        filterType: 'bandpass', filterFreq: 980, filterQ: 1.6, attackSec: 0.008
      });
      playTone(chord[i], 'triangle', 0.12, 0, 0.09, chord[i] * 1.005);
      playTone(chord[i], 'sawtooth', 0.19, 0.15, 0.095, chord[i] * 1.012, {
        filterType: 'bandpass', filterFreq: 1050, filterQ: 1.6, attackSec: 0.008, echo: 0.2
      });
      playTone(chord[i], 'triangle', 0.19, 0.15, 0.10, chord[i] * 1.005);
    }
  }

  function playHornHonk() {
    playHonk();
  }

  // Authentic Smooth Police Wail & Warm Fire-Truck Hi-Lo Horn
  function playSiren(type) {
    if (type === 'police_car') {
      playTone(480, 'triangle', 0.24, 0, 0.14, 820, { filterType: 'bandpass', filterFreq: 1200, filterQ: 1.2, echo: 0.35 });
      playTone(820, 'triangle', 0.24, 0.22, 0.14, 480, { filterType: 'bandpass', filterFreq: 1200, filterQ: 1.2, echo: 0.35 });
    } else {
      playTone(659.25, 'sawtooth', 0.17, 0, 0.08, 662, { filterType: 'lowpass', filterFreq: 1450, echo: 0.28 });
      playTone(659.25, 'triangle', 0.17, 0, 0.11);
      playTone(493.88, 'sawtooth', 0.17, 0.19, 0.08, 496, { filterType: 'lowpass', filterFreq: 1250, echo: 0.28 });
      playTone(493.88, 'triangle', 0.17, 0.19, 0.11);
      playTone(659.25, 'triangle', 0.19, 0.38, 0.13, 662, { echo: 0.3 });
    }
  }

  // Juicy Multi-Harmonic Water-Drop Bubble Pop (randomized micro-pitch!)
  function playPop() {
    var jitter = 0.94 + Math.random() * 0.14;
    playTone(360 * jitter, 'sine', 0.075, 0, 0.21, 1180 * jitter, { attackSec: 0.004, echo: 0.25 });
    playTone(720 * jitter, 'triangle', 0.045, 0.015, 0.09, 1480 * jitter, { attackSec: 0.003 });
  }

  function playBubblePop() {
    playPop();
  }

  // Playful Sparkling Kalimba + Vocal-Chirp Giggle ("Hihihi!")
  function playGiggle() {
    var notes = [587.33, 739.99, 880.00, 1174.66];
    for (var i = 0; i < notes.length; i++) {
      playWarmMarimba(notes[i], i * 0.052, 0.13, 0.16);
      playTone(notes[i] * 0.92, 'sine', 0.07, i * 0.052, 0.08, notes[i] * 1.15, { echo: 0.35 });
    }
  }

  // Foamy Soap-Scrub Bubble Cluster (Soft sponge friction + popping suds)
  function playBubbleScrub() {
    playFilteredNoise(0.11, 0, 'bandpass', 1100, 2100, 1.8, 0.09);
    var p = 480 + Math.random() * 140;
    playTone(p, 'sine', 0.06, 0.01, 0.12, p * 1.9, { attackSec: 0.004 });
    playTone(p * 1.32, 'sine', 0.06, 0.055, 0.11, p * 2.2, { attackSec: 0.004 });
  }

  function playWaterSpray() {
    playFilteredNoise(0.18, 0, 'bandpass', 1500, 2600, 1.1, 0.15);
    playTone(840, 'sine', 0.07, 0.03, 0.06, 1320);
  }

  function playPaintSplash() {
    playFilteredNoise(0.12, 0, 'bandpass', 650, 1650, 1.4, 0.11);
    var chord = [523.25, 659.25, 783.99, 987.77, 1046.5];
    for (var i = 0; i < chord.length; i++) {
      playWarmMarimba(chord[i], i * 0.038, 0.14, 0.28);
    }
  }

  function playFuelGlug(count) {
    var idx = Math.max(0, Math.min(7, (count || 1) - 1));
    var baseFreq = NOTE_FREQS[idx];
    playTone(baseFreq * 0.68, 'sine', 0.08, 0, 0.19, baseFreq * 1.28, { attackSec: 0.005 });
    playWarmMarimba(baseFreq * 1.5, 0.065, 0.17, 0.22);
  }

  // Crisp Wooden Toy Block Magnet-Click ("Chak!")
  function playMagneticSnap() {
    playFilteredNoise(0.03, 0, 'bandpass', 2200, 1400, 2.4, 0.13);
    playWarmMarimba(587.33, 0, 0.19, 0.13);
    playWarmMarimba(1174.66, 0.048, 0.21, 0.24);
  }

  // Deep Sub-Thud + Tumbling Wooden Block Clatter + Rainbow Glissando!
  function playTowerCrash() {
    playTone(115, 'sine', 0.28, 0, 0.24, 34, { attackSec: 0.005 });
    playFilteredNoise(0.32, 0, 'lowpass', 980, 220, 1.0, 0.22);
    var clatterTimes = [0.02, 0.07, 0.12, 0.18, 0.25, 0.32];
    for (var c = 0; c < clatterTimes.length; c++) {
      var woodFreq = 380 + ((c * 137) % 420);
      playWarmMarimba(woodFreq, clatterTimes[c], 0.13, 0.09);
    }
    for (var n = 0; n < NOTE_FREQS.length; n++) {
      playWarmMarimba(NOTE_FREQS[n], 0.06 + n * 0.032, 0.14, 0.19);
    }
  }

  function playXylophoneNote(noteIndex, soundMode) {
    var idx = ((noteIndex || 0) % NOTE_FREQS.length + NOTE_FREQS.length) % NOTE_FREQS.length;
    var f = NOTE_FREQS[idx];
    if (soundMode === 'horn') {
      playTone(f, 'triangle', 0.24, 0, 0.18, f * 1.01, { echo: 0.25 });
      playTone(f * 1.25, 'sawtooth', 0.22, 0.01, 0.08, f * 1.26, { filterType: 'bandpass', filterFreq: 1100, filterQ: 1.4 });
    } else if (soundMode === 'animal') {
      playTone(f * 1.12, 'triangle', 0.11, 0, 0.18, f * 1.56, { vibratoHz: 18, vibratoDepth: 12 });
      playTone(f * 1.44, 'sine', 0.15, 0.085, 0.18, f, { echo: 0.25 });
    } else {
      playWarmMarimba(f, 0, 0.22, 0.42);
    }
  }

  // Lush Celebration Brass + Sparkling Chime Fanfare!
  function playFanfare() {
    var notes = [523.25, 659.25, 783.99, 1046.5];
    var delays = [0, 0.085, 0.17, 0.27];
    var durs = [0.16, 0.16, 0.16, 0.56];
    for (var i = 0; i < notes.length; i++) {
      playWarmMarimba(notes[i], delays[i], 0.19, durs[i]);
      playTone(notes[i] * 0.5, 'triangle', durs[i], delays[i], 0.09, null, { echo: 0.38 });
    }
    // Final shimmering chord halo
    playWarmMarimba(1318.51, 0.30, 0.13, 0.48);
    playWarmMarimba(1567.98, 0.34, 0.12, 0.46);
  }

  // Turbo Jet Whoosh + Rising Turbine + Celebration Sting!
  function playBoosterZoom() {
    playFilteredNoise(0.42, 0, 'bandpass', 320, 3200, 1.3, 0.18);
    playTone(110, 'sawtooth', 0.38, 0, 0.12, 620, { filterType: 'lowpass', filterFreq: 1800, echo: 0.3 });
    playTone(88, 'sine', 0.22, 0, 0.18, 42);
    playFanfare();
  }

  function playSunChime() {
    var notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    for (var i = 0; i < notes.length; i++) {
      playWarmMarimba(notes[i], i * 0.055, 0.16, 0.28);
    }
  }

  function playCloudRain() {
    var drops = [880, 987.77, 783.99, 1174.66, 1046.5];
    for (var i = 0; i < drops.length; i++) {
      playTone(drops[i], 'sine', 0.09, i * 0.052, 0.12, drops[i] * 1.18, { echo: 0.35 });
    }
  }

  function playTrafficDing(isGreen) {
    if (isGreen) {
      playWarmMarimba(659.25, 0, 0.2, 0.18);
      playWarmMarimba(880.0, 0.11, 0.22, 0.30);
    } else {
      playWarmMarimba(493.88, 0, 0.18, 0.20);
      playWarmMarimba(392.0, 0.12, 0.18, 0.28);
    }
  }

  function playFruitPluck() {
    playTone(340, 'triangle', 0.12, 0, 0.18, 660, { echo: 0.22 });
    playWarmMarimba(659.25, 0.065, 0.16, 0.20);
  }

  // =========================================================================
  // STUDIO CUTE-SPOOKY DOKKAEBI / BOO / ENDERMAN THRILL SOUND PACK
  // =========================================================================

  // Warm Sub-Bass Chest "Lub-DUB" Heartbeat (scales smoothly with proximity!)
  function playHeartbeat(intensity) {
    var lvl = Math.max(0.25, Math.min(1, typeof intensity === 'number' ? intensity : 0.65));
    playTone(74, 'sine', 0.13, 0, 0.24 * lvl, 36, { filterType: 'lowpass', filterFreq: 180, attackSec: 0.008 });
    playTone(58, 'sine', 0.15, 0.15, 0.19 * lvl, 32, { filterType: 'lowpass', filterFreq: 160, attackSec: 0.008 });
  }

  // Luigi's-Mansion / Boo Haunted House LFO-Vibrato Ghost Theremin ("Oooooh~")
  function playSpookyCreep(opts) {
    var o = opts || {};
    var isLow = Boolean(o.lowLayer);
    var mul = isLow ? 0.5 : 1.0;
    var g = isLow ? 0.065 : 0.13;
    playTone(415 * mul, 'sine', isLow ? 0.42 : 0.28, 0, g, 587 * mul, { vibratoHz: 6.5, vibratoDepth: isLow ? 10 : 16, echo: 0.65, attackSec: 0.04 });
    playTone(587 * mul, 'sine', isLow ? 0.46 : 0.30, 0.24, g, 370 * mul, { vibratoHz: 7.2, vibratoDepth: isLow ? 11 : 18, echo: 0.65, attackSec: 0.03 });
    playTone(370 * mul, 'triangle', isLow ? 0.42 : 0.28, 0.50, g * 0.72, 466 * mul, { vibratoHz: 6.0, vibratoDepth: isLow ? 8 : 14, filterType: 'lowpass', filterFreq: isLow ? 620 : 1200, echo: 0.6 });
  }

  // Genuine Wooden Door Knock ("Ttok! Ttok! Ttok!" 3 hits at 0ms / 240ms / 480ms)
  function playDoorKnock() {
    var hits = [0, 0.24, 0.48];
    for (var i = 0; i < hits.length; i++) {
      var t = hits[i];
      var pitchJitter = i === 1 ? 0.96 : (i === 2 ? 1.03 : 1.0);
      playTone(190 * pitchJitter, 'triangle', 0.095, t, 0.28, 115 * pitchJitter, {
        filterType: 'lowpass', filterFreq: 540, attackSec: 0.003, echo: 0.18
      });
      playTone(98 * pitchJitter, 'sine', 0.085, t, 0.18, 62 * pitchJitter, {
        attackSec: 0.003
      });
      playFilteredNoise(0.065, t, 'bandpass', 680 * pitchJitter, 320 * pitchJitter, 2.2, 0.26);
    }
  }

  // Enderman-Inspired Spectral Violet Teleport ("Vwoop-Bzzzt!" + Crystal Sparkle)
  function playEnderWarp() {
    playFilteredNoise(0.20, 0, 'bandpass', 380, 2600, 3.2, 0.16, true);
    playTone(210, 'sawtooth', 0.16, 0, 0.10, 980, { filterType: 'bandpass', filterFreq: 1350, filterQ: 2.6, vibratoHz: 32, vibratoDepth: 22, echo: 0.55 });
    playTone(980, 'triangle', 0.22, 0.12, 0.14, 185, { echo: 0.6 });
    playWarmMarimba(1174.66, 0.16, 0.13, 0.24);
    playWarmMarimba(1567.98, 0.21, 0.11, 0.24);
  }

  // Stick-Slip Wooden Haunted Door Creak ("Kiii-iiik...")
  function playCreakDoor() {
    var pulses = [
      { t: 0, f1: 195, f2: 265, d: 0.09 },
      { t: 0.08, f1: 265, f2: 340, d: 0.10 },
      { t: 0.17, f1: 315, f2: 215, d: 0.12 },
      { t: 0.27, f1: 225, f2: 175, d: 0.11 }
    ];
    for (var i = 0; i < pulses.length; i++) {
      var p = pulses[i];
      playTone(p.f1, 'sawtooth', p.d, p.t, 0.075, p.f2, {
        filterType: 'bandpass', filterFreq: 760, filterQ: 3.4, vibratoHz: 26, vibratoDepth: 14, echo: 0.35
      });
    }
  }

  // Thrilling Yet Toddler-Safe Thunder Rumble + Spooky Organ Boo Sting ("Boo!!")
  function playThunderBoo() {
    playTone(95, 'sine', 0.36, 0, 0.22, 34, { attackSec: 0.01 });
    playFilteredNoise(0.46, 0, 'lowpass', 420, 120, 0.9, 0.24);
    // Playful diminished mystery sting -> upward giggle pop!
    var sting = [311.13, 369.99, 440.00, 622.25];
    for (var s = 0; s < sting.length; s++) {
      playTone(sting[s], 'triangle', 0.22, 0.04 + s * 0.018, 0.11, sting[s] * 1.02, { echo: 0.5 });
    }
    playTone(460, 'sine', 0.14, 0.20, 0.15, 760, { echo: 0.3 });
  }

  // "Geum Nawara Ttukttak!" Korean Jing/Gong Shimmer + Golden Treasure Harp!
  function playDokkaebiClub() {
    playTone(174.61, 'triangle', 0.42, 0, 0.20, 146.83, { echo: 0.55 });
    playTone(261.63, 'sawtooth', 0.28, 0, 0.07, 255, { filterType: 'bandpass', filterFreq: 880, filterQ: 3.0, echo: 0.5 });
    playFilteredNoise(0.14, 0, 'highpass', 2400, 1800, 1.2, 0.09);
    var notes = [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98];
    for (var i = 0; i < notes.length; i++) {
      playWarmMarimba(notes[i], 0.04 + i * 0.042, 0.16, 0.26);
    }
  }

  // Crisp Eggshell Crack Transient + Rising Hollow Shell Knock (Stages 1 -> 2 -> 3!)
  function playEggCrack(stage) {
    var s = Math.max(1, Math.min(3, stage || 1));
    var f = 310 + s * 145;
    playFilteredNoise(0.055, 0, 'highpass', 2200 + s * 400, 1400, 1.8, 0.18);
    playTone(f, 'triangle', 0.08, 0, 0.19, f * 1.55, { attackSec: 0.004, echo: 0.25 });
    playWarmMarimba(f * 1.25, 0.035, 0.16, 0.16);
  }

  // Wooden Temple-Block (Moktak) + Marimba Chant Beat ("무-궁-화-꽃-이!")
  function playRedLightChantStep(stepIdx) {
    var scale = [329.63, 392.00, 440.00, 493.88, 587.33];
    var f = scale[Math.max(0, Math.min(scale.length - 1, stepIdx || 0))];
    playFilteredNoise(0.028, 0, 'bandpass', 1750, 1100, 3.2, 0.12);
    playWarmMarimba(f, 0, 0.19, 0.24);
  }

  // Whip-Turn Swoosh + Spotlight Lock Sting ("피었습니다! 얼음!")
  function playRedLightFreeze() {
    playFilteredNoise(0.14, 0, 'bandpass', 1800, 480, 1.8, 0.16);
    playTone(740, 'sawtooth', 0.14, 0, 0.11, 220, { filterType: 'lowpass', filterFreq: 1600, echo: 0.45 });
    playTone(220, 'triangle', 0.26, 0.08, 0.17, 196, { echo: 0.45 });
  }

  // Heavy Wooden Haunted Door Slam + Golden Talisman Bell Ding!
  function playDoorSlam() {
    playTone(132, 'sine', 0.16, 0, 0.26, 38, { attackSec: 0.004 });
    playFilteredNoise(0.14, 0, 'lowpass', 920, 180, 1.2, 0.24);
    playWarmMarimba(1046.5, 0.04, 0.15, 0.30);
    playWarmMarimba(1567.98, 0.09, 0.11, 0.26);
  }

  // Comic Wooden/Bone Xylophone Clatter ("Dal-geu-rak!")
  function playBoneRattle() {
    var freqs = [620, 840, 720, 1080, 560, 960];
    for (var i = 0; i < freqs.length; i++) {
      playFilteredNoise(0.022, i * 0.042, 'bandpass', 2100 + i * 180, 1400, 2.8, 0.14);
      playWarmMarimba(freqs[i], i * 0.042, 0.14, 0.09);
    }
  }

  // Silky Descending Spider Web Zip + Tiny Pluck
  function playSpiderDrop() {
    playTone(880, 'sine', 0.22, 0, 0.13, 260, { vibratoHz: 14, vibratoDepth: 12, echo: 0.35 });
    playTone(520, 'triangle', 0.08, 0.18, 0.12, 680);
  }

  // Crisp Lightning Flash Crack + Soft Rumble
  function playLightningStrike() {
    playFilteredNoise(0.12, 0, 'highpass', 2600, 900, 1.1, 0.22);
    playTone(1350, 'sawtooth', 0.08, 0, 0.11, 210, { filterType: 'bandpass', filterFreq: 1800, filterQ: 1.5 });
    playTone(88, 'sine', 0.38, 0.04, 0.22, 32, { attackSec: 0.01 });
    playFilteredNoise(0.42, 0.05, 'lowpass', 520, 140, 0.9, 0.20);
  }

  // Wing-Flap Swoop ("Pudduk! Shuung!")
  function playBatSwoop() {
    playFilteredNoise(0.11, 0, 'bandpass', 620, 1650, 1.6, 0.15);
    playFilteredNoise(0.11, 0.09, 'bandpass', 1550, 520, 1.6, 0.13);
    playTone(760, 'sine', 0.12, 0.02, 0.08, 1280, { vibratoHz: 20, vibratoDepth: 18, echo: 0.3 });
  }

  // Playful Sneaking Tiptoe Pizzicato Step
  function playTiptoeStep() {
    var f = 320 + Math.random() * 140;
    playTone(f, 'triangle', 0.055, 0, 0.14, f * 1.42, { attackSec: 0.004 });
    playFilteredNoise(0.025, 0, 'bandpass', 1200, 800, 2.2, 0.06);
  }

  // Creaky Treasure Chest Lid Pop + Sparkling Candy/Coin Fanfare!
  function playChestOpen() {
    playCreakDoor();
    playTone(165, 'sine', 0.14, 0.12, 0.16, 440, { echo: 0.3 });
    var notes = [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98];
    for (var i = 0; i < notes.length; i++) {
      playWarmMarimba(notes[i], 0.16 + i * 0.048, 0.17, 0.28);
    }
  }

  // Heavy Bass Thud for Skeleton King Stomps & Door Banging (95Hz -> 34Hz + Low Noise Punch)
  function playHeavyStomp() {
    playTone(95, 'sine', 0.26, 0, 0.30, 34, { attackSec: 0.004 });
    playTone(62, 'triangle', 0.22, 0.01, 0.18, 28, { filterType: 'lowpass', filterFreq: 240 });
    playFilteredNoise(0.19, 0, 'lowpass', 360, 80, 1.0, 0.24);
  }

  // Crackle Electric Zap for Live Swipe Lightning Chain (Bandpass Noise + 1400Hz -> 320Hz Sawtooth)
  function playLightningZap() {
    playFilteredNoise(0.09, 0, 'bandpass', 2800, 950, 2.2, 0.20);
    playTone(1400, 'sawtooth', 0.085, 0, 0.13, 320, { filterType: 'bandpass', filterFreq: 1900, filterQ: 1.8, attackSec: 0.002 });
    playTone(920, 'triangle', 0.06, 0.025, 0.10, 480);
  }

  // Playful Cartoon-Thrill JumpScare-Lite Sting (Tense Chord + Bass Punch -> Cheeky Giggle Lift)
  function playJumpScareSting() {
    playTone(108, 'sine', 0.24, 0, 0.28, 36, { attackSec: 0.003 });
    playFilteredNoise(0.18, 0, 'bandpass', 1400, 420, 1.4, 0.22);
    var chord = [277.18, 329.63, 415.30, 587.33];
    for (var i = 0; i < chord.length; i++) {
      playTone(chord[i], 'sawtooth', 0.22, i * 0.012, 0.085, chord[i] * 1.06, { filterType: 'lowpass', filterFreq: 1900, echo: 0.35 });
    }
    playWarmMarimba(783.99, 0.18, 0.14, 0.18);
    playWarmMarimba(1046.5, 0.24, 0.12, 0.22);
  }

  // Punchy Arcade Magic Rail-Gun Shot (Noise Punch + 780Hz -> 140Hz Square/Triangle Kick)
  function playArcadeShot() {
    playFilteredNoise(0.085, 0, 'bandpass', 2400, 520, 1.1, 0.26);
    playFilteredNoise(0.06, 0, 'lowpass', 620, 110, 0.8, 0.22);
    playTone(780, 'square', 0.095, 0, 0.15, 140, { filterType: 'lowpass', filterFreq: 2600, attackSec: 0.002 });
    playTone(680, 'triangle', 0.11, 0.004, 0.18, 110, { attackSec: 0.002 });
  }

  // Crisp 2-Stage Arcade Reload ("Chak! Chulkuk!" Metallic Clicks + Rising Chime)
  function playArcadeReload() {
    playFilteredNoise(0.045, 0, 'bandpass', 3600, 1800, 3.0, 0.20);
    playTone(1480, 'square', 0.04, 0, 0.085, 920, { filterType: 'bandpass', filterFreq: 2200, filterQ: 2.0, attackSec: 0.002 });
    playFilteredNoise(0.055, 0.11, 'bandpass', 2900, 1250, 2.4, 0.22);
    playTone(1120, 'triangle', 0.055, 0.11, 0.11, 720, { attackSec: 0.002 });
    playWarmMarimba(880.00, 0.16, 0.14, 0.14);
    playWarmMarimba(1174.66, 0.22, 0.15, 0.20);
  }

  // Korean Traditional Buk (Big Round Drum — Deep Warm Boom + Leather Rim)
  function playBukDrum() {
    playTone(126, 'sine', 0.28, 0, 0.34, 58, { attackSec: 0.004 });
    playTone(192, 'triangle', 0.14, 0, 0.16, 94, { attackSec: 0.003 });
    playFilteredNoise(0.06, 0, 'lowpass', 480, 160, 0.9, 0.18);
  }

  // Golden Dokkaebi Bangmangi Club Beat ("Ddook-ddak!" Crisp Wood Knock + Sparkle Ping)
  function playDokkaebiClubBeat() {
    playTone(340, 'triangle', 0.11, 0, 0.24, 150, { attackSec: 0.002 });
    playFilteredNoise(0.045, 0, 'bandpass', 1300, 620, 2.0, 0.18);
    playWarmMarimba(659.25, 0.02, 0.14, 0.18);
    playWarmMarimba(987.77, 0.075, 0.10, 0.16);
  }

  // Korean Golden Temple Spirit Bell (Pure Resonant Shimmering Harmonic Chime)
  function playSpiritBell() {
    playTone(784.0, 'sine', 0.56, 0, 0.20, 780.0, { attackSec: 0.004, echo: 0.45 });
    playTone(1568.0, 'sine', 0.38, 0.004, 0.11, 1560.0, { attackSec: 0.003, echo: 0.38 });
    playTone(2352.0, 'triangle', 0.22, 0.008, 0.07, 2340.0, { attackSec: 0.002 });
  }

  // Korean Hourglass Janggu Drum ("Deong-gi-deok!" Bright Slap + Hollow Warm Resonance)
  function playJangguBeat() {
    playTone(248, 'triangle', 0.12, 0, 0.22, 132, { attackSec: 0.002 });
    playTone(540, 'sine', 0.09, 0.055, 0.19, 320, { attackSec: 0.002 });
    playFilteredNoise(0.055, 0.055, 'bandpass', 2100, 980, 1.8, 0.16);
  }

  // Moonlit Magic Mirror Scan (Crystalline Rising Sweep + Shimmer Chord)
  function playMagicMirrorScan() {
    playTone(523.25, 'sine', 0.22, 0, 0.12, 1174.66, { attackSec: 0.015, echo: 0.42 });
    playWarmMarimba(1046.5, 0.09, 0.11, 0.24);
    playWarmMarimba(1318.5, 0.15, 0.12, 0.28);
    playFilteredNoise(0.14, 0.02, 'bandpass', 2800, 4200, 2.5, 0.07);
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
    ],
    spooky_flashlight: [
      { mel: 440.00, bass: 110.00 }, { mel: 523.25, bass: 0 },
      { mel: 493.88, bass: 123.47 }, { mel: 415.30, bass: 0 },
      { mel: 440.00, bass: 110.00 }, { mel: 0, bass: 164.81 },
      { mel: 392.00, bass: 130.81 }, { mel: 329.63, bass: 0 }
    ],
    dokkaebi_redlight: [
      { mel: 440.00, bass: 110.00 }, { mel: 0, bass: 0 },
      { mel: 493.88, bass: 123.47 }, { mel: 523.25, bass: 0 },
      { mel: 440.00, bass: 110.00 }, { mel: 0, bass: 164.81 },
      { mel: 392.00, bass: 130.81 }, { mel: 0, bass: 0 }
    ],
    dokkaebi_magic: [
      { mel: 440.00, bass: 110.00 }, { mel: 587.33, bass: 0 },
      { mel: 659.25, bass: 146.83 }, { mel: 587.33, bass: 0 },
      { mel: 523.25, bass: 130.81 }, { mel: 440.00, bass: 0 },
      { mel: 392.00, bass: 164.81 }, { mel: 440.00, bass: 0 }
    ],
    spooky_door_watch: [
      { mel: 329.63, bass: 110.00 }, { mel: 0, bass: 0 },
      { mel: 392.00, bass: 130.81 }, { mel: 440.00, bass: 0 },
      { mel: 415.30, bass: 123.47 }, { mel: 0, bass: 0 },
      { mel: 329.63, bass: 110.00 }, { mel: 293.66, bass: 0 }
    ],
    spooky_cobweb_forest: [
      { mel: 392.00, bass: 146.83 }, { mel: 466.16, bass: 0 },
      { mel: 523.25, bass: 130.81 }, { mel: 440.00, bass: 0 },
      { mel: 392.00, bass: 146.83 }, { mel: 587.33, bass: 0 },
      { mel: 523.25, bass: 164.81 }, { mel: 466.16, bass: 0 }
    ],
    spooky_skeleton_crypt: [
      { mel: 293.66, bass: 98.00 }, { mel: 349.23, bass: 0 },
      { mel: 440.00, bass: 110.00 }, { mel: 392.00, bass: 0 },
      { mel: 329.63, bass: 130.81 }, { mel: 293.66, bass: 0 },
      { mel: 261.63, bass: 98.00 }, { mel: 329.63, bass: 0 }
    ],
    dokkaebi_impostor_mirror: [
      { mel: 523.25, bass: 130.81 }, { mel: 622.25, bass: 0 },
      { mel: 587.33, bass: 146.83 }, { mel: 493.88, bass: 0 },
      { mel: 523.25, bass: 130.81 }, { mel: 0, bass: 196.00 },
      { mel: 440.00, bass: 110.00 }, { mel: 392.00, bass: 0 }
    ],
    dokkaebi_flame_escape: [
      { mel: 440.00, bass: 110.00 }, { mel: 523.25, bass: 130.81 },
      { mel: 587.33, bass: 146.83 }, { mel: 523.25, bass: 0 },
      { mel: 493.88, bass: 123.47 }, { mel: 440.00, bass: 110.00 },
      { mel: 392.00, bass: 98.00 }, { mel: 440.00, bass: 0 }
    ],
    dokkaebi_club_rhythm: [
      { mel: 0, bass: 110.00 }, { mel: 0, bass: 0 },
      { mel: 0, bass: 146.83 }, { mel: 0, bass: 0 },
      { mel: 0, bass: 130.81 }, { mel: 0, bass: 0 },
      { mel: 0, bass: 164.81 }, { mel: 0, bass: 0 }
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
    // Throttle rapid toddler mashing (< 750ms) unless priority cheer/greeting
    if (!opts.priority && now - lastSpeakTimestamp < 750) {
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
      // Only speak English when explicitly allowed (e.g., Phonics) AND a verified female English voice is available
      if (opts.allowEnglish === true && en && cachedEnVoice) {
        var uEn = new window.SpeechSynthesisUtterance(en);
        uEn.lang = 'en-US';
        uEn.voice = cachedEnVoice;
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

  // Korean-ONLY Visitor Voice for "똑똑! 누구세요?" (Zero English fallback! Verified cachedKoVoice ONLY!)
  function speakVisitorVoice(koText, isGhost, level) {
    if (muted || typeof window === 'undefined' || !koText) {
      return false;
    }
    var lv = Math.max(1, Number(level) || 1);
    var now = Date.now();
    lastSpeakTimestamp = now;
    speechDuckUntil = now + 3400;

    // Distinct Web Audio cue BEFORE/UNDER voice so 3yo hears Mom vs Ghost immediately!
    if (isGhost) {
      playSpookyCreep({ lowLayer: true });
      playTone(64, 'sine', 1.05, 0, 0.10, 44, { filterType: 'lowpass', filterFreq: 180, echo: 0.55, attackSec: 0.04 });
      playTone(96, 'triangle', 0.92, 0.06, 0.055, 68, {
        vibratoHz: 5.5, vibratoDepth: 6, filterType: 'lowpass', filterFreq: 280, echo: 0.6, attackSec: 0.05
      });
    } else {
      playWarmMarimba(659.25, 0, 0.14, 0.32);
      playWarmMarimba(987.77, 0.045, 0.09, 0.26);
    }

    if (!('speechSynthesis' in window)) {
      return false;
    }
    try {
      refreshPreferredVoices();
      // Strict Korean-ONLY speech: always force Korean locale and attach preferred Korean voice if loaded.
      window.speechSynthesis.cancel();
      var uKo = new window.SpeechSynthesisUtterance(String(koText));
      uKo.lang = 'ko-KR';
      if (cachedKoVoice) {
        uKo.voice = cachedKoVoice;
      }
      uKo.volume = 1.0;
      if (isGhost) {
        if (lv === 1) {
          uKo.pitch = 0.42;
          uKo.rate = 0.76;
        } else if (lv === 2) {
          uKo.pitch = 0.50;
          uKo.rate = 0.80;
        } else {
          uKo.pitch = 0.58;
          uKo.rate = 0.84;
        }
      } else {
        uKo.pitch = 1.26;
        uKo.rate = 0.96;
      }
      window.speechSynthesis.speak(uKo);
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

  function speakByKey(voiceKey, options) {
    var item = BILINGUAL_PHRASES[voiceKey] || BILINGUAL_PHRASES.red_car;
    return speakBilingual(item.en, item.ko, options);
  }

  function playPhonicsChant(letter, soundMode) {
    var upper = typeof letter === 'string' ? letter.toUpperCase() : 'A';
    var code = upper.charCodeAt(0) - 65;
    var noteIdx = ((code % 8) + 8) % 8;
    playXylophoneNote(noteIdx, soundMode || 'xylophone');
    playWarmMarimba(NOTE_FREQS[noteIdx] * 1.25, 0.13, 0.15, 0.16);
    playWarmMarimba(NOTE_FREQS[noteIdx] * 1.5, 0.25, 0.17, 0.24);
    return speakByKey('phonics_' + upper, { allowEnglish: true });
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
    playHeartbeat: playHeartbeat,
    playSpookyCreep: playSpookyCreep,
    playEnderWarp: playEnderWarp,
    playCreakDoor: playCreakDoor,
    playThunderBoo: playThunderBoo,
    playDokkaebiClub: playDokkaebiClub,
    playEggCrack: playEggCrack,
    playRedLightChantStep: playRedLightChantStep,
    playRedLightFreeze: playRedLightFreeze,
    playDoorSlam: playDoorSlam,
    playBoneRattle: playBoneRattle,
    playSpiderDrop: playSpiderDrop,
    playLightningStrike: playLightningStrike,
    playBatSwoop: playBatSwoop,
    playTiptoeStep: playTiptoeStep,
    playChestOpen: playChestOpen,
    playHeavyStomp: playHeavyStomp,
    playLightningZap: playLightningZap,
    playJumpScareSting: playJumpScareSting,
    playArcadeShot: playArcadeShot,
    playArcadeReload: playArcadeReload,
    playBukDrum: playBukDrum,
    playDokkaebiClubBeat: playDokkaebiClubBeat,
    playSpiritBell: playSpiritBell,
    playJangguBeat: playJangguBeat,
    playMagicMirrorScan: playMagicMirrorScan,
    playDoorKnock: playDoorKnock,
    speakVisitorVoice: speakVisitorVoice,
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
