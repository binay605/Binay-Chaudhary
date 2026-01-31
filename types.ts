
export enum GameCategory {
  TACTILE = 'Tactile',
  VISUAL = 'Visual',
  BREATHING = 'Breathing',
  SOUND = 'Sound',
  CREATIVE = 'Creative',
  CHALLENGE = 'Challenge'
}

export interface GameMetadata {
  id: string;
  name: string;
  description: string;
  category: GameCategory;
  icon: string;
  color: string;
}

export interface ZenQuote {
  quote: string;
  author: string;
}
