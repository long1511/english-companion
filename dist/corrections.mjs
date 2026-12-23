const rules = [
 [/\bI (?:is|are)\b/gi,'I am','Với I, dùng am ở hiện tại.'],
 [/\b(he|she|it) are\b/gi,'$1 is','He, she, it đi với is ở hiện tại.'],
 [/\b(you|we|they) is\b/gi,'$1 are','You, we, they đi với are ở hiện tại.'],
 [/\b(he|she|it) (?:don't|don’t)\b/gi,"$1 doesn't",'He, she, it dùng doesn’t trong câu phủ định hiện tại đơn.'],
 [/\b(did|didn't|didn’t) (went|ate|saw|bought|came|took|made|had)\b/gi,(_,a,v)=>`${a} ${{went:'go',ate:'eat',saw:'see',bought:'buy',came:'come',took:'take',made:'make',had:'have'}[v.toLowerCase()]}`,'Sau did hoặc didn’t, dùng động từ nguyên mẫu.'],
 [/\b(can|must|should) to (go|work|speak|help|finish|learn)\b/gi,'$1 $2','Sau can, should, must, dùng động từ nguyên mẫu không có to.'],
 [/\bI am agree\b/gi,'I agree','Agree là động từ: nói I agree, không thêm am.'],
 [/\bI have (\d{1,3}) years old\b/gi,'I am $1 years old','Nói tuổi bằng I am … years old.'],
 [/\b(want|wants|need|needs) (learn|improve|visit|buy|speak|go)\b/gi,'$1 to $2','Dùng want/need + to + động từ khi nói muốn hoặc cần làm gì.'],
 [/\ban (book|car|dog|job)\b/gi,'a $1','Các từ này bắt đầu bằng âm phụ âm nên dùng a.'],
 [/\ba (apple|egg|umbrella|hour)\b/gi,'an $1','Các từ này bắt đầu bằng âm nguyên âm nên dùng an.'],
 [/\b(two|three|four|five|many|several) (day|week|month|year|book|friend)\b(?![-\s]+(?:old|long))/gi,'$1 $2s','Danh từ đếm được sau số lớn hơn một, many hoặc several cần ở dạng số nhiều.'],
 [/\b(yesterday|last weekend|last night) I go\b/gi,'$1 I went','Mốc thời gian này đã qua; quá khứ của go là went.'],
 [/\bI go (to work|to school|home) (yesterday|last weekend|last night)\b/gi,'I went $1 $2','Với mốc thời gian đã qua trong câu này, dùng went thay cho go.'],
 [/\bdiscuss about\b/gi,'discuss','Discuss là ngoại động từ: dùng discuss something, không thêm about.'],
 [/\b(depend|depends) (?:of|from)\b/gi,'$1 on','Động từ depend đi với giới từ on (depend on).'],
 [/\bmore (better|faster|cheaper|easier)\b/gi,'$1','Từ này đã là so sánh hơn nên không dùng thêm more ở trước.'],
 [/\b(information|equipment|advice|furniture)s\b/gi,'$1','Đây là danh từ không đếm được hay gặp trong TOEIC, không thêm -s.'],
 [/\bexplain me\b/gi,'explain to me','Dùng explain to me (explain something to someone).'],
];
export function checkSentence(original) {
 let corrected=original;const explanations=[];
 // Quoted examples and reported speech need context beyond these rules.
 if(!/["“”]|\b(said|says|asked|asks|wrote)\b/i.test(original))for(const [pattern,replacement,explanation] of rules){const next=corrected.replace(pattern,replacement);if(next!==corrected){corrected=next;explanations.push(explanation)}}
 return {original,corrected,explanations,engine:'offline-rules-v1'};
}
