export const STAGES = [
  {
    id: 'stage-1',
    badge: 'CHẶNG 1 · 0 → 350 ĐIỂM',
    title: 'Lấy lại gốc từ con số 0',
    target: 'Mục tiêu: ~175 Listening + ~175 Reading',
    focus: '4 từ loại (N/V/Adj/Adv), 3 thì cơ bản, ~150 từ vựng văn phòng thiết yếu, nghe bắt từ khóa câu ngắn.',
    parts: ['Ngữ pháp Bài 1–2', 'Từ vựng Văn phòng & Mua bán', 'Part 1 & Part 2 cơ bản', 'Part 5 Từ loại'],
    dailySplit: { foundation: 0.4, listening: 0.3, reading: 0.2, speaking: 0.1 }
  },
  {
    id: 'stage-2',
    badge: 'CHẶNG 2 · 350 → 500 ĐIỂM',
    title: 'Xây nền tảng chuẩn TOEIC',
    target: 'Mục tiêu: ~275 Listening + ~225 Reading',
    focus: 'Thì hoàn thành, Câu bị động, Giới từ & Liên từ hay thi, nghe hội thoại/thông báo ngắn, đọc email 1 đoạn.',
    parts: ['Ngữ pháp Bài 3–4', 'Từ vựng Hợp đồng & Công tác', 'Part 2–4 Nền tảng', 'Part 5–7 Email đơn'],
    dailySplit: { foundation: 0.25, listening: 0.35, reading: 0.3, speaking: 0.1 }
  },
  {
    id: 'stage-3',
    badge: 'CHẶNG 3 · 500 → 650 ĐIỂM',
    title: 'Bứt tốc chinh phục 650+',
    target: 'Mục tiêu: ~350 Listening + ~300 Reading',
    focus: 'Mệnh đề quan hệ, Phân từ V-ing/V-ed, Câu điều kiện, bẫy đồng âm Part 2, paraphrase Part 3–4 & đoạn kép Part 7.',
    parts: ['Ngữ pháp Bài 5–6', 'Từ vựng Tài chính & Chiến lược', 'Part 2–4 Bẫy 650', 'Part 6–7 Đoạn kép'],
    dailySplit: { foundation: 0.15, listening: 0.4, reading: 0.35, speaking: 0.1 }
  }
];

export const GRAMMAR_UNITS = [
  {
    id: 'g1',
    stage: 'Chặng 1 · Mất gốc',
    title: 'Bài 1: Cấu trúc câu & 4 Từ loại cốt lõi (N, V, Adj, Adv)',
    summary: '50% câu Part 5 TOEIC ở mức 0–500 chỉ kiểm tra vị trí của Danh từ (N), Động từ (V), Tính từ (Adj) và Trạng từ (Adv).',
    rules: [
      'Công thức câu cơ bản: Chủ ngữ (S: Danh từ/Đại từ) + Động từ (V) + Tân ngữ (O: Danh từ).',
      'Danh từ (N): thường đứng đầu câu làm chủ ngữ, hoặc đứng sau a/an/the, tính từ sở hữu (my, our, their), giới từ (in, on, for, of). Đuôi hay gặp: -tion, -ment, -ness, -er/-or.',
      'Tính từ (Adj): đứng trước Danh từ (Adj + N) hoặc đứng sau to be / become / seem. Đuôi hay gặp: -ive, -ous, -able, -ful, -al.',
      'Trạng từ (Adv): thường có đuôi -ly, dùng để bổ nghĩa cho Động từ (V + Adv), Tính từ (Adv + Adj), hoặc đứng đầu câu.'
    ],
    examples: [
      { en: 'The manager approved the new proposal quickly.', vi: 'Người quản lý đã phê duyệt bản đề xuất mới một cách nhanh chóng.' },
      { en: 'Our team provides reliable service to every client.', vi: 'Đội ngũ của chúng tôi cung cấp dịch vụ đáng tin cậy cho mọi khách hàng.' }
    ],
    quiz: [
      {
        q: 'Ms. Park gave a very ______ presentation at the meeting.',
        options: ['impress', 'impressive', 'impressively', 'impression'],
        answer: 1,
        explain: 'Trước danh từ "presentation" và sau trạng từ "very", ta cần một Tính từ (Adj). Đuôi -ive là tính từ: impressive (ấn tượng).'
      },
      {
        q: 'All employees must submit their ______ by Friday afternoon.',
        options: ['report', 'reported', 'reportable', 'reportedly'],
        answer: 0,
        explain: 'Sau tính từ sở hữu "their", ta cần một Danh từ (N) làm tân ngữ cho động từ "submit". "report" vừa là danh từ vừa là động từ, ở đây là danh từ (báo cáo).'
      },
      {
        q: 'The technician repaired the printer ______.',
        options: ['quick', 'quickness', 'quickly', 'quicken'],
        answer: 2,
        explain: 'Đứng cuối câu sau cụm động từ hoàn chỉnh "repaired the printer", ta cần Trạng từ (Adv) để bổ nghĩa cho hành động sửa chữa: quickly (nhanh chóng).'
      }
    ]
  },
  {
    id: 'g2',
    stage: 'Chặng 1 · Mất gốc',
    title: 'Bài 2: 3 Thì cơ bản nhất (Hiện tại đơn, Quá khứ đơn, Tương lai đơn)',
    summary: 'Người mất gốc chỉ cần nắm chắc 3 thì đơn này là giải quyết được phần lớn câu hỏi thì cơ bản trong Part 2 và Part 5.',
    rules: [
      'Hiện tại đơn (S + V/Vs-es | is/am/are): diễn tả thói quen, lịch trình, sự thật. Dấu hiệu: every day, usually, always, on Mondays.',
      'Quá khứ đơn (S + V-ed/V2 | was/were): việc đã kết thúc ở quá khứ. Dấu hiệu: yesterday, last week/month, ago, in 2022.',
      'Tương lai đơn (S + will + V nguyên mẫu): kế hoạch, thông báo sắp tới. Dấu hiệu: tomorrow, next week, soon, upcoming.',
      'Lưu ý mất gốc: Sau "will / can / must / should" hoặc "did / didn’t", động từ LUÔN ở dạng nguyên mẫu (không thêm -s, -ed, -ing).'
    ],
    examples: [
      { en: 'The shuttle bus leaves at 8:00 a.m. every morning.', vi: 'Xe buýt đưa đón rời bến lúc 8 giờ sáng mỗi ngày.' },
      { en: 'We signed the contract yesterday and will start the project next Monday.', vi: 'Chúng tôi đã ký hợp đồng hôm qua và sẽ bắt đầu dự án vào thứ Hai tới.' }
    ],
    quiz: [
      {
        q: 'The accounting department ______ the annual budget yesterday.',
        options: ['reviews', 'reviewed', 'will review', 'reviewing'],
        answer: 1,
        explain: 'Có trạng từ thời gian quá khứ "yesterday" (hôm qua) → chia Quá khứ đơn: reviewed.'
      },
      {
        q: 'Mr. Tanaka will ______ the Tokyo office next month.',
        options: ['visits', 'visited', 'visit', 'visiting'],
        answer: 2,
        explain: 'Sau trợ động từ "will", động từ phải ở dạng nguyên mẫu không chia: visit.'
      },
      {
        q: 'Our store usually ______ at 9:00 a.m. on weekdays.',
        options: ['open', 'opens', 'opened', 'will open'],
        answer: 1,
        explain: 'Có "usually" và "on weekdays" chỉ lịch trình lặp lại (Hiện tại đơn). Chủ ngữ số ít "Our store" → động từ thêm -s: opens.'
      }
    ]
  },
  {
    id: 'g3',
    stage: 'Chặng 2 · 350 → 500',
    title: 'Bài 3: Hiện tại hoàn thành & Câu Bị động (Passive Voice)',
    summary: 'Trong email và thông báo TOEIC, vật/việc thường "được làm" (bị động) chứ không tự làm. Đây là bẫy rất hay ra.',
    rules: [
      'Hiện tại hoàn thành (have/has + V3/ed): việc đã xảy ra kéo dài tới hiện tại hoặc vừa mới hoàn tất. Dấu hiệu: since, for, recently, already, yet.',
      'Câu Bị động (be + V3/ed): dùng khi chủ ngữ là VẬT/VIỆC (the report, the package, the meeting) hoặc câu có "by + người thực hiện".',
      'Mẹo kiểm tra nhanh Part 5: Nếu sau chỗ trống KHÔNG có tân ngữ (hoặc có giới từ ngay sau như in/on/by/to), thường chọn Bị động (be + V3/ed)!'
    ],
    examples: [
      { en: 'The conference room has been reserved for the afternoon session.', vi: 'Phòng họp đã được đặt trước cho buổi chiều.' },
      { en: 'All packages are inspected before they are shipped.', vi: 'Tất cả kiện hàng đều được kiểm tra trước khi được vận chuyển.' }
    ],
    quiz: [
      {
        q: 'The updated schedule ______ to all staff members yesterday.',
        options: ['sent', 'was sent', 'sends', 'has sent'],
        answer: 1,
        explain: 'Chủ ngữ là vật "The updated schedule" (lịch trình) không thể tự gửi → dùng Bị động. Có "yesterday" → Quá khứ bị động: was sent.'
      },
      {
        q: 'Ms. Lin has ______ in the marketing division for six years.',
        options: ['work', 'worked', 'working', 'works'],
        answer: 1,
        explain: 'Cấu trúc Hiện tại hoàn thành với "for six years": has + V3/ed → worked.'
      },
      {
        q: 'The broken air conditioner will be ______ tomorrow morning.',
        options: ['repair', 'repairs', 'repaired', 'repairing'],
        answer: 2,
        explain: 'Bị động của tương lai: will be + V3/ed → repaired.'
      }
    ]
  },
  {
    id: 'g4',
    stage: 'Chặng 2 · 350 → 500',
    title: 'Bài 4: Giới từ & Liên từ trọng tâm (in/on/at, because vs because of)',
    summary: 'Phân biệt nhanh cụm từ đứng sau chỗ trống là Mệnh đề (S + V) hay Cụm danh từ (N/V-ing) để ăn trọn điểm Part 5–6.',
    rules: [
      'Thời gian: AT + giờ cụ thể (at 9:00); ON + ngày/thứ (on Monday, on May 5); IN + tháng/năm/mùa/buổi (in June, in 2026); BY + hạn chót (by Friday = trước hoặc đúng thứ Sáu).',
      'Nguyên nhân: Because / Since + S + V (mệnh đề)  ≠  Because of / Due to + Cụm Danh từ / V-ing.',
      'Nhượng bộ: Although / Even though + S + V  ≠  Despite / In spite of + Cụm Danh từ / V-ing.',
      'Từ nối sang câu mới (thường đứng đầu câu, sau có dấu phẩy): However, (Tuy nhiên), Therefore, (Vì vậy), In addition, (Ngoài ra).'
    ],
    examples: [
      { en: 'The outdoor event was postponed due to heavy rain.', vi: 'Sự kiện ngoài trời bị hoãn do trời mưa lớn.' },
      { en: 'Although the hotel was expensive, the location was convenient.', vi: 'Mặc dù khách sạn đắt nhưng vị trí rất thuận tiện.' }
    ],
    quiz: [
      {
        q: 'Please submit your expense form ______ Friday at 5:00 p.m.',
        options: ['at', 'by', 'in', 'since'],
        answer: 1,
        explain: '"by Friday at 5:00 p.m." nghĩa là chậm nhất trước/đúng hạn thứ Sáu lúc 5 giờ chiều.'
      },
      {
        q: '______ the flight was delayed, Mr. Choi arrived in time for the dinner.',
        options: ['Despite', 'Because of', 'Although', 'However'],
        answer: 2,
        explain: 'Sau chỗ trống là một mệnh đề đầy đủ "the flight was delayed" (S + V), nghĩa tương phản → chọn Although.'
      },
      {
        q: 'The factory closed early ______ a power outage.',
        options: ['because', 'because of', 'although', 'so'],
        answer: 1,
        explain: '"a power outage" là một cụm danh từ (không có động từ chia thì) → dùng giới từ chỉ nguyên nhân: because of.'
      }
    ]
  },
  {
    id: 'g5',
    stage: 'Chặng 3 · 500 → 650',
    title: 'Bài 5: Mệnh đề quan hệ & Phân từ (V-ing / V-ed)',
    summary: 'Chìa khóa vượt ngưỡng 550–650 điểm: chọn đúng đại từ quan hệ và phân biệt tính từ đuôi -ing (chủ động) vs -ed (bị động).',
    rules: [
      'Đại từ quan hệ: WHO (thay cho người + V), WHOM (thay cho người + S + V), WHICH (thay cho vật), WHOSE + Danh từ (chỉ sở hữu, "của người/vật đó").',
      'Tính từ/Phân từ: V-ing mang nghĩa CHỦ ĐỘNG / gây ra cảm giác (an exciting plan, customers waiting outside).',
      'V-ed / V3 mang nghĩa BỊ ĐỘNG / cảm xúc bị tác động (satisfied customers, the attached file = tệp được đính kèm).'
    ],
    examples: [
      { en: 'The applicant who called this morning has five years of experience.', vi: 'Ứng viên người mà đã gọi sáng nay có năm năm kinh nghiệm.' },
      { en: 'Please review the attached document before the meeting.', vi: 'Vui lòng xem lại tài liệu được đính kèm trước cuộc họp.' }
    ],
    quiz: [
      {
        q: 'We are looking for a coordinator ______ speaks both English and Japanese.',
        options: ['which', 'who', 'whose', 'whom'],
        answer: 1,
        explain: 'Danh từ đứng trước là người ("a coordinator") và ngay sau chỗ trống là động từ ("speaks") → chọn who.'
      },
      {
        q: 'Please fill out the ______ registration form and return it to reception.',
        options: ['enclose', 'enclosing', 'enclosed', 'enclosure'],
        answer: 2,
        explain: 'Mẫu đơn "được đính kèm/gửi kèm" (bị động) → dùng phân từ quá khứ: enclosed.'
      },
      {
        q: 'The company ______ products won the award is expanding into Europe.',
        options: ['who', 'which', 'whose', 'that'],
        answer: 2,
        explain: 'Sau chỗ trống là danh từ "products" thuộc sở hữu của "The company" (sản phẩm CỦA công ty đó) → chọn whose.'
      }
    ]
  },
  {
    id: 'g6',
    stage: 'Chặng 3 · 500 → 650',
    title: 'Bài 6: Câu điều kiện & So sánh (Đảo ngữ mức 650)',
    summary: 'Mẫu câu cực kỳ phổ biến trong thư thương mại TOEIC Part 5–6 để đưa ra ưu đãi, cảnh báo hoặc so sánh sản phẩm.',
    rules: [
      'Điều kiện loại 1 (có thật ở hiện tại/tương lai): If + S + V(hiện tại đơn), S + will/can/should + V.',
      'Đảo ngữ loại 1 (rất hay gặp ở mức 600+): Should + S + V(nguyên mẫu), S + will/please + V. (Ví dụ: Should you have any questions, please call us.)',
      'So sánh hơn: Adj ngắn + -er + than / more + Adj dài + than. Nhấn mạnh so sánh hơn dùng: much / far / significantly (không dùng very!).',
      'So sánh nhất: the + Adj ngắn + -est / the most + Adj dài.'
    ],
    examples: [
      { en: 'If you order before Friday, you will receive a 15% discount.', vi: 'Nếu bạn đặt hàng trước thứ Sáu, bạn sẽ nhận ưu đãi giảm 15%.' },
      { en: 'Should you need further assistance, please contact customer support.', vi: 'Nếu quý khách cần hỗ trợ thêm, vui lòng liên hệ bộ phận chăm sóc khách hàng.' }
    ],
    quiz: [
      {
        q: '______ you need to change your reservation, please notify us 24 hours in advance.',
        options: ['If', 'Should', 'Were', 'Had'],
        answer: 1,
        explain: 'Động từ "need" ở dạng nguyên mẫu sau chủ ngữ "you" và vế sau là câu mệnh lệnh hiện tại → đảo ngữ câu điều kiện loại 1: Should.'
      },
      {
        q: 'The new software runs ______ faster than the previous version.',
        options: ['very', 'many', 'much', 'more'],
        answer: 2,
        explain: '"faster" đã là so sánh hơn nên không dùng "more". Để nhấn mạnh mức độ của so sánh hơn, dùng "much" (hoặc far), không dùng "very".'
      },
      {
        q: 'If the shipment arrives early, the warehouse staff ______ unpack it immediately.',
        options: ['will', 'would', 'had', 'were'],
        answer: 0,
        explain: 'Mệnh đề If chia hiện tại đơn ("arrives") → Điều kiện loại 1 → mệnh đề chính dùng will + V.'
      }
    ]
  }
];

export const VOCAB_TOPICS = [
  {
    id: 'v1',
    stage: 'Chặng 1 · Mất gốc',
    title: 'Văn phòng & Nhân sự (Office & HR)',
    words: [
      { word: 'schedule', pos: 'n / v', ipa: '/ˈskedʒ.uːl/', meaning: 'lịch trình / lên lịch', ex: 'Let us check our meeting schedule for Monday.' },
      { word: 'colleague', pos: 'n', ipa: '/ˈkɑː.liːɡ/', meaning: 'đồng nghiệp', ex: 'I had lunch with my new colleague today.' },
      { word: 'submit', pos: 'v', ipa: '/səbˈmɪt/', meaning: 'nộp, gửi trình', ex: 'Please submit your application before 5:00 p.m.' },
      { word: 'deadline', pos: 'n', ipa: '/ˈded.laɪn/', meaning: 'hạn chót', ex: 'The deadline for the report is this Friday.' },
      { word: 'department', pos: 'n', ipa: '/dɪˈpɑːrt.mənt/', meaning: 'phòng ban, bộ phận', ex: 'She works in the sales department.' },
      { word: 'hire', pos: 'v', ipa: '/ˈhaɪ.ər/', meaning: 'tuyển dụng, thuê', ex: 'The company plans to hire five new engineers.' },
      { word: 'resume', pos: 'n', ipa: '/ˈrez.ə.meɪ/', meaning: 'sơ yếu lý lịch (CV)', ex: 'Send your resume to our human resources office.' },
      { word: 'available', pos: 'adj', ipa: '/əˈveɪ.lə.bəl/', meaning: 'có sẵn, rảnh', ex: 'Are you available for a quick call at three?' }
    ]
  },
  {
    id: 'v2',
    stage: 'Chặng 1 · Mất gốc',
    title: 'Mua bán & Đơn hàng (Shopping & Orders)',
    words: [
      { word: 'invoice', pos: 'n', ipa: '/ˈɪn.vɔɪs/', meaning: 'hóa đơn thanh toán', ex: 'We sent the invoice to your accounting team.' },
      { word: 'discount', pos: 'n', ipa: '/ˈdɪs.kaʊnt/', meaning: 'giảm giá, chiết khấu', ex: 'Members get a ten percent discount on all items.' },
      { word: 'receipt', pos: 'n', ipa: '/rɪˈsiːt/', meaning: 'biên lai (lưu ý âm p câm)', ex: 'Keep your receipt in case you want to return the item.' },
      { word: 'deliver', pos: 'v', ipa: '/dɪˈlɪv.ər/', meaning: 'giao hàng', ex: 'The courier will deliver the box tomorrow morning.' },
      { word: 'purchase', pos: 'v / n', ipa: '/ˈpɜːr.tʃəs/', meaning: 'mua / món hàng đã mua', ex: 'Thank you for your recent purchase.' },
      { word: 'refund', pos: 'n / v', ipa: '/ˈriː.fʌnd/', meaning: 'tiền hoàn lại / hoàn tiền', ex: 'You can ask for a full refund within seven days.' },
      { word: 'warranty', pos: 'n', ipa: '/ˈwɔːr.ən.ti/', meaning: 'phiếu/chế độ bảo hành', ex: 'This laptop comes with a two-year warranty.' },
      { word: 'out of stock', pos: 'phr', ipa: '/aʊt əv stɑːk/', meaning: 'hết hàng trong kho', ex: 'Sorry, that blue jacket is currently out of stock.' }
    ]
  },
  {
    id: 'v3',
    stage: 'Chặng 2 · 350 → 500',
    title: 'Hợp đồng & Dự án (Contracts & Projects)',
    words: [
      { word: 'agreement', pos: 'n', ipa: '/əˈɡriː.mənt/', meaning: 'bản thỏa thuận, hợp đồng', ex: 'Both companies signed the agreement yesterday.' },
      { word: 'approve', pos: 'v', ipa: '/əˈpruːv/', meaning: 'phê duyệt, chấp thuận', ex: 'The director approved our travel request.' },
      { word: 'confirm', pos: 'v', ipa: '/kənˈfɜːrm/', meaning: 'xác nhận', ex: 'Please reply to confirm your attendance.' },
      { word: 'extend', pos: 'v', ipa: '/ɪkˈstend/', meaning: 'gia hạn, kéo dài', ex: 'We decided to extend the deadline by three days.' },
      { word: 'signature', pos: 'n', ipa: '/ˈsɪɡ.nə.tʃər/', meaning: 'chữ ký', ex: 'Your signature is required at the bottom of the page.' },
      { word: 'requirement', pos: 'n', ipa: '/rɪˈkwaɪər.mənt/', meaning: 'yêu cầu, điều kiện bắt buộc', ex: 'Safety training is a requirement for all factory staff.' },
      { word: 'postpone', pos: 'v', ipa: '/poʊstˈpoʊn/', meaning: 'hoãn lại (= delay / put off)', ex: 'They had to postpone the launch until next month.' },
      { word: 'client', pos: 'n', ipa: '/ˈklaɪ.ənt/', meaning: 'khách hàng (dùng dịch vụ)', ex: 'We are meeting an important client this afternoon.' }
    ]
  },
  {
    id: 'v4',
    stage: 'Chặng 2 · 350 → 500',
    title: 'Công tác & Hội thảo (Travel & Events)',
    words: [
      { word: 'reservation', pos: 'n', ipa: '/ˌrez.ərˈveɪ.ʃən/', meaning: 'sự đặt chỗ trước', ex: 'I made a hotel reservation under my name.' },
      { word: 'departure', pos: 'n', ipa: '/dɪˈpɑːr.tʃər/', meaning: 'sự khởi hành', ex: 'Check the departure gate on the airport screen.' },
      { word: 'conference', pos: 'n', ipa: '/ˈkɑːn.fər.əns/', meaning: 'hội nghị, hội thảo', ex: 'Over two hundred guests attended the annual conference.' },
      { word: 'attend', pos: 'v', ipa: '/əˈtend/', meaning: 'tham dự', ex: 'All team leaders must attend the briefing.' },
      { word: 'accommodation', pos: 'n', ipa: '/əˌkɑː.məˈdeɪ.ʃən/', meaning: 'chỗ ở, nơi lưu trú', ex: 'The company covers hotel accommodation during business trips.' },
      { word: 'itinerary', pos: 'n', ipa: '/aɪˈtɪn.ər.er.i/', meaning: 'lịch trình chuyến đi', ex: 'I will email you the final flight itinerary tonight.' },
      { word: 'passenger', pos: 'n', ipa: '/ˈpæs.ən.dʒər/', meaning: 'hành khách', ex: 'Passengers should arrive at the station twenty minutes early.' },
      { word: 'cancel', pos: 'v', ipa: '/ˈkæn.səl/', meaning: 'hủy bỏ', ex: 'The outdoor workshop was canceled due to bad weather.' }
    ]
  },
  {
    id: 'v5',
    stage: 'Chặng 3 · 500 → 650',
    title: 'Tài chính & Vận hành (Finance & Management)',
    words: [
      { word: 'budget', pos: 'n / v', ipa: '/ˈbʌdʒ.ɪt/', meaning: 'ngân sách / lập ngân sách', ex: 'We completed the renovation within our budget.' },
      { word: 'expense', pos: 'n', ipa: '/ɪkˈspens/', meaning: 'chi phí', ex: 'Keep all meal receipts for your travel expense report.' },
      { word: 'revenue', pos: 'n', ipa: '/ˈrev.ə.njuː/', meaning: 'doanh thu', ex: 'Online sales boosted our quarterly revenue.' },
      { word: 'policy', pos: 'n', ipa: '/ˈpɑː.lə.si/', meaning: 'chính sách, quy định', ex: 'Please read the updated refund policy carefully.' },
      { word: 'evaluate', pos: 'v', ipa: '/ɪˈvæl.ju.eɪt/', meaning: 'đánh giá', ex: 'Supervisors evaluate staff performance every December.' },
      { word: 'efficiently', pos: 'adv', ipa: '/ɪˈfɪʃ.ənt.li/', meaning: 'một cách hiệu quả', ex: 'The new software helps us process orders more efficiently.' },
      { word: 'significant', pos: 'adj', ipa: '/sɪɡˈnɪf.ɪ.kənt/', meaning: 'đáng kể, quan trọng', ex: 'There was a significant increase in customer satisfaction.' },
      { word: 'strategy', pos: 'n', ipa: '/ˈstræt.ə.dʒi/', meaning: 'chiến lược', ex: 'The board discussed a new marketing strategy for Asia.' }
    ]
  }
];

export const PART1_SVGS = {
  laptop: `<svg viewBox="0 0 240 130" class="scene-svg" role="img" aria-label="Minh họa: Một người ngồi trước bàn làm việc có laptop và tách cà phê">
    <rect width="240" height="130" rx="12" fill="#f2f6ec"/>
    <rect x="20" y="88" width="200" height="12" rx="4" fill="#c7d5bc"/>
    <rect x="40" y="100" width="10" height="24" fill="#a8ba9b"/>
    <rect x="190" y="100" width="10" height="24" fill="#a8ba9b"/>
    <circle cx="120" cy="38" r="14" fill="#284e40"/>
    <path d="M96 76 C96 58, 144 58, 144 76 Z" fill="#4f7763"/>
    <rect x="92" y="68" width="56" height="20" rx="3" fill="#2f3e38"/>
    <rect x="96" y="71" width="48" height="14" fill="#dce8cb"/>
    <rect x="166" y="76" width="14" height="12" rx="2" fill="#fff" stroke="#668053" stroke-width="2"/>
  </svg>`,
  meeting: `<svg viewBox="0 0 240 130" class="scene-svg" role="img" aria-label="Minh họa: Hai đồng nghiệp đang xem tài liệu và chỉ vào bảng biểu trong phòng họp">
    <rect width="240" height="130" rx="12" fill="#f2f6ec"/>
    <rect x="75" y="18" width="90" height="44" rx="4" fill="#fff" stroke="#9db28c" stroke-width="2"/>
    <polyline points="88,50 108,38 126,44 150,26" fill="none" stroke="#284e40" stroke-width="3"/>
    <circle cx="66" cy="54" r="11" fill="#284e40"/>
    <path d="M48 92 C48 72, 84 72, 84 92 Z" fill="#4f7763"/>
    <circle cx="174" cy="54" r="11" fill="#668053"/>
    <path d="M156 92 C156 72, 192 72, 192 92 Z" fill="#819f6e"/>
    <rect x="52" y="92" width="136" height="14" rx="4" fill="#c7d5bc"/>
  </svg>`,
  boxes: `<svg viewBox="0 0 240 130" class="scene-svg" role="img" aria-label="Minh họa: Các thùng hàng xếp chồng trên kệ và dưới sàn trong kho không có người">
    <rect width="240" height="130" rx="12" fill="#f2f6ec"/>
    <rect x="28" y="22" width="184" height="6" fill="#9db28c"/>
    <rect x="28" y="64" width="184" height="6" fill="#9db28c"/>
    <rect x="28" y="106" width="184" height="8" fill="#78877e"/>
    <rect x="44" y="34" width="38" height="30" rx="3" fill="#d9b984" stroke="#9c7e4c" stroke-width="2"/>
    <rect x="88" y="34" width="38" height="30" rx="3" fill="#d9b984" stroke="#9c7e4c" stroke-width="2"/>
    <rect x="56" y="72" width="44" height="34" rx="3" fill="#c9a56d" stroke="#8a6c3b" stroke-width="2"/>
    <rect x="108" y="72" width="44" height="34" rx="3" fill="#d9b984" stroke="#9c7e4c" stroke-width="2"/>
    <rect x="158" y="78" width="36" height="28" rx="3" fill="#c9a56d" stroke="#8a6c3b" stroke-width="2"/>
  </svg>`,
  cafe: `<svg viewBox="0 0 240 130" class="scene-svg" role="img" aria-label="Minh họa: Những chiếc ghế trống xếp gọn quanh bàn ngoài trời có ly nước">
    <rect width="240" height="130" rx="12" fill="#f2f6ec"/>
    <rect x="35" y="104" width="170" height="8" fill="#b7c6ab"/>
    <rect x="92" y="64" width="56" height="8" rx="3" fill="#668053"/>
    <rect x="116" y="72" width="8" height="32" fill="#668053"/>
    <rect x="64" y="56" width="8" height="48" fill="#4f7763"/>
    <rect x="64" y="80" width="22" height="6" fill="#4f7763"/>
    <rect x="168" y="56" width="8" height="48" fill="#4f7763"/>
    <rect x="154" y="80" width="22" height="6" fill="#4f7763"/>
    <rect x="112" y="52" width="14" height="12" rx="2" fill="#fff" stroke="#284e40" stroke-width="2"/>
  </svg>`
};

export const LISTENING_LESSONS = [
  {
    id: 'l-p1-1',
    part: 'Part 1 · Mô tả tranh',
    stage: 'Chặng 1 · Mất gốc',
    title: 'Part 1 Cơ bản: Hoạt động văn phòng & Đồ vật',
    guide: 'Mẹo cho người mất gốc: Nghe kỹ Chủ ngữ (he/she/they/boxes) + Động từ chính (-ing hoặc bị động). Với tranh KHÔNG có người, loại ngay đáp án có "He/She/People".',
    questions: [
      {
        scene: 'laptop',
        sceneText: 'Gợi ý tranh 1: Một nhân viên đang ngồi tại bàn làm việc sử dụng laptop, bên cạnh có tách cà phê.',
        audioSegments: [
          { text: 'Number one. Look at the picture.' },
          { text: 'A. She is typing on a laptop.' },
          { text: 'B. She is putting on a coat.' },
          { text: 'C. She is cleaning the window.' },
          { text: 'D. She is carrying a heavy box.' }
        ],
        options: ['(A)', '(B)', '(C)', '(D)'],
        answer: 0,
        transcript: '(A) She is typing on a laptop.\n(B) She is putting on a coat.\n(C) She is cleaning the window.\n(D) She is carrying a heavy box.',
        explain: 'Chọn (A) vì nhân viên đang gõ máy tính xách tay (typing on a laptop). Các đáp án khác sai hành động: mặc áo khoác, lau cửa sổ, vác hộp.'
      },
      {
        scene: 'meeting',
        sceneText: 'Gợi ý tranh 2: Hai người đứng cạnh bảng biểu đồ và trao đổi trong phòng họp.',
        audioSegments: [
          { text: 'Number two. Look at the picture.' },
          { text: 'A. They are eating lunch together.' },
          { text: 'B. They are looking at a chart.' },
          { text: 'C. They are leaving the building.' },
          { text: 'D. They are sitting on the floor.' }
        ],
        options: ['(A)', '(B)', '(C)', '(D)'],
        answer: 1,
        transcript: '(A) They are eating lunch together.\n(B) They are looking at a chart.\n(C) They are leaving the building.\n(D) They are sitting on the floor.',
        explain: 'Chọn (B): Họ đang xem biểu đồ (looking at a chart).'
      },
      {
        scene: 'boxes',
        sceneText: 'Gợi ý tranh 3: Các thùng hàng xếp trên kệ trong kho, hoàn toàn không có người.',
        audioSegments: [
          { text: 'Number three. Look at the picture.' },
          { text: 'A. A worker is opening a box.' },
          { text: 'B. Some people are walking upstairs.' },
          { text: 'C. Boxes are stacked on the shelves.' },
          { text: 'D. A truck is parked outside.' }
        ],
        options: ['(A)', '(B)', '(C)', '(D)'],
        answer: 2,
        transcript: '(A) A worker is opening a box.\n(B) Some people are walking upstairs.\n(C) Boxes are stacked on the shelves.\n(D) A truck is parked outside.',
        explain: 'Chọn (C): Tranh không có người nên loại ngay (A) và (B). "Boxes are stacked on the shelves" = Các thùng hàng được xếp chồng trên kệ.'
      },
      {
        scene: 'cafe',
        sceneText: 'Gợi ý tranh 4: Bàn ghế trống ngoài sân, trên bàn có một chiếc cốc.',
        audioSegments: [
          { text: 'Number four. Look at the picture.' },
          { text: 'A. Chairs are arranged around a table.' },
          { text: 'B. A waiter is pouring water.' },
          { text: 'C. Customers are paying the bill.' },
          { text: 'D. Flowers are hanging from the ceiling.' }
        ],
        options: ['(A)', '(B)', '(C)', '(D)'],
        answer: 0,
        transcript: '(A) Chairs are arranged around a table.\n(B) A waiter is pouring water.\n(C) Customers are paying the bill.\n(D) Flowers are hanging from the ceiling.',
        explain: 'Chọn (A): Những chiếc ghế được xếp quanh bàn (Chairs are arranged around a table). Không có người nên loại (B) và (C).'
      }
    ]
  },
  {
    id: 'l-p2-1',
    part: 'Part 2 · Hỏi & Đáp',
    stage: 'Chặng 1 · Mất gốc',
    title: 'Part 2 Cơ bản: Câu hỏi Who / When / Where',
    guide: 'Mẹo: Bắt 2 từ đầu tiên của câu hỏi! Who → tìm tên người/chức vụ; When → tìm giờ/ngày/tháng; Where → tìm địa điểm/giới từ nơi chốn.',
    questions: [
      {
        audioSegments: [
          { text: 'Question one. Where is the sales meeting?' },
          { text: 'A. At three thirty.' },
          { text: 'B. In room two zero four.' },
          { text: 'C. Yes, I met him.' }
        ],
        options: ['(A)', '(B)', '(C)'],
        answer: 1,
        transcript: 'Q: Where is the sales meeting?\n(A) At three thirty.\n(B) In room 204.\n(C) Yes, I met him.',
        explain: 'Câu hỏi "Where" (Ở đâu) → đáp án chỉ địa điểm: (B) Ở phòng 204. (A) là trả lời cho When, (C) là bẫy lặp từ "met/meeting".'
      },
      {
        audioSegments: [
          { text: 'Question two. Who will lead the training session?' },
          { text: 'A. Ms. Tran from Human Resources.' },
          { text: 'B. By train at noon.' },
          { text: 'C. Every Tuesday morning.' }
        ],
        options: ['(A)', '(B)', '(C)'],
        answer: 0,
        transcript: 'Q: Who will lead the training session?\n(A) Ms. Tran from Human Resources.\n(B) By train at noon.\n(C) Every Tuesday morning.',
        explain: 'Câu hỏi "Who" (Ai) → đáp án chỉ tên người/bộ phận: (A) Cô Trần ở phòng Nhân sự. (B) là bẫy âm gần giống "train/training".'
      },
      {
        audioSegments: [
          { text: 'Question three. When does the store close?' },
          { text: 'A. Across from the bank.' },
          { text: 'B. Around nine p.m.' },
          { text: 'C. Please close the door.' }
        ],
        options: ['(A)', '(B)', '(C)'],
        answer: 1,
        transcript: 'Q: When does the store close?\n(A) Across from the bank.\n(B) Around nine p.m.\n(C) Please close the door.',
        explain: 'Câu hỏi "When" (Khi nào) → đáp án chỉ thời gian: (B) Khoảng 9 giờ tối. (C) lặp lại từ "close" là bẫy.'
      }
    ]
  },
  {
    id: 'l-p2-2',
    part: 'Part 2 · Hỏi & Đáp',
    stage: 'Chặng 3 · Mục tiêu 650',
    title: 'Part 2 Nâng cao 650: Câu gián tiếp & Tránh bẫy đồng âm',
    guide: 'Ở mức 550–650, câu trả lời đúng thường KHÔNG bắt đầu bằng Yes/No mà trả lời gián tiếp (ví dụ: "Tôi chưa rõ", "Hỏi anh A xem"). Tuyệt đối cảnh giác khi đáp án lặp lại nguyên xi một từ trong câu hỏi!',
    questions: [
      {
        audioSegments: [
          { text: 'Question one. Did you already book the flight to Singapore?' },
          { text: 'A. I liked that book very much.' },
          { text: 'B. Actually, Sarah is handling our travel plans.' },
          { text: 'C. The flight takes four hours.' }
        ],
        options: ['(A)', '(B)', '(C)'],
        answer: 1,
        transcript: 'Q: Did you already book the flight to Singapore?\n(A) I liked that book very much.\n(B) Actually, Sarah is handling our travel plans.\n(C) The flight takes four hours.',
        explain: 'Đáp án (B) trả lời gián tiếp tự nhiên: "Thực ra Sarah đang phụ trách lịch trình đi lại của chúng ta." (A) bẫy đồng âm "book" (đặt vé vs quyển sách), (C) lặp từ "flight".'
      },
      {
        audioSegments: [
          { text: 'Question two. Why is the printer out of order again?' },
          { text: 'A. We placed the order yesterday.' },
          { text: 'B. In the hallway near the elevator.' },
          { text: 'C. I am not sure, let us ask the technician.' }
        ],
        options: ['(A)', '(B)', '(C)'],
        answer: 2,
        transcript: 'Q: Why is the printer out of order again?\n(A) We placed the order yesterday.\n(B) In the hallway near the elevator.\n(C) I am not sure, let us ask the technician.',
        explain: 'Ở TOEIC 650, câu trả lời "I am not sure / Let me check / Ask someone" xuất hiện rất thường xuyên cho câu hỏi Why/When! (A) bẫy lặp từ "order".'
      },
      {
        audioSegments: [
          { text: 'Question three. Would you like me to carry those boxes for you?' },
          { text: 'A. That would be a big help, thank you.' },
          { text: 'B. Put it on the top shelf.' },
          { text: 'C. They are made of cardboard.' }
        ],
        options: ['(A)', '(B)', '(C)'],
        answer: 0,
        transcript: 'Q: Would you like me to carry those boxes for you?\n(A) That would be a big help, thank you.\n(B) Put it on the top shelf.\n(C) They are made of cardboard.',
        explain: 'Câu đề nghị giúp đỡ "Would you like me to..." → đáp lại lịch sự: (A) "Thế thì giúp tôi nhiều lắm, cảm ơn bạn."'
      }
    ]
  },
  {
    id: 'l-p3-1',
    part: 'Part 3 · Hội thoại ngắn',
    stage: 'Chặng 2 · 350 → 500',
    title: 'Part 3: Đổi lịch họp với khách hàng',
    guide: 'Mẹo: Đọc lướt 3 câu hỏi trước khi bấm Nghe. Chú ý người đàn ông (Man) nói gì và người phụ nữ (Woman) đề xuất gì.',
    questions: [
      {
        audioSegments: [
          { text: 'Woman: Hi Mark, did you hear that Mr. Patel called this morning?', pitch: 1.15 },
          { text: 'Man: No, I just got into the office. Did he confirm our two p.m. meeting?', pitch: 0.9 },
          { text: 'Woman: Actually, his flight was delayed, so he asked to move the meeting to tomorrow at ten a.m.', pitch: 1.15 },
          { text: 'Man: Tomorrow morning works for me. Let me reserve conference room B right now.', pitch: 0.9 }
        ],
        options: ['Tại sao người phụ nữ nhắc tới ông Patel?', 'Cuộc họp mới sẽ diễn ra khi nào?', 'Người đàn ông sẽ làm gì tiếp theo?'],
        multiQuestions: [
          {
            q: '1. Why did Mr. Patel call this morning?',
            options: ['To cancel an order', 'To reschedule a meeting', 'To ask for directions', 'To confirm a flight ticket'],
            answer: 1,
            explain: 'Người phụ nữ nói: "he asked to move the meeting to tomorrow..." (move = reschedule = đổi lịch họp).'
          },
          {
            q: '2. When will the meeting take place?',
            options: ['Today at 2:00 p.m.', 'Today at 10:00 a.m.', 'Tomorrow at 10:00 a.m.', 'Tomorrow at 2:00 p.m.'],
            answer: 2,
            explain: 'Thông tin nghe được: "tomorrow at ten a.m." (10 giờ sáng ngày mai). "2:00 p.m." là lịch cũ bị bẫy.'
          },
          {
            q: '3. What will the man do next?',
            options: ['Call Mr. Patel back', 'Book a meeting room', 'Pick up a client at the airport', 'Update the budget report'],
            answer: 1,
            explain: 'Người đàn ông nói: "Let me reserve conference room B right now." Lưu ý paraphrase chuẩn TOEIC: reserve = book (đặt phòng).'
          }
        ]
      }
    ]
  },
  {
    id: 'l-p4-1',
    part: 'Part 4 · Bài nói ngắn',
    stage: 'Chặng 3 · 500 → 650',
    title: 'Part 4: Thông báo tại hội thảo (Paraphrase mức 650)',
    guide: 'Nghe xác định: Ai đang nói? Ở đâu? Khán giả được yêu cầu làm gì? Chú ý từ đồng nghĩa (paraphrase) giữa audio và đáp án.',
    questions: [
      {
        audioSegments: [
          { text: 'Attention, conference attendees. Thank you for joining this morning’s workshop on digital marketing.' },
          { text: 'Before we break for lunch, please note a quick change to the afternoon schedule.' },
          { text: 'The panel discussion originally planned for the main hall has been moved to Room 302 because of an audio issue.' },
          { text: 'Complimentary coffee and sandwiches are now available in the lobby on the first floor. We will resume at one fifteen.' }
        ],
        multiQuestions: [
          {
            q: '1. Who is the speaker addressing?',
            options: ['Hotel guests', 'Workshop participants', 'Restaurant staff', 'Audio technicians'],
            answer: 1,
            explain: 'Mở đầu bài nói: "Attention, conference attendees. Thank you for joining this morning’s workshop..." (attendees = participants = người tham dự).'
          },
          {
            q: '2. Why was the room changed for the afternoon session?',
            options: ['The main hall is too small', 'Another group booked the room', 'There is a sound problem', 'The speaker arrived late'],
            answer: 2,
            explain: 'Trong bài nghe: "because of an audio issue". Paraphrase: audio issue = sound problem (sự cố âm thanh).'
          },
          {
            q: '3. What is offered for free in the lobby?',
            options: ['Printed handouts', 'Parking passes', 'Food and drinks', 'Training videos'],
            answer: 2,
            explain: '"Complimentary coffee and sandwiches" — Từ vựng 650 cực hay ra: complimentary = free (miễn phí), coffee & sandwiches = food and drinks.'
          }
        ]
      }
    ]
  }
];

export const READING_LESSONS = [
  {
    id: 'r-p5-1',
    part: 'Part 5 · Hoàn thành câu',
    stage: 'Chặng 1 · Mất gốc',
    title: 'Part 5 Chặng 1: Từ loại & Thì cơ bản (6 câu)',
    guide: 'Mục tiêu: Làm trong ~3 phút. Nhìn trước và sau chỗ trống trước khi dịch cả câu.',
    questions: [
      {
        q: '1. Our company offers ______ prices on office furniture every October.',
        options: ['attract', 'attractive', 'attractively', 'attraction'],
        answer: 1,
        explain: 'Trước danh từ "prices" cần một Tính từ bổ nghĩa → attractive (hấp dẫn).'
      },
      {
        q: '2. Mr. Chen ______ the marketing team two years ago.',
        options: ['joins', 'will join', 'joined', 'joining'],
        answer: 2,
        explain: 'Có mốc quá khứ "two years ago" (2 năm trước) → Quá khứ đơn: joined.'
      },
      {
        q: '3. Please read the safety ______ carefully before using the machine.',
        options: ['instruct', 'instructive', 'instructions', 'instructed'],
        answer: 2,
        explain: 'Sau "the safety" (cụm danh từ) cần Danh từ chính: instructions (các hướng dẫn).'
      },
      {
        q: '4. The receptionist always greets visitors ______.',
        options: ['polite', 'politeness', 'politely', 'more polite'],
        answer: 2,
        explain: 'Bổ nghĩa cho động từ "greets" (chào đón) → cần Trạng từ đuôi -ly: politely (một cách lịch sự).'
      },
      {
        q: '5. All staff members must ______ their ID badges at the front desk.',
        options: ['wear', 'wears', 'wore', 'wearing'],
        answer: 0,
        explain: 'Sau động từ khuyết thiếu "must" dùng động từ nguyên mẫu → wear.'
      },
      {
        q: '6. Ms. Rivera ______ to London next Tuesday for a trade show.',
        options: ['traveled', 'will travel', 'travel', 'was traveling'],
        answer: 1,
        explain: 'Có "next Tuesday" (thứ Ba tới) chỉ tương lai → will travel.'
      }
    ]
  },
  {
    id: 'r-p5-2',
    part: 'Part 5 · Hoàn thành câu',
    stage: 'Chặng 2 · 350 → 500',
    title: 'Part 5 Chặng 2: Bị động, Giới từ & Liên từ (6 câu)',
    guide: 'Chú ý phân biệt chủ động/bị động và kiểm tra phía sau liên từ là Mệnh đề (S+V) hay Danh từ.',
    questions: [
      {
        q: '1. The quarterly financial report ______ by the senior accountant last Friday.',
        options: ['prepared', 'was prepared', 'prepares', 'preparing'],
        answer: 1,
        explain: 'Chủ ngữ là vật ("report") + có "by the senior accountant" + "last Friday" → Quá khứ bị động: was prepared.'
      },
      {
        q: '2. ______ the heavy traffic, all participants arrived at the seminar on time.',
        options: ['Although', 'Because', 'Despite', 'However'],
        answer: 2,
        explain: 'Sau chỗ trống là cụm danh từ "the heavy traffic" (không có V chia thì) và 2 vế nghĩa tương phản → Despite (Mặc dù).'
      },
      {
        q: '3. Guests can check into the hotel ______ 2:00 p.m. on the day of arrival.',
        options: ['after', 'between', 'during', 'among'],
        answer: 0,
        explain: 'Sau 2 giờ chiều (after 2:00 p.m.) là hợp nghĩa và đúng ngữ pháp nhất. "between" phải đi với "and".'
      },
      {
        q: '4. The training manual is currently being ______ by the HR department.',
        options: ['update', 'updates', 'updated', 'updating'],
        answer: 2,
        explain: 'Bị động thì hiện tại tiếp diễn: is being + V3/ed → updated.'
      },
      {
        q: '5. ______ Mr. Gomez is away on vacation, Ms. Lee will handle his urgent emails.',
        options: ['Due to', 'While', 'During', 'Therefore'],
        answer: 1,
        explain: 'Sau chỗ trống là mệnh đề "Mr. Gomez is away..." (có S + V). "While" (Trong khi) nối 2 mệnh đề hợp nghĩa.'
      },
      {
        q: '6. Every order must be paid ______ full before delivery.',
        options: ['at', 'on', 'in', 'to'],
        answer: 2,
        explain: 'Cụm cố định TOEIC hay thi: "pay in full" (thanh toán toàn bộ).'
      }
    ]
  },
  {
    id: 'r-p5-3',
    part: 'Part 5 · Hoàn thành câu',
    stage: 'Chặng 3 · 500 → 650',
    title: 'Part 5 Chặng 3: Mệnh đề quan hệ, Phân từ & Từ vựng 650 (6 câu)',
    guide: 'Nhóm câu quyết định mốc 650: kết hợp ngữ pháp nâng cao và chọn đúng nghĩa từ vựng công sở.',
    questions: [
      {
        q: '1. Employees ______ wish to take annual leave in August should notify their manager.',
        options: ['who', 'whom', 'which', 'whose'],
        answer: 0,
        explain: 'Thay thế cho danh từ chỉ người "Employees" và làm chủ ngữ cho động từ "wish" → who.'
      },
      {
        q: '2. ______ you require technical support, please submit a ticket through our portal.',
        options: ['Should', 'If were', 'Unless', 'Despite'],
        answer: 0,
        explain: 'Đảo ngữ câu điều kiện loại 1: Should + S + V nguyên mẫu ("require")...'
      },
      {
        q: '3. The ______ warranty covers any manufacturing defects for up to three years.',
        options: ['extend', 'extending', 'extended', 'extension'],
        answer: 2,
        explain: '"extended warranty" = gói bảo hành mở rộng (được kéo dài → tính từ phân từ quá khứ).'
      },
      {
        q: '4. Sales figures this quarter were ______ higher than we had projected.',
        options: ['very', 'significantly', 'too', 'many'],
        answer: 1,
        explain: 'Trước tính từ so sánh hơn "higher", dùng trạng từ mức độ như "significantly / much / far", không dùng "very".'
      },
      {
        q: '5. To reduce energy costs, the factory implemented a more ______ lighting system.',
        options: ['efficient', 'confident', 'frequent', 'delicate'],
        answer: 0,
        explain: 'Từ vựng ngữ cảnh: hệ thống chiếu sáng tiết kiệm/hiệu quả hơn để giảm chi phí điện → efficient.'
      },
      {
        q: '6. Ms. Park was promoted because she consistently ______ all project deadlines.',
        options: ['met', 'did', 'took', 'kept'],
        answer: 0,
        explain: 'Cụm từ cố định (collocation) kinh điển TOEIC: "meet a deadline" (hoàn thành đúng hạn chót).'
      }
    ]
  },
  {
    id: 'r-p6-1',
    part: 'Part 6 · Điền đoạn văn',
    stage: 'Chặng 2–3 · 500 → 650',
    title: 'Part 6: Email thông báo nâng cấp hệ thống (4 câu)',
    guide: 'Đọc lướt toàn email để nắm bối cảnh (Ai gửi cho ai? Thông báo việc gì?), sau đó giải từng chỗ trống.',
    passage: `To: All Office Staff
From: IT Support Department
Subject: Scheduled Network Maintenance

Please be advised that our IT team will conduct routine network maintenance this Saturday from 10:00 p.m. to 2:00 a.m. During this four-hour window, the company email system and shared drives will be temporarily _____(1)_____.

We are performing this upgrade to improve server speed and _____(2)_____ our data security. _____(3)_____. If you plan to work over the weekend, please save all important files onto your local computer before Saturday evening.

Should you experience any login issues on Monday morning, please contact the help desk _____(4)_____ extension 405.`,
    questions: [
      {
        q: 'Chỗ trống (1):',
        options: ['unavailable', 'unavailability', 'availably', 'available'],
        answer: 0,
        explain: 'Sau "will be temporarily" cần Tính từ. Ngữ cảnh bảo trì mạng từ 10h tối đến 2h sáng nên email sẽ tạm thời KHÔNG dùng được → unavailable.'
      },
      {
        q: 'Chỗ trống (2):',
        options: ['strengthen', 'strength', 'strong', 'strongly'],
        answer: 0,
        explain: 'Cấu trúc song song với "to improve... and ______": sau "and" cần động từ nguyên mẫu → strengthen (củng cố/tăng cường).'
      },
      {
        q: 'Chỗ trống (3) — Chọn câu phù hợp nhất vào đoạn:',
        options: [
          'The cafeteria will serve breakfast starting at 7:00 a.m.',
          'Normal service will resume automatically once the update is finished.',
          'Our new office chairs will arrive next Wednesday.',
          'Please remember to turn off the air conditioning.'
        ],
        answer: 1,
        explain: 'Câu này nằm trong đoạn nói về nâng cấp máy chủ → chọn câu liên quan đến việc hệ thống hoạt động bình thường trở lại sau nâng cấp: (B).'
      },
      {
        q: 'Chỗ trống (4):',
        options: ['at', 'to', 'of', 'into'],
        answer: 0,
        explain: 'Cụm cố định trong TOEIC: "contact someone at extension [số máy lẻ]" hoặc "at [số điện thoại/email]".'
      }
    ]
  },
  {
    id: 'r-p7-1',
    part: 'Part 7 · Đọc hiểu đơn',
    stage: 'Chặng 1–2 · 350 → 500',
    title: 'Part 7 Đơn: Thông báo khai trương cửa hàng mới',
    guide: 'Đọc câu hỏi trước để tìm từ khóa (ngày, ưu đãi, điều kiện), rồi quét nhanh đoạn văn tìm chi tiết tương ứng.',
    passage: `GREENLEAF ORGANIC MARKET — GRAND OPENING!

We are excited to announce the opening of our third store in the Oakridge neighborhood on Saturday, May 18. Doors open at 8:00 a.m.

To celebrate, the first 100 customers will receive a free reusable shopping bag and a $10 gift voucher valid on their next visit. Throughout the opening weekend (May 18–19), all fresh vegetables and bakery items will be discounted by 20%.

Free customer parking is available behind the building off Elm Street. Please note that our regular store hours starting Monday, May 20 will be 8:00 a.m. to 9:00 p.m. daily.`,
    questions: [
      {
        q: '1. What is the purpose of this notice?',
        options: [
          'To announce a store relocation',
          'To promote the opening of a new branch',
          'To recruit bakery staff',
          'To apologize for a parking closure'
        ],
        answer: 1,
        explain: 'Ngay tiêu đề và dòng đầu: "opening of our third store... on Saturday, May 18" → quảng bá khai trương chi nhánh mới.'
      },
      {
        q: '2. What will the first 100 visitors receive?',
        options: [
          'A 20% discount on parking',
          'Free bakery items for a month',
          'A reusable bag and a gift voucher',
          'A membership card'
        ],
        answer: 2,
        explain: 'Đoạn 2: "receive a free reusable shopping bag and a $10 gift voucher".'
      },
      {
        q: '3. Where can shoppers park their cars?',
        options: [
          'In front of the bakery',
          'Across from Oakridge Park',
          'Behind the store on Elm Street',
          'Inside an underground garage'
        ],
        answer: 2,
        explain: 'Đoạn 3: "Free customer parking is available behind the building off Elm Street."'
      }
    ]
  },
  {
    id: 'r-p7-2',
    part: 'Part 7 · Đoạn kép (Double Passage)',
    stage: 'Chặng 3 · Mục tiêu 650',
    title: 'Part 7 Đoạn kép: Email đặt hàng & Chính sách giao nhận',
    guide: 'Đây là dạng bài ăn điểm 650: một câu hỏi thường đòi hỏi bạn đối chiếu thông tin từ CẢ HAI văn bản (ví dụ: ngày đặt trong Email + mức phí/thời gian giao trong Chính sách).',
    passage: `[VĂN BẢN 1: EMAIL]
From: Daniel Ortiz <d.ortiz@brightprint.com>
To: Customer Service <orders@supplyhub.com>
Date: October 8
Subject: Order #SH-4412

Hello,
I placed an order (#SH-4412) for three boxes of printer paper and two ink cartridges totaling $115 on October 6. I selected Express Shipping because we need the supplies for a workshop on October 10. However, the tracking page still says "Preparing for Shipment." Could you check if the package will arrive on time?

Thank you,
Daniel Ortiz

----------------------------------------
[VĂN BẢN 2: CHÍNH SÁCH GIAO HÀNG SUPPLYHUB]
Standard Shipping ($8 — Free for orders $100 or more): Delivered within 4–5 business days.
Express Shipping ($18 flat fee): Delivered within 2 business days if the order is placed before 3:00 p.m. Orders placed on weekends or after 3:00 p.m. are processed the next business day.

Note: On Monday, October 7, our central warehouse was closed for a regional inventory audit, delaying all processing by one day.`,
    questions: [
      {
        q: '1. Why did Mr. Ortiz write the email?',
        options: [
          'To request a refund for damaged ink',
          'To ask about the delivery status of his order',
          'To change his order from three boxes to two',
          'To cancel his workshop on October 10'
        ],
        answer: 1,
        explain: 'Ông Ortiz thấy trang theo dõi vẫn ghi "Preparing for Shipment" nên viết email hỏi gói hàng có kịp tới trước ngày 10/10 không → hỏi tình trạng giao hàng.'
      },
      {
        q: '2. How much did Mr. Ortiz pay for shipping?',
        options: ['$0', '$8', '$18', '$115'],
        answer: 2,
        explain: 'Câu hỏi liên kết 2 văn bản: Trong Email ông nói đã chọn "Express Shipping". Tra Văn bản 2: Express Shipping có mức phí cố định $18 (chỉ Standard Shipping mới miễn phí cho đơn từ $100).'
      },
      {
        q: '3. Why has Order #SH-4412 likely been delayed?',
        options: [
          'Printer paper is out of stock',
          'The payment card was declined',
          'The warehouse was closed on October 7',
          'The address on the label was incorrect'
        ],
        answer: 2,
        explain: 'Trong phần Note ở Văn bản 2: ngày 7/10 kho trung tâm đóng cửa để kiểm kê ("regional inventory audit"), làm mọi đơn xử lý chậm 1 ngày.'
      },
      {
        q: '4. What is true about Mr. Ortiz’s order?',
        options: [
          'It qualified for free Standard Shipping if he had chosen it.',
          'It included five ink cartridges.',
          'It was placed on October 8.',
          'It already arrived before the workshop.'
        ],
        answer: 0,
        explain: 'Đơn hàng trị giá $115 (> $100), nên nếu ông chọn Standard Shipping thì đã được miễn phí ($100 or more). Các đáp án khác sai số lượng/ngày đặt.'
      }
    ]
  }
];

export const TOEIC_SPEAKING_FRAMES = [
  { label: 'Giới thiệu công việc (Mất gốc)', frame: 'I work in the ______ department. My main duty is to ______.' },
  { label: 'Báo cáo việc đã làm (Quá khứ đơn)', frame: 'Yesterday I ______ the report and sent it to ______.' },
  { label: 'Đề xuất & nêu lý do (Part 5–6 mẫu)', frame: 'I think we should ______ because it helps us save ______.' },
  { label: 'Hẹn lịch / Xin xác nhận', frame: 'Are you available on ______ at ______ to discuss the project?' }
];
