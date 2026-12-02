// What the course syllabus (ACTPCNDS310T, Units I to V) covers. C++ basics and Strings stay on
// the author's request. Nothing is deleted: remove a number or a marker to bring it back.

// Greedy, dynamic programming and the STL cheat sheet are outside the syllabus.
export const HIDDEN_CHAPTERS = [12, 13, 14];

// Practice problems and hints belong to the chapters kept on request. The syllabus chapters teach the topics only.
export const PRACTICE_CHAPTERS = ['ch01', 'ch03'];

// Text between <!-- extra --> and <!-- /extra --> in a chapter file is outside the syllabus.
export const syllabusOnly = (md) => md.replace(/^<!-- extra -->[\s\S]*?^<!-- \/extra -->\r?\n?/gm, '');
