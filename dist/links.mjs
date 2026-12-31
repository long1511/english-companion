// Connections between the sections: which vocabulary topics belong to which lesson,
// which lessons teach which TOEIC Part, and how lessons are grouped into the 3 roadmap stages.
import { COURSE_VIDEOS, VIDEO_GROUPS } from './videos.mjs';
import { STAGES } from './curriculum.mjs';

// Lesson number → vocabulary bank topic ids (see vocab_bank.mjs).
// Thematic topics follow the lesson title; the "Nghe cơ bản" day lists (w11–w45) follow the
// listening Part they were written for: week 1 = Part 1, week 2 = Part 2, week 3 = Part 3, week 4 = Part 4.
export const LESSON_TOPICS = {
  3: ['w11', 'tec', 'off'],
  4: ['w12', 'off'],
  5: ['w13', 'off'],
  6: ['w14', 'com'],
  7: ['w15', 'vrb'],
  8: ['shp'],
  9: ['hou'],
  10: ['rst'],
  11: ['env', 'ent'],
  12: ['adj'],
  13: ['trn'],
  14: ['trn'],
  15: ['mnt'],
  16: ['mnt', 'mfg'],
  19: ['mtg'],
  21: ['w21'],
  22: ['w22', 'mtg'],
  23: ['w23', 'hrm'],
  24: ['w24', 'biz'],
  25: ['w25', 'com'],
  27: ['w31', 'off', 'hrm'],
  28: ['w32'],
  29: ['trv', 'ent'],
  30: ['w33'],
  31: ['shp', 'rst'],
  32: ['w34'],
  34: ['w35'],
  35: ['sal'],
  36: ['w41', 'evt'],
  37: ['w42', 'mkt'],
  38: ['w43'],
  39: ['w44', 'trv'],
  40: ['w45', 'env'],
  42: ['com'],
  43: ['evt', 'hrm'],
  44: ['biz'],
  46: ['vrb'],
  47: ['vrb'],
  50: ['adj'],
  51: ['fin'],
  52: ['law'],
  53: ['com', 'law'],
  54: ['mkt', 'sal']
};

// Mock test Part → course lesson group that teaches it.
export const PART_GROUP = {
  'Part 1': 'part1',
  'Part 2': 'part2',
  'Part 3': 'part3',
  'Part 4': 'part4',
  'Part 5': 'grammar',
  'Part 6': 'grammar',
  'Part 7': 'part7'
};

// Roadmap stage → lesson groups, in course order.
const STAGE_GROUPS = {
  'stage-1': ['intro', 'part1', 'part2'],
  'stage-2': ['part3', 'part4'],
  'stage-3': ['grammar', 'part7', 'wrap']
};

// Reading part of each stage target (from the stage "target" text), used to compare with mock scores.
export const STAGE_READING_TARGET = { 'stage-1': 175, 'stage-2': 225, 'stage-3': 300 };

export const lessonTopics = num => LESSON_TOPICS[num] || [];
export const groupLabel = id => VIDEO_GROUPS.find(g => g.id === id)?.label || id;

// Lessons that teach a Part, in course order.
export const lessonsForPart = part => COURSE_VIDEOS.filter(v => v.group === PART_GROUP[part]).map(v => v.num);

// First lesson of a Part that is not marked done yet (or its first lesson when all are done).
export function lessonToRevise(part, watched) {
  const nums = lessonsForPart(part);
  return nums.find(n => !watched.includes(n)) ?? nums[0];
}

// A vocabulary topic counts for the first stage that uses it, so stage word totals do not overlap.
export function stages() {
  const taken = new Set();
  return STAGES.map(s => {
    const groups = STAGE_GROUPS[s.id] || [];
    const lessons = COURSE_VIDEOS.filter(v => groups.includes(v.group)).map(v => v.num);
    const topics = [...new Set(lessons.flatMap(lessonTopics))].filter(id => !taken.has(id));
    topics.forEach(id => taken.add(id));
    return { ...s, groups, lessons, topics, readingTarget: STAGE_READING_TARGET[s.id] };
  });
}

// Day number shared by all "today" checks.
export const dayNumber = () => Math.floor(Date.now() / 86400000);
