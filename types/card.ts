export type CardRarity =
  | "Common"
  | "Rare"
  | "Epic"
  | "Legendary";

export type CardElement =
  | "Fire"
  | "Water"
  | "Earth"
  | "Air";

export interface CardData {
  id: number;
  name: string;
  rarity: CardRarity;
  element: CardElement;
  attack: number;
  defense: number;
  generation: number;
  image: string;
  fused: boolean;
  locked: boolean;
}