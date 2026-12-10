import assert from 'node:assert/strict';
import { questions, subjects, getQuestionBank } from './questions.js';
import { buildQuiz, evaluateQuestion, calculateResult } from './quiz-engine.js';
import { getLevelInfo, applyQuizRewards, getQuestProgress, markMaterialComplete } from './gamification.js';
import { validateState, SCHEMA_VERSION, todayKey } from './storage.js';

assert.equal(questions.length, 120, 'bank soal awal harus berisi 120 soal');
assert.equal(subjects.length, 4, 'harus ada empat mata pelajaran');
for (let grade = 1; grade <= 6; grade++) {
  for (const subject of subjects) {
    const bank = getQuestionBank({ grade, subject });
    assert.equal(bank.length, 5, `lima soal untuk kelas ${grade} ${subject}`);
    assert.equal(new Set(bank.map(q => q.prompt)).size, 5, 'prompt dalam satu bank harus unik');
    for (const source of bank) {
      const q = buildQuiz(bank, { grade, subject, type: source.type, count: 1 })[0];
      const answer = q.type === 'matching'
        ? Object.fromEntries(q.pairs.map(pair => [pair.left, pair.right]))
        : q.options.find(option => option.original === q.answer).text;
      assert.equal(evaluateQuestion(q, answer), true, `jawaban benar harus diterima untuk ${q.id}`);
      assert.equal(calculateResult([q], { 0: answer }).score, 100);
    }
  }
}

const day = todayKey();
const state = {
  schemaVersion: SCHEMA_VERSION,
  profile: { name: 'Tester', xp: 0, coins: 100, level: 1 },
  history: [], rewardLedger: [],
  streak: { current: 0, best: 0, lastDate: null, activeDates: [] },
  season: { name: 'Test Season', start: day, end: '2099-12-31', xp: 0, history: [] },
  achievements: [], materialCompleted: [], materialActivity: [],
  bookmarks: [], claimedQuestIds: [], flashcards: {},
  shop: { owned: [], equipped: { avatar: 'avatar-fox', frame: 'frame-basic', title: 'title-pemula', theme: null, decoration: null, accessory: null } }
};
const selected = buildQuiz(getQuestionBank({ grade: 1, subject: 'Matematika' }), { grade: 1, subject: 'Matematika', count: 5 });
const rewardInput = { grade: 1, subject: 'Matematika', correct: 4, total: 5, score: 80, questions: selected, questionIds: selected.map(q => q.id) };
state.history.push({ date: day, total: 5, correct: 4, xpEarned: 0, coinsEarned: 0, score: 80, subject: 'Matematika' });
const reward = applyQuizRewards(state, rewardInput);
assert.ok(reward.xp > 0 && reward.coins > 0, 'kuis memberi XP dan koin');
const repeated = applyQuizRewards(state, rewardInput);
assert.equal(repeated.duplicate, true, 'kuis yang sama pada hari yang sama tidak memberi reward dua kali');
assert.equal(repeated.xp, 0);
assert.equal(getLevelInfo(0).level, 1);

const unlocked = markMaterialComplete(state, 'mat-1-1');
assert.ok(Array.isArray(unlocked));
assert.ok(getQuestProgress(state).some(q => q.id.includes('daily-material') && q.progress >= 1));
const backup = validateState({ schemaVersion: SCHEMA_VERSION, profile: { name: 'Backup' }, history: [], achievements: [] });
assert.equal(backup.profile.name, 'Backup');
assert.ok(Array.isArray(backup.materialActivity));
assert.throws(() => validateState({ schemaVersion: 999, profile: { name: 'Bad' }, history: [], achievements: [] }));
assert.throws(() => validateState({ schemaVersion: SCHEMA_VERSION, profile: { name: 'Bad' }, history: [], achievements: [], activeQuiz: { questions: [] } }));

console.log('PASS: 120 soal; 24 bank kelas-mapel; pilihan ganda, benar/salah, matching; skor; reward anti-duplikasi; quest materi; level; dan validasi backup.');
