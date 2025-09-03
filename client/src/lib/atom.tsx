// src/lib/atom.tsx
import { atom } from "recoil";

export const isGeneratingState = atom<boolean>({
  key: "isGeneratingState",
  default: false,
});

export const isProcessing = atom<boolean>({
  key: "isProcessing",
  default: false,
});

export const sidebar = atom({
  key: "sidebar",
  default: typeof window !== "undefined" && window.innerWidth >= 768,
});

export const selectedCardItem = atom({
  key: "selectedCardItem",
  default: null,
});

export const isCardPage = atom<boolean>({
  key: "isCardPage",
  default: false,
});

export type CardItem = {
  icon: React.ReactNode;
  title: string;
  id: number;
};

export type CardAnswer = {
  cardId: number;
  answer: string;
  generatedQuestion?: string;
};

export const cardAnswersState = atom<CardAnswer[]>({
  key: "cardAnswersState",
  default: [],
});

export const activeCardState = atom<number>({
  key: "activeCardState",
  default: 0,
});