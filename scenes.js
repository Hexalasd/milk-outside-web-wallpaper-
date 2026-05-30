// Scene system — add new scenes here as { enter(), exit() }.
// Call setScene("sceneName") from anywhere to transition.
// setScene is async — awaitable, but callers don't need to await it.

// Elements used across scenes (declared in base.html inline script)
// roomBg, radio1, radio2, radio3, bed1, laptop1, laptopClock, sceneWipe, wipeTurb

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
            roomBg.style.opacity = 0;
            setMood("floor_neutral");
        },
        exit() {
            roomBg.style.opacity = 1;
        },
    },

};

let currentScene = null;
let wipeAnimFrame = null;

// Animate feTurbulence baseFrequency while wipe is active for a living-liquid edge.
function startTurbAnim() {
    let t = 0;
    function tick() {
        t += 0.018;
        const f = 0.012 + Math.sin(t) * 0.004;
        wipeTurb.setAttribute("baseFrequency", f.toFixed(5));
        wipeAnimFrame = requestAnimationFrame(tick);
    }
    tick();
}

function stopTurbAnim() {
    if (wipeAnimFrame) { cancelAnimationFrame(wipeAnimFrame); wipeAnimFrame = null; }
    wipeTurb.setAttribute("baseFrequency", "0.012");
}

function waitTransition(el) {
    return new Promise(resolve => {
        el.addEventListener("transitionend", resolve, { once: true });
    });
}

async function setScene(name, { instant = false } = {}) {
    if (currentScene === name) return;

    // first load or forced instant — no wipe
    if (instant || currentScene === null) {
        if (currentScene && SCENES[currentScene]) SCENES[currentScene].exit();
        currentScene = name;
        if (SCENES[name]) SCENES[name].enter();
        return;
    }

    // block clicks during transition
    sceneWipe.style.pointerEvents = "auto";

    // --- cover: liquid wipe in to black ---
    sceneWipe.className = "";
    // force reflow so removing class registers before re-adding
    void sceneWipe.offsetWidth;
    startTurbAnim();
    sceneWipe.className = "covering";
    await waitTransition(sceneWipe);

    // --- swap scene while screen is black ---
    if (currentScene && SCENES[currentScene]) SCENES[currentScene].exit();
    currentScene = name;
    if (SCENES[name]) SCENES[name].enter();

    // tiny pause at black so the new scene has a frame to render
    await new Promise(r => setTimeout(r, 80));

    // --- reveal: liquid wipe out ---
    sceneWipe.className = "revealing";
    await waitTransition(sceneWipe);

    stopTurbAnim();
    sceneWipe.className = "";
    sceneWipe.style.pointerEvents = "none";
}
