
import { WordPair } from './types';

export const WORD_PAIRS: WordPair[] = [
  { id: '1', left: '动', right: '静', gradient: { start: '#F0F7F0', end: '#E2EDE2', angle: 45 } },
  { id: '2', left: '激越', right: '平和', gradient: { start: '#FFF0F2', end: '#F8E2E5', angle: 120 } },
  { id: '3', left: '专注', right: '发散', gradient: { start: '#EEF4F9', end: '#E1EAF2', angle: 180 } },
  { id: '4', left: '社交', right: '独处', gradient: { start: '#F0F9F7', end: '#E3F2EE', angle: 30 } },
  { id: '5', left: '明晰', right: '混沌', gradient: { start: '#F9F5EF', end: '#F0EAE0', angle: 210 } },
  { id: '6', left: '轻盈', right: '沉重', gradient: { start: '#F4F3F9', end: '#E9E7F2', angle: 90 } },
  { id: '7', left: '疲累', right: '活力', gradient: { start: '#FFF7EF', end: '#F9EAD9', angle: 150 } },
  { id: '8', left: '焦虑', right: '安宁', gradient: { start: '#F6F4FF', end: '#ECE8FF', angle: 320 } },
];

export const APP_MODELS = {
  FLASH: 'gemini-3-flash-preview',
  PRO: 'gemini-3-pro-preview',
};
