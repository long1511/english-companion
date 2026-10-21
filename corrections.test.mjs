import {test} from 'node:test';
import assert from 'node:assert/strict';
import {checkSentence} from './dist/corrections.mjs';
test('common mistakes get corrections with explanations',()=>{
 for(const [input,expected] of [
  ['I is happy.','I am happy.'],['She don’t like coffee.',"She doesn't like coffee."],
  ['I did went home.','I did go home.'],['I want learn English.','I want to learn English.'],
  ['Yesterday I go to work.','Yesterday I went to work.'],
  ['I have two book.','I have two books.'],['I am agree.','I agree.'],
  ['I have 25 years old.','I am 25 years old.']
 ]){const result=checkSentence(input);assert.equal(result.corrected,expected);assert.ok(result.explanations.length);assert.equal(result.original,input)}
});
test('correct sentences, quotes and compound adjectives are preserved',()=>{
 for(const text of ['I went home yesterday.','Today I go to work at nine.','I can go now.','I bought a two-year-old car.','I need a two day-long break.','She said I is wrong.','The phrase is "I is".','I have two books.'])assert.equal(checkSentence(text).corrected,text);
});
test('no matches do not imply correctness; repeated checks are stable',()=>{
 assert.deepEqual(checkSentence('I goed home.').explanations,[]);
 assert.equal(checkSentence('I is happy.').corrected,checkSentence('I is happy.').corrected);
});
