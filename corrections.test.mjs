import {test} from 'node:test';
import assert from 'node:assert/strict';
import {checkSentence} from './dist/corrections.mjs';
import {STAGES, GRAMMAR_UNITS, VOCAB_TOPICS, LISTENING_LESSONS, READING_LESSONS} from './dist/curriculum.mjs';
import {COURSE_VIDEOS, DRIVE_PDF_IDS} from './dist/videos.mjs';
import {LESSON_QUIZZES} from './dist/lesson_quizzes.mjs';
import {MOCK_TESTS} from './dist/mock_tests.mjs';

test('common mistakes get corrections with explanations',()=>{
 for(const [input,expected] of [
  ['I is happy.','I am happy.'],['She don’t like coffee.',"She doesn't like coffee."],
  ['I did went home.','I did go home.'],['I want learn English.','I want to learn English.'],
  ['Yesterday I go to work.','Yesterday I went to work.'],
  ['I have two book.','I have two books.'],['I am agree.','I agree.'],
  ['I have 25 years old.','I am 25 years old.'],
  ['We discuss about the budget.','We discuss the budget.'],
  ['It depends of the schedule.','It depends on the schedule.'],
  ['This is more better.','This is better.'],
  ['We need more informations.','We need more information.']
 ]){const result=checkSentence(input);assert.equal(result.corrected,expected);assert.ok(result.explanations.length);assert.equal(result.original,input)}
});
test('correct sentences, quotes and compound adjectives are preserved',()=>{
 for(const text of ['I went home yesterday.','Today I go to work at nine.','I can go now.','I bought a two-year-old car.','I need a two day-long break.','She said I is wrong.','The phrase is "I is".','I have two books.','We discuss the schedule.'])assert.equal(checkSentence(text).corrected,text);
});
test('no matches do not imply correctness; repeated checks are stable',()=>{
 assert.deepEqual(checkSentence('I goed home.').explanations,[]);
 assert.equal(checkSentence('I is happy.').corrected,checkSentence('I is happy.').corrected);
});

test('TOEIC 650 curriculum items have valid answer indices and Vietnamese explanations',()=>{
 assert.equal(STAGES.length,3);
 assert.equal(GRAMMAR_UNITS.length,6);
 assert.equal(VOCAB_TOPICS.length,5);
 for(const unit of GRAMMAR_UNITS){
  assert.ok(unit.quiz.length>=3);
  for(const q of unit.quiz){
   assert.ok(q.answer>=0 && q.answer<q.options.length);
   assert.ok(q.explain.length>10);
  }
 }
 for(const lesson of LISTENING_LESSONS){
  for(const item of lesson.questions){
   assert.ok(item.audioSegments.length>0);
   const qs=item.multiQuestions||[item];
   for(const q of qs){
    assert.ok(q.answer>=0 && q.answer<q.options.length);
    assert.ok(q.explain.length>10);
   }
  }
 }
 for(const lesson of READING_LESSONS){
  assert.ok(lesson.questions.length>=3);
  for(const q of lesson.questions){
   assert.ok(q.answer>=0 && q.answer<q.options.length);
   assert.ok(q.explain.length>10);
  }
 }
});

test('every single video lesson (all 50) has its own valid quiz and Google Drive ID',()=>{
 assert.equal(COURSE_VIDEOS.length,50);
 for(const v of COURSE_VIDEOS){
  assert.ok(v.driveId && v.driveId.length>15,`Missing Google Drive ID for lesson ${v.num}`);
  for(const pdf of v.pdfs||[])assert.ok(DRIVE_PDF_IDS[pdf],`Missing Drive PDF ID for ${pdf}`);
  const quiz=LESSON_QUIZZES[v.num];
  assert.ok(quiz,`Missing quiz for lesson ${v.num}`);
  assert.ok(quiz.questions.length>=3,`Lesson ${v.num} needs at least 3 questions`);
  for(const q of quiz.questions){
   assert.ok(q.answer>=0 && q.answer<q.options.length,`Bad answer index in lesson ${v.num}`);
   assert.ok(q.explain.length>10,`Missing explanation in lesson ${v.num}`);
  }
 }
});

test('all 5 timed mock tests (98 questions) have valid answers and explanations',()=>{
 assert.equal(MOCK_TESTS.length,5);
 let totalQ=0;
 for(const t of MOCK_TESTS){
  assert.ok(t.minutes>0);
  for(const q of t.questions){
   totalQ++;
   assert.ok(q.answer>=0 && q.answer<q.options.length,`Bad answer in ${t.id}: ${q.q}`);
   assert.ok(q.explain.length>5,`Missing explain in ${t.id}: ${q.q}`);
  }
 }
 assert.equal(totalQ,98);
});
