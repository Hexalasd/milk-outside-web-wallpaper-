// dialogue engine — goTo(), typeText(), speakLine(), UI helpers

let dialogActive = false;
let talkingState = "end";
let typeInterval = null;
let pendingAdvance = null;
let skipEl = null, skipTarget = null;

function waitClick() {
    return new Promise(resolve => {
        pendingAdvance = resolve;
        screenClick.style.display = "block";
    });
}

screenClick.onclick = () => {
    if (typeInterval) { skipType(); return; }
    if (pendingAdvance) {
        const fn = pendingAdvance;
        pendingAdvance = null;
        screenClick.style.display = "none";
        fn();
    }
};

function skipType() {
    if (!typeInterval || !skipEl || !skipTarget) return;
    clearInterval(typeInterval);
    typeInterval = null;
    skipEl.textContent = skipTarget;
    skipEl = null; skipTarget = null;
    stopTalking();
    if (pendingAdvance) screenClick.style.display = "block";
}

function stopTalking() {
    talkAudio.pause();
    talkAudio.currentTime = 0;
    talkSobAudio.pause();
    talkSobAudio.currentTime = 0;
    talkingState = "end";
}

function typeText(el, text, onDone) {
    el.textContent = "";
    skipEl = el; skipTarget = text;
    let i = 0;
    typeInterval = setInterval(() => {
        el.textContent += text[i++];
        if (i === text.length) {
            clearInterval(typeInterval);
            typeInterval = null;
            skipEl = null; skipTarget = null;
            if (onDone) onDone();
        }
    }, 25);
}

let eyeOverride = null; // null | "open" | "half" | "closed"
let blinkLocked = false;

function applyEyeOverride() {
    if (!eyeOverride) return;
    const map = { open: currentMood.eyesOpen, half: currentMood.eyesHalf, closed: currentMood.eyesClosed };
    charEyes.src = `${currentMood.base}/${map[eyeOverride]}.png`;
}

function speakLine(entry) {
    // in floor scene, only allow floor_* moods — block standing moods
    const moodKey = (currentScene === "floor" && !(entry.mood || "").startsWith("floor_"))
        ? "floor_neutral"
        : (entry.mood || "neutral");
    setMood(moodKey);

    // eye override
    eyeOverride = entry.eyes || null;
    blinkLocked = !!eyeOverride;
    if (eyeOverride) applyEyeOverride();

    if (entry.silent) {
        talkingState = "end";
    } else {
        talkingState = "half_open";
        const voice = entry.sob ? talkSobAudio : talkAudio;
        voice.volume = 0.5;
        voice.play();
    }

    charBox.style.opacity = 1;
    return new Promise(resolve => {
        typeText(charBox, "- " + entry.text, () => {
            stopTalking();
            eyeOverride = null;
            blinkLocked = false;
            resolve();
        });
    });
}

function showChoices(node) {
    choiceMenu.innerHTML = "";
    node.options.forEach(opt => {
        const btn = document.createElement("button");
        btn.className = "choice-btn" + (opt.disabled ? " disabled" : "");
        btn.textContent = opt.label;
        if (!opt.disabled) {
            btn.style.pointerEvents = "auto";
            btn.onclick = () => goTo(opt.next);
        }
        choiceMenu.appendChild(btn);
    });
    choiceMenu.style.opacity = 1;
    choiceMenu.style.pointerEvents = "auto";
    playerSfx.currentTime = 0; playerSfx.play().catch(() => {});
}

function hideChoices() {
    choiceMenu.style.opacity = 0;
    choiceMenu.style.pointerEvents = "none";
    choiceMenu.innerHTML = "";
}

function hideUI() {
    overlayImg.style.opacity = 0;
    playerBox.style.opacity = 0;
    charBox.style.opacity = 0;
    hideChoices();
    playerBox.textContent = "";
    charBox.textContent = "";
    screenClick.style.display = "none";
    bigClock.style.opacity = (typeof laptopMode !== "undefined" && laptopMode === 2) ? 1 : 0;
}

function endDialog() {
    hideUI();
    setMood(currentScene === "floor" ? "floor_neutral" : "neutral");
    dialogActive = false;
    clickZone.style.pointerEvents = "auto";
    startIdle();
}

async function goTo(nodeId) {
    const node = dialogTree[nodeId];
    if (!node) { endDialog(); return; }

    if (node.type === "say") {
        hideChoices();
        charBox.style.opacity = 0;
        charBox.textContent = "";

        if (node.player) {
            playerBox.textContent = node.player;
            playerBox.style.opacity = 1;
            playerSfx.currentTime = 0; playerSfx.play().catch(() => {});
            await waitClick();
            playerBox.style.opacity = 0;
        }

        const reply = node.replies[Math.floor(Math.random() * node.replies.length)];
        await speakLine(reply);
        await waitClick();
        goTo(reply.next || node.next || null);

    } else if (node.type === "choice") {
        charBox.style.opacity = 0;
        charBox.textContent = "";
        playerBox.style.opacity = 0;
        showChoices(node);

    } else if (node.type === "scene") {
        // scene transition node: { type:"scene", scene:"sceneName", next:"nodeId" }
        await setScene(node.scene);
        goTo(node.next || null);

    } else if (node.type === "end" || !node.type) {
        endDialog();
    }
}

clickZone.onclick = () => {
    if (dialogActive) return;
    dialogActive = true;
    resetIdle();
    clickZone.style.pointerEvents = "none";
    overlayImg.style.opacity = 1;
    charBox.style.opacity = 1;
    charBox.textContent = "";
    bigClock.style.opacity = 0.1;
    goTo(currentScene === "floor" ? "greet_floor" : "greet");
};

// mouth animation
setInterval(() => {
    switch (talkingState) {
        case "closed":     charMouth.src = `${currentMood.base}/${currentMood.mouthClosed}.png`; talkingState = "half_open";   break;
        case "half_open":  charMouth.src = `${currentMood.base}/${currentMood.mouthHalf}.png`;   talkingState = "open";        break;
        case "half_closed":charMouth.src = `${currentMood.base}/${currentMood.mouthHalf}.png`;   talkingState = "closed";      break;
        case "open":       charMouth.src = `${currentMood.base}/${currentMood.mouthFull}.png`;   talkingState = "half_closed"; break;
        case "end":        charMouth.src = `${currentMood.base}/${currentMood.mouthClosed}.png`; break;
        case "idle_sleep": break; // mouth locked by idle system — do nothing
    }
}, 100);

// blink animation
let blinkCountdown = Math.floor(6000 * Math.random()) + 6000;
setInterval(() => {
    if (blinkLocked) { if (eyeOverride) applyEyeOverride(); return; }
    blinkCountdown -= 500;
    if (blinkCountdown <= 0) {
        charEyes.src = `${currentMood.base}/${currentMood.eyesHalf}.png`;
        setTimeout(() => {
            charEyes.src = `${currentMood.base}/${currentMood.eyesClosed}.png`;
            setTimeout(() => {
                charEyes.src = `${currentMood.base}/${currentMood.eyesHalf}.png`;
                setTimeout(() => { charEyes.src = `${currentMood.base}/${currentMood.eyesOpen}.png`; }, 150);
            }, 300);
        }, 150);
        blinkCountdown = Math.floor(6000 * Math.random()) + 6000;
    }
}, 500);
