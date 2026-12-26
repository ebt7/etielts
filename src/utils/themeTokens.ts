import type { ContrastTheme, FontSizeOption } from '../types/ielts';

export interface ThemePalette {
  appBg: string;
  surfaceBg: string;
  headerBg: string;
  footerBg: string;
  border: string;
  textPrimary: string;
  textMuted: string;
  accentBg: string;
  accentText: string;
  accentBorder: string;
  activeTabBg: string;
  activeTabText: string;
  inputBg: string;
  inputBorder: string;
  inputText: string;
  highlightBg: string;
  highlightText: string;
  optionHover: string;
  optionSelectedBg: string;
  optionSelectedBorder: string;
  paletteUnanswered: string;
  paletteAnswered: string;
  paletteActiveRing: string;
  reviewBadgeBg: string;
  reviewBadgeText: string;
  popoverBg: string;
  popoverBorder: string;
  modalBg: string;
}

export const THEME_PALETTES: Record<ContrastTheme, ThemePalette> = {
  'black-on-white': {
    appBg: 'bg-white text-gray-900',
    surfaceBg: 'bg-white',
    headerBg: 'bg-gray-100',
    footerBg: 'bg-gray-100',
    border: 'border-gray-300',
    textPrimary: 'text-gray-950',
    textMuted: 'text-gray-600',
    accentBg: 'bg-[#006B76] text-white hover:bg-[#00555E]',
    accentText: 'text-[#006B76]',
    accentBorder: 'border-[#006B76]',
    activeTabBg: 'bg-[#006B76]',
    activeTabText: 'text-white',
    inputBg: 'bg-white',
    inputBorder: 'border-gray-400 focus:border-[#006B76]',
    inputText: 'text-gray-950',
    highlightBg: 'bg-[#FEF08A]',
    highlightText: 'text-gray-950',
    optionHover: 'hover:bg-gray-50',
    optionSelectedBg: 'bg-[#E6F4F5]',
    optionSelectedBorder: 'border-[#006B76]',
    paletteUnanswered: 'bg-white text-gray-900 border-gray-400 hover:bg-gray-100',
    paletteAnswered: 'bg-[#1F2937] text-white border-[#1F2937]',
    paletteActiveRing: 'ring-2 ring-[#006B76] ring-offset-1 ring-offset-white',
    reviewBadgeBg: 'bg-amber-500',
    reviewBadgeText: 'text-gray-950',
    popoverBg: 'bg-gray-900 text-white',
    popoverBorder: 'border-gray-700',
    modalBg: 'bg-white text-gray-950',
  },
  'white-on-black': {
    appBg: 'bg-black text-white',
    surfaceBg: 'bg-black',
    headerBg: 'bg-[#141414]',
    footerBg: 'bg-[#141414]',
    border: 'border-gray-600',
    textPrimary: 'text-white',
    textMuted: 'text-gray-300',
    accentBg: 'bg-sky-400 text-black hover:bg-sky-300',
    accentText: 'text-sky-300',
    accentBorder: 'border-sky-400',
    activeTabBg: 'bg-sky-400',
    activeTabText: 'text-black',
    inputBg: 'bg-[#111111]',
    inputBorder: 'border-gray-400 focus:border-sky-400',
    inputText: 'text-white',
    highlightBg: 'bg-yellow-300',
    highlightText: 'text-black',
    optionHover: 'hover:bg-[#1A1A1A]',
    optionSelectedBg: 'bg-[#0C2D42]',
    optionSelectedBorder: 'border-sky-400',
    paletteUnanswered: 'bg-black text-white border-gray-500 hover:bg-[#1E1E1E]',
    paletteAnswered: 'bg-white text-black border-white',
    paletteActiveRing: 'ring-2 ring-sky-400 ring-offset-1 ring-offset-black',
    reviewBadgeBg: 'bg-amber-400',
    reviewBadgeText: 'text-black',
    popoverBg: 'bg-white text-black',
    popoverBorder: 'border-gray-300',
    modalBg: 'bg-[#111111] text-white',
  },
  'yellow-on-black': {
    appBg: 'bg-black text-[#FEF08A]',
    surfaceBg: 'bg-black',
    headerBg: 'bg-[#121100]',
    footerBg: 'bg-[#121100]',
    border: 'border-yellow-600',
    textPrimary: 'text-[#FEF08A]',
    textMuted: 'text-yellow-300/85',
    accentBg: 'bg-[#FDE047] text-black hover:bg-yellow-300',
    accentText: 'text-[#FDE047]',
    accentBorder: 'border-[#FDE047]',
    activeTabBg: 'bg-[#FDE047]',
    activeTabText: 'text-black',
    inputBg: 'bg-[#121100]',
    inputBorder: 'border-yellow-500 focus:border-yellow-300',
    inputText: 'text-[#FEF08A]',
    highlightBg: 'bg-[#FDE047] ring-1 ring-white/70',
    highlightText: 'text-black',
    optionHover: 'hover:bg-[#1C1A00]',
    optionSelectedBg: 'bg-[#262300]',
    optionSelectedBorder: 'border-[#FDE047]',
    paletteUnanswered: 'bg-black text-[#FEF08A] border-yellow-600 hover:bg-[#1C1A00]',
    paletteAnswered: 'bg-[#FDE047] text-black border-[#FDE047]',
    paletteActiveRing: 'ring-2 ring-white ring-offset-1 ring-offset-black',
    reviewBadgeBg: 'bg-orange-400',
    reviewBadgeText: 'text-black',
    popoverBg: 'bg-[#FDE047] text-black',
    popoverBorder: 'border-yellow-300',
    modalBg: 'bg-[#121100] text-[#FEF08A]',
  },
};

export interface FontSizeScale {
  passageTitle: string;
  passageBody: string;
  questionText: string;
  instructionText: string;
}

export const FONT_SCALES: Record<FontSizeOption, FontSizeScale> = {
  standard: {
    passageTitle: 'text-[20px] leading-snug',
    passageBody: 'text-[15px] leading-[1.68]',
    questionText: 'text-[14px] leading-[1.55]',
    instructionText: 'text-[13.5px] leading-relaxed',
  },
  large: {
    passageTitle: 'text-[23px] leading-snug',
    passageBody: 'text-[17.5px] leading-[1.72]',
    questionText: 'text-[16px] leading-[1.6]',
    instructionText: 'text-[15px] leading-relaxed',
  },
  'extra-large': {
    passageTitle: 'text-[26px] leading-snug',
    passageBody: 'text-[20px] leading-[1.75]',
    questionText: 'text-[18.5px] leading-[1.62]',
    instructionText: 'text-[17px] leading-relaxed',
  },
};
