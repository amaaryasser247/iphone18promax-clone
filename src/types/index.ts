export type ModelSize = 'small' | 'large';

export interface HighlightSlide {
  id: number;
  type?: 'chip' | 'image';
  textLists: string[];
  image?: string;
  imageAlt: string;
  imageClass?: string;
  videoDuration: number;
}

export interface PhoneModel {
  id: number;
  name: string;
  title: string;
  color: [string, string, string];
  img: string;
}

export interface SizeOption {
  label: string;
  value: ModelSize;
}

export interface BentoStat {
  value: number;
  suffix: string;
  label: string;
  sub: string;
}

export interface ChipStat {
  value: number;
  suffix: string;
  label: string;
}
