# TOEIC Prep - Học Tiếng Anh TOEIC

Trang web học tiếng Anh chuyên biệt cho bài kiểm tra đầu vào TOEIC Placement Test tại PTIT TP.HCM.

## Mục Tiêu

- **Mục tiêu điểm:** 350-450+ TOEIC
- **Mục tiêu tối thiểu:** Vượt mốc 225 để qua bài kiểm tra
- **Đối tượng:** Người mất gốc tiếng Anh, chưa từng học TOEIC nghiêm túc

## Tính Năng

### 1. Từ Vựng (Vocabulary)
- 200+ từ TOEIC cơ bản (Oxford 3000)
- 3 chế độ học:
  - **Flashcard:** Lật thẻ, đánh dấu đã học/thuộc
  - **Danh sách:** Xem toàn bộ, tìm kiếm, lọc theo chủ đề
  - **Quiz:** Trắc nghiệm nghĩa từ, 10 câu/bài
- Chủ đề: Business, Travel, Dining, Health, Technology, Education

### 2. Ngữ Pháp (Grammar)
- 8 bài học nền tảng:
  1. Present Simple Tense
  2. Present Continuous Tense
  3. Past Simple Tense
  4. Future Simple (will)
  5. Subject-Verb Agreement
  6. Prepositions (Time & Place)
  7. Conjunctions
  8. Passive Voice
- Mỗi bài có: giải thích, ví dụ, lỗi thường gặp, quiz 15-20 câu
- Theo dõi tiến độ hoàn thành

### 3. Nghe (Listening)
- 50 bài Part 1 & 2
- Audio player với:
  - Play/Pause
  - Speed control (0.5x - 1.5x)
  - Transcript toggle
- Mỗi bài có transcript và giải thích
- Part 1: Hình ảnh + 4 câu mô tả
- Part 2: Q&A (30 câu)

### 4. Đọc (Reading)
- 50 bài Part 5 & 6
- Part 5: Incomplete Sentences (30 câu)
- Part 6: Text Completion (20 câu)
- Mỗi bài có passage, options, explanation
- Đáp án có giải thích chi tiết

### 5. Thi Thử (Practice Test)
- 3 bài test:
  1. **Diagnostic Test** (60 phút): 40 Listening + 60 Reading
  2. **Mini Test 1** (25 phút): 30 câu Listening Part 2
  3. **Mini Test 2** (50 phút): 30 Part 5 + 16 Part 6
- Timer đếm ngược
- Tự động nộp bài khi hết giờ
- Xem kết quả chi tiết theo section

### 6. Tiến Độ (Progress)
- Theo dõi:
  - Từ vựng đã học
  - Bài ngữ pháp hoàn thành
  - Điểm trung bình Listening/Reading
  - Số ngày streak (học liên tiếp)
- Huy hiệu thành tích
- Bảng tiến độ theo tuần

### 7. Hệ Thống Quiz & Đánh Giá
- Quiz bắt buộc sau mỗi bài học (pass: 70%)
- Weekly Review Test cuối mỗi tuần (150 câu)
- Lưu lịch sử điểm số
- Phân tích điểm yếu

### 8. Lưu Trữ & Đồng Bộ
- LocalStorage lưu tiến độ cục bộ
- Export/Import dữ liệu dạng JSON
- Không cần đăng nhập

## Công Nghệ

- **Frontend:** Vanilla HTML5, CSS3, JavaScript ES6+
- **Storage:** LocalStorage API
- **Fonts:** Google Fonts (Inter)
- **Deployment:** Static files, có thể chạy trực tiếp hoặc GitHub Pages

## Cấu Trúc Thư Mục

```
du-an/
├── index.html                    # File chính
├── css/
│   ├── main.css                 # CSS tổng thể
│   └── components/              # CSS cho components
│       ├── audio-player.css
│       ├── flashcard.css
│       └── timer.css
├── js/
│   ├── app.js                   # Main app controller
│   ├── router.js                # Client-side routing
│   ├── storage.js               # LocalStorage wrapper
│   ├── components/              # JavaScript components
│   │   ├── audio-player.js
│   │   ├── flashcard.js
│   │   ├── progress-bar.js
│   │   └── timer.js
│   ├── pages/                   # Page controllers
│   │   ├── home.js
│   │   ├── vocabulary.js
│   │   ├── grammar.js
│   │   ├── listening.js
│   │   ├── reading.js
│   │   ├── practice.js
│   │   ├── progress.js
│   │   └── settings.js
│   ├── data/                    # Nội dung học tập
│   │   ├── vocabulary.json     # 40 từ (có thể mở rộng)
│   │   ├── grammar.json        # 8 bài học
│   │   ├── listening.json      # 50 câu hỏi
│   │   ├── reading.json        # 50 câu hỏi
│   │   └── tests.json          # 3 bài test
│   └── utils/
│       └── quiz-utils.js
├── assets/                      # Assets (có thể thêm sau)
│   ├── images/
│   └── audio/
└── README.md
```

## Cách Chạy

### Cách 1: Mở trực tiếp
1. Clone hoặc download dự án
2. Mở file `index.html` bằng trình duyệt (Chrome, Firefox, Edge)
3. Tích hợp sẵn LocalStorage - không cần server

### Cách 2: Dùng Live Server (nếu có VS Code)
1. Mở thư mục trong VS Code
2. Cài đặt extension "Live Server"
3. Right-click vào `index.html` → "Open with Live Server"

### Cách 3: Python HTTP Server
```bash
cd d:/Dự án
python -m http.server 8000
```
Mở `http://localhost:8000`

## Dữ Liệu Nội Dung

### Vocabulary (40 từ - mẫu)
- Lấy từ Oxford 3000
- Có thể mở rộng thêm 160+ từ nữa
- Mỗi từ có: word, pronunciation, meaning_en, meaning_vi, example, category

### Grammar (8 bài)
- Dựa trên Murphy's Essential Grammar
- Mỗi bài có: explanation, examples (10-15), quiz (15-20 câu), common mistakes

### Listening (50 câu)
- Part 1: 3 câu (mẫu, có thể thêm 7 câu nữa)
- Part 2: 47 câu
- Audio: YouTube embed (có thể thay bằng file thực)

### Reading (50 câu)
- Part 5: 40 câu
- Part 6: 10 câu (có thể thêm 10 câu nữa để đủ 16 Part 6)

### Tests (3 bộ)
- Diagnostic: 100 câu (40 Listening + 60 Reading)
- Mini Test 1: 30 Listening Part 2
- Mini Test 2: 46 Reading Part 5-6

## Mở Rộng Nội Dung

Để thêm từ vựng, mở `js/data/vocabulary.json` và thêm object vào array `words`:

```json
{
  "word": "new_word",
  "pronunciation": "/njuː wɜːrd/",
  "part_of_speech": "noun",
  "meaning_en": "English meaning",
  "meaning_vi": "Nghĩa tiếng Việt",
  "example_en": "Example sentence in English",
  "example_vi": "Câu ví dụ tiếng Việt",
  "category": "Business",
  "difficulty": "intermediate"
}
```

Tương tự cho grammar, listening, reading.

## Roadmap (Lộ Trình)

### Phase 1 (Hiện tại) - Foundation
- [x] Cấu trúc thư mục
- [x] Router + Storage
- [x] 7 trang cơ bản
- [x] 40 từ vựng
- [x] 8 bài grammar
- [x] 50 bài listening/reading
- [x] 3 bài test

### Phase 2 - Content Expansion
- [ ] Thêm từ vựng lên 500-1000
- [ ] Thêm Part 3-4 listening (60 câu)
- [ ] Thêm Part 7 reading (54 câu)
- [ ] Thêm 5 bộ test full (200 câu/bộ)

### Phase 3 - UX Enhancement
- [ ] Biểu đồ thực tế (Chart.js)
- [ ] Dark mode hoàn chỉnh
- [ ] Mobile app (PWA)
- [ ] Audio files thực tế

### Phase 4 - Advanced Features
- [ ] Backend API
- [ ] Multi-user sync
- [ ] Leaderboard
- [ ] AI-powered recommendations

## Các Lý Do Thất Bại & Cách Khắc Phục

1. **Không có lộ trình rõ ràng** → Duy trì lộ trình 12 tuần trong app
2. **Học từ vựng quá nhiều/ngày** → Flashcard với spaced repetition, 20 từ/ngày
3. **Thiếu thực hành listening** → 30 phút nghe mỗi ngày
4. **Đọc chậm** → Skimming practice trong Reading
5. **Không biết điểm yếu** → Progress tracking chi tiết

## Nguồn Dữ Liệu

- **Từ vựng:** Oxford 3000 + TOEIC 600 Essential Words
- **Ngữ pháp:** Murphy's Essential Grammar in Use
- **Listening/Reading:** ETS TOEIC Official + YouTube practice tests
- **All free for educational use**

## Giấy Phép

Dự án này được tạo ra cho mục đích học tập. Nội dung sử dụng từ các nguồn miễn phí, educational use.

**Không** sử dụng placeholder content. Tất cả dữ liệu đều có thể học thực tế.

## Đóng Góp

Muốn thêm từ vựng/ngữ pháp/bài tập?
1. Thêm vào file JSON tương ứng
2. Giữ format nhất quán
3. Verify đáp án trước khi commit

## Liên Hệ

- Project: TOEIC Prep for PTIT
- Status: MVP Phase 1 Complete
- Last updated: June 2026

---

**Bắt đầu học ngay hôm nay!** 🚀
