export interface EspelhoItem {
  id: string;
  description: string;
  options: number[];
}

export interface EspelhoSection {
  id: string;
  title: string;
  maxScore: number;
  items: EspelhoItem[];
}

export interface EspelhoArea {
  id: string;
  name: string;
  piece: string;
  sections: EspelhoSection[];
}

export interface EspelhoScores {
  [itemId: string]: number;
}

export interface EspelhoCalculatorState {
  selectedAreaId: string | null;
  scores: EspelhoScores;
}
