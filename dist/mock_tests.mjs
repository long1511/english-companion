// Đề thi thử bấm giờ được biên tập sát từ 5 file PDF trong Attachment/:
// - grammar-review-test-1.pdf (26 câu Part 5 & 6)
// - grammar-review-test-2.pdf (16 câu Part 5)
// - grammar-review-test-3.pdf (26 câu Part 5 & 6)
// - kiem-tra-mo-phong-thuc-teb53.pdf (15 câu Part 7: Email, Letter, Double Passage)
// - kiem-tra-mo-phong-thuc-teb54.pdf (15 câu Part 7: Advertisement)

export const MOCK_TESTS = [
  {
    id: 'mock-g1',
    title: 'Grammar Review Test 1 (Part 5 & 6 · 26 câu)',
    source: 'grammar-review-test-1.pdf',
    minutes: 20,
    level: 'Chặng 3 · Ngữ pháp nền tảng',
    desc: 'Trọng tâm: Hòa hợp chủ vị, câu bị động, chia thì, danh động từ / to-V.',
    questions: [
      { q: '1. The new managing director ______ a more effective management structure.', options: ['propose', 'proposed', 'proposal', 'proposing'], answer: 1, explain: 'Cần động từ chia thì cho chủ ngữ "The new managing director": proposed (đã đề xuất).' },
      { q: '2. The weather ______ for tomorrow is partly cloudy with a chance of slight rain.', options: ['forecasts', 'forecasted', 'forecasting', 'forecast'], answer: 3, explain: 'Cần danh từ số ít làm chủ ngữ (đi với "is"): weather forecast (dự báo thời tiết).' },
      { q: '3. J&B Co. will be ______ its new line of home appliances next month.', options: ['introduce', 'introducing', 'introduces', 'introduced'], answer: 1, explain: 'Cấu trúc tương lai tiếp diễn chủ động (có tân ngữ "its new line"): will be + V-ing → introducing.' },
      { q: '4. Mr. Radford, the plant manager, recently ______ a tour of the production plant for visitors from Japan.', options: ['conduct', 'conducted', 'to conduct', 'will conduct'], answer: 1, explain: 'Có "recently" chỉ hành động vừa xảy ra → quá khứ đơn: conducted.' },
      { q: '5. ______ the personnel department directly if you have any questions regarding your benefits.', options: ['Contacting', 'Contacts', 'To contact', 'Contact'], answer: 3, explain: 'Câu mệnh lệnh mở đầu bằng động từ nguyên mẫu: Contact.' },
      { q: '6. The monthly business meeting which is hosted by the president ______ an important role in exchanging ideas.', options: ['play', 'plays', 'playing', 'to play'], answer: 1, explain: 'Chủ ngữ chính số ít "The monthly business meeting" → plays.' },
      { q: '7. All requests for office supplies should be ______ to Mr. Park by noon.', options: ['submitting', 'submit', 'submitted', 'submission'], answer: 2, explain: 'Bị động với should be + V3/ed → submitted.' },
      { q: '8. The company announced that it plans to ______ several properties to expand its business.', options: ['acquire', 'acquired', 'acquiring', 'acquires'], answer: 0, explain: 'Cấu trúc "plan to + V nguyên mẫu" → acquire.' },
      { q: '9. Though many restaurants in the area offer an extensive dinner menu, the quality of service ______ considerably.', options: ['varies', 'vary', 'various', 'variety'], answer: 0, explain: 'Chủ ngữ chính "the quality" (số ít) → varies.' },
      { q: '10. To attract customers, discounted items should ______ at the front of the store.', options: ['have displayed', 'displays', 'displaying', 'be displayed'], answer: 3, explain: 'Đồ giảm giá "được trưng bày" → bị động: be displayed.' },
      { q: '11. The consulting firm is in the process of ______ new marketing strategies for our new products.', options: ['establish', 'establishes', 'establishment', 'establishing'], answer: 3, explain: 'Sau giới từ "of" + tân ngữ → V-ing: establishing.' },
      { q: '12. Mr. Evan has ______ that the contract with Value Software Co. be renewed.', options: ['suggest', 'suggestion', 'suggested', 'suggesting'], answer: 2, explain: 'Hiện tại hoàn thành: has + V3/ed → suggested.' },
      { q: '13. After the current fiscal year, the management ______ the construction of overseas manufacturing plants.', options: ['discontinued', 'will discontinue', 'have discontinued', 'to discontinue'], answer: 1, explain: 'Sau năm tài chính hiện tại (tương lai) → will discontinue.' },
      { q: '14. Free admission ______ for the city music festival are available upon request.', options: ['ticket', 'tickets', 'ticketing', 'ticketed'], answer: 1, explain: 'Động từ chính là "are" (số nhiều) → cần danh từ số nhiều: tickets.' },
      { q: '15. The orphanage would like to thank people for their donations that were ______ to it.', options: ['delivers', 'delivering', 'delivery', 'delivered'], answer: 3, explain: 'Bị động quá khứ: were + V3/ed → delivered.' },
      { q: '16. Sales reports show that our brand of seasonal products ______ very well right now throughout the country.', options: ['selling', 'sold', 'is selling', 'are sold'], answer: 2, explain: 'Có "right now" và chủ ngữ chính số ít "our brand" → is selling.' },
      { q: '17. Before you ______ a new study, be sure to properly file the documents from the previous one.', options: ['begin', 'beginning', 'will begin', 'began'], answer: 0, explain: 'Trong mệnh đề trạng ngữ chỉ thời gian (Before/When), không dùng will mà dùng hiện tại đơn: begin.' },
      { q: '18. Managers should know the importance of ______ a productive working environment.', options: ['creation', 'creative', 'creating', 'creates'], answer: 2, explain: 'Sau "of" + tân ngữ "a productive working environment" → V-ing: creating.' },
      { q: '19. An increasing school age population ______ that there will be a need for more teachers.', options: ['imply', 'was implied', 'implies', 'have implied'], answer: 2, explain: 'Chủ ngữ số ít "population" → implies.' },
      { q: '20. Many companies have requested that regulations on foreign investments ______ lifted gradually.', options: ['are', 'is', 'be', 'to be'], answer: 2, explain: 'Thức giả định sau "request that + S + V nguyên mẫu" → bị động giả định: be (lifted).' },
      {
        passage: '[Part 6 · Thông báo] Share your views on immigration\nWhat is life like for an illegal immigrant who ___(21)___ in the USA, and for others in the communities where he or she works and lives? Send comments to editor@immigratioa.com. Please ___(22)___ your contact number, city and state for verification purposes. Comments will ___(23)___ for an ongoing conversation in letters and online.',
        q: '21. Chỗ trống (21):', options: ['live', 'lives', 'living', 'life'], answer: 1, explain: '"who" thay cho danh từ số ít "an illegal immigrant" → lives.'
      },
      { q: '22. Chỗ trống (22):', options: ['included', 'inclusion', 'include', 'includes'], answer: 2, explain: 'Câu mệnh lệnh lịch sự: Please + V nguyên mẫu → include.' },
      { q: '23. Chỗ trống (23):', options: ['consider', 'have considered', 'considering', 'be considered'], answer: 3, explain: 'Bình luận "sẽ được xem xét" → bị động tương lai: will be considered.' },
      {
        passage: '[Part 6 · Hướng dẫn] Community Events Sponsorship Guidelines\nProposals will be evaluated until March for this year. All ___(24)___ have been collected. Proposals for the next year ___(25)___ evaluated beginning October 7th. ___(26)___ a proposal for event sponsorship, please send it to: Community Events Sponsorships, 435 N. Michigan Ave., Chicago, IL 60611.',
        q: '24. Chỗ trống (24):', options: ['funds', 'funding', 'fund', 'funded'], answer: 0, explain: 'Động từ "have been collected" (số nhiều) → cần danh từ số nhiều: funds.' },
      { q: '25. Chỗ trống (25):', options: ['have', 'will be', 'is', 'will'], answer: 1, explain: 'Cần bị động tương lai cho "next year": will be (evaluated).' },
      { q: '26. Chỗ trống (26):', options: ['Submit', 'Submission', 'To submit', 'Submitted'], answer: 2, explain: 'Đầu câu chỉ mục đích "Để nộp một đề xuất..., vui lòng gửi tới..." → To submit.' }
    ]
  },
  {
    id: 'mock-g2',
    title: 'Grammar Review Test 2 (Part 5 · 16 câu)',
    source: 'grammar-review-test-2.pdf',
    minutes: 12,
    level: 'Chặng 3 · Từ loại & So sánh',
    desc: 'Trọng tâm: Danh từ, Tính từ, Trạng từ, Đại từ & So sánh hơn/nhất.',
    questions: [
      { q: '1. Several samples of office uniforms will be on display in the lobby for the ______ of the week.', options: ['remaining', 'remainder', 'remained', 'remain'], answer: 1, explain: 'Giữa "the" và "of" cần Danh từ: remainder (phần còn lại).' },
      { q: '2. Safety experts stress that ______ inspections of the hospital facilities will ensure safety.', options: ['frequent', 'frequency', 'frequents', 'frequently'], answer: 0, explain: 'Trước danh từ "inspections" cần Tính từ: frequent (thường xuyên).' },
      { q: '3. The president of Alliance Investment Co. ______ announced the cancellation of its plan.', options: ['regretfully', 'regretful', 'regretting', 'regretted'], answer: 0, explain: 'Bổ nghĩa cho động từ "announced" cần Trạng từ: regretfully.' },
      { q: '4. The committee informed Mr. Yamamoto that ______ application cannot be accepted.', options: ['he', 'himself', 'his', 'him'], answer: 2, explain: 'Trước danh từ "application" cần tính từ sở hữu: his.' },
      { q: '5. World Travel Co. is currently offering all new ______ two free round-trip airline tickets.', options: ['client', 'customer', 'patron', 'clients'], answer: 3, explain: 'Sau "all new" cần danh từ số nhiều: clients.' },
      { q: '6. Whenever the company introduces new products, its employees try the products ______ before marketing them.', options: ['themselves', 'himself', 'herself', 'myself'], answer: 0, explain: 'Đại từ phản thân tương ứng với số nhiều "employees" là themselves.' },
      { q: '7. Taking a subway is faster ______ any other available method to get to the airport.', options: ['as', 'than', 'more', 'most'], answer: 1, explain: 'Cấu trúc so sánh hơn: faster than.' },
      { q: '8. Workers who work with hazardous materials should remember to be ______ and wear protective clothing.', options: ['cautious', 'caution', 'cautiously', 'cautiousness'], answer: 0, explain: 'Sau "be" cần Tính từ: cautious (thận trọng).' },
      { q: '9. Loan applications must be filled out ______ before being submitted to our loan office.', options: ['complete', 'completes', 'completely', 'completed'], answer: 2, explain: 'Bổ nghĩa cho cụm động từ "be filled out" cần Trạng từ: completely.' },
      { q: '10. Travelers are advised to make reservations before the ______ rate increase.', options: ['predict', 'predicting', 'predicted', 'prediction'], answer: 2, explain: 'Mức tăng giá "được dự đoán" (bị động) → tính từ phân từ quá khứ: predicted.' },
      { q: '11. Of the two final candidates, one is reluctant to work abroad so ______ will be considered.', options: ['others', 'the other', 'another', 'other'], answer: 1, explain: 'Có 2 đối tượng ("two final candidates"): một là "one", người còn lại xác định là "the other".' },
      { q: '12. Ambition and diligence are the most important ______ of all successful businesspeople.', options: ['characteristic', 'characteristics', 'characterizing', 'characteristically'], answer: 1, explain: 'Chủ ngữ số nhiều "Ambition and diligence" → cần danh từ số nhiều: characteristics (đặc điểm).' },
      { q: '13. The system engineers work more efficiently as ______ began using the new technology.', options: ['themselves', 'them', 'their', 'they'], answer: 3, explain: 'Cần đại từ làm chủ ngữ cho động từ "began": they.' },
      { q: '14. To contend with increasing orders, we put an advertisement to hire ______ help.', options: ['addition', 'additions', 'additional', 'additionally'], answer: 2, explain: 'Trước danh từ "help" cần Tính từ: additional (bổ sung/thêm).' },
      { q: '15. We are working with city officials to identify potential sites for the ______ public library.', options: ['proposing', 'proposed', 'propose', 'proposal'], answer: 1, explain: 'Thư viện "được đề xuất" → phân từ quá khứ: proposed.' },
      { q: '16. SIC Manufacturing Co., which has a 20% market share, has become our ______ competitor.', options: ['strongly', 'strength', 'strongest', 'most strongest'], answer: 2, explain: 'So sánh nhất của tính từ ngắn "strong" là strongest (không thêm "most").' }
    ]
  },
  {
    id: 'mock-g3',
    title: 'Grammar Review Test 3 (Part 5 & 6 · 26 câu)',
    source: 'grammar-review-test-3.pdf',
    minutes: 20,
    level: 'Chặng 3 · Liên từ & Mệnh đề',
    desc: 'Trọng tâm: Liên từ, giới từ, mệnh đề quan hệ và cấu trúc song song.',
    questions: [
      { q: '1. Ms. Lee will reserve the meeting room ______ Ms. Leno prepares copies of the meeting agenda.', options: ['also', 'than', 'moreover', 'while'], answer: 3, explain: 'Cần liên từ nối 2 mệnh đề diễn ra đồng thời: while (trong khi).' },
      { q: '2. Successful applicants will be relocated to either New York ______ London.', options: ['neither', 'nor', 'or', 'both'], answer: 2, explain: 'Cặp liên từ: either ... or ...' },
      { q: '3. The new company building is relatively ______ and adequately ventilated.', options: ['spacing', 'spaciousness', 'spaces', 'spacious'], answer: 3, explain: 'Sau "is relatively" cần Tính từ (song song với "ventilated"): spacious (rộng rãi).' },
      { q: '4. Due to your excellent performance, I will surely recommend your company to anyone ______ is planning a move.', options: ['who', 'which', 'what', 'when'], answer: 0, explain: 'Thay cho đại từ chỉ người "anyone" làm chủ ngữ → who.' },
      { q: '5. Management consultants often stress ______ rewarding dedicated employees boosts workplace morale.', options: ['that', 'of', 'in', 'if'], answer: 0, explain: 'Sau động từ "stress" cần mệnh đề danh ngữ mở đầu bằng "that".' },
      { q: '6. The director expressed his thanks for their hard work ______ commitment.', options: ['as', 'and', 'but', 'yet'], answer: 1, explain: 'Nối 2 danh từ đồng hướng tích cực: hard work and commitment.' },
      { q: '7. ______ the packages were sent by express delivery, the distributor has not yet received them.', options: ['Although', 'Unlike', 'Already', 'Meanwhile'], answer: 0, explain: 'Nối 2 mệnh đề tương phản: Although (mặc dù).' },
      { q: '8. The award was presented to Dr. Marson, ______ led the research on global warming.', options: ['while', 'who', 'which', 'whose'], answer: 1, explain: 'Thay cho người "Dr. Marson" làm chủ ngữ → who.' },
      { q: '9. The city auditorium is available for ______ private and business functions.', options: ['even', 'both', 'either', 'whether'], answer: 1, explain: 'Cặp liên từ: both ... and ...' },
      { q: '10. The community center runs community-based programs ______ include a wide variety of classes and services.', options: ['whose', 'where', 'that', 'what'], answer: 2, explain: 'Thay cho vật "programs" làm chủ ngữ cho động từ "include" → that.' },
      { q: '11. Please note that our service centers will be closed at 3:00 PM on Friday ______ the upcoming holidays.', options: ['due to', 'while', 'since', 'as if'], answer: 0, explain: 'Sau chỗ trống là cụm danh từ "the upcoming holidays" → due to (do/bởi vì).' },
      { q: '12. The sales director has suggested ______ all sales reports be submitted by the end of each week.', options: ['on', 'even though', 'which', 'that'], answer: 3, explain: 'Cấu trúc: suggest that + S + V nguyên mẫu.' },
      { q: '13. By volunteering, you can create lasting memories and ______ valuable experience.', options: ['gain', 'gaining', 'gained', 'gains'], answer: 0, explain: 'Song song với "create" sau "can" → động từ nguyên mẫu: gain.' },
      { q: '14. Trainees should contact their trainer directly ______ they encounter any problem beyond their control.', options: ['if', 'which', 'what', 'due to'], answer: 0, explain: 'Cần liên từ điều kiện nối mệnh đề: if (nếu).' },
      { q: '15. We are proud of our service technicians because of their professionalism and ______.', options: ['expert', 'inexpert', 'expertise', 'inexpertly'], answer: 2, explain: 'Song song với danh từ "professionalism" → cần danh từ chỉ năng lực: expertise (chuyên môn).' },
      { q: '16. ______ the replacement parts arrive in the factory, we will restart the assembly line.', options: ['Once', 'Soon', 'Then', 'Later'], answer: 0, explain: 'Cần liên từ thời gian nối 2 mệnh đề: Once (ngay khi).' },
      { q: '17. Neither taking photographs ______ bringing soft drinks is allowed in the museum.', options: ['or', 'nor', 'and', 'either'], answer: 1, explain: 'Cặp liên từ: neither ... nor ...' },
      { q: '18. The budget report was due last Friday, ______ the finance director has agreed to a short extension.', options: ['but', 'beyond', 'until', 'that'], answer: 0, explain: 'Hai vế ý đối lập nhẹ (hết hạn rồi, nhưng được gia hạn) → but.' },
      { q: '19. S&B Accessories began to sell cosmetics products in 2002, ______ now account for more than 50% of its total sales.', options: ['what', 'which', 'if', 'it'], answer: 1, explain: 'Mệnh đề quan hệ không xác định sau dấu phẩy thay cho vật "cosmetics products" → which.' },
      { q: '20. The company is having difficulty securing funds ______ it has a lot of potential.', options: ['which', 'in addition to', 'that', 'even though'], answer: 3, explain: 'Hai mệnh đề nghĩa tương phản → even though (mặc dù).' },
      {
        passage: '[Part 6 · Quảng cáo] Student Advantage Discount Card\nPassengers ___(21)___ hold a Student Advantage Discount Card will immediately save 15% off rail fares. Please visit the website to purchase a card and ___(22)___ more about the 15,000 discounts. To receive this discount, the cardholder must present both a Student Advantage Discount Card ___(23)___ a school ID card.',
        q: '21. Chỗ trống (21):', options: ['which', 'what', 'that', 'if'], answer: 2, explain: '"that" thay được cho danh từ chỉ người "Passengers".'
      },
      { q: '22. Chỗ trống (22):', options: ['learn', 'learning', 'learns', 'learned'], answer: 0, explain: 'Song song với "to purchase ... and learn".' },
      { q: '23. Chỗ trống (23):', options: ['but', 'in fact', 'then', 'and'], answer: 3, explain: 'Cặp liên từ: both ... and ...' },
      {
        passage: '[Part 6 · Giới thiệu] Pacific Tribune Company\nPacific Tribune Company aims to provide ___(24)___ and cultural experiences that enrich our community. We produce public events ___(25)___ are entertaining, informative and relevant to our readers. Please contact us ___(26)___ you want to know more about those events and join them.',
        q: '24. Chỗ trống (24):', options: ['educational', 'education', 'educate', 'educationally'], answer: 0, explain: 'Song song với tính từ "cultural" bổ nghĩa cho "experiences" → educational.'
      },
      { q: '25. Chỗ trống (25):', options: ['that', 'they', 'once', 'who'], answer: 0, explain: 'Đại từ quan hệ thay cho danh từ chỉ vật "public events" → that.' },
      { q: '26. Chỗ trống (26):', options: ['who', 'that', 'and', 'if'], answer: 3, explain: 'Nghĩa điều kiện: "Vui lòng liên hệ nếu bạn muốn biết thêm" → if.' }
    ]
  },
  {
    id: 'mock-b53',
    title: 'Đề mô phỏng Bài 53 (Part 7 Email/Letter/Double · 15 câu)',
    source: 'kiem-tra-mo-phong-thuc-teb53.pdf',
    minutes: 20,
    level: 'Chặng 3 · Part 7 Thư tín',
    desc: 'Trọn bộ 4 đoạn Part 7 (3 đoạn đơn + 1 cặp đoạn kép Email & Notice) trích từ đề B53.',
    questions: [
      {
        passage: '[Email 1 · Domain Renewal]\nTo: Global Freight Inc. | From: Core Hosting Co. | Date: March 10\nThis is a reminder that your domain, www.globalfreight.com, will expire on March 30. Please renew it before the expiration date so you do not lose your exclusive right to the domain name. There are three options: one, two, or five years ($50, $80, and $200, respectively). If you want to cancel your domain, please fill out and submit an online form. A charge of $20 will be added if you wish to change your domain.',
        q: '1. What is the purpose of the e-mail?', options: ['To promote an online renewal form', 'To inform a client of the expiration date', 'To sell a domain name', 'To encourage a company to change its domain'], answer: 1, explain: 'Email nhắc ngày hết hạn tên miền (March 30).'
      },
      { q: '2. What will happen if the company doesn’t renew the service?', options: ['It has to pay additional charges.', 'Substantial fines will be assessed.', 'Another firm might take over its name.', 'It could lose its website.'], answer: 2, explain: '"lose your exclusive right to the domain name" → công ty khác có thể lấy tên miền đó.' },
      { q: '3. How much does a company pay if they want another address?', options: ['$20', '$50', '$80', '$200'], answer: 0, explain: '"A charge of $20 will be added if you wish to change your domain."' },
      { q: '4. What must a company do to discontinue the service?', options: ['Fill out a form', 'Pay an additional charge', 'Sell its current domain', 'Download software'], answer: 0, explain: '"If you want to cancel your domain, please fill out and submit an online form."' },
      {
        passage: '[Letter 2 · Cảm ơn]\nDear Mr. Asher (Ford Construction Company),\nOn behalf of Kelly Pharmaceutical Co., I would like to express our sincere appreciation for successfully completing the reconstruction of our headquarters building. Working under difficult conditions and tight schedules, your dedicated workers finished the project on time. I want to especially recognize your project manager, Fred Zook, who effectively led your team.\nSincerely, Eugene Klaasmeyer, CEO',
        q: '5. What is the purpose of the letter?', options: ['To complain about poor construction', 'To celebrate a new company building', 'To announce a promotion', 'To express thanks for a fine job'], answer: 3, explain: '"express our sincere appreciation" = gửi lời cảm ơn.'
      },
      { q: '6. What is mentioned as a problem of the construction?', options: ['Unfavorable weather conditions', 'A lack of skilled workers', 'Tight schedules', 'Financial constraint'], answer: 2, explain: '"Working under difficult conditions and tight schedules".' },
      { q: '7. Who is given special mention for leadership?', options: ['David Asher', 'Eugene Klaasmeyer', 'Fred Zook', 'A team of workers'], answer: 2, explain: '"especially recognize your project manager, Fred Zook, who effectively led your team".' },
      {
        passage: '[Email 3 · Đặt phòng]\nTo: Larry Thompson | From: Jason Harbor | Subject: Room reservations\nThe annual shareholders’ meeting is scheduled on October 17 at Treasure Island Hotel. I booked Conference Room C (200 people), the Abbey Room for press meetings, and the Rose Dining Room where the luncheon will be served after the meeting. Also needed: Three TV monitors, a public address system, and light refreshments.',
        q: '8. What will be held after the shareholders’ meeting?', options: ['A public address', 'A press conference', 'Lunch', 'Light refreshments'], answer: 2, explain: '"the Rose Dining Room where the luncheon will be served after the shareholders’ meeting" (luncheon = lunch).'
      },
      { q: '9. In which room will reporters most likely gather?', options: ['The president’s office', 'Conference Room C', 'Rose Dining Room', 'Abbey Room'], answer: 3, explain: '"the Abbey Room for press meetings" (press = phóng viên/báo chí).' },
      { q: '10. Which of the following is NOT needed?', options: ['A projector', 'Drinks', 'Microphones and speakers', 'TV monitors'], answer: 0, explain: 'Email cần TV monitors, PA system (míc & loa), light refreshments (đồ uống nhẹ) — KHÔNG nhắc tới projector (máy chiếu).' },
      {
        passage: '[Đoạn kép · Email & Notice]\nEMAIL (April 11) from Taylor Nelson to Kevin McBride: We are currently unable to accept your order dated April 7 because it used an expired price list. In a notice issued March 10 (attached), we informed distributors of price increases effective April 1. Please contact me as soon as possible.\n\nNOTICE: Due to current price increases in raw materials, J&C Electronics has decided to raise wholesale prices effective April 1. The price list will be available at www.jnc.com.',
        q: '11. When was the notice issued?', options: ['March 10', 'April 1', 'April 7', 'April 11'], answer: 0, explain: '"In a notice issued March 10".'
      },
      { q: '12. What is attached to this e-mail?', options: ['An order form', 'A new price list', 'A notice', 'A current price list'], answer: 2, explain: '"a notice issued March 10 (a copy of which is attached to this e-mail)".' },
      { q: '13. In the email, what is Taylor Nelson asking Mr. McBride to do?', options: ['Visit the website', 'Use an online order form', 'Place a new order', 'Give him a call'], answer: 3, explain: '"Please contact me as soon as possible" → liên hệ trực tiếp/gọi điện.' },
      { q: '14. In the notice, what is the reason for the company to raise prices?', options: ['Fierce competition', 'Low profitability', 'Expensive raw materials', 'New ordering system'], answer: 2, explain: '"Due to current price increases in raw materials".' },
      { q: '15. What is NOT stated in the two passages?', options: ['The reason why the order cannot be accepted', 'The date that the new prices became effective', 'The way to obtain the new price list', 'The items that Mr. McBride ordered'], answer: 3, explain: 'Cả 2 văn bản đều không liệt kê chi tiết ông McBride đã đặt mặt hàng nào.' }
    ]
  },
  {
    id: 'mock-b54',
    title: 'Đề mô phỏng Bài 54 (Part 7 Quảng cáo · 15 câu)',
    source: 'kiem-tra-mo-phong-thuc-teb54.pdf',
    minutes: 20,
    level: 'Chặng 3 · Part 7 Quảng cáo',
    desc: 'Trọn bộ 4 quảng cáo & review sản phẩm Part 7 trích từ đề B54.',
    questions: [
      {
        passage: '[Ad 1 · China Getaways]\nVisit fascinating China this fall! Stand in Tiananmen Square to celebrate National Day on October 1. Visit the Great Wall and Forbidden City.\n7-Day Beijing Fall Special Getaway:\n$948 — Departure Dates: 10/6, 10/7, 10/8\n$998 — Departure Dates: 9/26, 9/28, 10/3, 10/5',
        q: '1. What is this advertisement about?', options: ['Airline tickets', 'Hotel reservations', 'Travel agencies', 'Travel products'], answer: 3, explain: 'Quảng cáo gói tour du lịch 7 ngày đi Bắc Kinh.'
      },
      { q: '2. Who is most likely to be interested in the advertisement?', options: ['College professors', 'Travelers who are planning to visit China', 'Students learning Chinese history', 'Residents in Beijing'], answer: 1, explain: 'Khách du lịch đang có kế hoạch đến Trung Quốc.' },
      { q: '3. Which of the following is NOT indicated in the advertisement?', options: ['Departure dates', 'Prices', 'Places to visit', 'Hotel names'], answer: 3, explain: 'Có ngày khởi hành, giá ($948/$998), địa điểm tham quan — KHÔNG có tên khách sạn.' },
      {
        passage: '[Ad 2 · Financial Assistant Needed]\nPrime Capital Co. is seeking financial assistants.\nRequirements: A college degree in Accounting or Finance; Previous experience directly related to the duties; Good computer skills; MBA preferred.\nSend resume and cover letter to recruiting@primecap.com. Only those chosen for the interview will be contacted. No phone calls. Visit www.primecap.com for further information.',
        q: '4. What kind of position is being advertised?', options: ['A financial advisor', 'A legal assistant', 'A senior manager', 'A financial assistant'], answer: 3, explain: 'Tiêu đề: Financial Assistant Needed.'
      },
      { q: '5. What is NOT listed as a requirement for the position?', options: ['Working experience', 'A resume', 'An MBA degree', 'Computer abilities'], answer: 2, explain: 'MBA chỉ là "preferred" (ưu tiên/điểm cộng), không phải yêu cầu bắt buộc.' },
      { q: '6. How can people get more information about the company?', options: ['By calling the company', 'By visiting its website', 'By requesting information', 'By visiting the company'], answer: 1, explain: '"For further information..., please visit our website at www.primecap.com".' },
      { q: '7. What is true about the recruiting process?', options: ['Applicants should send reference letters.', 'Some applicants will have an interview.', 'The company will conduct an interview over the phone.', 'Application materials should be submitted in person.'], answer: 1, explain: '"only those chosen for the interview will be contacted".' },
      {
        passage: '[Ad 3 · Help Center for Tourists]\nServices provided:\n* Information on the city including tourist attractions.\n* Free Interpretation: English-speaking volunteers are on call 24 hours a day.\n* City Tour Bus: Covers major points of interest; buses come every 30 minutes; takes 2 hours to finish the tour.',
        q: '8. What is NOT a service provided by the help center?', options: ['Tour information', 'Tour bus', 'Free tour conductor', 'Interpretation'], answer: 2, explain: 'Không có dịch vụ hướng dẫn viên du lịch miễn phí (free tour conductor).'
      },
      { q: '9. What can be inferred about the interpretation service?', options: ['It’s available only in English.', 'It’s available only during weekdays.', 'It’s a paid service.', 'It’s operated by paid interpreters.'], answer: 0, explain: 'Chỉ nhắc tới tình nguyện viên nói tiếng Anh ("English-speaking volunteers").' },
      { q: '10. What is NOT true about the tour bus?', options: ['It passes most tourist attractions in the city.', 'It takes 2 hours to finish.', 'It comes every hour on the hour.', 'It is operated by the help center.'], answer: 2, explain: 'Xe buýt đến MỖI 30 PHÚT ("every 30 minutes"), không phải mỗi 1 giờ.' },
      {
        passage: '[Ad 4 · Plasma TV & User Review]\nGet 10% off any new HP television: add to online cart, continue to checkout, and insert coupon code TV6677. Coupon expires 1/30/2007.\nReview by Danielle (*****): We just bought this TV as an early Christmas present for only $1,200. It was so easy to set up and user-friendly. I also read consumer reports before buying it.',
        q: '11. What should a customer do to receive a discount?', options: ['Enter the coupon code', 'Present a coupon', 'Register as a new member', 'Recommend new customers'], answer: 0, explain: '"insert coupon code TV6677".'
      },
      { q: '12. When does the offer end?', options: ['At the end of January', 'At the beginning of January', 'At the end of February', 'At the beginning of February'], answer: 0, explain: '"Coupon expires 1/30/2007" = cuối tháng 1.' },
      { q: '13. What is NOT stated as a reason for Danielle’s satisfaction?', options: ['Affordable price', 'Ease of use', 'Discount offer', 'User friendly'], answer: 2, explain: 'Cô khen giá tốt ($1,200), dễ cài đặt, thân thiện người dùng — không nói đến việc dùng mã giảm giá.' },
      { q: '14. Why did Danielle buy the TV?', options: ['To replace an old one', 'To sell to another person', 'To donate to a local charity group', 'To give to someone as a gift'], answer: 3, explain: '"as an early Christmas present" = làm quà Giáng sinh.' },
      { q: '15. What can be implied about Danielle?', options: ['She gave the TV a poor rating.', 'She read an article about the TV.', 'She didn’t receive the 10% discount.', 'She is a regular customer of the store.'], answer: 1, explain: '"I also read consumer reports before buying it" → đã đọc bài đánh giá trước khi mua.' }
    ]
  }
];
