import { CardData } from "@/types/card";

export const mockCards: CardData[] = [
  {
    id: 1,
    name: "Flame Dragon",
    rarity: "Legendary",
    element: "Fire",
    attack: 95,
    defense: 70,
    generation: 3,
    image: "https://picsum.photos/300/300?1",
    fused: false,
    locked: false,
  },
  {
    id: 2,
    name: "Ocean Guardian",
    rarity: "Epic",
    element: "Water",
    attack: 80,
    defense: 90,
    generation: 2,
    image: "https://picsum.photos/300/300?2",
    fused: true,
    locked: false,
  },
  {
    id: 3,
    name: "Earth Titan",
    rarity: "Rare",
    element: "Earth",
    attack: 75,
    defense: 85,
    generation: 1,
    image: "https://picsum.photos/300/300?3",
    fused: false,
    locked: true,
  },
];

export const fusedCards = [
  {
    id: 101,
    name: "Fusion Beast",
    parent1: 1,
    parent2: 2,
    attack: 120,
    defense: 110,
    generation: 4,
    cooldownEndsAt:
      Date.now() + 1000 * 60 * 2,
  },

  {
    id: 102,
    name: "Storm Titan",
    parent1: 2,
    parent2: 3,
    attack: 130,
    defense: 90,
    generation: 5,
    cooldownEndsAt:
      Date.now() - 1000,
  },
];

export const gameStats = {
  totalSupply: 1240,

  gen5Count: 23,

  totalCombinations: 842,

  burnCount: 510,

  fuseCount: 332,

  rarityDistribution: [
    {
      name: "Common",
      value: 500,
    },
    {
      name: "Rare",
      value: 350,
    },
    {
      name: "Epic",
      value: 250,
    },
    {
      name: "Legendary",
      value: 140,
    },
  ],

  elementDistribution: [
    {
      name: "Fire",
      value: 300,
    },
    {
      name: "Water",
      value: 280,
    },
    {
      name: "Earth",
      value: 330,
    },
    {
      name: "Air",
      value: 330,
    },
  ],

  leaderboard: [
    {
      address: "0xA12...89B",
      combinations: 120,
    },
    {
      address: "0xF45...12D",
      combinations: 110,
    },
    {
      address: "0x91D...77C",
      combinations: 95,
    },
    {
      address: "0xBB2...98A",
      combinations: 82,
    },
    {
      address: "0xCC9...11F",
      combinations: 75,
    },
  ],
};

export const contractOwner =
  "0x0239a41Cf88a1A0b5357741Fb6671A030B810D7e";

export const contractEvents = [
  {
    type: "Mint",
    message:
      "Minted Legendary Flame Dragon",
    timestamp: "2 mins ago",
  },

  {
    type: "Combine",
    message:
      "Combined cards #12 and #18",
    timestamp: "10 mins ago",
  },

  {
    type: "Fuse",
    message:
      "Fused cards #21 and #9",
    timestamp: "25 mins ago",
  },
];