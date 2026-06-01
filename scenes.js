// Scene system — add new scenes here as { enter(), exit() }.
// Call setScene("sceneName") from anywhere to transition.
// setScene is async — awaitable, but callers don't need to await it.

const SCENES = {

    standing: {
        enter() {
            roomBg.style.opacity         = 1;
            radio1.style.pointerEvents   = "auto";
            radio2.style.pointerEvents   = "auto";
            radio3.style.pointerEvents   = "auto";
            bed1.style.pointerEvents     = "auto";
            laptop1.style.pointerEvents  = "auto";
            laptopClock.style.visibility = "visible";
            clickZone.style.left         = "3vw";
            clickZone.style.transform    = "";
            setMood("neutral");
        },
        exit() {
            radio1.style.opacity  = 0;
            radio2.style.opacity  = 0;
            radio3.style.opacity  = 0;
            bed1.style.opacity    = 0;
            laptop1.style.opacity = 0;
            radio1.style.pointerEvents   = "none";
            radio2.style.pointerEvents   = "none";
            radio3.style.pointerEvents   = "none";
            bed1.style.pointerEvents     = "none";
            laptop1.style.pointerEvents  = "none";
            laptopClock.style.visibility = "hidden";
        },
    },

    floor: {
        enter() {
            roomBg.style.opacity      = 0;
            clickZone.style.left      = "50%";
            clickZone.style.transform = "translateX(-50%)";
            setMood("floor_neutral");
        },
        exit() {
            roomBg.style.opacity = 1;
        },
    },

};

let currentScene = null;

// ---------------------------------------------------------------------------
// Perlin noise — single-file implementation (2D, based on Ken Perlin's improved)
// ---------------------------------------------------------------------------
const _perm = (() => {
    const p = [151,160,137,91,90,15,131,13,201,95,96,53,194,233,7,225,140,36,103,30,
        69,142,8,99,37,240,21,10,23,190,6,148,247,120,234,75,0,26,197,62,94,252,219,
        203,117,35,11,32,57,177,33,88,237,149,56,87,174,20,125,136,171,168,68,175,74,
        165,71,134,139,48,27,166,77,146,158,231,83,111,229,122,60,211,133,230,220,105,
        92,41,55,46,245,40,244,102,143,54,65,25,63,161,1,216,80,73,209,76,132,187,208,
        89,18,169,200,196,135,130,116,188,159,86,164,100,109,198,173,186,3,64,52,217,
        226,250,124,123,5,202,38,147,118,126,255,82,85,212,207,206,59,227,47,16,58,17,
        182,189,28,42,223,183,170,213,119,248,152,2,44,154,163,70,221,153,101,155,167,
        43,172,9,129,22,39,253,19,98,108,110,79,113,224,232,178,185,112,104,218,246,97,
        228,251,34,242,193,238,210,144,12,191,179,162,241,81,51,145,235,249,14,239,107,
        49,192,214,31,181,199,106,157,184,84,204,176,115,121,50,45,127,4,150,254,138,
        236,205,93,222,114,67,29,24,72,243,141,128,195,78,66,215,61,156,180];
    const t = new Uint8Array(512);
    for (let i = 0; i < 512; i++) t[i] = p[i & 255];
    return t;
})();

function _fade(t) { return t * t * t * (t * (t * 6 - 15) + 10); }
function _lerp(a, b, t) { return a + t * (b - a); }
function _grad(h, x, y) {
    h &= 3;
    const u = h < 2 ? x : y, v = h < 2 ? y : x;
    return ((h & 1) ? -u : u) + ((h & 2) ? -v : v);
}
function perlin2(x, y) {
    const X = Math.floor(x) & 255, Y = Math.floor(y) & 255;
    x -= Math.floor(x); y -= Math.floor(y);
    const u = _fade(x), v = _fade(y);
    const a = _perm[X] + Y, b = _perm[X + 1] + Y;
    return _lerp(
        _lerp(_grad(_perm[a],   x,   y), _grad(_perm[b],   x-1, y),   u),
        _lerp(_grad(_perm[a+1], x,   y-1), _grad(_perm[b+1], x-1, y-1), u),
        v
    );
}

// fbm — fractal brownian motion, 4 octaves, gives the chunky-blob look
function fbm(x, y) {
    let v = 0, a = 0.5, f = 1.0;
    for (let i = 0; i < 4; i++) {
        v += a * perlin2(x * f, y * f);
        f *= 2.1; a *= 0.5;
    }
    return v; // roughly -1..1
}

// ---------------------------------------------------------------------------
// Canvas wipe renderer
// Noise map is precomputed once per transition at low res, then each animation
// frame only does a fast threshold pass — no Perlin calls per frame.
// ---------------------------------------------------------------------------
const _wipeCtx = sceneWipe.getContext("2d");
const WIPE_RES = 6; // 1 noise sample per 6px — fast enough, blobs still look good
let _wipeRaf   = null;
let _wipeSeed  = 0;
let _noiseMap  = null; // Float32Array, precomputed
let _noiseW    = 0;
let _noiseH    = 0;

function _setupCanvas() {
    _noiseW = Math.ceil(window.innerWidth  * 1.2 / WIPE_RES);
    _noiseH = Math.ceil(window.innerHeight * 1.2 / WIPE_RES);
    sceneWipe.width  = _noiseW;
    sceneWipe.height = _noiseH;
}
_setupCanvas();
window.addEventListener("resize", _setupCanvas);

// Bake the noise map for the current seed — called once before each transition
function _bakeNoise() {
    const scale = 0.012;
    _noiseMap = new Float32Array(_noiseW * _noiseH);
    for (let y = 0; y < _noiseH; y++) {
        for (let x = 0; x < _noiseW; x++) {
            // remap fbm -1..1 → 0..1
            _noiseMap[y * _noiseW + x] = (fbm(x * scale + _wipeSeed, y * scale) + 1) * 0.5;
        }
    }
}

// Draw one frame: threshold pass over the precomputed noise map (very fast)
// threshold 0 = fully transparent, 1 = fully black
function _drawWipe(threshold) {
    const edge = 0;
    const half = edge * 0.1;
    const img = _wipeCtx.createImageData(_noiseW, _noiseH);
    const d = img.data;
    for (let i = 0; i < _noiseMap.length; i++) {
        const n   = _noiseMap[i];
        const lo  = threshold - half;
        const hi  = threshold + half;
        const a   = n < lo ? 255 : n > hi ? 0 : ((1 - (n - lo) / edge) * 255 + 0.5) | 0;
        const idx = i * 4;
        d[idx + 3] = a; // r/g/b already 0 (black)
    }
    _wipeCtx.putImageData(img, 0, 0);
}

function _clearWipe() {
    _wipeCtx.clearRect(0, 0, _noiseW, _noiseH);
}

// Animate threshold from→to over ms milliseconds
function _animateWipe(from, to, ms) {
    return new Promise(resolve => {
        const start = performance.now();
        function tick(now) {
            let t = Math.min((now - start) / ms, 1);
            t = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t; // smooth
            _drawWipe(from + (to - from) * t);
            if (t < 1) {
                _wipeRaf = requestAnimationFrame(tick);
            } else {
                _wipeRaf = null;
                resolve();
            }
        }
        _wipeRaf = requestAnimationFrame(tick);
    });
}

// ---------------------------------------------------------------------------
// setScene
// ---------------------------------------------------------------------------
async function setScene(name, { instant = false, intro = false } = {}) {
    if (currentScene === name) return;

    if (instant) {
        if (currentScene && SCENES[currentScene]) SCENES[currentScene].exit();
        currentScene = name;
        if (SCENES[name]) SCENES[name].enter();
        return;
    }

    // intro: enter scene while still black, then reveal only
    if (intro || currentScene === null) {
        currentScene = name;
        if (SCENES[name]) SCENES[name].enter();
        _wipeSeed += 3.7;
        _bakeNoise();
        _drawWipe(1); // start fully black
        sceneWipe.style.pointerEvents = "auto";
        await new Promise(r => setTimeout(r, 20)); // brief pause before reveal
        await _animateWipe(1, 0, 3900);
        _clearWipe();
        sceneWipe.style.pointerEvents = "none";
        return;
    }

    sceneWipe.style.pointerEvents = "auto";

    // bake noise map once for this transition, vary seed so pattern differs
    _wipeSeed += 3.7;
    _bakeNoise();

    // cover: noise threshold 0 → 1 (black spreads in from noise patches)
    await _animateWipe(0, 1, 2400);

    // swap scene while fully black
    if (currentScene && SCENES[currentScene]) SCENES[currentScene].exit();
    currentScene = name;
    if (SCENES[name]) SCENES[name].enter();

    await new Promise(r => setTimeout(r, 80));

    // reveal: noise threshold 1 → 0 (black dries away)
    await _animateWipe(1, 0, 2400);

    _clearWipe();
    sceneWipe.style.pointerEvents = "none";
    if (name === "floor") resetFloorIdle();
    startIdle();
}
