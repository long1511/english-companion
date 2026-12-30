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
  { num: 1, group: 'intro', title: 'Bài 1: Tất tần tật về TOEIC', file: 'Bai1TattantatveTOEIC.mp4', sizeMB: 184.3, driveId: '1mCpZ9vvWgMchl_wOO9SrNhgKoaAKW1l0', summary: 'Hiểu cấu trúc 7 Part (200 câu, 120 phút) và cách phân bổ mục tiêu 650 điểm từ mất gốc.' },
  { num: 2, group: 'intro', title: 'Bài 2: Phương pháp học hiệu quả', file: 'Bai2Phuongphaphochieuqua.mp4', sizeMB: 148.7, driveId: '1jy5k4PCkqeTfZGGTX4vSelzzFvRg--qu', vocabIds: ['v1'], summary: 'Cách học từ vựng theo chủ đề văn phòng và luyện nghe lặp lại mỗi ngày.' },

  { num: 3, group: 'part1', title: 'Bài 3: Phân tích tranh Công ty – P1 Máy vi tính', file: 'Bai3Phantichtranhlienquandencongty-P1Mayvitinh.mp4', sizeMB: 135.1, driveId: '1BVJrbR_LPSH74BJCeqoAzOGYZZ1nNhzz', listeningIds: ['l-p1-1'], vocabIds: ['v1'] },
  { num: 4, group: 'part1', title: 'Bài 4: Phân tích tranh Công ty – P2 Phát biểu', file: 'Bai4Phantichtranhlienquandencongty-P2Phatbieu.mp4', sizeMB: 184.6, driveId: '1_5znEfkouCB_LqFjUygszHeCPwFD70iL', listeningIds: ['l-p1-1'] },
  { num: 5, group: 'part1', title: 'Bài 5: Phân tích tranh Công ty – P3 Tài liệu & Photocopy', file: 'Bai5Phantichtranhlienquandencongty-P3TailieuPhotocopy.mp4', sizeMB: 118.7, driveId: '1ohXf86XTs16rh4ScBQkKgbLlvjw7EDIL', vocabIds: ['v1'] },
  { num: 6, group: 'part1', title: 'Bài 6: Phân tích tranh Công ty – P4 Điện thoại', file: 'Bai6Phantichtranhlienquandencongty-P4Dienthoai.mp4', sizeMB: 111.3, driveId: '1Q3sRV_mIEionb-OOwS3HPIDTzSv6O8rp' },
  { num: 7, group: 'part1', title: 'Bài 7: Nâng cao khả năng cơ bản 1', file: 'Bai7Nangcaokhanangcoban1.mp4', sizeMB: 285.6, driveId: '1p6QTe8-K1yxtms7C3067McB0fFpACWEC', grammarIds: ['g1'] },
  { num: 8, group: 'part1', title: 'Bài 8: Tranh ngày nghỉ/cuối tuần – P1 Mua sắm', file: 'Bai8Phantichtranhlienquandenngaynghi,cuoituan-P1Muasam.mp4', sizeMB: 118.3, driveId: '14xfYRNiAttoZoG68XLpmFFlmctt4TXVM', vocabIds: ['v2'] },
  { num: 9, group: 'part1', title: 'Bài 9: Tranh ngày nghỉ/cuối tuần – P2 Không gian trong phòng', file: 'Bai9Phantichtranhlienquandenngaynghi,cuoituan-P2Khonggiantrongphong.mp4', sizeMB: 131.5, driveId: '1YW1elYU37GpuIx5Q0qOPKitQcPgcCmHc', listeningIds: ['l-p1-1'] },
  { num: 10, group: 'part1', title: 'Bài 10: Tranh ngày nghỉ/cuối tuần – P3 Nhà hàng', file: 'Bai10Phantichtranhlienquandenngaynghi,cuoituan-P3Nhahang.mp4', sizeMB: 140.7, driveId: '1fBbvD4Sd4Beo9RTCmUMp2KgqmaU80WeS', listeningIds: ['l-p1-1'] },
  { num: 11, group: 'part1', title: 'Bài 11: Tranh ngày nghỉ/cuối tuần – P4 Bờ hồ', file: 'Bai11Phantichtranhlienquandenngaynghi,cuoituan-P4Boho.mp4', sizeMB: 147.8, driveId: '1jG4g9pVlKQ-bCCBqxqG_cgjBQKTuwcaQ' },
  { num: 12, group: 'part1', title: 'Bài 12: Nâng cao khả năng cơ bản 2', file: 'Bai12Nangcaokhanangcoban2.mp4', sizeMB: 323.8, driveId: '1ptXlF3c21qy8oq3snfZ6qKpN_oVM32zG', grammarIds: ['g2'] },
  { num: 13, group: 'part1', title: 'Bài 13: Tranh đường phố – P1 Phương tiện giao thông', file: 'Bai13Phantichtranhlienquandenduongpho-P1Phuongtiengiaothong.mp4', sizeMB: 127.1, driveId: '11GfJhun6SgobSpVZldX0Ci1BOVxOQx5B' },
  { num: 14, group: 'part1', title: 'Bài 14: Tranh đường phố – P2 Con đường', file: 'Bai14Phantichtranhlienquandenduongpho-P2Conduong.mp4', sizeMB: 127.9, driveId: '1K2IhC32LJ78uLfyYhtu5k_h-MFBVVdmf' },
  { num: 15, group: 'part1', title: 'Bài 15: Tranh đường phố – P3 Công trường xây dựng', file: 'Bai15Phantichtranhlienquandenduongpho-P3Congtruongxaydung.mp4', sizeMB: 121.4, driveId: '1oEGqwxujA4nhLPC0rBuFskCZ0skW6hBZ' },
  { num: 16, group: 'part1', title: 'Bài 16: Tranh đường phố – P4 Lao động', file: 'Bai16Phantichtranhlienquandenduongpho-P4Laodong.mp4', sizeMB: 133.7, driveId: '18FndBkPXTAbmKRWJj7JZrHuPOA5vT33-' },
  { num: 17, group: 'part1', title: 'Bài 17: Nâng cao khả năng cơ bản 3', file: 'Bai17Nangcaokhanangcoban3.mp4', sizeMB: 384.4, driveId: '1PJGiluHulIduAAP3yqFDn71APmLtsyw6', grammarIds: ['g3'] },
  { num: 18, group: 'part1', title: 'Bài 18: Tổng kết Part 1', file: 'Bai18TongketPart1.mp4', sizeMB: 163.8, driveId: '12CibwZIwcSZhstXs0OmguIEjkZmgir7Q', listeningIds: ['l-p1-1'] },

  { num: 19, group: 'part2', title: 'Bài 19: Định hướng Part 2', file: 'Bai19Dinhhuong1.mp4', sizeMB: 209.7, driveId: '1-3PgCvp37ZB6tU8ZfNZeejkl5j0TypV_', listeningIds: ['l-p2-1'] },
  { num: 21, group: 'part2', title: 'Bài 21: Mẹo làm Part 2 TOEIC', file: 'Bai21MeolamPart2TOEIC.mp4', sizeMB: 205.3, driveId: '1M7CHKeXjdoQ5mfFjvRWrQxNk6BEtNctp', listeningIds: ['l-p2-1', 'l-p2-2'] },
  { num: 22, group: 'part2', title: 'Bài 22: Câu hỏi When – Which', file: 'Bai22CauhoiWhen-Which.mp4', sizeMB: 902.1, driveId: '1JsfVpjHV2ph4qI7w-RHFCgq2d7O6hdQf', listeningIds: ['l-p2-1'] },
  { num: 23, group: 'part2', title: 'Bài 23: Câu hỏi Who – Where', file: 'Bai23CauhoiWho-Where.mp4', sizeMB: 195.7, driveId: '1sn3QhBu2AKUSaZXIFO5aeAvfhEPQauvb', listeningIds: ['l-p2-1'] },
  { num: 24, group: 'part2', title: 'Bài 24: Câu hỏi Why – How – What', file: 'Bai24CauhoiWhy-How-What.mp4', sizeMB: 242.5, driveId: '1C3EoUDdTcbwTkGthdRn0yC0dH_epkQpL', listeningIds: ['l-p2-2'] },
  { num: 25, group: 'part2', title: 'Bài 25: Câu hỏi Yes / No', file: 'Bai25CauhoiYes-No.mp4', sizeMB: 224.0, driveId: '1Gs--MVHvVadandWd7Qnsi6HpDdk4kVpp', listeningIds: ['l-p2-2'] },

  { num: 27, group: 'part3', title: 'Bài 27: Chủ điểm Công ty & Công việc văn phòng', file: 'Bai27PhantichchudiemCongtyCongviecVanphong.mp4', sizeMB: 199.2, driveId: '1O3fF6tcwMVd-OlhAMPNUuZIL-mdvIV4K', pdfs: ['bai-27-28dap-an.pdf'], listeningIds: ['l-p3-1'], vocabIds: ['v3'] },
  { num: 28, group: 'part3', title: 'Bài 28: Nâng cao khả năng cơ bản (Part 3)', file: 'Bai28Nangcaokhanangcoban.mp4', sizeMB: 426.2, driveId: '1MlpBUtqjcVbAsBerJuM3rqtCdAi40pW8', pdfs: ['bai-27-28dap-an.pdf'], listeningIds: ['l-p3-1'] },
  { num: 29, group: 'part3', title: 'Bài 29: Chủ điểm Du lịch & Giải trí', file: 'Bai29PhantichchudiemDulichGiaitri.mp4', sizeMB: 221.4, driveId: '1sRNVLmY-eNhGIhTjVVyx6VH0fvM32E8n', vocabIds: ['v4'] },
  { num: 30, group: 'part3', title: 'Bài 30: Nâng cao khả năng cơ bản (Part 3)', file: 'Bai30Nangcaokhanangcoban.mp4', sizeMB: 382.8, driveId: '1VRxOZB8vWXB6TPp_8rIWwGkhNxCtrzpJ' },
  { num: 31, group: 'part3', title: 'Bài 31: Chủ điểm Mua sắm & Nhà hàng', file: 'Bai31PhantichchudiemMuasamNhahang.mp4', sizeMB: 167.3, driveId: '19bbtDtCn0L_v8S1JfnsfJZIOK-BExp8x', vocabIds: ['v2'] },
  { num: 32, group: 'part3', title: 'Bài 32: Nâng cao khả năng cơ bản (Part 3)', file: 'Bai32Nangcaokhanangcoban.mp4', sizeMB: 383.1, driveId: '1M2aaTiUjuVaedfdEREsCTmD4LR3uSNqm', pdfs: ['bai-32.pdf'] },
  { num: 34, group: 'part3', title: 'Bài 34: Nâng cao khả năng cơ bản (Part 3)', file: 'Bai34Nangcaokhanangcoban.mp4', sizeMB: 383.5, driveId: '1BGB1D5lDK1edwbJbFhkW5UbIFGbk0TSR', pdfs: ['bai-33-34.pdf'] },
  { num: 35, group: 'part3', title: 'Bài 35: Bài tập Review Test (Part 3)', file: 'Bai35BaitapReviewTest.mp4', sizeMB: 200.2, driveId: '1EakU2p3yPrk5XHmOsrTbD3QMKj_tKKjW', pdfs: ['bai-35-review-test.pdf'], listeningIds: ['l-p3-1'] },

  { num: 36, group: 'part4', title: 'Bài 36: Thông báo, hướng dẫn, quảng cáo – P1', file: 'Bai36Thongbao,huongdan,quangcaop1.mp4', sizeMB: 202.2, driveId: '1mLQZ7Ps6OiDbhyPrJD3m95o_Ch5WLabG', listeningIds: ['l-p4-1'] },
  { num: 37, group: 'part4', title: 'Bài 37: Thông báo, hướng dẫn, quảng cáo – P2', file: 'Bai37Thongbao,huongdan,quangcaop2.mp4', sizeMB: 171.8, driveId: '1pLiCpNewtNagcjFq3M6P3vGCqdtiCg9O', listeningIds: ['l-p4-1'] },
  { num: 38, group: 'part4', title: 'Bài 38: Nâng cao khả năng cơ bản (Part 4)', file: 'Bai38Nangcaokhanangcoban.mp4', sizeMB: 352.1, driveId: '1NAydNvYnoIDQDd8sj8B6gaV5zzWryfCo' },
  { num: 39, group: 'part4', title: 'Bài 39: Tin tức, phát thanh, du lịch – P1', file: 'Bai39Tintuc,phatthanh,dulichp1.mp4', sizeMB: 235.4, driveId: '1aYsd4oQUPcZNhuMyqVtNtRO9S9SGs2Ri', vocabIds: ['v4'] },
  { num: 40, group: 'part4', title: 'Bài 40: Tin tức, phát thanh, du lịch – P2', file: 'Bai40Tintuc,phatthanh,dulichp2.mp4', sizeMB: 196.1, driveId: '1h0NZehNp0qm27W7q87-u8WiTB2OQEoMq' },
  { num: 42, group: 'part4', title: 'Bài 42: Tin nhắn ghi âm', file: 'Bai42Tinnhanghiam.mp4', sizeMB: 165.4, driveId: '1v9RcoIdycKBK6sZod2OEhD74cNN2RkV1', vocabIds: ['v3'] },
  { num: 43, group: 'part4', title: 'Bài 43: Giới thiệu người', file: 'Bai43Gioithieunguoi.mp4', sizeMB: 160.6, driveId: '1_eFe_7sujXIxhc4zmbeiBOdXWWKbvQsu' },
  { num: 44, group: 'part4', title: 'Bài 44: Nâng cao khả năng cơ bản (Part 4)', file: 'Bai44Nangcaokhanangcoban.mp4', sizeMB: 440.4, driveId: '122O0ireZ2KDqiqE8ufSF5dGKYc43bVWg', vocabIds: ['v5'] },
  { num: 45, group: 'part4', title: 'Bài 45: Review Test (Part 4)', file: 'Bai45ReviewTest.mp4', sizeMB: 229.9, driveId: '1ScF09hRtOlL7RbcEtzwhWP37GvO0ehVv', listeningIds: ['l-p4-1'] },

  { num: 46, group: 'grammar', title: 'Bài 46: Hòa hợp chủ vị', file: 'Bai46Hoahopchuvi.mp4', sizeMB: 407.6, driveId: '1K8JH9QB8MCZkgFOiqAH1bhsjGh6ggRew', pdfs: ['grammar-review-test-1.pdf', 'dap-an-1.pdf'], grammarIds: ['g2'], readingIds: ['r-p5-1'] },
  { num: 47, group: 'grammar', title: 'Bài 47: Câu bị động', file: 'Bai47Bidong.mp4', sizeMB: 328.3, driveId: '1f2mW0w00iOkKHEV3DLHr7ONu3nb7-qzo', pdfs: ['grammar-review-test-1.pdf', 'dap-an-1.pdf'], grammarIds: ['g3'], readingIds: ['r-p5-2'] },
  { num: 48, group: 'grammar', title: 'Bài 48: Thì & Động từ nguyên mẫu', file: 'Bai48ThiDongtunguyenmau.mp4', sizeMB: 461.2, driveId: '1nNuAOjwi8D4ylBi6Z_wR-3rX_7xNbMI0', pdfs: ['grammar-review-test-1.pdf', 'dap-an-1.pdf'], grammarIds: ['g2'], readingIds: ['r-p5-1'] },
  { num: 50, group: 'grammar', title: 'Bài 50: Vị trí của Tính từ & Trạng từ', file: 'Bai50VitricuaTinhtuTrangtu.mp4', sizeMB: 181.4, driveId: '1Pf2E_q_3zMQMcXkqPxpa4Xi4ORVfgM1B', pdfs: ['grammar-review-test-2.pdf', 'dap-an-2.pdf'], grammarIds: ['g1'], readingIds: ['r-p5-1'] },
  { num: 51, group: 'grammar', title: 'Bài 51: Liên từ kết hợp', file: 'Bai51Lientukethop.mp4', sizeMB: 229.5, driveId: '19KtrJJTHckg7sIfGsJTWvO3Rh_WudiLJ', pdfs: ['grammar-review-test-3.pdf', 'dap-an-3-ok.pdf'], grammarIds: ['g4'], readingIds: ['r-p5-2', 'r-p6-1'] },
  { num: 52, group: 'grammar', title: 'Bài 52: Đại từ quan hệ', file: 'Bai52Daituquanhe.mp4', sizeMB: 225.4, driveId: '1N-SubYIkPxj_JOq2-BWX83Rc7_VntEMd', pdfs: ['grammar-review-test-3.pdf', 'dap-an-3-ok.pdf'], grammarIds: ['g5'], readingIds: ['r-p5-3'] },

  { num: 53, group: 'part7', title: 'Bài 53: Chuyên đề Thư tín & Email', file: 'Bai53ChuyendeThutinEmail.mp4', sizeMB: 192.1, driveId: '1--GHnnvzNK17xppwLKhS4rS7bC3RrC6u', pdfs: ['kiem-tra-mo-phong-thuc-teb53.pdf'], readingIds: ['r-p7-2'], vocabIds: ['v5'] },
  { num: 54, group: 'part7', title: 'Bài 54: Chuyên đề Quảng cáo', file: 'Bai54ChuyendeQuangcao.mp4', sizeMB: 159.5, driveId: '1r1OYzAZmNIXKpJeQlBNSaSIJadVczkUg', pdfs: ['kiem-tra-mo-phong-thuc-teb54.pdf'], readingIds: ['r-p7-1'], vocabIds: ['v2'] },

  { num: 55, group: 'wrap', title: 'Bài 55: Những dặn dò khi đăng ký thi', file: 'Bai55Nhungdandokhidangkythi.mp4', sizeMB: 137.3, driveId: '1wvR2x_D4SXfGF8SGDkF-hl85ufR5RBCD', grammarIds: ['g6'], summary: 'Tổng hợp lưu ý trước ngày thi và bài ôn cuối về câu điều kiện, đảo ngữ Should & so sánh.' }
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

export const DRIVE_PDF_IDS = {
  'bai-27-28dap-an.pdf': '1uXBOvnT8WSjFbxZeGmelDqqdhssmW-ow',
  'bai-32.pdf': '1HjX-Fyyj-txCkTpncaPk6GDocyX9w4eD',
  'bai-33-34.pdf': '1ffSko1L8U-5WNkx-4HILHnyR4AyCQWOr',
  'bai-35-review-test.pdf': '1zbRzw218PAUz3BUYCJb3XQczD0OHGrCS',
  'dap-an-1.pdf': '1OV8BWEaMNZrEGMbWyrWRc9lVm2fZMhro',
  'dap-an-2.pdf': '1HXJYpjOkZDyac3D_af3GBjfE-NJ-Y_Ui',
  'dap-an-3-ok.pdf': '1RkLP1A8WICy5lp0F08CGbH9hIX4tPQoM',
  'grammar-review-test-1.pdf': '1KQxxj0k1Dd7IQdZqR1zBYsWoRi_d2bre',
  'grammar-review-test-2.pdf': '1hdn2lftGiBOvoWBxD5llsBFEnW8CUGsr',
  'grammar-review-test-3.pdf': '1eG0wRMN2Ugo1aQT1gZyB5-amBcmLJ6iL',
  'kiem-tra-mo-phong-thuc-teb53.pdf': '1yAU7kg6sUC5qQpTs-hQyQ16mQWREgWi3',
  'kiem-tra-mo-phong-thuc-teb54.pdf': '1k38KfL9HsZmJD8G32DfS7auNwxZhBqGA'
};
