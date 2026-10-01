// uhhh comportamiento en reposo — solo se ejecuta cuando dialogActive es false.
// escena standing: tras 10s de inactividad → mood aleatorio + ojos aleatorios (abierto/medio)
// escena floor:    cada 30s → los ojos pasan abierto→medio→cerrado, se quedan cerrados hasta el reset
//
// resetIdle() — llámalo cuando empieza el diálogo para restaurar el estado y parar los timers.

const IDLE_STANDING_DELAY = 20_000;
const IDLE_FLOOR_STEP     = 30_000;

const IDLE_STANDING_MOODS = [
    "neutral", "sad", "smile", "mad", "nerv", "conf",
    "neutral_crossed", "sad_crossed", "smile_crossed", "mad_crossed",
    "nerv_crossed", "conf_crossed", "zout_crossed",
    "neutral_one", "sad_one", "smile_one", "mad_one", "nerv_one", "conf_one",
];

let _idleTimer   = null;
let _idleActive  = false;
let _floorStep   = 0;

function _clearTimer() {
    if (_idleTimer) { clearTimeout(_idleTimer); _idleTimer = null; }
}

function _applyEyes(state) {
    const map = { open: currentMood.eyesOpen, half: currentMood.eyesHalf, closed: currentMood.eyesClosed };
    charEyes.src = `${currentMood.base}/${map[state]}.png`;
}

function _doStandingIdle() {
    if (dialogActive || currentScene !== "standing") return;
    _idleActive = true;

    let key;
    do { key = IDLE_STANDING_MOODS[Math.floor(Math.random() * IDLE_STANDING_MOODS.length)]; }
    while (moods[key] === currentMood);

    setMood(key);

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
        charMouth.src = `${currentMood.base}/${currentMood.mouthHalf}.png`;
        talkingState = "idle_sleep";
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

function resetIdle() {
    _clearTimer();
    _idleActive = false;
    blinkLocked = false;
    if (talkingState === "idle_sleep") talkingState = "end";
    setMood(currentScene === "floor" ? "floor_neutral" : "neutral");
}

function startIdle() {
    _clearTimer();
    _idleActive = false;
    if (currentScene === "standing") _scheduleStanding();
    else if (currentScene === "floor") _scheduleFloor();
}

function resetFloorIdle() {
    _floorStep = 0;
}
