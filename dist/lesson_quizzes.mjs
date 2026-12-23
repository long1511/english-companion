// Bài tập riêng khớp chủ đề cho toàn bộ 50 video (Bài 1 → Bài 55)
// Một số câu Part 5–7 ở Bài 46–54 được trích & biên tập sát theo các PDF đính kèm trong Attachment/.

export const LESSON_QUIZZES = {
  1: {
    title: 'Kiểm tra nhanh: Hiểu đúng đề thi TOEIC Listening & Reading',
    questions: [
      { q: 'Bài thi TOEIC Listening & Reading gồm tổng cộng bao nhiêu câu hỏi và làm trong bao lâu?', options: ['100 câu – 60 phút', '150 câu – 90 phút', '200 câu – 120 phút', '200 câu – 180 phút'], answer: 2, explain: 'Đề chuẩn TOEIC L&R gồm 200 câu (100 Listening + 100 Reading), tổng thời gian 120 phút (45p Nghe + 75p Đọc).' },
      { q: 'Để đạt khoảng 650 điểm TOEIC, cách phân bổ điểm dễ đạt nhất cho người mất gốc là gì?', options: ['Listening ~350 + Reading ~300', 'Listening ~150 + Reading ~500', 'Chỉ làm Part 7', 'Bỏ qua Part 1 và Part 2'], answer: 0, explain: 'Listening thường dễ kéo điểm hơn Reading; mục tiêu an toàn là ~350 Nghe + ~300 Đọc.' },
      { q: 'Phần nào trong đề thi là bài Mô tả tranh (6 câu)?', options: ['Part 1', 'Part 2', 'Part 5', 'Part 7'], answer: 0, explain: 'Part 1 gồm 6 câu nhìn tranh chọn câu mô tả đúng nhất.' }
    ]
  },
  2: {
    title: 'Kiểm tra nhanh: Từ vựng nền tảng & Phương pháp học',
    questions: [
      { q: 'Khi học một từ vựng TOEIC mới, cách học hiệu quả nhất cho người mất gốc là:', options: ['Học nghĩa lẻ không cần phát âm', 'Học kèm phát âm, từ loại và câu ví dụ công sở', 'Chỉ chép 100 lần không đọc', 'Bỏ qua từ loại'], answer: 1, explain: 'Nghe phát âm giúp bắt từ ở Listening, biết từ loại giúp giải nhanh Part 5.' },
      { q: 'Please ______ your monthly report before Friday.', options: ['submit', 'submitted', 'submitting', 'submission'], answer: 0, explain: 'Câu mệnh lệnh mở đầu bằng "Please + V nguyên mẫu": submit (nộp).' },
      { q: 'I work in the sales ______ of a small software company.', options: ['department', 'discount', 'receipt', 'warranty'], answer: 0, explain: 'sales department = phòng kinh doanh.' }
    ]
  },
  3: {
    title: 'Bài tập Part 1: Tranh Công ty – Máy vi tính',
    questions: [
      { q: 'Chọn câu mô tả đúng nhất cho người đang ngồi làm việc với máy tính:', options: ['She is typing on a keyboard.', 'She is mowing the lawn.', 'She is parking a bicycle.', 'She is sweeping the street.'], answer: 0, explain: 'typing on a keyboard = đang gõ bàn phím (bối cảnh máy vi tính).' },
      { q: 'Cụm từ nào đồng nghĩa với "looking at the monitor"?', options: ['staring at the computer screen', 'turning off the lamp', 'locking the drawer', 'erasing the whiteboard'], answer: 0, explain: 'monitor = computer screen (màn hình máy tính).' },
      { q: 'Chọn câu mô tả bị động cho tranh bàn làm việc KHÔNG có người:', options: ['A worker is fixing a laptop.', 'Some laptops are placed on the desk.', 'Two people are using computers.', 'A man is unplugging a cable.'], answer: 1, explain: 'Tranh không người loại ngay câu có người ("A worker / Two people / A man"); dùng bị động "are placed on the desk".' }
    ]
  },
  4: {
    title: 'Bài tập Part 1: Tranh Công ty – Phát biểu & Họp hành',
    questions: [
      { q: 'Người đàn ông đang đứng trước phòng họp và cầm micro:', options: ['He is giving a presentation.', 'He is repairing a printer.', 'He is ordering coffee.', 'He is washing dishes.'], answer: 0, explain: 'giving a presentation = đang thuyết trình/phát biểu.' },
      { q: 'Cụm "addressing an audience" có nghĩa là:', options: ['Ghi địa chỉ bưu điện', 'Đang nói chuyện trước khán giả', 'Đang lau bảng trắng', 'Đang rời phòng họp'], answer: 1, explain: 'address (v) = phát biểu trước (đám đông/khán giả).' },
      { q: 'Chọn câu mô tả người nghe đang chăm chú ghi chép:', options: ['The listeners are taking notes.', 'The listeners are packing suitcases.', 'The listeners are climbing stairs.', 'The listeners are painting a wall.'], answer: 0, explain: 'taking notes = đang ghi chép.' }
    ]
  },
  5: {
    title: 'Bài tập Part 1: Tranh Công ty – Tài liệu & Photocopy',
    questions: [
      { q: 'Câu nào mô tả người đang dùng máy photocopy?', options: ['She is operating a copy machine.', 'She is folding a blanket.', 'She is watering plants.', 'She is serving soup.'], answer: 0, explain: 'operating a copy machine = đang vận hành máy photocopy.' },
      { q: '"Files are stacked on the shelf" nghĩa là:', options: ['Nhân viên đang đốt tài liệu', 'Các tập hồ sơ được xếp chồng trên kệ', 'Máy in đang bị hỏng', 'Bàn họp đang trống'], answer: 1, explain: 'be stacked on = được xếp chồng lên.' },
      { q: 'Từ nào hay xuất hiện khi mô tả người đang phát tài liệu?', options: ['handing out brochures', 'driving a van', 'tying shoelaces', 'checking a menu'], answer: 0, explain: 'hand out / distribute = phát (tài liệu, tờ rơi).' }
    ]
  },
  6: {
    title: 'Bài tập Part 1: Tranh Công ty – Điện thoại',
    questions: [
      { q: 'Người phụ nữ đang cầm ống nghe điện thoại bên tai:', options: ['She is talking on the phone.', 'She is putting away a book.', 'She is opening a window.', 'She is reading a menu.'], answer: 0, explain: 'talking on the phone = đang nói chuyện điện thoại.' },
      { q: 'Hành động "bấm số điện thoại" trong Part 1 là:', options: ['dialing a number', 'mopping the floor', 'hanging a coat', 'boarding a bus'], answer: 0, explain: 'dial a number = quay/bấm số điện thoại.' },
      { q: 'Cụm "reaching for the receiver" mô tả:', options: ['Đang với tay lấy ống nghe', 'Đang gập laptop lại', 'Đang cất ví vào túi', 'Đang lau màn hình'], answer: 0, explain: 'reach for = với tay tới; receiver = ống nghe điện thoại.' }
    ]
  },
  7: {
    title: 'Bài tập Nâng cao 1: Cấu trúc câu & 4 Từ loại (N/V/Adj/Adv)',
    questions: [
      { q: 'The company announced a ______ increase in sales.', options: ['signify', 'significant', 'significantly', 'significance'], answer: 1, explain: 'Giữa mạo từ "a" và danh từ "increase" cần Tính từ: significant.' },
      { q: 'Please check the document ______ before sending it to the client.', options: ['care', 'careful', 'carefully', 'carefulness'], answer: 2, explain: 'Bổ nghĩa cho động từ "check" cần Trạng từ đuôi -ly: carefully.' },
      { q: 'All visitors must show their ______ at the reception desk.', options: ['identify', 'identical', 'identification', 'identifiably'], answer: 2, explain: 'Sau tính từ sở hữu "their" cần Danh từ: identification (giấy tờ tùy thân).' }
    ]
  },
  8: {
    title: 'Bài tập Part 1: Tranh Ngày nghỉ – Mua sắm',
    questions: [
      { q: 'Khách hàng đang xem xét hàng hóa trên kệ:', options: ['She is examining merchandise on a display.', 'She is hammering a nail.', 'She is steering a boat.', 'She is raking leaves.'], answer: 0, explain: 'examining merchandise = đang xem xét hàng hóa.' },
      { q: '"Trying on a jacket" có nghĩa là:', options: ['Đang trả tiền áo khoác', 'Đang mặc thử áo khoác', 'Đang treo rèm cửa', 'Đang giặt quần áo'], answer: 1, explain: 'try on = mặc thử.' },
      { q: 'Cụm "pushing a shopping cart" mô tả:', options: ['Đẩy xe đẩy mua hàng', 'Quét sàn cửa hàng', 'Gấp khăn ăn', 'Xếp ghế lên bàn'], answer: 0, explain: 'shopping cart = xe đẩy siêu thị.' }
    ]
  },
  9: {
    title: 'Bài tập Part 1: Tranh Ngày nghỉ – Không gian trong phòng',
    questions: [
      { q: 'Bức tranh treo trên tường (không có người):', options: ['A picture is hanging on the wall.', 'A painter is painting a wall.', 'Someone is closing a curtain.', 'People are moving a sofa.'], answer: 0, explain: 'is hanging on the wall = đang treo trên tường (dùng cho vật tĩnh).' },
      { q: 'Cụm "furniture is arranged in the room" dùng để mô tả:', options: ['Đồ nội thất được bài trí trong phòng', 'Phòng đang bị dột nước', 'Người đang lắp đèn chùm', 'Cửa ra vào đang bị khóa'], answer: 0, explain: 'arranged = được sắp xếp, bài trí gọn gàng.' },
      { q: 'Từ "cushion" thường xuất hiện cùng với vật nào trong phòng khách?', options: ['A sofa', 'A traffic light', 'A ladder', 'A shovel'], answer: 0, explain: 'cushion = gối tựa trên ghế sofa.' }
    ]
  },
  10: {
    title: 'Bài tập Part 1: Tranh Ngày nghỉ – Nhà hàng',
    questions: [
      { q: 'Nhân viên phục vụ đang rót nước vào ly cho khách:', options: ['A waiter is pouring a beverage.', 'A chef is driving a truck.', 'A guest is fixing a car.', 'A woman is cutting grass.'], answer: 0, explain: 'pouring a beverage = đang rót đồ uống.' },
      { q: 'Cụm "set the table" nghĩa là:', options: ['Dọn bàn ăn (bày đĩa, nĩa, ly)', 'Cắt rau trong bếp', 'Đóng cửa nhà hàng', 'Xếp hàng ngoài cổng'], answer: 0, explain: 'set the table = bày biện bàn ăn.' },
      { q: 'Nếu tranh nhà hàng KHÔNG có người và ghế trống xếp quanh bàn:', options: ['Patrons are enjoying their meal.', 'Chairs have been placed around the tables.', 'A waiter is taking an order.', 'Diners are paying the check.'], answer: 1, explain: 'Không có người → loại Patrons/waiter/Diners; chọn bị động "have been placed around the tables".' }
    ]
  },
  11: {
    title: 'Bài tập Part 1: Tranh Ngày nghỉ – Bờ hồ & Ngoài trời',
    questions: [
      { q: 'Những chiếc thuyền đang neo đậu cạnh bến gỗ:', options: ['Boats are docked along the pier.', 'Cars are entering a tunnel.', 'Books are piled on a desk.', 'Cups are lined up on a tray.'], answer: 0, explain: 'docked along the pier = đậu dọc theo cầu tàu/bến gỗ.' },
      { q: 'Cụm "strolling along the shoreline" nghĩa là:', options: ['Đi dạo dọc bờ nước', 'Sửa chữa mái nhà', 'Chờ xe buýt', 'Đứng trong thang máy'], answer: 0, explain: 'stroll = đi dạo; shoreline = bờ hồ/bờ biển.' },
      { q: 'Từ nào chỉ bóng của cây/tòa nhà phản chiếu trên mặt nước?', options: ['reflected in the water', 'parked in a garage', 'hung in a closet', 'loaded onto a shelf'], answer: 0, explain: 'reflected in the water = phản chiếu xuống mặt nước.' }
    ]
  },
  12: {
    title: 'Bài tập Nâng cao 2: 3 Thì cơ bản (Hiện tại, Quá khứ, Tương lai)',
    questions: [
      { q: 'The team ______ the project report yesterday afternoon.', options: ['completes', 'completed', 'will complete', 'completing'], answer: 1, explain: 'Có "yesterday afternoon" → Quá khứ đơn: completed.' },
      { q: 'Our shuttle bus always ______ at 7:30 a.m.', options: ['depart', 'departs', 'departed', 'departing'], answer: 1, explain: 'Thói quen/lịch trình + chủ ngữ số ít "bus" → departs.' },
      { q: 'Ms. Hoa will ______ the new supplier next week.', options: ['contact', 'contacts', 'contacted', 'contacting'], answer: 0, explain: 'Sau "will" dùng động từ nguyên mẫu: contact.' }
    ]
  },
  13: {
    title: 'Bài tập Part 1: Tranh Đường phố – Phương tiện giao thông',
    questions: [
      { q: 'Các xe ô tô đang đỗ dọc hai bên đường:', options: ['Vehicles are parked along the street.', 'Passengers are buying tickets.', 'Planes are landing on the roof.', 'Workers are typing emails.'], answer: 0, explain: 'Vehicles are parked along the street = Xe cộ đậu dọc đường.' },
      { q: '"Passengers are boarding a bus" nghĩa là:', options: ['Hành khách đang lên xe buýt', 'Tài xế đang rửa xe', 'Xe buýt đang bị kéo đi', 'Người đi bộ đang qua cầu'], answer: 0, explain: 'board = bước lên (xe buýt, tàu, máy bay).' },
      { q: 'Cụm "traffic is moving in both directions" dùng để chỉ:', options: ['Xe cộ di chuyển theo cả hai chiều', 'Con đường bị chặn hoàn toàn', 'Tất cả xe đều đang đỗ', 'Không có chiếc xe nào trên đường'], answer: 0, explain: 'both directions = cả hai chiều.' }
    ]
  },
  14: {
    title: 'Bài tập Part 1: Tranh Đường phố – Con đường & Người đi bộ',
    questions: [
      { q: 'Người đi bộ đang băng qua đường tại vạch kẻ:', options: ['Pedestrians are crossing at the crosswalk.', 'Chefs are preparing dinner.', 'Shoppers are paying at the counter.', 'Students are reading in the library.'], answer: 0, explain: 'pedestrians = người đi bộ; crosswalk = vạch qua đường.' },
      { q: 'Cụm "trees line both sides of the road" nghĩa là:', options: ['Cây cối mọc thành hàng hai bên đường', 'Công nhân đang chặt cây', 'Xe tải đang chở gỗ', 'Lá rụng đầy trong phòng'], answer: 0, explain: 'line (v) = xếp dọc theo hai bên.' },
      { q: '"Walking along the sidewalk" nghĩa là:', options: ['Đi bộ trên vỉa hè', 'Lái xe trên đường cao tốc', 'Chạy trong công viên', 'Ngồi ở sân bay'], answer: 0, explain: 'sidewalk = vỉa hè.' }
    ]
  },
  15: {
    title: 'Bài tập Part 1: Tranh Đường phố – Công trường xây dựng',
    questions: [
      { q: 'Công nhân đang đội mũ bảo hộ trên công trường:', options: ['The workers are wearing hard hats.', 'The workers are swimming in a pool.', 'The workers are playing guitars.', 'The workers are serving coffee.'], answer: 0, explain: 'hard hat = mũ bảo hộ công trường.' },
      { q: 'Cụm "under construction" nghĩa là:', options: ['Đang được xây dựng/thi công', 'Đã mở cửa đón khách', 'Đã bán hết hàng', 'Đang giảm giá'], answer: 0, explain: 'under construction = đang thi công.' },
      { q: 'Từ "ladder" thường gắn với hành động nào?', options: ['climbing a ladder (leo thang)', 'pouring tea (rót trà)', 'filing papers (lưu hồ sơ)', 'answering a call (nghe máy)'], answer: 0, explain: 'ladder = cái thang.' }
    ]
  },
  16: {
    title: 'Bài tập Part 1: Tranh Đường phố – Lao động',
    questions: [
      { q: 'Một người thợ đang dùng dụng cụ để sửa máy:', options: ['He is using a tool to repair equipment.', 'He is hanging laundry outdoors.', 'He is sitting on a bench reading.', 'He is placing flowers in a vase.'], answer: 0, explain: 'using a tool = đang dùng dụng cụ; repair equipment = sửa thiết bị.' },
      { q: '"Loading boxes onto a truck" nghĩa là:', options: ['Đang chất thùng hàng lên xe tải', 'Đang mở thư trong văn phòng', 'Đang rửa bát đĩa', 'Đang đẩy xe nôi'], answer: 0, explain: 'load onto = chất/xếp hàng lên xe.' },
      { q: 'Từ nào chỉ việc "đang đeo găng tay bảo hộ"?', options: ['putting on gloves / wearing gloves', 'taking off a tie', 'folding a map', 'pushing a button'], answer: 0, explain: 'gloves = găng tay.' }
    ]
  },
  17: {
    title: 'Bài tập Nâng cao 3: Phân biệt Chủ động & Bị động trong câu',
    questions: [
      { q: 'The seminar room ______ for tomorrow’s workshop.', options: ['reserved', 'was reserved', 'reserves', 'reserving'], answer: 1, explain: 'Chủ ngữ là vật "seminar room" (không tự đặt được) → Bị động: was reserved.' },
      { q: 'All damaged items will be ______ free of charge.', options: ['replace', 'replaces', 'replaced', 'replacing'], answer: 2, explain: 'Cấu trúc bị động tương lai: will be + V3/ed → replaced.' },
      { q: 'Mr. Minh ______ the contract yesterday morning.', options: ['signed', 'was signed', 'is signed', 'signing'], answer: 0, explain: 'Chủ ngữ là người "Mr. Minh" + có tân ngữ "the contract" → Chủ động quá khứ đơn: signed.' }
    ]
  },
  18: {
    title: 'Bài tập Tổng kết Part 1: Bẫy thường gặp',
    questions: [
      { q: 'Khi thấy bức tranh KHÔNG có người, đáp án nào nên LOẠI đầu tiên?', options: ['Câu có "is being repaired"', 'Câu có "He is / She is / They are + V-ing"', 'Câu có "are placed on"', 'Câu có "is empty"'], answer: 1, explain: 'Tranh không người thì loại ngay câu mô tả hành động của người.' },
      { q: 'Cụm nào mô tả TRẠNG THÁI đang mặc đồ (không phải hành động đang xỏ vào)?', options: ['putting on a coat', 'wearing a coat', 'hanging a coat', 'buying a coat'], answer: 1, explain: 'wearing = đang mặc (trạng thái); putting on = đang mặc vào (hành động).' },
      { q: 'Cụm "are being loaded" khác gì "are loaded"?', options: ['are being loaded nhấn mạnh có người đang chất hàng', 'Hoàn toàn không khác', 'are being loaded chỉ dùng cho đồ ăn', 'are loaded chỉ dùng cho tương lai'], answer: 0, explain: 'Trong Part 1, "be being + V3" thường phải có người đang thực hiện hành động.' }
    ]
  },
  19: {
    title: 'Bài tập Part 2: Định hướng nghe & bắt từ để hỏi',
    questions: [
      { q: 'Trong Part 2, bạn có bao nhiêu lựa chọn đáp án cho mỗi câu hỏi?', options: ['2 lựa chọn (A, B)', '3 lựa chọn (A, B, C)', '4 lựa chọn (A, B, C, D)', '5 lựa chọn'], answer: 1, explain: 'Part 2 có 25 câu hỏi–đáp, mỗi câu gồm 3 lựa chọn (A, B, C) và không in trong đề.' },
      { q: 'Bẫy phổ biến nhất ở Part 2 là:', options: ['Lặp lại từ hoặc phát âm gần giống từ trong câu hỏi', 'Đáp án quá ngắn', 'Câu hỏi quá dài', 'Không có đáp án đúng'], answer: 0, explain: 'Cẩn thận bẫy lặp từ và từ đồng âm/gần âm (train/training, book/book).' },
      { q: 'Với câu hỏi bắt đầu bằng WH (Who/When/Where/Why/How), đáp án có thể là "Yes" hoặc "No" không?', options: ['Không bao giờ (loại ngay Yes/No)', 'Luôn luôn là Yes', 'Thường là No', 'Tùy đề'], answer: 0, explain: 'Câu hỏi thông tin WH không trả lời bằng Yes/No!' }
    ]
  },
  21: {
    title: 'Bài tập Part 2: Mẹo loại trừ nhanh',
    questions: [
      { q: 'Q: "Did you review the sales report?" — Đáp án nào là trả lời gián tiếp chuẩn 650?', options: ['Yes, I buy reports.', 'Not yet, I will do it after lunch.', 'The report is very heavy.', 'No, I am going home yesterday.'], answer: 1, explain: '"Not yet, I will do it after lunch" (Chưa, tôi sẽ xem sau bữa trưa) rất tự nhiên trong Part 2.' },
      { q: 'Q: "When is the new branch opening?" — Loại ngay đáp án nào?', options: ['Next Monday morning.', 'At the end of May.', 'Yes, it is open.', 'On June 15.'], answer: 2, explain: 'Câu hỏi When (WH) không trả lời bằng Yes!' },
      { q: 'Q: "Why was the meeting canceled?" — Đáp án nào ĐÚNG?', options: ['Because the manager is traveling.', 'In conference room B.', 'Yes, I met him.', 'At 3:00 p.m.'], answer: 0, explain: 'Why → lý do bắt đầu bằng Because...' }
    ]
  },
  22: {
    title: 'Bài tập Part 2: Câu hỏi When & Which',
    questions: [
      { q: 'Q: "When is the deadline for the project?"', options: ['Next Friday at 5 p.m.', 'Mr. John in Accounting.', 'By subway.', 'Yes, it is dead.'], answer: 0, explain: 'When hỏi thời gian → Next Friday at 5 p.m.' },
      { q: 'Q: "Which printer should I use for color copies?"', options: ['The one near the front desk.', 'Yes, it is a nice color.', 'At nine o’clock.', 'Because it is cheap.'], answer: 0, explain: 'Which hỏi sự lựa chọn → "The one near the front desk" (Cái ở gần quầy lễ tân).' },
      { q: 'Q: "When will the order arrive?"', options: ['It should be here within two days.', 'In the warehouse.', 'No, I didn’t order it.', 'Sarah ordered it.'], answer: 0, explain: 'within two days = trong vòng 2 ngày tới.' }
    ]
  },
  23: {
    title: 'Bài tập Part 2: Câu hỏi Who & Where',
    questions: [
      { q: 'Q: "Who is responsible for updating the website?"', options: ['Our IT coordinator, Nam.', 'Every Wednesday.', 'On the second floor.', 'Yes, I updated it.'], answer: 0, explain: 'Who hỏi người phụ trách → Our IT coordinator, Nam.' },
      { q: 'Q: "Where can I find extra paper for the copier?"', options: ['In the supply closet down the hall.', 'By noon tomorrow.', 'Ms. Lan bought it.', 'At least five boxes.'], answer: 0, explain: 'Where hỏi nơi chốn → In the supply closet (trong tủ văn phòng phẩm).' },
      { q: 'Q: "Who should I contact about my paycheck?"', options: ['Please speak with Human Resources.', 'In the main lobby.', 'Next Tuesday.', 'It is twenty dollars.'], answer: 0, explain: 'Trong TOEIC, câu hỏi Who thường trả lời bằng tên PHÒNG BAN (Human Resources).' }
    ]
  },
  24: {
    title: 'Bài tập Part 2: Câu hỏi Why, How & What',
    questions: [
      { q: 'Q: "How often do you inspect the machines?"', options: ['Twice a month.', 'In Building C.', 'By using a key.', 'Yes, they are fine.'], answer: 0, explain: 'How often hỏi tần suất → Twice a month (hai lần một tháng).' },
      { q: 'Q: "Why didn’t you attend yesterday’s workshop?"', options: ['I had an urgent client call.', 'At the hotel ballroom.', 'With Mr. Kim.', 'About two hours.'], answer: 0, explain: 'Why hỏi lý do → không nhất thiết có "Because", vẫn diễn đạt nguyên nhân trực tiếp.' },
      { q: 'Q: "What is the best way to get to the airport?"', options: ['Taking the express train is fastest.', 'Around four o’clock.', 'No, I haven’t been there.', 'The flight is delayed.'], answer: 0, explain: 'What is the best way → nêu phương án di chuyển: đi tàu nhanh.' }
    ]
  },
  25: {
    title: 'Bài tập Part 2: Câu hỏi Yes / No',
    questions: [
      { q: 'Q: "Have you received the confirmation e-mail yet?"', options: ['Let me check my inbox right now.', 'It is on the third floor.', 'The movie was great.', 'At five dollars.'], answer: 0, explain: 'Trả lời gián tiếp thực tế: "Để tôi kiểm tra hộp thư đến ngay bây giờ."' },
      { q: 'Q: "Is Mr. Lee available for a meeting today?"', options: ['Sorry, he is out of the office until Thursday.', 'Yes, he likes reading.', 'He went to the store yesterday.', 'A big table.'], answer: 0, explain: 'out of the office = không có mặt ở văn phòng.' },
      { q: 'Q: "Could you send me the revised budget by noon?"', options: ['Sure, I will e-mail it to you shortly.', 'Because it is raining.', 'In room 305.', 'Two weeks ago.'], answer: 0, explain: 'Câu nhờ vả "Could you..." → đồng ý lịch sự: "Sure, I will..."' }
    ]
  },
  27: {
    title: 'Bài tập Part 3: Chủ điểm Công ty & Văn phòng (bổ trợ PDF B27–28)',
    questions: [
      { q: 'Trong Part 3, khi nhân vật nói "I will look into it", nghĩa là:', options: ['Tôi sẽ kiểm tra/xem xét việc đó', 'Tôi sẽ nghỉ việc', 'Tôi sẽ đi ăn trưa', 'Tôi sẽ khóa cửa'], answer: 0, explain: 'look into = investigate / check (kiểm tra, xử lý).' },
      { q: 'Từ "agenda" trong hội thoại văn phòng nghĩa là:', options: ['Chương trình/nội dung cuộc họp', 'Hóa đơn tiền điện', 'Vé máy bay khứ hồi', 'Phiếu giảm giá'], answer: 0, explain: 'agenda = lịch trình nội dung cuộc họp.' },
      { q: 'Cụm nào trong đáp án thường paraphrase cho "hire a new assistant"?', options: ['recruit additional staff', 'cancel an event', 'return a product', 'book a flight'], answer: 0, explain: 'hire = recruit (tuyển dụng).' }
    ]
  },
  28: {
    title: 'Bài tập Part 3 Nâng cao: Xác định người nói & hành động tiếp theo',
    questions: [
      { q: 'Câu hỏi "What will the man probably do next?" thường có tín hiệu gì trong hội thoại?', options: ['Câu nói ở CUỐI đoạn ("I will...", "Let me...")', 'Câu chào hỏi đầu tiên', 'Tên công ty', 'Thời tiết'], answer: 0, explain: 'Hành động tiếp theo thường nằm ở 1–2 câu cuối bài hội thoại.' },
      { q: '"Let me reserve a conference room" được paraphrase trong đáp án là:', options: ['Book a meeting space', 'Cancel a trip', 'Repair a computer', 'Hire a receptionist'], answer: 0, explain: 'reserve = book; conference room = meeting space.' },
      { q: 'Khi thấy câu hỏi "Where does the conversation take place?", bạn cần nghe:', options: ['Từ khóa địa điểm (boarding gate, receipt, prescription, menu...)', 'Tên riêng nhân vật', 'Số điện thoại', 'Giờ kết thúc'], answer: 0, explain: 'Bắt các từ vựng đặc trưng của nơi chốn để suy luận.' }
    ]
  },
  29: {
    title: 'Bài tập Part 3: Chủ điểm Du lịch & Giải trí',
    questions: [
      { q: 'Từ "itinerary" trong chuyến công tác/du lịch là:', options: ['Lịch trình chuyến đi', 'Hành lý xách tay', 'Thuế sân bay', 'Phòng chờ VIP'], answer: 0, explain: 'itinerary = lịch trình chi tiết (giờ bay, khách sạn).' },
      { q: '"Flight delay" có nghĩa là:', options: ['Chuyến bay bị trễ/hoãn', 'Chuyến bay giá rẻ', 'Chuyến bay thẳng', 'Chuyến bay quốc tế'], answer: 0, explain: 'delay = hoãn/trễ giờ.' },
      { q: 'Khi khách nói "I would like to check out late", họ đang ở đâu?', options: ['Khách sạn (Hotel)', 'Rạp chiếu phim', 'Bệnh viện', 'Nhà sách'], answer: 0, explain: 'check in / check out = nhận/trả phòng khách sạn.' }
    ]
  },
  30: {
    title: 'Bài tập Part 3 Nâng cao: Đọc lướt câu hỏi & Paraphrase',
    questions: [
      { q: 'Chiến thuật làm bài Part 3 hiệu quả nhất là:', options: ['Đọc trước 3 câu hỏi trước khi đoạn audio bắt đầu', 'Chờ nghe hết rồi mới đọc câu hỏi', 'Ghi chép lại toàn bộ từng từ', 'Chỉ đọc đáp án A'], answer: 0, explain: 'Đọc trước 3 câu hỏi giúp biết cần nghe tìm thông tin gì.' },
      { q: 'Từ đồng nghĩa hay gặp của "postpone" là:', options: ['put off / delay / reschedule', 'approve / agree', 'cancel forever', 'deliver early'], answer: 0, explain: 'postpone = delay = put off = dời lịch/hoãn lại.' },
      { q: 'Từ đồng nghĩa hay gặp của "complimentary" là:', options: ['free of charge', 'very expensive', 'damaged', 'out of stock'], answer: 0, explain: 'complimentary = free (miễn phí).' }
    ]
  },
  31: {
    title: 'Bài tập Part 3: Chủ điểm Mua sắm & Nhà hàng',
    questions: [
      { q: 'Cụm "out of stock" nghĩa là:', options: ['Hết hàng trong kho', 'Đang giảm giá 50%', 'Mới nhập về', 'Đang giao hàng'], answer: 0, explain: 'out of stock = hết hàng.' },
      { q: 'Để xin đổi trả hoặc hoàn tiền tại cửa hàng, khách thường phải xuất trình:', options: ['receipt (biên lai mua hàng)', 'passport', 'driver’s license', 'resume'], answer: 0, explain: 'receipt = biên lai/hóa đơn bán lẻ.' },
      { q: '"Could we get a table for four?" thường nghe thấy ở đâu?', options: ['Nhà hàng (Restaurant)', 'Thư viện', 'Phòng tập gym', 'Trạm xăng'], answer: 0, explain: 'table for four = bàn cho 4 người.' }
    ]
  },
  32: {
    title: 'Bài tập Part 3 Nâng cao: Bổ trợ PDF Bài 32',
    questions: [
      { q: 'Từ "issue a refund" có nghĩa là:', options: ['Hoàn lại tiền cho khách', 'Phát hành vé mời', 'Tăng giá sản phẩm', 'Tuyển nhân viên'], answer: 0, explain: 'issue a refund = thực hiện hoàn tiền.' },
      { q: 'Khi nhân vật nói "I will forward the invoice to you", họ sẽ:', options: ['Chuyển tiếp hóa đơn cho bạn', 'Hủy đơn hàng', 'Gọi điện cho tài xế', 'Đóng cửa hàng sớm'], answer: 0, explain: 'forward = chuyển tiếp (email/tài liệu); invoice = hóa đơn.' },
      { q: 'Cụm "be pleased to help" nghĩa là:', options: ['Rất hân hạnh được giúp đỡ', 'Từ chối hỗ trợ', 'Chưa nhận được hàng', 'Đang bận họp'], answer: 0, explain: 'pleased to = vui lòng/hân hạnh làm gì.' }
    ]
  },
  34: {
    title: 'Bài tập Part 3 Nâng cao: Bổ trợ PDF Bài 33–34',
    questions: [
      { q: 'Khi nghe thấy "under warranty", sản phẩm đang ở tình trạng nào?', options: ['Còn trong thời hạn bảo hành', 'Bị cấm bán', 'Đã hết hàng', 'Đã ngừng sản xuất'], answer: 0, explain: 'warranty = chế độ bảo hành.' },
      { q: 'Từ "replacement" trong hội thoại bảo hành nghĩa là:', options: ['Sản phẩm/bộ phận thay thế', 'Mật khẩu mới', 'Bản đồ đường đi', 'Phiếu ăn trưa'], answer: 0, explain: 'replacement = đồ thay thế.' },
      { q: '"We will notify you once it arrives" paraphrase thành:', options: ['Inform the customer upon delivery', 'Refuse the order', 'Lower the price', 'Close the branch'], answer: 0, explain: 'notify = inform (thông báo).' }
    ]
  },
  35: {
    title: 'Bài tập Review Test Part 3 (bổ trợ PDF B35)',
    questions: [
      { q: 'Câu hỏi "What does the woman suggest?" thường có tín hiệu:', options: ['"Why don’t we...", "You should...", "Let’s..."', '"Good morning"', '"Thank you for calling"', '"My name is..."'], answer: 0, explain: 'Các mẫu câu đưa ra gợi ý/đề xuất.' },
      { q: 'Từ "renovation" trong bài nghe công sở/cửa hàng nghĩa là:', options: ['Việc sửa chữa, cải tạo', 'Sự sáp nhập', 'Ngày lễ quốc gia', 'Buổi phỏng vấn'], answer: 0, explain: 'renovation = tân trang/cải tạo.' },
      { q: 'Mẹo tránh bẫy câu hỏi biểu đồ (Graphic) ở Part 3:', options: ['Nghe kỹ thông tin KHÔNG có trên hình để suy ra hàng/cột đúng', 'Chỉ nhìn hình mà không nghe', 'Chọn con số lớn nhất', 'Chọn dòng đầu tiên'], answer: 0, explain: 'Audio thường nhắc 1 chi tiết liên kết (ví dụ tên món, ngày giờ) để bạn đối chiếu với bảng.' }
    ]
  },
  36: {
    title: 'Bài tập Part 4: Thông báo, Hướng dẫn & Quảng cáo – P1',
    questions: [
      { q: 'Cụm "Attention, passengers!" cho biết bài nói diễn ra ở đâu?', options: ['Sân bay hoặc nhà ga', 'Phòng ngủ', 'Bếp ăn', 'Hiệu thuốc'], answer: 0, explain: 'passengers = hành khách.' },
      { q: 'Trong quảng cáo, cụm "limited-time offer" nghĩa là:', options: ['Ưu đãi chỉ có trong thời gian ngắn', 'Dịch vụ hoạt động 24/7', 'Miễn phí suốt đời', 'Cửa hàng đóng cửa vĩnh viễn'], answer: 0, explain: 'limited-time offer = khuyến mãi có thời hạn.' },
      { q: 'Khi nghe "doors will close in fifteen minutes", khán giả nên làm gì?', options: ['Nhanh chóng hoàn tất và di chuyển ra cửa', 'Đặt thêm món ăn', 'Đăng ký thẻ thành viên mới', 'Gọi kỹ thuật viên'], answer: 0, explain: 'Thông báo giờ đóng cửa.' }
    ]
  },
  37: {
    title: 'Bài tập Part 4: Thông báo, Hướng dẫn & Quảng cáo – P2',
    questions: [
      { q: 'Cụm "visit our website for more details" được paraphrase thành:', options: ['Check information online', 'Call the police', 'Mail a check', 'Visit the branch in person'], answer: 0, explain: 'visit website = go online / check online.' },
      { q: '"20% off all items this weekend" nghĩa là:', options: ['Giảm giá 20% mọi mặt hàng cuối tuần này', 'Tăng giá 20%', 'Mở cửa 20 giờ mỗi ngày', 'Chỉ nhận 20 khách'], answer: 0, explain: '20% off = giảm 20%.' },
      { q: '"Please keep your ticket handy" nghĩa là:', options: ['Vui lòng giữ vé ở nơi dễ lấy để kiểm tra', 'Vứt vé vào thùng rác', 'Đổi vé lấy tiền mặt', 'Gửi vé qua email'], answer: 0, explain: 'keep handy = để sẵn trong tay/dễ lấy.' }
    ]
  },
  38: {
    title: 'Bài tập Part 4 Nâng cao: Xác định mục đích & đối tượng nghe',
    questions: [
      { q: 'Phần thông tin trả lời cho câu "Who is the speaker?" thường nằm ở đâu?', options: ['1–2 câu mở đầu bài nói', 'Câu cuối cùng', 'Không bao giờ có', 'Chỉ ở giữa bài'], answer: 0, explain: 'Người nói thường tự giới thiệu hoặc chào khán giả ngay ở câu đầu.' },
      { q: '"All employees are required to attend" nghĩa là:', options: ['Tất cả nhân viên bắt buộc phải tham dự', 'Chỉ quản lý mới được đi', 'Không ai cần tham dự', 'Ai rảnh thì ghé qua'], answer: 0, explain: 'be required to = bắt buộc.' },
      { q: 'Từ "venue" trong thông báo sự kiện nghĩa là:', options: ['Địa điểm tổ chức sự kiện', 'Số lượng vé bán ra', 'Giá thuê phòng', 'Bữa tối miễn phí'], answer: 0, explain: 'venue = địa điểm tổ chức.' }
    ]
  },
  39: {
    title: 'Bài tập Part 4: Tin tức, Phát thanh & Du lịch – P1',
    questions: [
      { q: 'Cụm "expect heavy traffic on Main Street" khuyên người lái xe:', options: ['Dự trù kẹt xe và cân nhắc đi đường khác', 'Đỗ xe ngay giữa đường', 'Không cần bật đèn', 'Đợi trời mưa rồi đi'], answer: 0, explain: 'heavy traffic = kẹt xe/đông đúc.' },
      { q: '"Tour guide" trong bài du lịch là người làm gì?', options: ['Hướng dẫn viên giới thiệu địa điểm tham quan', 'Phi công lái máy bay', 'Nhân viên thu ngân siêu thị', 'Kỹ sư xây dựng'], answer: 0, explain: 'tour guide = hướng dẫn viên du lịch.' },
      { q: 'Cụm "severe weather conditions" là nguyên nhân phổ biến gây:', options: ['Chuyến bay/sự kiện bị hoãn hoặc hủy', 'Giảm giá vé tàu', 'Tăng lương nhân viên', 'Mở thêm chi nhánh'], answer: 0, explain: 'severe weather = thời tiết xấu/khắc nghiệt.' }
    ]
  },
  40: {
    title: 'Bài tập Part 4: Tin tức, Phát thanh & Du lịch – P2',
    questions: [
      { q: 'Cụm "local forecast calls for rain" xuất hiện trong bản tin nào?', options: ['Dự báo thời tiết', 'Quảng cáo xe hơi', 'Hướng dẫn sử dụng máy in', 'Lời giới thiệu diễn giả'], answer: 0, explain: 'forecast = dự báo (thời tiết/kinh tế).' },
      { q: '"The exhibit opens next Monday" nghĩa là:', options: ['Cuộc triển lãm mở cửa vào thứ Hai tới', 'Triển lãm vừa kết thúc', 'Bảo tàng đóng cửa hẳn', 'Vé triển lãm đã hết'], answer: 0, explain: 'exhibit = cuộc triển lãm.' },
      { q: 'Trong bản tin giao thông, "detour" có nghĩa là:', options: ['Đường vòng (do đường chính đóng/sửa)', 'Bãi đỗ xe miễn phí', 'Trạm xăng gần nhất', 'Cầu vượt bộ hành'], answer: 0, explain: 'detour = lộ trình đi vòng.' }
    ]
  },
  42: {
    title: 'Bài tập Part 4: Tin nhắn ghi âm (Voicemail)',
    questions: [
      { q: 'Mở đầu "Hi, this is Anna calling from..." cho biết đây là dạng bài nào?', options: ['Tin nhắn điện thoại (Voicemail / Recorded message)', 'Bản tin thời tiết', 'Phỏng vấn xin việc', 'Diễn văn khai mạc'], answer: 0, explain: 'Mẫu câu chuẩn của tin nhắn ghi âm gọi điện.' },
      { q: 'Câu cuối tin nhắn ghi âm "Please give me a call back at 555-0192" yêu cầu người nghe:', options: ['Gọi điện lại cho người nói', 'Gửi thư tay', 'Hủy tài khoản', 'Tới sân bay đón'], answer: 0, explain: 'give someone a call back = gọi lại.' },
      { q: '"Sorry I missed your call" nghĩa là:', options: ['Xin lỗi tôi đã lỡ cuộc gọi của bạn', 'Tôi không muốn nói chuyện', 'Điện thoại tôi bị mất', 'Tôi đang ở sân bay'], answer: 0, explain: 'missed your call = cuộc gọi nhỡ.' }
    ]
  },
  43: {
    title: 'Bài tập Part 4: Giới thiệu người / Diễn giả',
    questions: [
      { q: 'Cụm "Please join me in welcoming..." dùng khi nào?', options: ['Mời khán giả vỗ tay chào đón diễn giả', 'Kết thúc buổi học', 'Xin lỗi vì sự cố kỹ thuật', 'Thông báo giờ ăn trưa'], answer: 0, explain: 'join me in welcoming = cùng tôi chào đón.' },
      { q: '"Keynote speaker" là:', options: ['Diễn giả chính của sự kiện/hội nghị', 'Nhân viên lễ tân', 'Khách hàng mua lẻ', 'Nhà cung cấp thiết bị'], answer: 0, explain: 'keynote speaker = diễn giả chính.' },
      { q: 'Cụm "over ten years of experience in..." nhấn mạnh điều gì?', options: ['Thành tích & kinh nghiệm làm việc', 'Sở thích cá nhân', 'Mức lương mong muốn', 'Địa chỉ nhà riêng'], answer: 0, explain: 'experience in = kinh nghiệm trong lĩnh vực...' }
    ]
  },
  44: {
    title: 'Bài tập Part 4 Nâng cao: Từ vựng Tài chính & Doanh nghiệp',
    questions: [
      { q: 'Từ "quarterly revenue" nghĩa là:', options: ['Doanh thu hàng quý', 'Chi phí đi lại', 'Tiền đặt cọc nhà', 'Hạn mức thẻ tín dụng'], answer: 0, explain: 'quarterly = hàng quý; revenue = doanh thu.' },
      { q: '"Exceed our target" có nghĩa là:', options: ['Vượt mục tiêu đề ra', 'Không đạt chỉ tiêu', 'Hoãn kế hoạch', 'Giảm số lượng nhân sự'], answer: 0, explain: 'exceed = vượt quá.' },
      { q: '"Expand into new markets" nghĩa là:', options: ['Mở rộng sang thị trường mới', 'Đóng cửa nhà máy cũ', 'Thay đổi đồng phục', 'Cắt giảm quảng cáo'], answer: 0, explain: 'expand into = mở rộng vào.' }
    ]
  },
  45: {
    title: 'Bài tập Review Test Part 4',
    questions: [
      { q: 'Khi câu hỏi hỏi "Why does the speaker apologize?", bạn nên nghe sau từ nào?', options: ['"Unfortunately", "Sorry for", "Due to"', '"Welcome"', '"Congratulations"', '"Thank you for visiting"'], answer: 0, explain: 'Lý do xin lỗi/sự cố thường đi sau Unfortunately, Sorry, Due to.' },
      { q: '"Handouts will be provided" paraphrase thành:', options: ['Printed materials will be given out', 'Lunch will be served', 'Rooms will be cleaned', 'Tickets will be refunded'], answer: 0, explain: 'handouts = printed materials (tài liệu phát tay).' },
      { q: 'Mẹo làm Part 4 khi lỡ không nghe được 1 câu:', options: ['Bỏ qua và đoán nhanh để không lỡ câu tiếp theo', 'Dừng lại suy nghĩ mất cả đoạn sau', 'Đổi sang đọc Part 7 ngay', 'Bỏ trống không khoanh'], answer: 0, explain: 'Không để trống và tuyệt đối không để 1 câu khó làm hỏng cả đoạn audio tiếp theo.' }
    ]
  },
  46: {
    title: 'Bài tập Part 5–6 (trích Grammar Test 1 PDF): Hòa hợp chủ vị',
    questions: [
      { q: 'The monthly business meeting which is hosted by the president ______ an important role in exchanging ideas.', options: ['play', 'plays', 'playing', 'to play'], answer: 1, explain: 'Chủ ngữ chính là danh từ số ít "The monthly business meeting" (bỏ cụm bổ nghĩa "which is hosted...") → plays.' },
      { q: 'Though many restaurants offer an extensive dinner menu, the quality of service ______ considerably.', options: ['varies', 'vary', 'various', 'variety'], answer: 0, explain: 'Chủ ngữ chính là "the quality" (số ít) → động từ số ít: varies.' },
      { q: 'An increasing school age population ______ that there will be a need for more teachers.', options: ['imply', 'was implied', 'implies', 'have implied'], answer: 2, explain: 'Chủ ngữ số ít "An increasing school age population" → implies.' }
    ]
  },
  47: {
    title: 'Bài tập Part 5–6 (trích Grammar Test 1 PDF): Câu bị động',
    questions: [
      { q: 'All requests for office supplies should be ______ to Mr. Park by noon.', options: ['submitting', 'submit', 'submitted', 'submission'], answer: 2, explain: 'Bị động sau động từ khuyết thiếu: should be + V3/ed → submitted.' },
      { q: 'To attract customers, discounted items should ______ at the front of the store.', options: ['have displayed', 'displays', 'displaying', 'be displayed'], answer: 3, explain: 'Đồ giảm giá "được trưng bày" → bị động: be displayed.' },
      { q: 'Proposals for the next year ______ evaluated beginning October 7th.', options: ['have', 'will be', 'is', 'will'], answer: 1, explain: 'Tương lai bị động (next year + evaluated): will be evaluated.' }
    ]
  },
  48: {
    title: 'Bài tập Part 5 (trích Grammar Test 1 PDF): Thì & Động từ nguyên mẫu / V-ing',
    questions: [
      { q: 'Mr. Radford, the plant manager, recently ______ a tour of the production plant for visitors from Japan.', options: ['conduct', 'conducted', 'to conduct', 'will conduct'], answer: 1, explain: 'Có "recently" và diễn tả việc đã thực hiện → quá khứ đơn: conducted.' },
      { q: 'The company announced that it plans to ______ several properties to expand its business.', options: ['acquire', 'acquired', 'acquiring', 'acquires'], answer: 0, explain: 'plan to + V nguyên mẫu → acquire.' },
      { q: 'Managers should know the importance of ______ a productive working environment.', options: ['creation', 'creative', 'creating', 'creates'], answer: 2, explain: 'Sau giới từ "of" + tân ngữ "a productive working environment" → V-ing: creating.' }
    ]
  },
  50: {
    title: 'Bài tập Part 5 (trích Grammar Test 2 PDF): Vị trí Tính từ & Trạng từ',
    questions: [
      { q: 'Safety experts stress that ______ inspections of the hospital facilities will ensure safety.', options: ['frequent', 'frequency', 'frequents', 'frequently'], answer: 0, explain: 'Trước danh từ "inspections" cần Tính từ: frequent.' },
      { q: 'The president of Alliance Investment Co. ______ announced the cancellation of its plan.', options: ['regretfully', 'regretful', 'regretting', 'regretted'], answer: 0, explain: 'Bổ nghĩa cho động từ "announced" cần Trạng từ: regretfully.' },
      { q: 'Loan applications must be filled out ______ before being submitted to our loan office.', options: ['complete', 'completes', 'completely', 'completed'], answer: 2, explain: 'Bổ nghĩa cho cụm động từ "be filled out" cần Trạng từ: completely.' }
    ]
  },
  51: {
    title: 'Bài tập Part 5 (trích Grammar Test 3 PDF): Liên từ kết hợp',
    questions: [
      { q: 'Successful applicants will be relocated to either New York ______ London.', options: ['neither', 'nor', 'or', 'both'], answer: 2, explain: 'Cặp liên từ cố định: either ... or ...' },
      { q: 'The city auditorium is available for ______ private and business functions.', options: ['even', 'both', 'either', 'whether'], answer: 1, explain: 'Cặp liên từ cố định: both ... and ...' },
      { q: 'Please note that our service centers will be closed at 3:00 PM on Friday ______ the upcoming holidays.', options: ['due to', 'while', 'since', 'as if'], answer: 0, explain: 'Sau chỗ trống là cụm danh từ "the upcoming holidays" → giới từ chỉ nguyên nhân: due to.' }
    ]
  },
  52: {
    title: 'Bài tập Part 5 (trích Grammar Test 3 PDF): Đại từ quan hệ',
    questions: [
      { q: 'I will surely recommend your company to anyone ______ is planning a move.', options: ['who', 'which', 'what', 'when'], answer: 0, explain: 'Thay thế cho đại từ chỉ người "anyone" làm chủ ngữ → who.' },
      { q: 'The award was presented to Dr. Marson, ______ led the research on global warming.', options: ['while', 'who', 'which', 'whose'], answer: 1, explain: 'Thay cho người "Dr. Marson" → who.' },
      { q: 'The community center runs programs ______ include a wide variety of classes.', options: ['whose', 'where', 'that', 'what'], answer: 2, explain: 'Thay cho vật "programs" và làm chủ ngữ cho động từ "include" → that.' }
    ]
  },
  53: {
    title: 'Bài tập Part 7 (trích Đề mô phỏng B53 PDF): Thư tín & Email',
    questions: [
      { q: 'Trong email gia hạn tên miền (B53): "your domain will expire on March 30" — Mục đích email là gì?', options: ['Thông báo ngày hết hạn cho khách hàng', 'Quảng cáo máy tính mới', 'Tuyển lập trình viên', 'Hủy tài khoản miễn phí'], answer: 0, explain: 'Mở đầu "This is a reminder that your domain... will expire on March 30" → nhắc ngày hết hạn.' },
      { q: 'Từ "exclusive right" trong email B53 gần nghĩa nhất với:', options: ['Quyền sở hữu độc quyền', 'Chi phí phát sinh', 'Mật khẩu đăng nhập', 'Bản sao lưu'], answer: 0, explain: 'exclusive = độc quyền.' },
      { q: 'Trong thư cảm ơn công ty xây dựng (B53), cụm "tight schedules" ám chỉ:', options: ['Tiến độ/lịch trình gấp gáp', 'Thiếu công nhân lành nghề', 'Thời tiết xấu', 'Ngân sách dồi dào'], answer: 0, explain: 'tight schedule = lịch trình rất sát/gấp.' }
    ]
  },
  54: {
    title: 'Bài tập Part 7 (trích Đề mô phỏng B54 PDF): Quảng cáo',
    questions: [
      { q: 'Trong quảng cáo tuyển dụng Financial Assistant (B54), "MBA preferred" nghĩa là:', options: ['Bằng MBA là điểm cộng/ưu tiên (không bắt buộc)', 'Không có bằng MBA bị loại ngay', 'Chỉ nhận sinh viên năm nhất', 'Phải nộp học phí'], answer: 0, explain: 'preferred = ưu tiên nếu có (khác với required = bắt buộc).' },
      { q: 'Trong quảng cáo Plasma TV (B54), để được giảm 10% khách hàng cần làm gì?', options: ['Nhập mã giảm giá TV6677 ở trang thanh toán', 'Gọi điện đặt hàng', 'Đăng ký thẻ thành viên VIP', 'Giới thiệu 3 người bạn'], answer: 0, explain: 'Đoạn hướng dẫn ghi rõ: "insert coupon code TV6677".' },
      { q: '"Only those chosen for the interview will be contacted" nghĩa là:', options: ['Chỉ ứng viên được chọn phỏng vấn mới được liên hệ', 'Tất cả ứng viên sẽ được gọi điện', 'Công ty phỏng vấn qua điện thoại', 'Không cần gửi CV'], answer: 0, explain: 'chosen for the interview = được chọn vào vòng phỏng vấn.' }
    ]
  },
  55: {
    title: 'Bài tập Tổng kết trước ngày thi: Dặn dò & Chiến thuật',
    questions: [
      { q: 'Trong phòng thi TOEIC Listening, nếu chưa kịp chọn 1 câu khó, bạn nên:', options: ['Khoanh đại 1 đáp án và tập trung ngay cho câu kế tiếp', 'Ngồi nhớ lại băng đọc mất 30 giây', 'Bỏ trống không tô', 'Hỏi giám thị'], answer: 0, explain: 'TOEIC không trừ điểm câu sai và băng không bao giờ tua lại.' },
      { q: 'Phân bổ thời gian khuyến nghị cho 75 phút Reading là:', options: ['Part 5+6 trong 20–25 phút, Part 7 trong 50–55 phút', 'Part 5+6 trong 60 phút', 'Chỉ làm Part 7 trước', 'Không cần canh giờ'], answer: 0, explain: 'Dành đủ 50+ phút cho Part 7 vì đây là phần dài nhất (54 câu).' },
      { q: 'Giấy tờ bắt buộc mang theo khi vào phòng thi TOEIC là:', options: ['CMND/CCCD hoặc Hộ chiếu bản gốc còn hạn', 'Chỉ cần ảnh chụp trên điện thoại', 'Bằng lái xe máy', 'Thẻ thư viện'], answer: 0, explain: 'Luôn mang giấy tờ tùy thân gốc hợp lệ theo quy định IIG.' }
    ]
  }
};
