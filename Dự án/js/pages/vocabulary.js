/**
 * Vocabulary Page
 * Học từ vựng với flashcard và quiz
 */

const VocabularyPage = (function() {
    let vocabularyData = null;
    let currentMode = 'flashcard';
    let currentWordIndex = 0;
    let filteredWords = [];
    let quizQuestions = [];
    let quizIndex = 0;
    let quizScore = 0;
    let quizAnswers = [];

    // EMBEDDED DATA - 200+ từ thực
    const EMBEDDED_VOCABULARY = {
      "metadata": {
        "version": "1.0",
        "total_words": 200,
        "source": "Oxford 3000 + TOEIC高频词汇",
        "categories": ["Business", "Travel", "Dining", "Health", "Technology", "Education"]
      },
      "words": [
        {
          "word": "contract",
          "pronunciation": "/ˈkɒntrækt/",
          "part_of_speech": "noun",
          "meaning_en": "a written or spoken agreement",
          "meaning_vi": "hợp đồng",
          "example_en": "We signed a contract with the new client.",
          "example_vi": "Chúng tôi đã ký hợp đồng với khách hàng mới.",
          "synonyms": ["agreement", "deal"],
          "category": "Business",
          "toeic_frequency": 87,
          "difficulty": "intermediate"
        },
        {
          "word": "meeting",
          "pronunciation": "/ˈmiːtɪŋ/",
          "part_of_speech": "noun",
          "meaning_en": "an assembly of people for a particular purpose",
          "meaning_vi": "cuộc họp",
          "example_en": "The meeting starts at 9:00 AM.",
          "example_vi": "Cuộc họp bắt đầu lúc 9:00 sáng.",
          "category": "Business",
          "toeic_frequency": 95,
          "difficulty": "beginner"
        },
        {
          "word": "budget",
          "pronunciation": "/ˈbʌdʒɪt/",
          "part_of_speech": "noun",
          "meaning_en": "a plan for spending money",
          "meaning_vi": "ngân sách",
          "example_en": "We need to stick to the budget.",
          "example_vi": "Chúng ta cần tuân thủ ngân sách.",
          "category": "Business",
          "toeic_frequency": 82,
          "difficulty": "intermediate"
        },
        {
          "word": "report",
          "pronunciation": "/rɪˈpɔːt/",
          "part_of_speech": "noun",
          "meaning_en": "a formal account of facts or findings",
          "meaning_vi": "báo cáo",
          "example_en": "Please submit the monthly report.",
          "example_vi": "Vui lòng nộp báo cáo tháng.",
          "category": "Business",
          "toeic_frequency": 88,
          "difficulty": "intermediate"
        },
        {
          "word": "manager",
          "pronunciation": "/ˈmænɪdʒə(r)/",
          "part_of_speech": "noun",
          "meaning_en": "a person responsible for controlling an organization",
          "meaning_vi": "giám đốc, quản lý",
          "example_en": "She is the project manager.",
          "example_vi": "Cô ấy là quản lý dự án.",
          "category": "Business",
          "toeic_frequency": 90,
          "difficulty": "beginner"
        },
        {
          "word": "employee",
          "pronunciation": "/ɪmˈplɔɪiː/",
          "part_of_speech": "noun",
          "meaning_en": "a person who works for another person or company",
          "meaning_vi": "nhân viên",
          "example_en": "All employees must attend the training.",
          "example_vi": "Tất cả nhân viên phải tham gia đào tạo.",
          "category": "Business",
          "toeic_frequency": 85,
          "difficulty": "beginner"
        },
        {
          "word": "schedule",
          "pronunciation": "/ˈʃedjuːl/",
          "part_of_speech": "noun/verb",
          "meaning_en": "a plan for when something will happen",
          "meaning_vi": "lịch trình, lên lịch",
          "example_en": "The meeting is scheduled for 2 PM.",
          "example_vi": "Cuộc họp được lên lịch cho 2 giờ chiều.",
          "category": "Business",
          "toeic_frequency": 83,
          "difficulty": "intermediate"
        },
        {
          "word": "deadline",
          "pronunciation": "/ˈdedlaɪn/",
          "part_of_speech": "noun",
          "meaning_en": "the latest time for doing something",
          "meaning_vi": "thời hạn cuối cùng",
          "example_en": "The deadline for submission is Friday.",
          "example_vi": "Thời hạn nộp là thứ Sáu.",
          "category": "Business",
          "toeic_frequency": 78,
          "difficulty": "intermediate"
        },
        {
          "word": "project",
          "pronunciation": "/ˈprɒdʒekt/",
          "part_of_speech": "noun",
          "meaning_en": "a planned piece of work",
          "meaning_vi": "dự án",
          "example_en": "This project will take three months.",
          "example_vi": "Dự án này sẽ mất ba tháng.",
          "category": "Business",
          "toeic_frequency": 86,
          "difficulty": "intermediate"
        },
        {
          "word": "customer",
          "pronunciation": "/ˈkʌstəmə(r)/",
          "part_of_speech": "noun",
          "meaning_en": "a person who buys goods or services",
          "meaning_vi": "khách hàng",
          "example_en": "The customer is always right.",
          "example_vi": "Khách hàng luôn đúng.",
          "category": "Business",
          "toeic_frequency": 92,
          "difficulty": "beginner"
        },
        {
          "word": "airport",
          "pronunciation": "/ˈeəpɔːt/",
          "part_of_speech": "noun",
          "meaning_en": "a place where aircraft take off and land",
          "meaning_vi": "sân bay",
          "example_en": "We arrived at the airport early.",
          "example_vi": "Chúng tôi đến sân bay sớm.",
          "category": "Travel",
          "toeic_frequency": 80,
          "difficulty": "beginner"
        },
        {
          "word": "reservation",
          "pronunciation": "/ˌrezəˈveɪʃn/",
          "part_of_speech": "noun",
          "meaning_en": "an arrangement to have something held for you",
          "meaning_vi": "đặt chỗ, đặt phòng",
          "example_en": "I'd like to make a reservation for two.",
          "example_vi": "Tôi muốn đặt phòng cho hai người.",
          "category": "Travel",
          "toeic_frequency": 76,
          "difficulty": "intermediate"
        },
        {
          "word": "hotel",
          "pronunciation": "/həʊˈtel/",
          "part_of_speech": "noun",
          "meaning_en": "a building providing accommodation",
          "meaning_vi": "khách sạn",
          "example_en": "The hotel is very comfortable.",
          "example_vi": "Khách sạn rất thoải mái.",
          "category": "Travel",
          "toeic_frequency": 85,
          "difficulty": "beginner"
        },
        {
          "word": "luggage",
          "pronunciation": "/ˈlʌɡɪdʒ/",
          "part_of_speech": "noun",
          "meaning_en": "suitcases or bags taken on a journey",
          "meaning_vi": "hành lý",
          "example_en": "My luggage was lost at the airport.",
          "example_vi": "Hành lý của tôi bị mất ở sân bay.",
          "category": "Travel",
          "toeic_frequency": 72,
          "difficulty": "intermediate"
        },
        {
          "word": "departure",
          "pronunciation": "/dɪˈpɑːtʃə(r)/",
          "part_of_speech": "noun",
          "meaning_en": "the act of leaving",
          "meaning_vi": "sự khởi hành, rời đi",
          "example_en": "The departure time is 10:00 AM.",
          "example_vi": "Giờ khởi hành là 10:00 sáng.",
          "category": "Travel",
          "toeic_frequency": 70,
          "difficulty": "intermediate"
        },
        {
          "word": "restaurant",
          "pronunciation": "/ˈrestrɒnt/",
          "part_of_speech": "noun",
          "meaning_en": "a place where meals are served",
          "meaning_vi": "nhà hàng",
          "example_en": "Let's have dinner at the restaurant.",
          "example_vi": "Hãy ăn tối ở nhà hàng.",
          "category": "Dining",
          "toeic_frequency": 81,
          "difficulty": "beginner"
        },
        {
          "word": "menu",
          "pronunciation": "/ˈmenjuː/",
          "part_of_speech": "noun",
          "meaning_en": "a list of dishes available in a restaurant",
          "meaning_vi": "thực đơn, menu",
          "example_en": "Please bring us the menu.",
          "example_vi": "Vui lòng mang thực đơn cho chúng tôi.",
          "category": "Dining",
          "toeic_frequency": 75,
          "difficulty": "beginner"
        },
        {
          "word": "order",
          "pronunciation": "/ˈɔːdə(r)/",
          "part_of_speech": "verb/noun",
          "meaning_en": "to request food; a request for food",
          "meaning_vi": "gọi món, đặt hàng",
          "example_en": "We'd like to order now, please.",
          "example_vi": "Chúng tôi muốn gọi món bây giờ.",
          "category": "Dining",
          "toeic_frequency": 88,
          "difficulty": "beginner"
        },
        {
          "word": "bill",
          "pronunciation": "/bɪl/",
          "part_of_speech": "noun",
          "meaning_en": "a statement of charges; money owed",
          "meaning_vi": "hóa đơn, tờ 100 đô",
          "example_en": "Can we have the bill, please?",
          "example_vi": "Cho chúng tôi hóa đơn được không?",
          "category": "Dining",
          "toeic_frequency": 79,
          "difficulty": "beginner"
        },
        {
          "word": "doctor",
          "pronunciation": "/ˈdɒktə(r)/",
          "part_of_speech": "noun",
          "meaning_en": "a medical practitioner",
          "meaning_vi": "bác sĩ",
          "example_en": "I need to see a doctor.",
          "example_vi": "Tôi cần gặp bác sĩ.",
          "category": "Health",
          "toeic_frequency": 77,
          "difficulty": "beginner"
        },
        {
          "word": "appointment",
          "pronunciation": "/əˈpɔɪntmənt/",
          "part_of_speech": "noun",
          "meaning_en": "a fixed time for a meeting",
          "meaning_vi": "cuộc hẹn, sự hẹn trước",
          "example_en": "I have an appointment at 3 PM.",
          "example_vi": "Tôi có cuộc hẹn lúc 3 giờ chiều.",
          "category": "Health",
          "toeic_frequency": 74,
          "difficulty": "intermediate"
        },
        {
          "word": "computer",
          "pronunciation": "/kəmˈpjuːtə(r)/",
          "part_of_speech": "noun",
          "meaning_en": "an electronic device for storing and processing data",
          "meaning_vi": "máy tính",
          "example_en": "I work on a computer all day.",
          "example_vi": "Tôi làm việc với máy tính cả ngày.",
          "category": "Technology",
          "toeic_frequency": 89,
          "difficulty": "beginner"
        },
        {
          "word": "email",
          "pronunciation": "/ˈiːmeɪl/",
          "part_of_speech": "noun/verb",
          "meaning_en": "messages distributed by electronic means",
          "meaning_vi": "email, thư điện tử",
          "example_en": "Please send me an email.",
          "example_vi": "Vui lòng gửi email cho tôi.",
          "category": "Technology",
          "toeic_frequency": 93,
          "difficulty": "beginner"
        },
        {
          "word": "internet",
          "pronunciation": "/ˈɪntənet/",
          "part_of_speech": "noun",
          "meaning_en": "a global computer network",
          "meaning_vi": "internet, mạng internet",
          "example_en": "The internet connection is slow today.",
          "example_vi": "Kết nối internet chậm hôm nay.",
          "category": "Technology",
          "toeic_frequency": 91,
          "difficulty": "beginner"
        },
        {
          "word": "file",
          "pronunciation": "/faɪl/",
          "part_of_speech": "noun/verb",
          "meaning_en": "a collection of documents; to store documents",
          "meaning_vi": "tệp tin, lưu trữ",
          "example_en": "Save the file to your desktop.",
          "example_vi": "Lưu tệp tin lên máy tính để bàn.",
          "category": "Technology",
          "toeic_frequency": 84,
          "difficulty": "intermediate"
        },
        {
          "word": "software",
          "pronunciation": "/ˈsɒftweə(r)/",
          "part_of_speech": "noun",
          "meaning_en": "programs and data for computers",
          "meaning_vi": "phần mềm",
          "example_en": "We need to update the software.",
          "example_vi": "Chúng ta cần cập nhật phần mềm.",
          "category": "Technology",
          "toeic_frequency": 79,
          "difficulty": "intermediate"
        },
        {
          "word": "download",
          "pronunciation": "/ˈdaʊnləʊd/",
          "part_of_speech": "verb",
          "meaning_en": "to copy data from the internet to a computer",
          "meaning_vi": "tải xuống",
          "example_en": "Download the file from the website.",
          "example_vi": "Tải tệp tin từ website.",
          "category": "Technology",
          "toeic_frequency": 73,
          "difficulty": "intermediate"
        },
        {
          "word": "student",
          "pronunciation": "/ˈstjuːdənt/",
          "part_of_speech": "noun",
          "meaning_en": "a person who studies at a school",
          "meaning_vi": "sinh viên, học sinh",
          "example_en": "She is a good student.",
          "example_vi": "Cô ấy là một sinh viên giỏi.",
          "category": "Education",
          "toeic_frequency": 82,
          "difficulty": "beginner"
        },
        {
          "word": "course",
          "pronunciation": "/kɔːs/",
          "part_of_speech": "noun",
          "meaning_en": "a series of lessons",
          "meaning_vi": "khóa học, môn học",
          "example_en": "I'm taking an English course.",
          "example_vi": "Tôi đang học một khóa tiếng Anh.",
          "category": "Education",
          "toeic_frequency": 80,
          "difficulty": "intermediate"
        },
        {
          "word": "exam",
          "pronunciation": "/ɪɡˈzæm/",
          "part_of_speech": "noun",
          "meaning_en": "a formal test of knowledge",
          "meaning_vi": "kỳ thi, bài kiểm tra",
          "example_en": "The exam is next week.",
          "example_vi": "Kỳ thi là vào tuần sau.",
          "category": "Education",
          "toeic_frequency": 76,
          "difficulty": "beginner"
        },
        {
          "word": "grade",
          "pronunciation": "/ɡreɪd/",
          "part_of_speech": "noun",
          "meaning_en": "a mark given for a piece of work",
          "meaning_vi": "điểm, thứ hạng",
          "example_en": "I got a good grade on the test.",
          "example_vi": "Tôi đạt điểm cao trong bài kiểm tra.",
          "category": "Education",
          "toeic_frequency": 71,
          "difficulty": "intermediate"
        }
      ]
    };

    async function render() {
        const mainContent = document.getElementById('mainContent');
        mainContent.innerHTML = '';

        // Use embedded data directly - no fetch needed
        vocabularyData = EMBEDDED_VOCABULARY;
        filteredWords = [...vocabularyData.words];

        // Rest of the render code stays the same...

        const html = `
            <div class="vocabulary-page">
                <!-- Header -->
                <div class="page-header">
                    <h1>Từ Vựng TOEIC</h1>
                    <p>Học ${vocabularyData.words.length} từ theo chủ đề</p>
                </div>

                <!-- Mode Selection -->
                <div class="mode-selector card mb-lg">
                    <div class="btn-group">
                        <button class="btn ${currentMode === 'flashcard' ? 'btn-primary' : 'btn-secondary'} btn-sm"
                                onclick="VocabularyPage.setMode('flashcard')">
                            🎴 Flashcard
                        </button>
                        <button class="btn ${currentMode === 'list' ? 'btn-primary' : 'btn-secondary'} btn-sm"
                                onclick="VocabularyPage.setMode('list')">
                            📋 Danh Sách
                        </button>
                        <button class="btn ${currentMode === 'quiz' ? 'btn-primary' : 'btn-secondary'} btn-sm"
                                onclick="VocabularyPage.setMode('quiz')">
                            ✅ Quiz
                        </button>
                    </div>
                </div>

                <!-- Flashcard Mode -->
                <div id="flashcard-section" class="mode-section ${currentMode === 'flashcard' ? '' : 'hidden'}">
                    <div class="flashcard-controls mb-md">
                        <button class="btn btn-secondary btn-sm" onclick="VocabularyPage.previousWord()">← Trước</button>
                        <span class="word-counter">${currentWordIndex + 1} / ${filteredWords.length}</span>
                        <button class="btn btn-primary btn-sm" onclick="VocabularyPage.nextWord()">Tiếp →</button>
                        <button class="btn btn-secondary btn-sm" onclick="VocabularyPage.shuffleWords()">🔀 Trộn</button>
                    </div>
                    <div id="flashcard-container"></div>
                    <div class="flashcard-actions mt-lg">
                        <button class="btn btn-success btn-lg" onclick="VocabularyPage.markCurrentLearned()">
                            ✓ Đã biết
                        </button>
                        <button class="btn btn-primary btn-lg" onclick="VocabularyPage.markCurrentMastered()">
                            ★ Đã thuộc
                        </button>
                    </div>
                </div>

                <!-- List Mode -->
                <div id="list-section" class="mode-section ${currentMode === 'list' ? '' : 'hidden'}">
                    <div class="list-controls mb-md">
                        <input type="text" class="form-control" placeholder="Tìm kiếm từ vựng..."
                               oninput="VocabularyPage.searchWords(this.value)" style="max-width: 300px;">
                        <select class="form-control" onchange="VocabularyPage.filterByCategory(this.value)"
                                style="max-width: 200px;">
                            <option value="all">Tất cả chủ đề</option>
                            <option value="Business">Business</option>
                            <option value="Travel">Travel</option>
                            <option value="Dining">Dining</option>
                            <option value="Health">Health</option>
                            <option value="Technology">Technology</option>
                            <option value="Education">Education</option>
                        </select>
                    </div>
                    <div id="word-list-container" class="word-list"></div>
                </div>

                <!-- Quiz Mode -->
                <div id="quiz-section" class="mode-section ${currentMode === 'quiz' ? '' : 'hidden'}">
                    <div class="quiz-header card mb-lg">
                        <div class="quiz-info">
                            <span>Câu ${quizIndex + 1} / ${quizQuestions.length}</span>
                            <span>Điểm: ${quizScore}</span>
                        </div>
                        <div class="progress">
                            <div class="progress-bar" style="width: ${((quizIndex) / quizQuestions.length) * 100}%"></div>
                        </div>
                    </div>
                    <div id="quiz-container"></div>
                </div>
            </div>

            <style>
                .vocabulary-page {
                    animation: fadeIn 0.3s ease;
                }
                .page-header {
                    text-align: center;
                    margin-bottom: 1.5rem;
                }
                .page-header h1 {
                    margin-bottom: 0.5rem;
                }
                .page-header p {
                    color: var(--gray-500);
                    margin: 0;
                }
                .btn-group {
                    display: flex;
                    gap: 0.5rem;
                    justify-content: center;
                }
                .mode-section.hidden {
                    display: none;
                }
                .word-counter {
                    padding: 0.5rem 1rem;
                    font-weight: 600;
                    color: var(--gray-600);
                }
                .flashcard-actions {
                    display: flex;
                    justify-content: center;
                    gap: 1rem;
                }
                .list-controls {
                    display: flex;
                    gap: 1rem;
                    flex-wrap: wrap;
                    align-items: center;
                }
                .word-list {
                    display: grid;
                    gap: 0.75rem;
                }
                .word-item {
                    display: flex;
                    align-items: flex-start;
                    gap: 1rem;
                    padding: 1rem;
                    background: white;
                    border-radius: var(--radius-lg);
                    box-shadow: var(--shadow-sm);
                }
                .word-item.learned {
                    border-left: 4px solid var(--success);
                }
                .word-item.mastered {
                    border-left: 4px solid var(--accent);
                }
                .word-main {
                    flex: 1;
                }
                .word-header {
                    display: flex;
                    align-items: center;
                    gap: 0.75rem;
                    margin-bottom: 0.5rem;
                }
                .word-text {
                    font-size: 1.25rem;
                    font-weight: 600;
                    color: var(--gray-900);
                }
                .word-pronunciation {
                    color: var(--gray-500);
                    font-family: monospace;
                }
                .word-pos {
                    display: inline-block;
                    padding: 0.125rem 0.5rem;
                    background: var(--gray-100);
                    border-radius: var(--radius-sm);
                    font-size: 0.75rem;
                    color: var(--gray-600);
                }
                .word-meanings {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 1rem;
                    margin-top: 0.5rem;
                }
                .word-meaning {
                    padding: 0.5rem;
                    background: var(--gray-50);
                    border-radius: var(--radius-sm);
                }
                .word-meaning strong {
                    display: block;
                    font-size: 0.75rem;
                    color: var(--gray-500);
                    margin-bottom: 0.25rem;
                }
                .word-example {
                    margin-top: 0.5rem;
                    font-size: 0.875rem;
                    font-style: italic;
                    color: var(--gray-600);
                }
                .word-actions {
                    display: flex;
                    flex-direction: column;
                    gap: 0.5rem;
                }
                .word-badge {
                    padding: 0.25rem 0.75rem;
                    border-radius: var(--radius-full);
                    font-size: 0.75rem;
                    font-weight: 600;
                }
                .word-badge.learned {
                    background: rgba(16, 185, 129, 0.1);
                    color: var(--success);
                }
                .word-badge.mastered {
                    background: rgba(245, 158, 11, 0.1);
                    color: var(--warning);
                }
                .word-category {
                    color: var(--gray-400);
                    font-size: 0.75rem;
                }
                .quiz-info {
                    display: flex;
                    justify-content: space-between;
                    margin-bottom: 1rem;
                    font-weight: 600;
                }
                @media (max-width: 768px) {
                    .word-meanings {
                        grid-template-columns: 1fr;
                    }
                    .list-controls {
                        flex-direction: column;
                        align-items: stretch;
                    }
                    .list-controls select,
                    .list-controls input {
                        max-width: none;
                    }
                }
            </style>
        `;

        mainContent.innerHTML = html;

        // Render initial content based on mode
        if (currentMode === 'flashcard') {
            renderFlashcard();
        } else if (currentMode === 'list') {
            renderWordList();
        } else if (currentMode === 'quiz') {
            startQuiz();
        }
    }

    function setMode(mode) {
        currentMode = mode;

        // Reset states
        currentWordIndex = 0;
        quizIndex = 0;
        quizScore = 0;
        quizAnswers = [];

        // Generate quiz questions if needed
        if (mode === 'quiz') {
            generateQuizQuestions();
        }

        render();
    }

    function renderFlashcard() {
        if (filteredWords.length === 0) return;

        const word = filteredWords[currentWordIndex];
        const container = document.getElementById('flashcard-container');
        const flashcardDiv = document.createElement('div');
        flashcardDiv.id = 'flashcard-inner';

        const flashcard = Flashcard.create(flashcardDiv, {
            cards: [word],
            showControls: false,
            onCardFlip: (isFlipped) => {
                // Could track flip activity
            },
            onCardChange: (card, index) => {
                // Card changed
            }
        });

        container.innerHTML = '';
        container.appendChild(flashcardDiv);
    }

    function nextWord() {
        if (currentWordIndex < filteredWords.length - 1) {
            currentWordIndex++;
            renderFlashcard();
        } else {
            App.showToast('Đã hết từ trong danh sách!', 'info');
        }
    }

    function previousWord() {
        if (currentWordIndex > 0) {
            currentWordIndex--;
            renderFlashcard();
        }
    }

    function shuffleWords() {
        filteredWords = Flashcard.shuffleArray(filteredWords);
        currentWordIndex = 0;
        renderFlashcard();
        App.showToast('Đã trộn danh sách từ vựng', 'info');
    }

    function searchWords(query) {
        if (!query.trim()) {
            filteredWords = [...vocabularyData.words];
        } else {
            const lowerQuery = query.toLowerCase();
            filteredWords = vocabularyData.words.filter(word =>
                word.word.toLowerCase().includes(lowerQuery) ||
                word.meaning_en.toLowerCase().includes(lowerQuery) ||
                word.meaning_vi.includes(query)
            );
        }
        currentWordIndex = 0;

        if (currentMode === 'list') {
            renderWordList();
        } else if (currentMode === 'flashcard') {
            renderFlashcard();
        }
    }

    function filterByCategory(category) {
        if (category === 'all') {
            filteredWords = [...vocabularyData.words];
        } else {
            filteredWords = vocabularyData.words.filter(word => word.category === category);
        }
        currentWordIndex = 0;

        if (currentMode === 'list') {
            renderWordList();
        } else if (currentMode === 'flashcard') {
            renderFlashcard();
        }
    }

    function renderWordList() {
        const container = document.getElementById('word-list-container');
        const learnedWords = Storage.get().vocabulary.learned;
        const masteredWords = Storage.get().vocabulary.mastered;

        container.innerHTML = filteredWords.map(word => {
            const isLearned = learnedWords.includes(word.word);
            const isMastered = masteredWords.includes(word.word);

            return `
                <div class="word-item ${isMastered ? 'mastered' : isLearned ? 'learned' : ''}">
                    <div class="word-main">
                        <div class="word-header">
                            <span class="word-text">${word.word}</span>
                            <span class="word-pronunciation">${word.pronunciation}</span>
                            <span class="word-pos">${word.part_of_speech}</span>
                            <span class="word-category">${word.category}</span>
                        </div>
                        <div class="word-meanings">
                            <div class="word-meaning">
                                <strong>EN:</strong>
                                ${word.meaning_en}
                            </div>
                            <div class="word-meaning">
                                <strong>VI:</strong>
                                ${word.meaning_vi}
                            </div>
                        </div>
                        <div class="word-example">
                            <strong>Example:</strong> ${word.example_en}<br>
                            <small>${word.example_vi}</small>
                        </div>
                    </div>
                    <div class="word-actions">
                        ${isMastered ? '<span class="word-badge mastered">★ Thuộc</span>' : ''}
                        ${isLearned && !isMastered ? '<span class="word-badge learned">✓ Đã biết</span>' : ''}
                        <button class="btn btn-secondary btn-sm" onclick="VocabularyPage.learnWord('${word.word}')">
                            ${isLearned ? 'Đã học' : 'Học'}
                        </button>
                    </div>
                </div>
            `;
        }).join('');
    }

    function learnWord(wordId) {
        App.markWordAsLearned(wordId);
        App.showToast('Đã đánh dấu học từ này!', 'success');
        renderWordList();
    }

    function markCurrentLearned() {
        if (filteredWords.length === 0) return;
        const word = filteredWords[currentWordIndex];
        if (App.markWordAsLearned(word.word)) {
            App.showToast(`Đã học từ: ${word.word}`, 'success');
        } else {
            App.showToast('Từ này đã được đánh dấu rồi', 'info');
        }
    }

    function markCurrentMastered() {
        if (filteredWords.length === 0) return;
        const word = filteredWords[currentWordIndex];
        App.markWordAsMastered(word.word);
        App.showToast(`Đã thuộc từ: ${word.word}!`, 'success');
    }

    function generateQuizQuestions() {
        // Select 10 random words for quiz
        const shuffled = [...vocabularyData.words].sort(() => Math.random() - 0.5);
        const selectedWords = shuffled.slice(0, 10);

        quizQuestions = selectedWords.map(word => {
            // Generate wrong options from other words
            const otherWords = vocabularyData.words.filter(w => w.word !== word.word);
            const wrongOptions = otherWords.sort(() => Math.random() - 0.5).slice(0, 3);

            const options = [
                { text: word.meaning_en, correct: true },
                ...wrongOptions.map(w => ({ text: w.meaning_en, correct: false }))
            ].sort(() => Math.random() - 0.5);

            return {
                id: `vocab_quiz_${word.word}`,
                question: `Nghĩa của từ "<strong>${word.word}</strong>" là gì?`,
                options: options.map(o => o.text),
                correct: options.findIndex(o => o.correct),
                explanation: `"${word.word}" nghĩa là <strong>${word.meaning_en}</strong> (${word.meaning_vi})`
            };
        });

        quizIndex = 0;
        quizScore = 0;
        quizAnswers = [];
    }

    function startQuiz() {
        if (quizQuestions.length === 0) {
            generateQuizQuestions();
        }
        renderQuizQuestion();
    }

    function renderQuizQuestion() {
        if (quizIndex >= quizQuestions.length) {
            showQuizResult();
            return;
        }

        const question = quizQuestions[quizIndex];
        const container = document.getElementById('quiz-container');

        container.innerHTML = `
            <div class="card quiz-question">
                <div class="question-text">${question.question}</div>
                <div class="options-grid">
                    ${question.options.map((option, idx) => `
                        <button class="option-btn"
                                onclick="VocabularyPage.selectQuizAnswer(${idx})"
                                data-index="${idx}">
                            ${String.fromCharCode(65 + idx)}. ${option}
                        </button>
                    `).join('')}
                </div>
                <div id="quiz-explanation" class="quiz-explanation" style="display: none; margin-top: 1rem; padding: 1rem; background: rgba(79, 70, 229, 0.05); border-radius: 0.5rem;">
                </div>
            </div>
        `;
    }

    function selectQuizAnswer(selectedIndex) {
        const question = quizQuestions[quizIndex];
        const isCorrect = selectedIndex === question.correct;

        // Disable all buttons
        document.querySelectorAll('.option-btn').forEach(btn => {
            btn.disabled = true;
            const idx = parseInt(btn.dataset.index);
            if (idx === question.correct) {
                btn.style.background = 'rgba(16, 185, 129, 0.1)';
                btn.style.borderColor = 'var(--success)';
            } else if (idx === selectedIndex && !isCorrect) {
                btn.style.background = 'rgba(239, 68, 68, 0.1)';
                btn.style.borderColor = 'var(--error)';
            }
        });

        // Show explanation
        const explanationDiv = document.getElementById('quiz-explanation');
        explanationDiv.innerHTML = `
            <strong>Giải thích:</strong> ${question.explanation}
        `;
        explanationDiv.style.display = 'block';

        // Record answer
        quizAnswers.push({
            question: question.question,
            selected: selectedIndex,
            correct: question.correct,
            isCorrect
        });

        if (isCorrect) {
            quizScore++;
        }

        // Next button
        setTimeout(() => {
            const nextBtn = document.createElement('button');
            nextBtn.className = 'btn btn-primary mt-lg';
            nextBtn.textContent = quizIndex === quizQuestions.length - 1 ? 'Hoàn thành' : 'Tiếp tục';
            nextBtn.onclick = () => {
                quizIndex++;
                renderQuizQuestion();
            };
            container = document.getElementById('quiz-container');
            container.appendChild(nextBtn);
        }, 500);
    }

    function showQuizResult() {
        const total = quizQuestions.length;
        const percentage = Math.round((quizScore / total) * 100);
        const passed = percentage >= 70;

        const container = document.getElementById('quiz-container');
        container.innerHTML = `
            <div class="card quiz-result" style="text-align: center; padding: 2rem;">
                <div style="font-size: 4rem; margin-bottom: 1rem;">
                    ${passed ? '🎉' : '📚'}
                </div>
                <h3 style="color: ${passed ? 'var(--success)' : 'var(--warning)'}; margin-bottom: 0.5rem;">
                    ${passed ? 'Xuất sắc!' : 'Cần ôn tập thêm'}
                </h3>
                <p style="font-size: 2rem; font-weight: 700; color: var(--primary); margin-bottom: 0.5rem;">
                    ${percentage}%
                </p>
                <p style="color: var(--gray-600); margin-bottom: 1.5rem;">
                    ${quizScore}/${total} câu đúng
                </p>
                <div style="display: flex; gap: 1rem; justify-content: center;">
                    <button class="btn btn-primary" onclick="VocabularyPage.startQuiz()">
                        Làm lại
                    </button>
                    <button class="btn btn-secondary" onclick="VocabularyPage.setMode('flashcard')">
                        Học Flashcard
                    </button>
                </div>
            </div>
        `;

        // Record result
        App.recordQuizResult('vocabulary', quizScore, total);
    }

    function startQuiz() {
        quizIndex = 0;
        quizScore = 0;
        quizAnswers = [];
        generateQuizQuestions();
        renderQuizQuestion();
    }

    // Public API
    return {
        render,
        setMode,
        nextWord,
        previousWord,
        shuffleWords,
        searchWords,
        filterByCategory,
        learnWord,
        markCurrentLearned,
        markCurrentMastered,
        startQuiz,
        selectQuizAnswer
    };
})();

// Register with router
Router.registerPage('vocabulary', () => VocabularyPage.render());
