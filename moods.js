const SP = "resources/character/characterSprites/standing";

const moods = {
    // arms_down
    neutral: {
        base: `${SP}/arms_down/neutral`,
        bodies: ["neutral_1","neutral_2","neutral_3","neutral_4"],
        eyesOpen:"neutral_1_eyes_open", eyesHalf:"neutral_1_eyes_half", eyesClosed:"neutral_eyes_closed",
        mouthClosed:"neutral_mouth_closed", mouthHalf:"neutral_mouth_half", mouthFull:"neutral_mouth_full",
    },
    sad: {
        base: `${SP}/arms_down/sad`,
        bodies: ["sad_1","sad_2","sad_3"],
        eyesOpen:"sad_1_eyes_open", eyesHalf:"sad_1_eyes_half", eyesClosed:"sad_eyes_closed",
        mouthClosed:"sad_mouth_closed", mouthHalf:"sad_mouth_half", mouthFull:"sad_mouth_full",
    },
    smile: {
        base: `${SP}/arms_down/smile`,
        bodies: ["smile_1","smile_2","smile_3"],
        eyesOpen:"smile_1_eyes_open", eyesHalf:"smile_1_eyes_half", eyesClosed:"smile_eyes_closed",
        mouthClosed:"smile_mouth_closed", mouthHalf:"smile_mouth_half", mouthFull:"smile_mouth_full",
    },
    mad: {
        base: `${SP}/arms_down/mad`,
        bodies: ["mad_1","mad_2","mad_3","mad_4"],
        eyesOpen:"mad_1_eyes_open", eyesHalf:"mad_1_eyes_half", eyesClosed:"mad_eyes_closed",
        mouthClosed:"mad_mouth_closed", mouthHalf:"mad_mouth_half", mouthFull:"mad_mouth_full",
    },
    nerv: {
        base: `${SP}/arms_down/nerv`,
        bodies: ["nerv_1","nerv_2","nerv_3"],
        eyesOpen:"nerv_1_eyes_open", eyesHalf:"nerv_1_eyes_half", eyesClosed:"nerv_eyes_closed",
        mouthClosed:"nerv_mouth_closed", mouthHalf:"nerv_mouth_full", mouthFull:"nerv_mouth_full",
    },
    conf: {
        base: `${SP}/arms_down/conf`,
        bodies: ["conf_1","conf_2","conf_3","conf_4"],
        eyesOpen:"conf_1_eyes_open", eyesHalf:"conf_1_eyes_half", eyesClosed:"conf_eyes_closed",
        mouthClosed:"conf_mouth_closed", mouthHalf:"conf_mouth_half", mouthFull:"conf_mouth_full",
    },

    // arms_crossed
    neutral_crossed: {
        base: `${SP}/arms_crossed/neutral`,
        bodies: ["neutral_1","neutral_2","neutral_3","neutral_4"],
        eyesOpen:"neutral_1_eyes_open", eyesHalf:"neutral_1_eyes_half", eyesClosed:"neutral_eyes_closed",
        mouthClosed:"neutral_mouth_closed", mouthHalf:"neutral_mouth_half", mouthFull:"neutral_mouth_full",
    },
    sad_crossed: {
        base: `${SP}/arms_crossed/sad`,
        bodies: ["sad_1","sad_2","sad_3"],
        eyesOpen:"sad_1_eyes_open", eyesHalf:"sad_1_eyes_half", eyesClosed:"sad_eyes_closed",
        mouthClosed:"sad_mouth_closed", mouthHalf:"neutral_mouth_half", mouthFull:"neutral_mouth_full",
    },
    smile_crossed: {
        base: `${SP}/arms_crossed/smile`,
        bodies: ["smile_1","smile_2","smile_3"],
        eyesOpen:"smile_1_eyes_open", eyesHalf:"smile_1_eyes_half", eyesClosed:"smile_eyes_closed",
        mouthClosed:"smile_mouth_closed", mouthHalf:"smile_mouth_half", mouthFull:"smile_mouth_full",
    },
    mad_crossed: {
        base: `${SP}/arms_crossed/mad`,
        bodies: ["mad_1","mad_2","mad_3"],
        eyesOpen:"mad_1_eyes_open", eyesHalf:"mad_1_eyes_half", eyesClosed:"mad_eyes_closed",
        mouthClosed:"mad_mouth_closed", mouthHalf:"neutral_mouth_half", mouthFull:"neutral_mouth_full",
    },
    nerv_crossed: {
        base: `${SP}/arms_crossed/nerv`,
        bodies: ["nerv_1","nerv_2"],
        eyesOpen:"nerv_1_eyes_open", eyesHalf:"nerv_1_eyes_half", eyesClosed:"nerv_eyes_closed",
        mouthClosed:"nerv_mouth_closed", mouthHalf:"nerv_mouth_half", mouthFull:"nerv_mouth_full",
    },
    conf_crossed: {
        base: `${SP}/arms_crossed/conf`,
        bodies: ["conf_1","conf_2","conf_3"],
        eyesOpen:"conf_1_eyes_open", eyesHalf:"conf_1_eyes_half", eyesClosed:"conf_eyes_closed",
        mouthClosed:"conf_mouth_closed", mouthHalf:"conf_mouth_half", mouthFull:"conf_mouth_full",
    },
    zout_crossed: {
        base: `${SP}/arms_crossed/zout`,
        bodies: ["zout_1","zout_2"],
        eyesOpen:"zout_1_eyes_open", eyesHalf:"zout_1_eyes_half", eyesClosed:"zout_eyes_closed",
        mouthClosed:"zout_mouth_closed", mouthHalf:"zout_mouth_half", mouthFull:"zout_mouth_full",
    },

    // one_arm
    neutral_one: {
        base: `${SP}/one_arm/neutral`,
        bodies: ["neutral_1","neutral_2","neutral_3"],
        eyesOpen:"neutral_1_eyes_open", eyesHalf:"neutral_1_eyes_half", eyesClosed:"neutral_eyes_closed",
        mouthClosed:"neutral_mouth_closed", mouthHalf:"neutral_mouth_half", mouthFull:"neutral_mouth_full",
    },
    sad_one: {
        base: `${SP}/one_arm/sad`,
        bodies: ["sad_1","sad_2","sad_3"],
        eyesOpen:"sad_1_eyes_open", eyesHalf:"sad_1_eyes_half", eyesClosed:"sad_eyes_closed",
        mouthClosed:"sad_mouth_closed", mouthHalf:"sad_mouth_half", mouthFull:"sad_mouth_full",
    },
    smile_one: {
        base: `${SP}/one_arm/smile`,
        bodies: ["smile_1","smile_2","smile_3"],
        eyesOpen:"smile_1_eyes_open", eyesHalf:"smile_1_eyes_half", eyesClosed:"smile_eyes_closed",
        mouthClosed:"smile_mouth_closed", mouthHalf:"smile_mouth_half", mouthFull:"smile_mouth_full",
    },
    mad_one: {
        base: `${SP}/one_arm/mad`,
        bodies: ["mad_1","mad_2","mad_3","mad_4"],
        eyesOpen:"mad_1_eyes_open", eyesHalf:"mad_1_eyes_half", eyesClosed:"mad_eyes_closed",
        mouthClosed:"mad_mouth_closed", mouthHalf:"mad_mouth_half", mouthFull:"mad_mouth_full",
    },
    nerv_one: {
        base: `${SP}/one_arm/nerv`,
        bodies: ["nerv_1","nerv_2","nerv_3"],
        eyesOpen:"nerv_1_eyes_open", eyesHalf:"nerv_1_eyes_half", eyesClosed:"nerv_eyes_closed",
        mouthClosed:"nerv_mouth_closed", mouthHalf:"nerv_mouth_full", mouthFull:"nerv_mouth_full",
    },
    conf_one: {
        base: `${SP}/one_arm/conf`,
        bodies: ["conf_1","conf_2","conf_3","conf_4"],
        eyesOpen:"conf_1_eyes_open", eyesHalf:"conf_1_eyes_half", eyesClosed:"conf_eyes_closed",
        mouthClosed:"conf_mouth_closed", mouthHalf:"conf_mouth_half", mouthFull:"conf_mouth_full",
    },

    // cg_floor
    floor_neutral: {
        base: "resources/character/characterSprites/cg_floor",
        bodies: ["1"],
        eyesOpen:"eyes_open", eyesHalf:"eyes_half", eyesClosed:"eyes_closed",
        mouthClosed:"mouth_closed", mouthHalf:"mouth_half", mouthFull:"mouth_full",
    },
    floor_right: {
        base: "resources/character/characterSprites/cg_floor",
        bodies: ["1"],
        eyesOpen:"eyes_open_right", eyesHalf:"eyes_half_right", eyesClosed:"eyes_closed",
        mouthClosed:"mouth_closed", mouthHalf:"mouth_half", mouthFull:"mouth_full",
    },
};

let currentMood = moods.neutral;

function setMood(moodKey) {
    currentMood = moods[moodKey] || moods.neutral;
    charBody.src = `${currentMood.base}/${currentMood.bodies[0]}.png`;
    charEyes.src = `${currentMood.base}/${currentMood.eyesOpen}.png`;
    charMouth.src = `${currentMood.base}/${currentMood.mouthClosed}.png`;
}
