// Idle behaviour — runs only when dialogActive is false.
// standing scene: after 10s inactivity → random mood + random eyes (open/half)
// floor scene:    every 30s → eyes step open→half→closed, stays closed until reset
//
// resetIdle() — call when dialogue starts to restore state and stop timers.

const IDLE_STANDING_DELAY = 20_000;
const IDLE_FLOOR_STEP     = 30_000;

// moods available for standing idle (excludes floor_neutral)
const IDLE_STANDING_MOODS = [
    "neutral", "sad", "smile", "mad", "nerv", "conf",
    "neutral_crossed", "sad_crossed", "smile_crossed", "mad_crossed",
    "nerv_crossed", "conf_crossed", "zout_crossed",
    "neutral_one", "sad_one", "smile_one", "mad_one", "nerv_one", "conf_one",
];

let _idleTimer   = null;
let _idleActive  = false;   // true while idle state is displayed
let _floorStep   = 0;       // 0=open 1=half 2=closed

// ── helpers ──────────────────────────────────────────────────────────────────

function _clearTimer() {
    if (_idleTimer) { clearTimeout(_idleTimer); _idleTimer = null; }
}

function _applyEyes(state) {
    // state: "open" | "half" | "closed"
    const map = { open: currentMood.eyesOpen, half: currentMood.eyesHalf, closed: currentMood.eyesClosed };
    charEyes.src = `${currentMood.base}/${map[state]}.png`;
}

// ── standing idle ─────────────────────────────────────────────────────────────

function _doStandingIdle() {
    if (dialogActive || currentScene !== "standing") return;
    _idleActive = true;

    // pick a random mood different from current
    let key;
    do { key = IDLE_STANDING_MOODS[Math.floor(Math.random() * IDLE_STANDING_MOODS.length)]; }
    while (moods[key] === currentMood);

    setMood(key);

    // randomly set half eyes and lock blink so the loop doesn't override it
    if (Math.random() < 0.5) {
        charEyes.src = `${currentMood.base}/${currentMood.eyesHalf}.png`;
        blinkLocked = true;
    } else {
        blinkLocked = false;
    }

    _idleTimer = setTimeout(_doStandingIdle, IDLE_STANDING_DELAY);
}

function _scheduleStanding() {
    _clearTimer();
    _idleActive = false;
    _idleTimer = setTimeout(_doStandingIdle, IDLE_STANDING_DELAY);
}

// ── floor idle ────────────────────────────────────────────────────────────────

function _doFloorStep() {
    if (dialogActive || currentScene !== "floor") return;
    _idleActive = true;
    _floorStep = Math.min(_floorStep + 1, 3);
    blinkLocked = true;

    if (_floorStep <= 2) {
        const states = ["open", "half", "closed"];
        _applyEyes(states[_floorStep]);
        _idleTimer = setTimeout(_doFloorStep, IDLE_FLOOR_STEP);
    } else {
        // step 3: eyes closed, mouth half-open (sleeping)
        charMouth.src = `${currentMood.base}/${currentMood.mouthHalf}.png`;
        talkingState = "idle_sleep"; // prevents mouth loop from writing mouthClosed
    }
}

function _scheduleFloor() {
    _clearTimer();
    _idleActive = false;
    _floorStep = 0;
    blinkLocked = false;
    if (talkingState === "idle_sleep") talkingState = "end";
    setMood("floor_neutral");
    _idleTimer = setTimeout(_doFloorStep, IDLE_FLOOR_STEP);
}

// ── public API ────────────────────────────────────────────────────────────────

// Called by engine when dialogue starts — freeze idle, restore sprite to currentMood
function resetIdle() {
    _clearTimer();
    _idleActive = false;
    blinkLocked = false;
    if (talkingState === "idle_sleep") talkingState = "end";
    setMood(currentScene === "floor" ? "floor_neutral" : "neutral");
}

// Called when dialogue ends or scene changes — restart the appropriate idle timer
function startIdle() {
    _clearTimer();
    _idleActive = false;
    if (currentScene === "standing") _scheduleStanding();
    else if (currentScene === "floor") _scheduleFloor();
}

// reset floor eye step when returning to floor (so eyes start open again)
function resetFloorIdle() {
    _floorStep = 0;
}
