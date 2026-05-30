// skybox rotation, parallax drift, radio/ambience, interactive objects

// ambience
ambienceAudio.volume = 0.25;
ambienceAudio.play().catch(() => {});
playerSfx.volume = 0.5;

const ambienceTracks = [
    "resources/backgroundAmbience/milk4.mp3",
    "resources/backgroundAmbience/milk5.mp3",
    "resources/backgroundAmbience/milk9.mp3",
    "resources/backgroundAmbience/milk10.mp3",
    "resources/backgroundAmbience/milk11.mp3",
    "resources/backgroundAmbience/milk13.mp3",
    "resources/backgroundAmbience/milk16.mp3",
    "resources/backgroundAmbience/milk17.mp3",
    "resources/backgroundAmbience/milk18.mp3",
    "resources/backgroundAmbience/milk19.mp3",
    "resources/backgroundAmbience/milk35.mp3",
    "resources/backgroundAmbience/milk36.mp3",
    "resources/backgroundAmbience/milk37.mp3",
    "resources/backgroundAmbience/milk38.mp3",
];
let currentTrackIndex = 0;

// radio position — fractions of the rendered 16:9 bg canvas
const RADIO_X = 0.620;
const RADIO_W = 0.070;
const RADIO_Y = 0.289;

function positionRadio() {
    const vw = window.innerWidth, vh = window.innerHeight;
    const bgAspect = 16 / 9, winAspect = vw / vh;
    let bgW, bgH, bgX, bgY;
    if (winAspect > bgAspect) {
        bgW = vw; bgH = vw / bgAspect; bgX = 0; bgY = (vh - bgH) / 2;
    } else {
        bgH = vh; bgW = vh * bgAspect; bgY = 0; bgX = (vw - bgW) / 2;
    }
    radio1.style.left  = (bgX + bgW * RADIO_X) + "px";
    radio1.style.top   = (bgY + bgH * RADIO_Y) + "px";
    radio1.style.width = (bgW * RADIO_W) + "px";
    radio1.style.height = "auto";
}
positionRadio();
window.addEventListener("resize", positionRadio);

radio1.addEventListener("mouseenter", () => { radio1.style.opacity = 1; });
radio1.addEventListener("mouseleave", () => { radio1.style.opacity = 0; });
radio1.addEventListener("click", () => {
    currentTrackIndex = (currentTrackIndex + 1) % ambienceTracks.length;
    ambienceAudio.src = ambienceTracks[currentTrackIndex];
    ambienceAudio.play().catch(() => {});
});

// radio2 position — windowsill radio (centre-right of bg)
const RADIO2_X = 0.3567;
const RADIO2_W = 0.0403;
const RADIO2_Y = 0.292;

function positionRadio2() {
    const vw = window.innerWidth, vh = window.innerHeight;
    const bgAspect = 16 / 9, winAspect = vw / vh;
    let bgW, bgH, bgX, bgY;
    if (winAspect > bgAspect) {
        bgW = vw; bgH = vw / bgAspect; bgX = 0; bgY = (vh - bgH) / 2;
    } else {
        bgH = vh; bgW = vh * bgAspect; bgY = 0; bgX = (vw - bgW) / 2;
    }
    radio2.style.left  = (bgX + bgW * RADIO2_X) + "px";
    radio2.style.top   = (bgY + bgH * RADIO2_Y) + "px";
    radio2.style.width = (bgW * RADIO2_W) + "px";
    radio2.style.height = "auto";
}
positionRadio2();
window.addEventListener("resize", positionRadio2);

radio2.addEventListener("mouseenter", () => { radio2.style.opacity = 1; });
radio2.addEventListener("mouseleave", () => { radio2.style.opacity = 0; });
radio2.addEventListener("click", () => {
    currentTrackIndex = (currentTrackIndex + 1) % ambienceTracks.length;
    ambienceAudio.src = ambienceTracks[currentTrackIndex];
    ambienceAudio.play().catch(() => {});
});

// radio3 position
const RADIO3_X = 0.906;
const RADIO3_W = 0.091;
const RADIO3_Y = 0.4037;

function positionRadio3() {
    const vw = window.innerWidth, vh = window.innerHeight;
    const bgAspect = 16 / 9, winAspect = vw / vh;
    let bgW, bgH, bgX, bgY;
    if (winAspect > bgAspect) {
        bgW = vw; bgH = vw / bgAspect; bgX = 0; bgY = (vh - bgH) / 2;
    } else {
        bgH = vh; bgW = vh * bgAspect; bgY = 0; bgX = (vw - bgW) / 2;
    }
    radio3.style.left   = (bgX + bgW * RADIO3_X) + "px";
    radio3.style.top    = (bgY + bgH * RADIO3_Y) + "px";
    radio3.style.width  = (bgW * RADIO3_W) + "px";
    radio3.style.height = "auto";
}
positionRadio3();
window.addEventListener("resize", positionRadio3);

radio3.addEventListener("mouseenter", () => { radio3.style.opacity = 1; });
radio3.addEventListener("mouseleave", () => { radio3.style.opacity = 0; });
radio3.addEventListener("click", () => {
    currentTrackIndex = (currentTrackIndex + 1) % ambienceTracks.length;
    ambienceAudio.src = ambienceTracks[currentTrackIndex];
    ambienceAudio.play().catch(() => {});
});

// bed position — fractions of the rendered 16:9 bg canvas
const BED_X = 0.2855;
const BED_W = 0.4285;
const BED_Y = 0.788;

function positionBed() {
    const vw = window.innerWidth, vh = window.innerHeight;
    const bgAspect = 16 / 9, winAspect = vw / vh;
    let bgW, bgH, bgX, bgY;
    if (winAspect > bgAspect) {
        bgW = vw; bgH = vw / bgAspect; bgX = 0; bgY = (vh - bgH) / 2;
    } else {
        bgH = vh; bgW = vh * bgAspect; bgY = 0; bgX = (vw - bgW) / 2;
    }
    bed1.style.left  = (bgX + bgW * BED_X) + "px";
    bed1.style.top   = (bgY + bgH * BED_Y) + "px";
    bed1.style.width = (bgW * BED_W) + "px";
    bed1.style.height = "auto";
}
positionBed();
window.addEventListener("resize", positionBed);

bed1.addEventListener("mouseenter", () => { bed1.style.opacity = 1; });
bed1.addEventListener("mouseleave", () => { bed1.style.opacity = 0; });
bed1.addEventListener("click", () => {
    if (dialogActive) return;
    dialogActive = true;
    clickZone.style.pointerEvents = "none";
    overlayImg.style.opacity = 1;
    charBox.style.opacity = 1;
    charBox.textContent = "";
    bigClock.style.opacity = 0.1;
    goTo("bed_transition");
});

// laptop screen clock
const CLOCK_SCREEN_X = 0.487;
const CLOCK_SCREEN_Y = 0.28;
const CLOCK_FONT     = 0.10; // font size as fraction of laptop width — lower = smaller
const LAPTOP_ASPECT = 204 / 820; // naturalHeight/naturalWidth of laptop_hover.png

function positionClock() {
    const laptopLeft = parseFloat(laptop1.style.left)  || 0;
    const laptopTop  = parseFloat(laptop1.style.top)   || 0;
    const laptopW    = parseFloat(laptop1.style.width) || 0;
    const ratio      = laptop1.naturalWidth ? laptop1.naturalHeight / laptop1.naturalWidth : LAPTOP_ASPECT;
    const laptopH    = ratio * laptopW;
    laptopClock.style.fontSize  = (laptopW * CLOCK_FONT) + "px";
    laptopClock.style.left      = (laptopLeft + laptopW * CLOCK_SCREEN_X) + "px";
    laptopClock.style.top       = (laptopTop  + laptopH * CLOCK_SCREEN_Y) + "px";
    laptopClock.style.transform = "translateX(-50%)";
}

// laptop position — fractions of the rendered 16:9 bg canvas
const LAPTOP_X = 0.3799;
const LAPTOP_W = 0.0695;  // adjust width here
const LAPTOP_Y = 0.51;

function positionLaptop() {
    const vw = window.innerWidth, vh = window.innerHeight;
    const bgAspect = 16 / 9, winAspect = vw / vh;
    let bgW, bgH, bgX, bgY;
    if (winAspect > bgAspect) {
        bgW = vw; bgH = vw / bgAspect; bgX = 0; bgY = (vh - bgH) / 2;
    } else {
        bgH = vh; bgW = vh * bgAspect; bgY = 0; bgX = (vw - bgW) / 2;
    }
    laptop1.style.left   = (bgX + bgW * LAPTOP_X) + "px";
    laptop1.style.top    = (bgY + bgH * LAPTOP_Y) + "px";
    laptop1.style.width  = (bgW * LAPTOP_W) + "px";
    laptop1.style.height = "auto";
    positionClock();
}
positionLaptop();
window.addEventListener("resize", positionLaptop);

// laptop modes: 0 = small clock on screen, 1 = off, 2 = big clock
let laptopMode = 0;

function applyLaptopMode() {
    if (laptopMode === 0) {
        laptopClock.style.opacity = 1;
        bigClock.style.opacity    = 0;
    } else if (laptopMode === 1) {
        laptopClock.style.opacity = 0;
        bigClock.style.opacity    = 0;
    } else if (laptopMode === 2) {
        laptopClock.style.opacity = 0;
        bigClock.style.opacity    = 1;
    }
}

laptop1.addEventListener("mouseenter", () => { laptop1.style.opacity = 1; });
laptop1.addEventListener("mouseleave", () => { laptop1.style.opacity = 0; });
laptop1.addEventListener("click", () => {
    laptopMode = (laptopMode + 1) % 3;
    applyLaptopMode();
});

function updateClock() {
    const now = new Date();
    const time = [now.getHours(), now.getMinutes(), now.getSeconds()]
        .map(n => String(n).padStart(2, "0")).join(":");
    laptopClock.textContent = time;
    bigClock.textContent    = time;
}

applyLaptopMode();
updateClock();
setInterval(() => { updateClock(); positionClock(); }, 1000);

// skybox rotation
const SKYBOX_COUNT = 89;
skybox.src = `resources/skybox/${Math.floor(SKYBOX_COUNT * Math.random()) + 1}.png`;

setInterval(() => {
    const prev = new Image();
    prev.className = "layer skybox-clone";
    prev.src = skybox.src;
    prev.style.zIndex = skybox.style.zIndex;
    skybox.src = `resources/skybox/${Math.floor(SKYBOX_COUNT * Math.random()) + 1}.png`;
    document.body.appendChild(prev);
    prev.onload = () => {
        setTimeout(() => {
            prev.style.opacity = 0;
            setTimeout(() => document.body.removeChild(prev), 2000);
        }, 500);
    };
}, 8000);

// parallax + autonomous drift
const PARALLAX = 0.015;
const CHAR_PARALLAX = 0.002;  // much subtler than skybox
const DRIFT_AMP = 2.8;
const CHAR_DRIFT_AMP = 0.2;
const DRIFT_SPEED = 0.00015;
let mouseX = 0, mouseY = 0;
let charMouseX = 0, charMouseY = 0;

document.addEventListener("mousemove", e => {
    mouseX    = (e.clientX / window.innerWidth  - 0.5) * -PARALLAX * 100;
    mouseY    = (e.clientY / window.innerHeight - 0.5) * -PARALLAX * 100;
    charMouseX = (e.clientX / window.innerWidth  - 0.5) * -CHAR_PARALLAX * 100;
    charMouseY = (e.clientY / window.innerHeight - 0.5) * -CHAR_PARALLAX * 100;
});

function applySkyboxTransform() {
    const t = Date.now();
    const tx = mouseX + Math.sin(t * DRIFT_SPEED) * DRIFT_AMP;
    const ty = mouseY + Math.cos(t * DRIFT_SPEED * 0.7) * DRIFT_AMP;
    const transform = `translate(${tx}%, ${ty}%)`;
    skybox.style.transform = transform;
    document.querySelectorAll("img.skybox-clone").forEach(el => el.style.transform = transform);

    const ctx = charMouseX + Math.sin(t * DRIFT_SPEED * 1.1) * CHAR_DRIFT_AMP;
    const cty = charMouseY + Math.cos(t * DRIFT_SPEED * 0.8) * CHAR_DRIFT_AMP;
    const charTransform = `translate(${ctx}%, ${cty}%)`;
    charBody.style.transform  = charTransform;
    charEyes.style.transform  = charTransform;
    charMouth.style.transform = charTransform;

    requestAnimationFrame(applySkyboxTransform);
}
applySkyboxTransform();
