export const TO_NAME = "Maria";

// Put your name here so the app feels personal.
export const FROM_NAME = "Umais";

// Concert edition (customize if needed)
export const CONCERT_ARTIST = "THE URS";

// Inside nicknames (edit the strings if you ever want different ones)
export const NICKNAMES = {
    penguin: "my penguin",
    car: "my car",
    lovingChild: "my loving child",
} as const;

export const APP_TITLE = `${TO_NAME}'s Pocket Plus-One`;
export const APP_DESCRIPTION = `A tiny virtual plus-one for ${TO_NAME} during ${CONCERT_ARTIST} — jokes, sweet memories, hydration reminders, and miss-you notes.`;

export type BoredItem = {
    kind: "joke" | "memory";
    text: string;
};

// Used by: "Press if you're bored in line"
export const boredItems: BoredItem[] = [
    // Silly jokes (keep them short for quick line-reading)
    {
        kind: "joke",
        text: "What do you call cheese that isn't yours? Nacho cheese.",
    },
    {
        kind: "joke",
        text: "Why did the scarecrow win an award? Because he was outstanding in his field.",
    },
    {
        kind: "joke",
        text: "Parallel lines have so much in common… it’s a shame they’ll never meet.",
    },
    {
        kind: "joke",
        text: "Why don't skeletons fight each other? They don't have the guts.",
    },
    {
        kind: "joke",
        text: "I told my computer I needed a break, and it said: ‘No problem — I’ll go to sleep.’",
    },
    {
        kind: "joke",
        text: "Why did the bicycle fall over? It was two-tired.",
    },
    {
        kind: "joke",
        text: "What do you call a fake noodle? An impasta.",
    },
    {
        kind: "joke",
        text: "How do you organize a space party? You planet.",
    },

    // Sweet memories (your real moments — add more anytime)
    {
        kind: "memory",
        text: `Remember when we first started voice calling? I still get that warm, nervous-happy feeling thinking about it.`,
    },
    {
        kind: "memory",
        text: `Whenever we talk about the day we finally meet up, my heart does a little sprint.`,
    },
    {
        kind: "memory",
        text: `When we first got really comfortable on video calls… it started feeling like home.`,
    },
    {
        kind: "memory",
        text: `The first time you kissed me through a call… yeah. I’m keeping that moment forever.`,
    },
    {
        kind: "memory",
        text: `You + ${CONCERT_ARTIST} + live music = perfection. I’m cheering you on from here.`,
    },
    {
        kind: "memory",
        text: `I’m saving you the biggest hug for later. Like, comically oversized.`,
    },
    {
        kind: "memory",
        text: `Next time we’re waiting in a line together, I’m buying you your favorite snack. Deal, ${NICKNAMES.penguin}.`,
    },
    {
        kind: "memory",
        text: `The way you light up when your favorite song comes on is one of my favorite things in the world.`,
    },
];

// Used by: "Miss You"
export const missYouNotes: string[] = [
    `${TO_NAME}, ${NICKNAMES.penguin}… I miss you. Not in a dramatic way — in a quiet, constant way.`,
    `If ${CONCERT_ARTIST} plays a song that hits you right in the chest, imagine me right next to you, holding your hand.`,
    `I still think about when we first started voice calling — I didn’t know a call could feel like a hug.`,
    `Whenever we talk about the day we finally meet up, I get so excited I can’t sit still.`,
    `When we got comfy on video calls, it felt like we built a tiny home in a screen.`,
    `The first time you kissed me through a call… I smiled like an idiot for hours.`,
    `${TO_NAME}, ${NICKNAMES.car} — yes, car. I hope you’re having the cutest night.`,
    `When you see the lights and hear the crowd, remember: you’re my favorite person in any room.`,
    `${TO_NAME}, ${NICKNAMES.lovingChild}… be gentle with yourself in the crowd: breathe, sip water, enjoy the moment.`,
    `If the line is slow, take a deep breath with me: in… 2… 3… 4… out… 2… 3… 4… You’ve got this.`,
    `Text me later and tell me everything — I want the full play-by-play.`,
    `You’re doing amazing. I’m proud of you. Also: I miss your face.`,
    `Just a reminder: you are so loved.`,
];

// Used by: "Press for Hydration"
export const hydrationReminders: string[] = [
    `Hydration check, ${TO_NAME}: take 3 sips. Future-you says thanks.`,
    `Quick sip, ${NICKNAMES.penguin}. Before the next ${CONCERT_ARTIST} moment steals your breath.`,
    `Small flex: drink water like it’s part of the setlist.`,
    `Tiny reminder: water now, glow later.`,
    `Sip sip. You’re unstoppable when you’re hydrated.`,
    `Drink some water — I want you feeling good all night.`,
    `Quick reset: shoulders down, jaw unclench, take a sip.`,
];
