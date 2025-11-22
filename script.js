// --- AUDIO OBJECTS ---
var a1 = new Audio('./audios/1.mp3');
var a2 = new Audio('./audios/2.mp3');
var a3 = new Audio('./audios/3.mp3');
var a4 = new Audio('./audios/4.mp3');
var a5 = new Audio('./audios/5.mp3');
var a6 = new Audio('./audios/6.mp3');
var a7 = new Audio('./audios/7.mp3');

var a8 = new Audio('./audios/8.mp3');
var a9 = new Audio('./audios/9.mp3');
var a10 = new Audio('./audios/10.mp3');
var a11 = new Audio('./audios/11.mp3');
var a12 = new Audio('./audios/12.mp3');
var a13 = new Audio('./audios/13.mp3');
var a14 = new Audio('./audios/14.mp3');
var a15 = new Audio('./audios/15.mp3');

var body = document.body;

// --- CODE -> AUDIO MAPPING ---
var sounds = {
  Digit1: a1,
  Digit2: a2,
  Digit3: a3,
  Digit4: a4,
  Digit5: a5,
  Digit6: a6,
  Digit7: a7,
  KeyQ: a8,
  KeyW: a9,
  KeyE: a10,
  KeyR: a11,
  KeyT: a12,
  KeyY: a13,
  KeyU: a14,
  KeyI: a15
};

// --- COMMON PLAY FUNCTION ---
function playFromCode(code) {
  var audio = sounds[code];
  if (!audio) return;

  audio.currentTime = 0; // restart from beginning
  audio.play();
}

// --- KEYBOARD SE PLAY + ANIMATION ---
body.addEventListener('keydown', function (e) {
  var code = e.code;
  // console.log(code);

  playFromCode(code);

  var activeKey = document.querySelector('[data-code="' + code + '"]');
  if (activeKey) {
    activeKey.classList.add('pressed');

    setTimeout(function () {
      activeKey.classList.remove('pressed');
    }, 100);
  }
});

// --- MOUSE CLICK SE PLAY + ANIMATION ---
var allKeys = document.querySelectorAll('.keys-white, .keys-black');

allKeys.forEach(function (btn) {
  btn.addEventListener('click', function () {
    var code = btn.dataset.code;

    playFromCode(code);

    btn.classList.add('pressed');
    setTimeout(function () {
      btn.classList.remove('pressed');
    }, 100);
  });
});
