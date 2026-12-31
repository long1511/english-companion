# English Companion — Giáo trình TOEIC 650 cho người mất gốc

Run with Node.js 20 or newer:

```sh
npm run dev
```

Open http://localhost:3000. Server binds to loopback only (`127.0.0.1`). No dependencies or API keys required.

## Cấu trúc giáo trình TOEIC 650 (từ mất gốc 0 → 650)

- **Lộ trình 3 chặng (`dist/curriculum.mjs`)**:
  - **Chặng 1 (0 → 350)**: Lấy lại gốc 4 từ loại (N/V/Adj/Adv), 3 thì cơ bản, từ vựng văn phòng & mua bán, làm quen Part 1–2 và Part 5 cơ bản.
  - **Chặng 2 (350 → 500)**: Hiện tại hoàn thành, Câu bị động, Giới từ & Liên từ (`because/because of`, `although/despite`), Part 2–4 nền tảng, Part 6–7 email đơn.
  - **Chặng 3 (500 → 650)**: Mệnh đề quan hệ, Phân từ (`V-ing/V-ed`), Câu điều kiện & đảo ngữ `Should`, bẫy đồng âm Part 2, paraphrase Part 3–4 và đọc hiểu đoạn kép Part 7.
- **Lấy gốc (Ngữ pháp & Từ vựng)**: 6 chuyên đề ngữ pháp kèm bài kiểm tra nhanh có giải thích tiếng Việt + 40 từ vựng TOEIC cốt lõi theo 5 chủ đề có phát âm và đánh dấu đã thuộc.
- **Listening (Part 1–4)**: Bài luyện theo từng Part (kèm minh họa SVG cho Part 1, đọc phân vai cho Part 3), tùy chỉnh tốc độ `0.75× Mất gốc` / `0.9×` / `1× Chuẩn`, transcript song ngữ và giải thích bẫy.
- **Reading (Part 5–7)**: Part 5 (Chặng 1–3), Part 6 điền đoạn văn, Part 7 đoạn đơn và đoạn kép (Double Passage) kèm giải thích chi tiết từng câu.
- **Speaking công sở bổ trợ**: Giữ nguyên hội thoại với Alex, khung câu gợi ý cho người mất gốc và bộ sửa lỗi ngữ pháp offline (`dist/corrections.mjs`).
- **Các mục nối với nhau (`dist/links.mjs`)**: thẻ "Hôm nay học gì" ở trang Khóa học (bài tiếp theo → ôn từ đến hạn và từ mới của bài → luyện Part yếu nhất từ kết quả thi thử); mỗi bài có khung "Từ vựng của bài này" mở thẳng các chủ đề từ đi kèm (gồm 20 chủ đề Nghe cơ bản gắn với bài Part 1–4); bảng kết quả thi thử có nút "Học lại" cho Part dưới 60%; mỗi đề thi thử gắn với các bài giảng nó dùng (theo file PDF của bài; đề ETS cần học hết Bài 46–54), chỉ đề đã học tới mới được gợi ý, còn trước đó việc thứ 3 trong ngày là ôn bài tập của bài đã học; trang Tiến bộ hiển thị lộ trình 3 chặng (bài đã học, từ đã thuộc, so sánh điểm Reading ước tính với mục tiêu chặng).
- **Thi thử kiểu Study4 (`renderMockTests` trong `dist/skills.mjs`)**: bấm giờ, phiếu trả lời nhảy nhanh tới câu bất kỳ, đánh dấu câu xem lại, làm tiếp khi thoát giữa chừng. Nộp bài có điểm Reading quy đổi ước tính (5–495, đề Reading 100 câu), kết quả từng Part, lọc xem lại câu sai / bỏ trống / đánh dấu, luyện lại câu sai, luyện theo Part (không giới hạn giờ) và lịch sử làm đề.

Run tests with:

```sh
node --test corrections.test.mjs
```

Note: These are foundation TOEIC curriculum exercises using browser speech synthesis and offline grammar rules; mock tests cover Reading only (no full 200-question Listening + Reading test yet), the scaled score is an estimate from an unofficial conversion table, and pronunciation scoring is not connected yet.
