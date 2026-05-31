export const TO_NAME = "Maria";

// Put your name here so the app feels personal.
export const FROM_NAME = "Your Name";

export const APP_TITLE = `${TO_NAME}'s Pocket Plus-One`;
export const APP_DESCRIPTION =
  "A tiny virtual plus-one for the night — jokes, sweet memories, hydration reminders, and miss-you notes.";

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

  // Sweet memories (swap these with real inside moments)
  {
    kind: "memory",
    text: `Remember that time we laughed so hard we couldn’t breathe? I’m replaying that in my head right now, ${TO_NAME}.`,
  },
  {
    kind: "memory",
    text: `The way you light up when your favorite song comes on is one of my favorite things in the world.`,
  },
  {
    kind: "memory",
    text: `That tiny moment when our hands found each other in a crowd — I miss that feeling.`,
  },
  {
    kind: "memory",
    text: `Your laugh is my comfort song.`,
  },
  {
    kind: "memory",
    text: `You make ordinary moments feel like highlights. That’s your magic.`,
  },
  {
    kind: "memory",
    text: `I’m saving you the biggest hug for later. Like, comically oversized.`,
  },
  {
    kind: "memory",
    text: `Next time we’re waiting in a line together, I’m buying you your favorite snack. Deal.`,
  },
  {
    kind: "memory",
    text: `You + live music = perfection. I’m cheering you on from here.`,
  },
];

// Used by: "Miss You"
export const missYouNotes: string[] = [
  `${TO_NAME}, I miss you. Not in a dramatic way — in a quiet, constant way.`,
  `If I could teleport, I’d be right next to you, holding your hand.`,
  `I hope you’re having the best time. I’m with you in spirit, always.`,
  `When you see the lights and hear the crowd, remember: you’re my favorite person in any room.`,
  `You deserve a night that feels like a movie. I’m cheering for you from here.`,
  `If the line is slow, take a deep breath with me: in… 2… 3… 4… out… 2… 3… 4… You’ve got this.`,
  `Text me later and tell me everything — I want the full play-by-play.`,
  `You’re doing amazing. I’m proud of you. Also: I miss your face.`,
  `Just a reminder: you are so loved.`,
];

// Used by: "Press for Hydration"
export const hydrationReminders: string[] = [
  `Hydration check, ${TO_NAME}: take 3 sips. Future-you says thanks.`,
  `Tiny reminder: water now, glow later.`,
  `Sip sip. You’re unstoppable when you’re hydrated.`,
  `Drink some water — I want you feeling good all night.`,
  `Quick reset: shoulders down, jaw unclench, take a sip.`,
];
