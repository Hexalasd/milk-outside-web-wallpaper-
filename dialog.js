// Árbol de diálogo — edita este archivo para añadir/cambiar diálogos.
//
// TIPOS DE NODO:
//   say    — el personaje habla (aleatorio de replies[]), espera clic, pasa al siguiente
//   choice — muestra botones de opción, cada opción tiene su propio next
//   end    — cierra el diálogo
//
// CAMPOS DEL NODO SAY:
//   player: "texto"  — burbuja del jugador mostrada antes de que hable el personaje (opcional)
//   replies: [...]   — array de objetos reply, se elige uno al azar
//   next: "nodeId"   — a dónde ir después (se puede sobrescribir por reply)
//
// CAMPOS DE REPLY:
//   text: "..."            — texto del diálogo
//   mood: "moodKey"        — pose+emoción del sprite a usar
//   next: "nodeId"         — sobrescribe el next del nodo para este reply (opcional)
//   sob:  true             — usa talkSob.ogg en vez de talk.ogg (opcional)
//   silent: true           — sin voz, sin animación de boca (opcional)
//   eyes: "open|half|closed" — fija los ojos a este estado, desactiva el parpadeo (opcional)
//
// MOODS DISPONIBLES:
//   arms_down:    neutral, sad, smile, mad, nerv, conf
//   arms_crossed: neutral_crossed, sad_crossed, smile_crossed, mad_crossed, nerv_crossed, conf_crossed, zout_crossed
//   one_arm:      neutral_one, sad_one, smile_one, mad_one, nerv_one, conf_one

const dialogTree = {

    greet: {
        type: "say",
        player: "(hey.)",
        replies: [
            { text: "look who's back",            mood: "conf_crossed"  },
            { text: "Oh, hi.",           mood: "zout_crossed"  },
            { text: "hey.",                          mood: "nerv_crossed"  },
            { text: "Aren't you even a little bit happy? Not even the slightest bit?",                          mood: "nerv_crossed"  },
            { text: "why so dry.",                          mood: "nerv_crossed"  },
            { text: "hello.",         mood: "smile_one" },
            { text: "hey, you finally returned.",           mood: "smile_crossed" },
        ],
        next: "main_choices",
    },

    main_choices: {
        type: "choice",
        options: [
            { label: "(So, what are you thinking?)", next: "thinking" },
            { label: "(what do you want to do?)",          next: "ready" },
            { label: "(you're not ready)",          disabled: true   },
        ],
    },
 
    thinking: {
        type: "say",
        player: "(So, what are you thinking?)",
        replies: [
           { text: "That I need to keep my mouth shut...Yeah, you know what, that's my dream! Keep my mouth shut, never ever get up from bed, never see or hear anything... Just dream on and on... oh, why is everything so terrible?", mood: "sad", next: "dream_response" },
           
            { text: "I start panicking as soon as I get in a multiple choice situation. I'll just keep changing my mind and end up crying and running away. Do you want that to happen?", mood: "nerv_crossed", next: "panick_response"   },
            { text: "I start panicking as soon as I get in a multiple choice situation. I'll just keep changing my mind and end up crying and running away. Do you want that to happen?", mood: "nerv_crossed", next: "panick_response"   },
            { text: "Sometimes, I feel like the whole world pretends to be crazy. As if it's trying to make me believe in something that doesn't exist.",                                mood: "mad_crossed",    next: "balcony_response"  },
            { text: "Everything around me was created for my sake. To deceive, trick, confuse me... If that's true, I guess I'm not so crazy myself, after all?",                       mood: "zout_crossed"    },
            { text: "I don't like when this happens. I want to remember certain things only when I want to.",                                                                            mood: "nerv_crossed",   next: "worried_response" },
            { text: "From around every corner, every balcony, ceiling, attic, wall... I always feel many pairs of watchful eyes directed at me. And now they watch me from the screens, too.", mood: "nerv_crossed" },
            { text: "I'm also scared that when something bad happens, something way worse will happen!",                                                                                 mood: "mad_crossed"     },
            { text: "I can't remember the name of the modeling program I used to use... was it called blunder....?",                                                               mood: "sad_crossed"    },
            { text: "Did you miss your freedom",                                                               mood: "smile"    },
            { text: "nine days isnt that long",                                                               mood: "smile"    },
            { text: "how long do you think it will last?",                                                               mood: "smile"    },
 
            { text: "I start counting in my mind. Two squared, two by two squared, a square squared, a square pyramid squared, a pyramidal structure cubed, a pyramidal structure hypercubed...", mood: "zout_crossed", eyes: "closed", silent: true, next:"counting_response" },


            { text: "Everything that happened next, happened after something, that led to everything that happened, after what had happened.",                                             mood: "zout_crossed" },
            { text: "It's empty here, and it makes me feel neither good nor bad.",                                                                                                       mood: "zout_crossed", next: "empty_response" },
            { text: "If I lose something then find it again it's just going back to start point. No changes at all. A zero sum game.",                                                   mood: "zout_crossed", next: "zerosumgame_response" },
            { text: "A billion pounds of concrete and a million miles of emptiness. It's impossible to stay sane when you're near cosmic numbers like that, looking at them, touching them. Even thinking of them makes me feel unimaginable horror.", mood: "neutral_crossed", eyes: "closed", silent: true },
            { text: "who the hell is steve jobs?",                                                   mood: "mad_crossed" },
            { text: "they can't watch me from the radios but they sure can hear me from them.",                                                   mood: "mad_crossed" },

            { text: "When I try to say what I think out loud, I tend to make mistakes. If I make just a single one, everything that comes after contradicts my thoughts. And I end up with the opposite position.", mood: "sad_one" },
   
            { text: "I can create a whole world with them (my thoughts). This place is safe, and nothing bad will happen here. Nothing good will happen either, though.",                              mood: "sad_one"     },
            { text: "I'm all alone, but at the same time it feels like I'm not. There are a lot of thoughts in my head, they always keep me entertained.",                              mood: "neutral_one", next: "alone_response" },

      
            { text: "I've spent months memorizing the location of every item in my room. That's why I can see them so clearly and vividly. You won't get it.",                           mood: "conf_one"    },
            { text: "I definitely feel. Sometimes that's more than enough.",                                                                                                             mood: "neutral", next: "feel_response" },
            { text: "I want to sleep, of course! Hoping that tomorrow will come only after a year, or a decade. Imagining myself to be outside of my mortal shell, but at the same time still being me. Ridiculous, like milk outside a bag of milk. And yet...", mood: "nerv", next: "sleep_response" },
            { text: "You don't have to talk out loud for me to understand that you're worried about me. I know that already.",                                                           mood: "neutral" },
            { text: "I had a friend online, my best friend! Even if the combination of letters he used instead of his name wasn't that cool... Come to think of it, the combination of pixels he used instead of his face was also boring and unattractive. He broke the rules of being online... why was he doing that?", mood: "nerv_crossed", next: "friend_response" },
        ],
        next: "end",
    },

    ready: {
        type: "say",
        replies: [
            { text: "That's the spirit!", mood: "smile_one" },
            { text: "Um...let me think...", mood: "smile_one", eyes:"closed" },
        ],
        next: "activities",
    },

    activities: {
        type: "say",
        replies: [
            { text: "...What do I want to do", mood: "smile_crossed", eyes:"closed", silent: true },
        ],
        next: "activities1",
    },

    activities1: {
        type: "say",
        replies: [
            { text: "...", mood: "neutral_crossed", eyes:"closed", silent: true },
        ],
        next: "activities2",
    },

    activities2: {
        type: "say",
        replies: [
            { text: "...", mood: "nerv_crossed", eyes:"closed", silent: true },
        ],
        next: "activities3",
    },

    activities3: {
        type: "say",
        player: "(and?)",
        replies: [
            { text: "I..I think it will be better if you chose what to do, like the other day, remember?", mood: "nerv_crossed", eyes:"closed",},
        ],
        next: "activities4",
    },

    activities4: {
        type: "choice",
        player: "(and?)",
        options: [
            { label: "(gosh)", next: "activities4a" },
            { label: "(You've already proven that you're able to make decisions. Why not continue on that road?)", next: "activities4b" }
    
        ],
        next: "activities4a",
    },
    
    activities4b: {
        type: "say",
        replies: [
            { text: "I know ... but now it's not the time to get serious", mood: "mad_one" },
        ],
        next: "activities4b1",
    },

    activities4b1: {
        type: "say",
        player: "(Ok, your choice then (pun intended).)",
        replies: [
            { text: "At least I'm making the effort.", mood: "mad_crossed" },
        ],
        next: "acceptance_response",
    },

    activities4a: {
        type: "say",
        replies: [
            { text: "hey don't be mean...I'm trying my best here.", mood: "sad" },
        ],
        next: "acceptance_response",
    },

    acceptance_response: {
        type: "choice",
        options: [
            { label: "(you know why this is dumb right?)", next: "dumb" },
            { label: "(you have better things to do.)", next: "end" },
        ],
    },

    dumb: {
        type: "say",
        replies: [
            { text: "...", mood: "smile", silent: true },
        ],
        next: "dumb1",
    },

     dumb1: {
        type: "say",
        replies: [
            { text: "I have no idea of what you're talking about.", mood: "conf_one" },
        ],
        next: "act_menu",
    },

        act_menu: {
            type: "choice",
            options: [
                { label: "(you wanna play some games?)", next: "games" },
                { label: "(the thoughts things again?)", next: "thoughts" },
                { label: "(how about you just go to bed?)", next: "bed" },
            ],
        },

    thoughts: {
    type: "say",
    replies: [
        { text: "Oh yeah, the fireflies, that was interesting, we can do that again.", mood: "smile" },
    ],
    next: "thoughts2",
    },

    thoughts2: {
        type: "choice",
        options: [
            { label: "(do you even remember what happened yesterday, we are not doing that again?)", next: "thoughts3" },
            { label: "(sure)", next: "act_menu", disabled: true},
        ],
    },

    thoughts3: {
        type: "say",
        replies: [
            { text: "yeah I- I guess you're right...", mood: "sad_one" },
        ],
        next: "thoughts4",
    },
 
    thoughts4: {
        type: "say",
        player: "(I'm trying to help you, so, no more fireflies.)",
        replies: [
            { text: "...", mood: "sad_crossed", eyes: "closed", sob: true },
        ],
        next: "thoughts5",
    },
    
    thoughts5: {
        type: "say",
        player: "(say it!)",
        replies: [
            { text: "no more fireflies", mood: "zout_crossed", sob: true },
        ],
        next: "act_menu",
    },

    games: {
        type: "say",
        replies: [
            { text: "god no... and even if I wanted to, the laptop has been stuck in this creepy clock mode and it isn't responding to anything, I even tried unplugging it.", mood: "nerv_one" },
        ],
        next: "games1",
    },

     games1: {
        type: "choice",
        options: [
                { label: "(huh, weirdly convenient)", next: "games2" },
                { label: "(did you try clicking on it?)", next: "games3" },
                { label: "(let's do something else then)", next: "act_menu" },
        ],
        next: "act_menu",
    },

    games2: {
        type: "say",
        replies: [
            { text: "I know, right", mood: "conf_crossed" },
        ],
        next: "act_menu",
    },

    games3: {
        type: "say",
        replies: [
            { text: "oh...", mood: "zout_crossed" },
        ],
        next: "act_menu",
    },



    dream_response: {
        type: "choice",
        options: [
            { label: "(you're making this harder for yourself)", next: "dream_response3" },
            { label: "(...)",                                    next: "end"          },
        ],
    },

    dream_response1: {
        type: "say",
        options: [
            
        ],
        next: "dream_response3",
    },

    dream_response3: {
        type: "say",
        player: "(...)",
        replies: [
            { text: "I know. But knowing doesn't make it any easier.", mood: "sad_one", sob:true    },
        ],
        next: "end",
    },
 

    "panick_response" : {
        type: "choice",
        options: [
            { label: "(why would that happen, you're not even choosing anything right now.)", next: "panick_response2" },
            { label: "(*stay quiet on purpose*)",                                    next: "panick_response2A"          },
        ],
        next: "end",
     },

     "panick_response2A" :{
        type: "say",
        replies: [
            { text: "...", mood: "nerv_crossed",     next: "panick_response2A1",silent: true  },
        ],
        next: "end",
     },
 
     "panick_response2A1" :{
        type: "say",
        replies: [
            { text: "...", mood: "nerv",     next: "panick_response2A2",silent: true  },
        ],
        next: "end",
     },

     "panick_response2A2" :{
        type: "say",
        replies: [
            { text: "...hello?", mood: "nerv", next: "panick_response2A3"},
        ],
        next: "end",
     },

     "panick_response2A3" :{
        type: "say",
        replies: [
            { text: "...", mood: "sad", next: "panick_response2A4",silent: true },
        ],
        next: "end",
     },


     "panick_response2A4" :{
        type: "say",
        replies: [
            { text: "please don't go", mood: "nerv", sob:true, next: "panick_response2A5", eyes: "half" },
        ],
        next: "end",
     },


     panick_response2A5 :{
        type: "say",
        player: "(Fine, just stop whining.)",
        replies: [
                { text: "(sniff)...mean.", mood: "mad_crossed",},
        ],
        next: "end",
    },

    panick_response2 :{
        type: "say",
        replies: [
            { text: "of course we're choosing something dummy, we're always choosing something", mood: "mad_crossed",     next: "panick_response2B" },
        ],
        next: "end",
     },
 

     panick_response2B :{
        type: "choice",
        options: [
            { label: "(whatever.)", next: "end" },
            { label: "(and what are we choosing.)", next: "panick_response2B1" },
        ],
    },
 
    panick_response2B1 :{
        type: "say",
        replies: [
            { text: "Ummm.", mood: "zout_crossed",     next: "panick_response2B2" },
        ],
        next: "end",
     },

     panick_response2B2 :{
        type: "say",
        replies: [
              { text: "Nevermind... I don't want to talk about it anymore", mood: "mad_one", },
         ],
        next: "end",
     },

    balcony_response: {
        type: "choice",
        options: [
            { label: "(That's weird, isn't it?)",             next: "balcony_response2" },
            { label: "(You believing in this is the definition of craziness.)", next: "balcony_response3" },
        ],
    },

    balcony_response2: {
        type: "say",
        replies: [
            { text: "Yes, but...", mood: "zout_crossed", next: "balcony_response2b" },
        ],
        next: "end",
    },

    balcony_response2b: {
        type: "say",
        replies: [
            { text: "At the same time... It makes me feel a little bit happy.", mood: "smile_crossed" },
        ],
        next: "end",
    },

    balcony_response3: {
        type: "say",
        replies: [
            { text: "You're probably right.", mood: "zout_crossed" },
        ],
        next: "end",
    },

    empty_response: {
        type: "choice",
        options: [
            { label: "(...)",               next: "empty_say_something" },
            { label: "(yeah...)",           next: "end"                 },
        ],
    },

    empty_say_something: {
        type: "say",
        replies: [
            { text: "Say something...", mood: "sad_one", silent: true },
        ],
        next: "end",
    },

  
    worried_response: {
        type: "choice",
        options: [
            { label: "(I'm worried about you.)",  next: "worried_iknow"  },
            { label: "(...)",                      next: "end"            },
        ],
    },

    worried_iknow: {
        type: "say",
        replies: [
            { text: "I've been acting weird, haven't I?",  mood: "sad_crossed"  },
        ],
        next: "end",
    },
 

    dreams_response: {
        type: "choice",
        options: [
            { label: "(Sorry for being rude.)",  next: "dreams_notfault"  },
            { label: "(let's go.)",                     next: "end"              },
        ],
    },

    dreams_notfault1: {
        type: "say",
        replies: [
            { text: "...", mood: "sad_one", eyes: "closed", silent: true },
        ],
        next: "end",
    },


    dreams_notfault: {
        type: "say",
        replies: [
            { text: "It's never your fault.", mood: "sad_one" },
        ],
        next: "end",
    },

    alone_response: {
        type: "choice",
        options: [
            { label: "(You're afraid of being alone. This worries you much more than pain.)", next: "alone_yeah"  },
            { label: "(...)",                                                                  next: "end"         },
        ],
    },

    alone_yeah: {
        type: "say",
        replies: [
            { text: "Yeah, I guess...", mood: "sad_crossed", eyes: "half" },
        ],
        next: "end",
    },

    feel_response: {
        type: "choice",
        options: [
            { label: "(Yes.)",               next: "feel_hard_to_believe"  },
            { label: "(And what do you think?)", next: "feel_cant_be_sure" },
        ],
    },

    feel_hard_to_believe: {
        type: "say",
        replies: [
            { text: "Somehow, I find it hard to believe.", mood: "zout_crossed" },
        ],
        next: "end",
    },

    feel_cant_be_sure: {
        type: "say",
        replies: [
            { text: "I can't be sure about anything. And you don't take me seriously anyway.", mood: "sad_crossed" },
        ],
        next: "end",
    },

    zerosumgame_response: {
        type: "choice",
        options: [
            { label: "(Why not?)",  next: "zerosumgame_happiness" },
            { label: "(...)",       next: "end"                    },
        ],
    },

    zerosumgame_happiness: {
        type: "say",
        replies: [
            { text: "And happiness is always about being positive, right?", mood: "zout_crossed", next: "zerosumgame_sleep" },
        ],
        next: "end",
    },

    zerosumgame_sleep: {
        type: "say",
        player: "(You really shouldn't think too much, it hurts you.)",
        replies: [
            { text: "I wanna sleep...", mood: "sad_crossed", eyes: "half" },
        ],
        next: "end",
    },

    sleep_response: {
        type: "choice",
        options: [
            { label: "(And yet...?)",  next: "sleep_sadreply" },
            { label: "(...)",          next: "end"            },
        ],
    },

    sleep_sadreply: {
        type: "say",
        replies: [
            { text: "I'm sad because the dreams just won't come anymore.", mood: "sad_one", next: "dreams_response" },
        ],
        next: "end",
    },

    friend_response: {
        type: "choice",
        options: [
            { label: "(I don't quite get what you mean.)",  next: "friend_rules"  },
            { label: "(...)",                                next: "end"           },
        ],
    },

    friend_rules: {
        type: "say",
        replies: [
            { text: "Maybe his code was a few lines short?", mood: "nerv_crossed", next: "friend_rules2" },
        ],
        next: "end",
    },

    friend_rules2: {
        type: "say",
        replies: [
            { text: "I could tell you about those rules. You can't find them anywhere, but I'm smart so I figured them out myself!", mood: "conf_crossed", next: "friend_rules3" },
        ],
        next: "end",
    },

    friend_rules3: {
        type: "say",
        replies: [
            { text: "Although... I'm not sure if I should divulge them.", mood: "nerv_crossed" },
        ],
        next: "end",
    },


    counting_response: {
        type: "say",
        player: "(you know well that I can still hear you.)",
        replies: [
             { text: "what did you say, speak louder next time, I didn't hear you", mood: "smile_one", eyes: "closed", },
        ],
        next: "end",
    },

    bed_transition: {
        type: "say",
        player: "(why don't you lie down for a bit.)",
        replies: [
            { text: "...", mood: "neutral", silent: true },
        ],
        next: "scene_floor",
    },

    scene_floor: {
        type: "scene",
        scene: "floor",
        next: null,
    },

    greet_floor: {
        type: "say",
        player: "(hey.)",
        replies: [
            { text: "look who's back", mood: "floor_right" },
        ],
        next: "main_choices_floor",
    },

    main_choices_floor: {
        type: "choice",
        options: [
            { label: "(So, what are you thinking?)", next: "thinking" },
            { label: "(what do you want to do?)",    next: "ready"    },
            { label: "(you should get up)",          next: "floor_get_up" },
        ],
    },

    floor_get_up: {
        type: "say",
        player: "(you should get up.)",
        replies: [
            { text: "...fine.", mood: "floor_neutral", eyes: "half" },
            { text: "up I go", mood: "floor_neutral" },
        ],
        next: "scene_standing",
    },

    scene_standing: {
        type: "scene",
        scene: "standing",
        next: null,
    },
}
