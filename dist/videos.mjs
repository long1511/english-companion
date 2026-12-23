export const VIDEO_GROUPS = [
  { id: 'intro', label: 'Mở đầu (Bài 1–2)', desc: 'Tổng quan cấu trúc đề TOEIC 990 và phương pháp học từ mất gốc.' },
  { id: 'part1', label: 'Part 1 · Mô tả tranh (Bài 3–18)', desc: 'Phân tích tranh công ty, ngày nghỉ, đường phố và nền tảng nghe.' },
  { id: 'part2', label: 'Part 2 · Hỏi & Đáp (Bài 19–25)', desc: 'Mẹo nghe 2 từ đầu, câu hỏi WH, Yes/No và tránh bẫy đồng âm.' },
  { id: 'part3', label: 'Part 3 · Hội thoại ngắn (Bài 27–35)', desc: 'Chủ điểm văn phòng, du lịch, mua sắm, luyện paraphrase và đáp án PDF.' },
  { id: 'part4', label: 'Part 4 · Bài nói ngắn (Bài 36–45)', desc: 'Thông báo, tin tức, tin nhắn ghi âm, giới thiệu người & Review Test.' },
  { id: 'grammar', label: 'Ngữ pháp · Part 5 & 6 (Bài 46–52)', desc: 'Hòa hợp chủ vị, bị động, thì, từ loại, liên từ, đại từ quan hệ.' },
  { id: 'part7', label: 'Part 7 · Đọc hiểu (Bài 53–54)', desc: 'Chuyên đề Email/Thư tín, Quảng cáo và đề mô phỏng thực tế.' },
  { id: 'wrap', label: 'Tổng kết & Thi (Bài 55)', desc: 'Dặn dò đăng ký thi và rà soát kiến thức cuối khóa.' }
];

export const COURSE_VIDEOS = [
  { num: 1, group: 'intro', title: 'Bài 1: Tất tần tật về TOEIC', file: 'Bai1TattantatveTOEIC.mp4', sizeMB: 184.3, summary: 'Hiểu cấu trúc 7 Part (200 câu, 120 phút) và cách phân bổ mục tiêu 650 điểm từ mất gốc.' },
  { num: 2, group: 'intro', title: 'Bài 2: Phương pháp học hiệu quả', file: 'Bai2Phuongphaphochieuqua.mp4', sizeMB: 148.7, vocabIds: ['v1'], summary: 'Cách học từ vựng theo chủ đề văn phòng và luyện nghe lặp lại mỗi ngày.' },

  { num: 3, group: 'part1', title: 'Bài 3: Phân tích tranh Công ty – P1 Máy vi tính', file: 'Bai3Phantichtranhlienquandencongty-P1Mayvitinh.mp4', sizeMB: 135.1, listeningIds: ['l-p1-1'], vocabIds: ['v1'] },
  { num: 4, group: 'part1', title: 'Bài 4: Phân tích tranh Công ty – P2 Phát biểu', file: 'Bai4Phantichtranhlienquandencongty-P2Phatbieu.mp4', sizeMB: 184.6, listeningIds: ['l-p1-1'] },
  { num: 5, group: 'part1', title: 'Bài 5: Phân tích tranh Công ty – P3 Tài liệu & Photocopy', file: 'Bai5Phantichtranhlienquandencongty-P3TailieuPhotocopy.mp4', sizeMB: 118.7, vocabIds: ['v1'] },
  { num: 6, group: 'part1', title: 'Bài 6: Phân tích tranh Công ty – P4 Điện thoại', file: 'Bai6Phantichtranhlienquandencongty-P4Dienthoai.mp4', sizeMB: 111.3 },
  { num: 7, group: 'part1', title: 'Bài 7: Nâng cao khả năng cơ bản 1', file: 'Bai7Nangcaokhanangcoban1.mp4', sizeMB: 285.6, grammarIds: ['g1'] },
  { num: 8, group: 'part1', title: 'Bài 8: Tranh ngày nghỉ/cuối tuần – P1 Mua sắm', file: 'Bai8Phantichtranhlienquandenngaynghi,cuoituan-P1Muasam.mp4', sizeMB: 118.3, vocabIds: ['v2'] },
  { num: 9, group: 'part1', title: 'Bài 9: Tranh ngày nghỉ/cuối tuần – P2 Không gian trong phòng', file: 'Bai9Phantichtranhlienquandenngaynghi,cuoituan-P2Khonggiantrongphong.mp4', sizeMB: 131.5, listeningIds: ['l-p1-1'] },
  { num: 10, group: 'part1', title: 'Bài 10: Tranh ngày nghỉ/cuối tuần – P3 Nhà hàng', file: 'Bai10Phantichtranhlienquandenngaynghi,cuoituan-P3Nhahang.mp4', sizeMB: 140.7, listeningIds: ['l-p1-1'] },
  { num: 11, group: 'part1', title: 'Bài 11: Tranh ngày nghỉ/cuối tuần – P4 Bờ hồ', file: 'Bai11Phantichtranhlienquandenngaynghi,cuoituan-P4Boho.mp4', sizeMB: 147.8 },
  { num: 12, group: 'part1', title: 'Bài 12: Nâng cao khả năng cơ bản 2', file: 'Bai12Nangcaokhanangcoban2.mp4', sizeMB: 323.8, grammarIds: ['g2'] },
  { num: 13, group: 'part1', title: 'Bài 13: Tranh đường phố – P1 Phương tiện giao thông', file: 'Bai13Phantichtranhlienquandenduongpho-P1Phuongtiengiaothong.mp4', sizeMB: 127.1 },
  { num: 14, group: 'part1', title: 'Bài 14: Tranh đường phố – P2 Con đường', file: 'Bai14Phantichtranhlienquandenduongpho-P2Conduong.mp4', sizeMB: 127.9 },
  { num: 15, group: 'part1', title: 'Bài 15: Tranh đường phố – P3 Công trường xây dựng', file: 'Bai15Phantichtranhlienquandenduongpho-P3Congtruongxaydung.mp4', sizeMB: 121.4 },
  { num: 16, group: 'part1', title: 'Bài 16: Tranh đường phố – P4 Lao động', file: 'Bai16Phantichtranhlienquandenduongpho-P4Laodong.mp4', sizeMB: 133.7 },
  { num: 17, group: 'part1', title: 'Bài 17: Nâng cao khả năng cơ bản 3', file: 'Bai17Nangcaokhanangcoban3.mp4', sizeMB: 384.4, grammarIds: ['g3'] },
  { num: 18, group: 'part1', title: 'Bài 18: Tổng kết Part 1', file: 'Bai18TongketPart1.mp4', sizeMB: 163.8, listeningIds: ['l-p1-1'] },

  { num: 19, group: 'part2', title: 'Bài 19: Định hướng Part 2', file: 'Bai19Dinhhuong1.mp4', sizeMB: 209.7, listeningIds: ['l-p2-1'] },
  { num: 21, group: 'part2', title: 'Bài 21: Mẹo làm Part 2 TOEIC', file: 'Bai21MeolamPart2TOEIC.mp4', sizeMB: 205.3, listeningIds: ['l-p2-1', 'l-p2-2'] },
  { num: 22, group: 'part2', title: 'Bài 22: Câu hỏi When – Which', file: 'Bai22CauhoiWhen-Which.mp4', sizeMB: 902.1, listeningIds: ['l-p2-1'] },
  { num: 23, group: 'part2', title: 'Bài 23: Câu hỏi Who – Where', file: 'Bai23CauhoiWho-Where.mp4', sizeMB: 195.7, listeningIds: ['l-p2-1'] },
  { num: 24, group: 'part2', title: 'Bài 24: Câu hỏi Why – How – What', file: 'Bai24CauhoiWhy-How-What.mp4', sizeMB: 242.5, listeningIds: ['l-p2-2'] },
  { num: 25, group: 'part2', title: 'Bài 25: Câu hỏi Yes / No', file: 'Bai25CauhoiYes-No.mp4', sizeMB: 224.0, listeningIds: ['l-p2-2'] },

  { num: 27, group: 'part3', title: 'Bài 27: Chủ điểm Công ty & Công việc văn phòng', file: 'Bai27PhantichchudiemCongtyCongviecVanphong.mp4', sizeMB: 199.2, pdfs: ['bai-27-28dap-an.pdf'], listeningIds: ['l-p3-1'], vocabIds: ['v3'] },
  { num: 28, group: 'part3', title: 'Bài 28: Nâng cao khả năng cơ bản (Part 3)', file: 'Bai28Nangcaokhanangcoban.mp4', sizeMB: 426.2, pdfs: ['bai-27-28dap-an.pdf'], listeningIds: ['l-p3-1'] },
  { num: 29, group: 'part3', title: 'Bài 29: Chủ điểm Du lịch & Giải trí', file: 'Bai29PhantichchudiemDulichGiaitri.mp4', sizeMB: 221.4, vocabIds: ['v4'] },
  { num: 30, group: 'part3', title: 'Bài 30: Nâng cao khả năng cơ bản (Part 3)', file: 'Bai30Nangcaokhanangcoban.mp4', sizeMB: 382.8 },
  { num: 31, group: 'part3', title: 'Bài 31: Chủ điểm Mua sắm & Nhà hàng', file: 'Bai31PhantichchudiemMuasamNhahang.mp4', sizeMB: 167.3, vocabIds: ['v2'] },
  { num: 32, group: 'part3', title: 'Bài 32: Nâng cao khả năng cơ bản (Part 3)', file: 'Bai32Nangcaokhanangcoban.mp4', sizeMB: 383.1, pdfs: ['bai-32.pdf'] },
  { num: 34, group: 'part3', title: 'Bài 34: Nâng cao khả năng cơ bản (Part 3)', file: 'Bai34Nangcaokhanangcoban.mp4', sizeMB: 383.5, pdfs: ['bai-33-34.pdf'] },
  { num: 35, group: 'part3', title: 'Bài 35: Bài tập Review Test (Part 3)', file: 'Bai35BaitapReviewTest.mp4', sizeMB: 200.2, pdfs: ['bai-35-review-test.pdf'], listeningIds: ['l-p3-1'] },

  { num: 36, group: 'part4', title: 'Bài 36: Thông báo, hướng dẫn, quảng cáo – P1', file: 'Bai36Thongbao,huongdan,quangcaop1.mp4', sizeMB: 202.2, listeningIds: ['l-p4-1'] },
  { num: 37, group: 'part4', title: 'Bài 37: Thông báo, hướng dẫn, quảng cáo – P2', file: 'Bai37Thongbao,huongdan,quangcaop2.mp4', sizeMB: 171.8, listeningIds: ['l-p4-1'] },
  { num: 38, group: 'part4', title: 'Bài 38: Nâng cao khả năng cơ bản (Part 4)', file: 'Bai38Nangcaokhanangcoban.mp4', sizeMB: 352.1 },
  { num: 39, group: 'part4', title: 'Bài 39: Tin tức, phát thanh, du lịch – P1', file: 'Bai39Tintuc,phatthanh,dulichp1.mp4', sizeMB: 235.4, vocabIds: ['v4'] },
  { num: 40, group: 'part4', title: 'Bài 40: Tin tức, phát thanh, du lịch – P2', file: 'Bai40Tintuc,phatthanh,dulichp2.mp4', sizeMB: 196.1 },
  { num: 42, group: 'part4', title: 'Bài 42: Tin nhắn ghi âm', file: 'Bai42Tinnhanghiam.mp4', sizeMB: 165.4, vocabIds: ['v3'] },
  { num: 43, group: 'part4', title: 'Bài 43: Giới thiệu người', file: 'Bai43Gioithieunguoi.mp4', sizeMB: 160.6 },
  { num: 44, group: 'part4', title: 'Bài 44: Nâng cao khả năng cơ bản (Part 4)', file: 'Bai44Nangcaokhanangcoban.mp4', sizeMB: 440.4, vocabIds: ['v5'] },
  { num: 45, group: 'part4', title: 'Bài 45: Review Test (Part 4)', file: 'Bai45ReviewTest.mp4', sizeMB: 229.9, listeningIds: ['l-p4-1'] },

  { num: 46, group: 'grammar', title: 'Bài 46: Hòa hợp chủ vị', file: 'Bai46Hoahopchuvi.mp4', sizeMB: 407.6, pdfs: ['grammar-review-test-1.pdf', 'dap-an-1.pdf'], grammarIds: ['g2'], readingIds: ['r-p5-1'] },
  { num: 47, group: 'grammar', title: 'Bài 47: Câu bị động', file: 'Bai47Bidong.mp4', sizeMB: 328.3, pdfs: ['grammar-review-test-1.pdf', 'dap-an-1.pdf'], grammarIds: ['g3'], readingIds: ['r-p5-2'] },
  { num: 48, group: 'grammar', title: 'Bài 48: Thì & Động từ nguyên mẫu', file: 'Bai48ThiDongtunguyenmau.mp4', sizeMB: 461.2, pdfs: ['grammar-review-test-1.pdf', 'dap-an-1.pdf'], grammarIds: ['g2'], readingIds: ['r-p5-1'] },
  { num: 50, group: 'grammar', title: 'Bài 50: Vị trí của Tính từ & Trạng từ', file: 'Bai50VitricuaTinhtuTrangtu.mp4', sizeMB: 181.4, pdfs: ['grammar-review-test-2.pdf', 'dap-an-2.pdf'], grammarIds: ['g1'], readingIds: ['r-p5-1'] },
  { num: 51, group: 'grammar', title: 'Bài 51: Liên từ kết hợp', file: 'Bai51Lientukethop.mp4', sizeMB: 229.5, pdfs: ['grammar-review-test-3.pdf', 'dap-an-3-ok.pdf'], grammarIds: ['g4'], readingIds: ['r-p5-2', 'r-p6-1'] },
  { num: 52, group: 'grammar', title: 'Bài 52: Đại từ quan hệ', file: 'Bai52Daituquanhe.mp4', sizeMB: 225.4, pdfs: ['grammar-review-test-3.pdf', 'dap-an-3-ok.pdf'], grammarIds: ['g5'], readingIds: ['r-p5-3'] },

  { num: 53, group: 'part7', title: 'Bài 53: Chuyên đề Thư tín & Email', file: 'Bai53ChuyendeThutinEmail.mp4', sizeMB: 192.1, pdfs: ['kiem-tra-mo-phong-thuc-teb53.pdf'], readingIds: ['r-p7-2'], vocabIds: ['v5'] },
  { num: 54, group: 'part7', title: 'Bài 54: Chuyên đề Quảng cáo', file: 'Bai54ChuyendeQuangcao.mp4', sizeMB: 159.5, pdfs: ['kiem-tra-mo-phong-thuc-teb54.pdf'], readingIds: ['r-p7-1'], vocabIds: ['v2'] },

  { num: 55, group: 'wrap', title: 'Bài 55: Những dặn dò khi đăng ký thi', file: 'Bai55Nhungdandokhidangkythi.mp4', sizeMB: 137.3, grammarIds: ['g6'], summary: 'Tổng hợp lưu ý trước ngày thi và bài ôn cuối về câu điều kiện, đảo ngữ Should & so sánh.' }
];

export const PDF_LABELS = {
  'bai-27-28dap-an.pdf': 'Đáp án Bài 27–28 (PDF)',
  'bai-32.pdf': 'Đáp án Bài 32 (PDF)',
  'bai-33-34.pdf': 'Đáp án Bài 33–34 (PDF)',
  'bai-35-review-test.pdf': 'Đáp án Review Test Bài 35 (PDF)',
  'grammar-review-test-1.pdf': 'Grammar Review Test 1 (PDF)',
  'dap-an-1.pdf': 'Đáp án Grammar Test 1 (PDF)',
  'grammar-review-test-2.pdf': 'Grammar Review Test 2 (PDF)',
  'dap-an-2.pdf': 'Đáp án Grammar Test 2 (PDF)',
  'grammar-review-test-3.pdf': 'Grammar Review Test 3 (PDF)',
  'dap-an-3-ok.pdf': 'Đáp án Grammar Test 3 (PDF)',
  'kiem-tra-mo-phong-thuc-teb53.pdf': 'Đề mô phỏng Bài 53 – Email (PDF)',
  'kiem-tra-mo-phong-thuc-teb54.pdf': 'Đề mô phỏng Bài 54 – Quảng cáo (PDF)'
};
