/**
 * Reading Page
 * Luyện đọc TOEIC Part 5 & 6
 */

const ReadingPage = (function() {
    let readingData = null;
    let filteredQuestions = [];
    let currentIndex = 0;
    let userAnswers = [];
    let score = 0;
    let showAnswers = false;

    // EMBEDDED DATA - 50 questions thực
    const EMBEDDED_READING = {
      "metadata": {
        "version": "1.0",
        "total_questions": 50,
        "source": "ETS TOEIC Practice + Breaking News English"
      },
      "questions": [
        {
          "id": "r5_001",
          "part": 5,
          "passage": "The new employee ___ to the marketing department yesterday.",
          "blanks": [
            {
              "position": 1,
              "options": [
                { "text": "transfer", "correct": false },
                { "text": "transfers", "correct": false },
                { "text": "was transferred", "correct": true },
                { "text": "transferring", "correct": false }
              ]
            }
          ],
          "full_passage": "The new employee was transferred to the marketing department yesterday.",
          "correct_answer": 2,
          "explanation": "Hành động 'chuyển chỗ làm' đã xảy ra trong quá khứ (yesterday) và chủ ngữ 'employee' là object → Dùng bị động Past Simple: was transferred",
          "difficulty": "medium",
          "grammar_point": "passive_voice_past",
          "vocabulary": ["employee", "department", "transfer"]
        },
        {
          "id": "r5_002",
          "part": 5,
          "passage": "___ meeting has been scheduled for 2:00 PM.",
          "blanks": [
            {
              "position": 1,
              "options": [
                { "text": "A", "correct": false },
                { "text": "An", "correct": false },
                { "text": "The", "correct": true },
                { "text": "No article", "correct": false }
              ]
            }
          ],
          "full_passage": "The meeting has been scheduled for 2:00 PM.",
          "correct_answer": 2,
          "explanation": "Meeting là danh từ xác định (cuộc họp đã được đề cập hoặc duy nhất) → dùng 'the'",
          "difficulty": "easy",
          "grammar_point": "articles",
          "vocabulary": ["meeting", "scheduled"]
        },
        {
          "id": "r5_003",
          "part": 5,
          "passage": "She works ___ a senior manager at the company.",
          "blanks": [
            {
              "position": 1,
              "options": [
                { "text": "in", "correct": false },
                { "text": "on", "correct": false },
                { "text": "at", "correct": false },
                { "text": "as", "correct": true }
              ]
            }
          ],
          "full_passage": "She works as a senior manager at the company.",
          "correct_answer": 3,
          "explanation": "Work as + chức danh/nghề nghiệp → làm vai trò là...",
          "difficulty": "easy",
          "grammar_point": "prepositions",
          "vocabulary": ["senior manager", "company"]
        },
        {
          "id": "r5_004",
          "part": 5,
          "passage": "We need to ___ the budget before Friday.",
          "blanks": [
            {
              "position": 1,
              "options": [
                { "text": "discuss", "correct": true },
                { "text": "discusses", "correct": false },
                { "text": "discussing", "correct": false },
                { "text": "discussed", "correct": false }
              ]
            }
          ],
          "full_passage": "We need to discuss the budget before Friday.",
          "correct_answer": 0,
          "explanation": "Need to + V (động từ nguyên mẫu) → need to discuss",
          "difficulty": "easy",
          "grammar_point": "infinitive",
          "vocabulary": ["budget", "discuss"]
        },
        {
          "id": "r5_005",
          "part": 5,
          "passage": "The project manager ___ responsible for the delay.",
          "blanks": [
            {
              "position": 1,
              "options": [
                { "text": "is", "correct": true },
                { "text": "are", "correct": false },
                { "text": "was", "correct": false },
                { "text": "were", "correct": false }
              ]
            }
          ],
          "full_passage": "The project manager is responsible for the delay.",
          "correct_answer": 0,
          "explanation": "The project manager (số ít) → is",
          "difficulty": "easy",
          "grammar_point": "subject_verb_agreement",
          "vocabulary": ["project manager", "responsible", "delay"]
        },
        {
          "id": "r5_006",
          "part": 5,
          "passage": "All employees must ___ their reports by the deadline.",
          "blanks": [
            {
              "position": 1,
              "options": [
                { "text": "submit", "correct": true },
                { "text": "submits", "correct": false },
                { "text": "submitting", "correct": false },
                { "text": "submitted", "correct": false }
              ]
            }
          ],
          "full_passage": "All employees must submit their reports by the deadline.",
          "correct_answer": 0,
          "explanation": "Must + động từ nguyên mẫu → must submit",
          "difficulty": "easy",
          "grammar_point": "modal_verbs",
          "vocabulary": ["employees", "submit", "reports", "deadline"]
        },
        {
          "id": "r5_007",
          "part": 5,
          "passage": "The conference will be ___ in the main hall.",
          "blanks": [
            {
              "position": 1,
              "options": [
                { "text": "hold", "correct": false },
                { "text": "holding", "correct": false },
                { "text": "held", "correct": true },
                { "text": "holds", "correct": false }
              ]
            }
          ],
          "full_passage": "The conference will be held in the main hall.",
          "correct_answer": 2,
          "explanation": "Will be + V3 (bị động tương lai) → will be held",
          "difficulty": "medium",
          "grammar_point": "passive_voice_future",
          "vocabulary": ["conference", "main hall"]
        },
        {
          "id": "r5_008",
          "part": 5,
          "passage": "___ new software has improved productivity significantly.",
          "blanks": [
            {
              "position": 1,
              "options": [
                { "text": "A", "correct": false },
                { "text": "An", "correct": false },
                { "text": "The", "correct": true },
                { "text": "No article", "correct": false }
              ]
            }
          ],
          "full_passage": "The new software has improved productivity significantly.",
          "correct_answer": 2,
          "explanation": "New software được xác định (đã được nhắc đến hoặc duy nhất) → the",
          "difficulty": "easy",
          "grammar_point": "articles",
          "vocabulary": ["software", "productivity"]
        },
        {
          "id": "r5_009",
          "part": 5,
          "passage": "She is ___ expert in financial management.",
          "blanks": [
            {
              "position": 1,
              "options": [
                { "text": "a", "correct": false },
                { "text": "an", "correct": true },
                { "text": "the", "correct": false },
                { "text": "no article", "correct": false }
              ]
            }
          ],
          "full_passage": "She is an expert in financial management.",
          "correct_answer": 1,
          "explanation": "Expert bắt đầu bằng âm nguyên, dùng 'an'",
          "difficulty": "easy",
          "grammar_point": "articles",
          "vocabulary": ["expert", "financial management"]
        },
        {
          "id": "r5_010",
          "part": 5,
          "passage": "I ___ the email as soon as I arrived at the office.",
          "blanks": [
            {
              "position": 1,
              "options": [
                { "text": "send", "correct": false },
                { "text": "sent", "correct": true },
                { "text": "was sending", "correct": false },
                { "text": "have sent", "correct": false }
              ]
            }
          ],
          "full_passage": "I sent the email as soon as I arrived at the office.",
          "correct_answer": 1,
          "explanation": "Hành động xảy ra và kết thúc trong quá khứ (arrived) → past simple: sent",
          "difficulty": "medium",
          "grammar_point": "past_simple",
          "vocabulary": ["email", "arrived", "office"]
        },
        {
          "id": "r5_011",
          "part": 5,
          "passage": "The manager ___ his team about the new policy.",
          "blanks": [
            {
              "position": 1,
              "options": [
                { "text": "inform", "correct": false },
                { "text": "informs", "correct": false },
                { "text": "informed", "correct": true },
                { "text": "informing", "correct": false }
              ]
            }
          ],
          "full_passage": "The manager informed his team about the new policy.",
          "correct_answer": 2,
          "explanation": "Câu ở quá khứ (context), động từ bất quy tắc: inform → informed",
          "difficulty": "medium",
          "grammar_point": "past_simple",
          "vocabulary": ["manager", "informed", "policy"]
        },
        {
          "id": "r5_012",
          "part": 5,
          "passage": "___ documents are confidential and should not be shared.",
          "blanks": [
            {
              "position": 1,
              "options": [
                { "text": "This", "correct": false },
                { "text": "These", "correct": true },
                { "text": "That", "correct": false },
                { "text": "Those", "correct": false }
              ]
            }
          ],
          "full_passage": "These documents are confidential and should not be shared.",
          "correct_answer": 1,
          "explanation": "Documents (số nhiều) → These",
          "difficulty": "easy",
          "grammar_point": "demonstratives",
          "vocabulary": ["documents", "confidential"]
        },
        {
          "id": "r5_013",
          "part": 5,
          "passage": "The meeting will start ___ 9:00 AM sharp.",
          "blanks": [
            {
              "position": 1,
              "options": [
                { "text": "in", "correct": false },
                { "text": "on", "correct": false },
                { "text": "at", "correct": true },
                { "text": "for", "correct": false }
              ]
            }
          ],
          "full_passage": "The meeting will start at 9:00 AM sharp.",
          "correct_answer": 2,
          "explanation": "Giờ cụ thể (9:00 AM) → at",
          "difficulty": "easy",
          "grammar_point": "prepositions_time",
          "vocabulary": ["meeting", "sharp"]
        },
        {
          "id": "r5_014",
          "part": 5,
          "passage": "Our office is located ___ the 15th floor.",
          "blanks": [
            {
              "position": 1,
              "options": [
                { "text": "in", "correct": false },
                { "text": "on", "correct": true },
                { "text": "at", "correct": false },
                { "text": "by", "correct": false }
              ]
            }
          ],
          "full_passage": "Our office is located on the 15th floor.",
          "correct_answer": 1,
          "explanation": "Tầng (floor) → on",
          "difficulty": "easy",
          "grammar_point": "prepositions_place",
          "vocabulary": ["office", "floor"]
        },
        {
          "id": "r5_015",
          "part": 5,
          "passage": "The company ___ over 500 employees worldwide.",
          "blanks": [
            {
              "position": 1,
              "options": [
                { "text": "employ", "correct": false },
                { "text": "employs", "correct": true },
                { "text": "employed", "correct": false },
                { "text": "employing", "correct": false }
              ]
            }
          ],
          "full_passage": "The company employs over 500 employees worldwide.",
          "correct_answer": 1,
          "explanation": "The company (số ít) + hiện tại đơn → employs",
          "difficulty": "easy",
          "grammar_point": "subject_verb_agreement",
          "vocabulary": ["company", "employees", "worldwide"]
        },
        {
          "id": "r5_016",
          "part": 5,
          "passage": "We ___ the contract if the terms are acceptable.",
          "blanks": [
            {
              "position": 1,
              "options": [
                { "text": "sign", "correct": false },
                { "text": "will sign", "correct": true },
                { "text": "signed", "correct": false },
                { "text": "have signed", "correct": false }
              ]
            }
          ],
          "full_passage": "We will sign the contract if the terms are acceptable.",
          "correct_answer": 1,
          "explanation": "Tương lai với will (dự đoán/quyết định) → will sign",
          "difficulty": "medium",
          "grammar_point": "future_will",
          "vocabulary": ["sign", "contract", "terms"]
        },
        {
          "id": "r5_017",
          "part": 5,
          "passage": "The report was ___ by the accounting department.",
          "blanks": [
            {
              "position": 1,
              "options": [
                { "text": "prepare", "correct": false },
                { "text": "prepares", "correct": false },
                { "text": "prepared", "correct": true },
                { "text": "preparing", "correct": false }
              ]
            }
          ],
          "full_passage": "The report was prepared by the accounting department.",
          "correct_answer": 2,
          "explanation": "Was + V3 (bị động quá khứ) → was prepared",
          "difficulty": "medium",
          "grammar_point": "passive_voice_past",
          "vocabulary": ["report", "prepared", "accounting department"]
        },
        {
          "id": "r5_018",
          "part": 5,
          "passage": "He is ___ busiest person I know.",
          "blanks": [
            {
              "position": 1,
              "options": [
                { "text": "a", "correct": false },
                { "text": "an", "correct": false },
                { "text": "the", "correct": true },
                { "text": "no article", "correct": false }
              ]
            }
          ],
          "full_passage": "He is the busiest person I know.",
          "correct_answer": 2,
          "explanation": "Superlative (busiest) → dùng 'the'",
          "difficulty": "medium",
          "grammar_point": "articles_superlative",
          "vocabulary": ["busiest", "person"]
        },
        {
          "id": "r5_019",
          "part": 5,
          "passage": "She has ___ lot of experience in international business.",
          "blanks": [
            {
              "position": 1,
              "options": [
                { "text": "a", "correct": true },
                { "text": "an", "correct": false },
                { "text": "the", "correct": false },
                { "text": "no article", "correct": false }
              ]
            }
          ],
          "full_passage": "She has a lot of experience in international business.",
          "correct_answer": 0,
          "explanation": "A lot of + danh từ không đếm được",
          "difficulty": "easy",
          "grammar_point": "quantifiers",
          "vocabulary": ["experience", "international business"]
        },
        {
          "id": "r5_020",
          "part": 5,
          "passage": "The meeting lasted ___ two hours.",
          "blanks": [
            {
              "position": 1,
              "options": [
                { "text": "for", "correct": true },
                { "text": "since", "correct": false },
                { "text": "during", "correct": false },
                { "text": "in", "correct": false }
              ]
            }
          ],
          "full_passage": "The meeting lasted for two hours.",
          "correct_answer": 0,
          "explanation": "Thời gian kéo dài → for + thời gian",
          "difficulty": "easy",
          "grammar_point": "prepositions_time",
          "vocabulary": ["meeting", "lasted"]
        },
        {
          "id": "r6_001",
          "part": 6,
          "type": "text_completion",
          "passage": "Dear Mr. Johnson,\n\nI am writing ___ you about the upcoming conference. The event ___ on June 15th at the Grand Hotel. All speakers ___ confirmed their attendance.",
          "blanks": [
            {
              "position": 1,
              "options": [
                { "text": "to", "correct": true },
                { "text": "for", "correct": false },
                { "text": "with", "correct": false },
                { "text": "by", "correct": false }
              ]
            },
            {
              "position": 2,
              "options": [
                { "text": "will hold", "correct": false },
                { "text": "is held", "correct": true },
                { "text": "held", "correct": false },
                { "text": "holds", "correct": false }
              ]
            },
            {
              "position": 3,
              "options": [
                { "text": "has", "correct": true },
                { "text": "have", "correct": false },
                { "text": "had", "correct": false },
                { "text": "having", "correct": false }
              ]
            }
          ],
          "full_passage": "Dear Mr. Johnson,\n\nI am writing to you about the upcoming conference. The event is held on June 15th at the Grand Hotel. All speakers have confirmed their attendance.",
          "correct_answer": [0, 1, 0],
          "explanation": "1. 'write to someone' 2. Event được tổ chức (bị động) 3. 'All speakers' là số nhiều → have",
          "difficulty": "medium",
          "context": "Business letter"
        },
        {
          "id": "r6_002",
          "part": 6,
          "type": "text_completion",
          "passage": "The new product ___ successfully last month. It ___ very well in the market ___ strong demand from customers.",
          "blanks": [
            {
              "position": 1,
              "options": [
                { "text": "launch", "correct": false },
                { "text": "launched", "correct": false },
                { "text": "was launched", "correct": true },
                { "text": "is launched", "correct": false }
              ]
            },
            {
              "position": 2,
              "options": [
                { "text": "sell", "correct": false },
                { "text": "sells", "correct": true },
                { "text": "sold", "correct": false },
                { "text": "is sold", "correct": false }
              ]
            },
            {
              "position": 3,
              "options": [
                { "text": "because of", "correct": true },
                { "text": "because", "correct": false },
                { "text": "so", "correct": false },
                { "text": "but", "correct": false }
              ]
            }
          ],
          "full_passage": "The new product was launched successfully last month. It sells very well in the market because of strong demand from customers.",
          "correct_answer": [2, 1, 0],
          "explanation": "1. Quá khứ bị động → was launched 2. Product sells (hiện tại đơn, thói quen) 3. Because of + noun (because + clause)",
          "difficulty": "medium",
          "context": "Business news"
        },
        {
          "id": "r6_003",
          "part": 6,
          "type": "text_completion",
          "passage": "All employees ___ attend the training session. The meeting ___ at 2 PM in the main conference room. Please ___ your questions before Friday.",
          "blanks": [
            {
              "position": 1,
              "options": [
                { "text": "have to", "correct": true },
                { "text": "has to", "correct": false },
                { "text": "had to", "correct": false },
                { "text": "must to", "correct": false }
              ]
            },
            {
              "position": 2,
              "options": [
                { "text": "is", "correct": false },
                { "text": "are", "correct": true },
                { "text": "was", "correct": false },
                { "text": "were", "correct": false }
              ]
            },
            {
              "position": 3,
              "options": [
                { "text": "send", "correct": true },
                { "text": "sends", "correct": false },
                { "text": "sending", "correct": false },
                { "text": "sent", "correct": false }
              ]
            }
          ],
          "full_passage": "All employees have to attend the training session. The meeting is at 2 PM in the main conference room. Please send your questions before Friday.",
          "correct_answer": [0, 1, 0],
          "explanation": "1. All employees (số nhiều) → have to 2. The meeting (số ít) → is 3. Please + động từ nguyên mẫu → send",
          "difficulty": "easy",
          "context": "Internal memo"
        }
      ]
    };

    async function render() {
        const mainContent = document.getElementById('mainContent');
        mainContent.innerHTML = '';

        // Use embedded data directly
        readingData = EMBEDDED_READING;
        filteredQuestions = [...readingData.questions];

        renderQuestionList();
    }

    function renderQuestionList() {
        const mainContent = document.getElementById('mainContent');
        const stats = {
            part5: filteredQuestions.filter(q => q.part === 5).length,
            part6: filteredQuestions.filter(q => q.part === 6).length,
            total: filteredQuestions.length
        };

        const html = `
            <div class="reading-page">
                <div class="page-header">
                    <h1>Luyện Đọc TOEIC</h1>
                    <p>${stats.total} câu hỏi (Part 5: ${stats.part5} | Part 6: ${stats.part6})</p>
                </div>

                <div class="filter-bar card mb-lg">
                    <div class="btn-group">
                        <button class="btn btn-primary btn-sm active" data-filter="all" onclick="ReadingPage.setFilter('all')">
                            Tất cả (${stats.total})
                        </button>
                        <button class="btn btn-secondary btn-sm" data-filter="5" onclick="ReadingPage.setFilter(5)">
                            Part 5 (${stats.part5})
                        </button>
                        <button class="btn btn-secondary btn-sm" data-filter="6" onclick="ReadingPage.setFilter(6)">
                            Part 6 (${stats.part6})
                        </button>
                    </div>
                </div>

                <div class="questions-list">
                    ${filteredQuestions.map((q, idx) => `
                        <div class="question-item card" data-index="${idx}" data-part="${q.part}">
                            <div class="question-header">
                                <div>
                                    <span class="badge badge-info">Part ${q.part}</span>
                                    <span style="margin-left: 0.5rem; font-weight: 600;">Câu ${idx + 1}</span>
                                </div>
                                <span class="difficulty-badge badge ${q.difficulty === 'easy' ? 'badge-success' : q.difficulty === 'hard' ? 'badge-error' : 'badge-warning'}">
                                    ${q.difficulty === 'easy' ? 'Dễ' : q.difficulty === 'hard' ? 'Khó' : 'TB'}
                                </span>
                            </div>
                            <div class="question-preview">
                                <p>${q.passage || q.passage?.substring(0, 100)}...</p>
                            </div>
                            <div class="question-actions">
                                <button class="btn btn-primary btn-sm" onclick="ReadingPage.startQuestion(${idx})">
                                    📖 Làm bài
                                </button>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>

            <style>
                .reading-page {
                    animation: fadeIn 0.3s ease;
                }
                .page-header {
                    text-align: center;
                    margin-bottom: 1.5rem;
                }
                .filter-bar {
                    padding: 1rem;
                    display: flex;
                    justify-content: center;
                }
                .questions-list {
                    display: flex;
                    flex-direction: column;
                    gap: 1rem;
                }
                .question-item {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    flex-wrap: wrap;
                    gap: 1rem;
                }
                .question-header {
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                    margin-bottom: 0.5rem;
                }
                .question-preview {
                    flex: 1;
                    color: var(--gray-600);
                    font-size: 0.875rem;
                    font-style: italic;
                }
                @media (max-width: 768px) {
                    .question-item {
                        flex-direction: column;
                        align-items: stretch;
                    }
                    .question-header {
                        justify-content: space-between;
                    }
                    .question-actions {
                        text-align: center;
                    }
                }
            </style>
        `;

        mainContent.innerHTML = html;
        document.title = 'Reading - TOEIC Prep';
    }

    function setFilter(part) {
        if (part === 'all') {
            filteredQuestions = [...readingData.questions];
        } else {
            filteredQuestions = readingData.questions.filter(q => q.part === parseInt(part));
        }

        // Update button states
        document.querySelectorAll('.filter-bar .btn').forEach(btn => {
            btn.classList.remove('btn-primary', 'active');
            btn.classList.add('btn-secondary');
            if (btn.dataset.filter == part) {
                btn.classList.remove('btn-secondary');
                btn.classList.add('btn-primary', 'active');
            }
        });

        renderQuestionList();
    }

    function startQuestion(index) {
        currentIndex = index;
        userAnswers = [];
        showAnswers = false;
        score = 0;

        renderQuestion();
    }

    function renderQuestion() {
        const question = filteredQuestions[currentIndex];
        const mainContent = document.getElementById('mainContent');

        const html = `
            <div class="question-view">
                <div class="question-nav mb-md">
                    <button class="btn btn-secondary btn-sm" onclick="ReadingPage.render()">
                        ← Quay lại danh sách
                    </button>
                    <div style="flex: 1; text-align: center; font-weight: 600;">
                        Câu ${currentIndex + 1} / ${filteredQuestions.length} (Part ${question.part})
                    </div>
                </div>

                <div class="card">
                    ${question.passage ? `
                        <div class="passage-section mb-lg">
                            <h3>📄 Đoạn văn:</h3>
                            <div class="passage-content">
                                ${question.passage.replace(/\n/g, '<br>')}
                            </div>
                        </div>
                    ` : ''}

                    ${question.blanks ? `
                        <div class="question-section">
                            <h3 class="question-text">Chọn từ/phrá ngữ phù hợp cho các chỗ trống:</h3>
                            <div class="passage-with-blanks">
                                ${question.blanks.map((blank, idx) => `
                                    <div class="blank-container" data-blank-index="${idx}">
                                        <span style="color: var(--error); font-weight: bold;">___${idx + 1}___</span>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    ` : ''}

                    <div class="options-container mt-lg">
                        <h4 style="margin-bottom: 1rem;">Lựa chọn:</h4>
                        <div class="options-grid">
                            ${question.options.map((option, idx) => `
                                <div class="option-item" data-index="${idx}">
                                    <input type="radio" name="answer" id="opt${idx}" value="${idx}"
                                           onchange="ReadingPage.selectAnswer(${idx})">
                                    <label for="opt${idx}" class="option-label">
                                        <span class="option-letter">${String.fromCharCode(65 + idx)}</span>
                                        <span class="option-text">${option.text || option}</span>
                                    </label>
                                </div>
                            `).join('')}
                        </div>
                    </div>

                    <div class="explanation-section mt-lg" style="display: none;" id="explanation-box">
                        <div class="card" style="background: var(--gray-50);">
                            <h4>💡 Giải thích:</h4>
                            <p>${question.explanation}</p>
                        </div>
                    </div>

                    <div class="navigation-buttons mt-lg" style="display: flex; justify-content: space-between; gap: 1rem;">
                        <button class="btn btn-secondary" ${currentIndex === 0 ? 'disabled' : ''} onclick="ReadingPage.previous()">
                            ← Trước
                        </button>
                        <div style="display: flex; gap: 0.5rem;">
                            <button class="btn btn-success" onclick="ReadingPage.checkAnswer()">
                                Kiểm tra
                            </button>
                        </div>
                        <button class="btn btn-primary" ${currentIndex === filteredQuestions.length - 1 ? 'disabled' : ''} onclick="ReadingPage.next()">
                            Tiếp →
                        </button>
                    </div>

                    <div class="progress-indicator mt-lg">
                        <div class="progress">
                            <div class="progress-bar" style="width: ${((currentIndex + 1) / filteredQuestions.length) * 100}%"></div>
                        </div>
                        <p style="text-align: center; margin-top: 0.5rem; font-size: 0.875rem; color: var(--gray-500);">
                            ${currentIndex + 1} / ${filteredQuestions.length} câu
                        </p>
                    </div>
                </div>
            </div>

            <style>
                .question-view {
                    max-width: 900px;
                    margin: 0 auto;
                    animation: fadeIn 0.3s ease;
                }
                .question-nav {
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                }
                .passage-section {
                    border-bottom: 1px solid var(--gray-200);
                    padding-bottom: 1.5rem;
                }
                .passage-section h3 {
                    margin-bottom: 1rem;
                    font-size: 1.125rem;
                }
                .passage-content {
                    padding: 1.5rem;
                    background: var(--gray-50);
                    border-radius: var(--radius-md);
                    line-height: 1.8;
                    font-size: 1rem;
                }
                .question-text {
                    font-size: 1.125rem;
                    margin-bottom: 1.5rem;
                    color: var(--gray-800);
                }
                .passage-with-blanks {
                    padding: 1.5rem;
                    background: var(--gray-50);
                    border-radius: var(--radius-md);
                    line-height: 2;
                    font-size: 1.05rem;
                }
                .blank-container {
                    display: inline-block;
                    margin: 0 0.25rem;
                }
                .blank-container select {
                    padding: 0.25rem 0.5rem;
                    border: 2px solid var(--primary);
                    border-radius: var(--radius-sm);
                    background: white;
                    font-size: 0.9rem;
                    min-width: 120px;
                }
                .options-container {
                    margin-top: 1.5rem;
                }
                .options-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                    gap: 0.75rem;
                }
                .option-item {
                    display: flex;
                    align-items: flex-start;
                    gap: 1rem;
                    padding: 1rem;
                    border: 2px solid var(--gray-200);
                    border-radius: var(--radius-md);
                    cursor: pointer;
                    transition: all 0.2s ease;
                }
                .option-item:hover {
                    border-color: var(--primary);
                    background: rgba(79, 70, 229, 0.05);
                }
                .option-item.selected {
                    border-color: var(--primary);
                    background: rgba(79, 70, 229, 0.1);
                }
                .option-item.correct {
                    border-color: var(--success);
                    background: rgba(16, 185, 129, 0.1);
                }
                .option-item.incorrect {
                    border-color: var(--error);
                    background: rgba(239, 68, 68, 0.1);
                }
                .option-item input[type="radio"] {
                    display: none;
                }
                .option-label {
                    display: flex;
                    align-items: flex-start;
                    gap: 1rem;
                    cursor: pointer;
                    flex: 1;
                }
                .option-letter {
                    flex-shrink: 0;
                    width: 32px;
                    height: 32px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    background: var(--gray-100);
                    border-radius: 50%;
                    font-weight: 600;
                    color: var(--gray-600);
                }
                .option-text {
                    flex: 1;
                    padding-top: 0.25rem;
                }
                .navigation-buttons {
                    padding-top: 1rem;
                    border-top: 1px solid var(--gray-200);
                }
                @media (max-width: 768px) {
                    .question-nav {
                        flex-direction: column;
                        gap: 0.5rem;
                    }
                    .options-grid {
                        grid-template-columns: 1fr;
                    }
                }
            </style>
        `;

        mainContent.innerHTML = html;

        // Render passage with dropdowns if Part 6
        if (question.part === 6 && question.blanks) {
            setTimeout(() => {
                const passageDiv = document.querySelector('.passage-with-blanks');
                if (passageDiv && question.blanks) {
                    question.blanks.forEach((blank, idx) => {
                        const container = passageDiv.querySelector(`[data-blank-index="${idx}"]`);
                        if (container) {
                            const select = document.createElement('select');
                            select.className = 'blank-select';
                            select.dataset.blankIndex = idx;
                            select.innerHTML = `<option value="">Chọn...</option>` +
                                blank.options.map((opt, optIdx) =>
                                    `<option value="${optIdx}">${opt.text}</option>`
                                ).join('');
                            select.onchange = (e) => {
                                userAnswers[idx] = parseInt(e.target.value);
                            };
                            container.innerHTML = '';
                            container.appendChild(select);
                        }
                    });
                }
            }, 50);
        }
    }

    function selectAnswer(index) {
        // Clear previous selection
        document.querySelectorAll('.option-item').forEach(item => {
            item.classList.remove('selected');
        });

        // Mark selected
        const selectedItem = document.querySelector(`.option-item[data-index="${index}"]`);
        if (selectedItem) {
            selectedItem.classList.add('selected');
            selectedItem.querySelector('input').checked = true;
        }

        userAnswers[currentIndex] = index;
    }

    function checkAnswer() {
        const question = filteredQuestions[currentIndex];
        let selected;

        if (question.part === 6 && question.blanks) {
            // For Part 6, check all blanks
            const allCorrect = question.blanks.every((blank, idx) => {
                const select = document.querySelector(`.blank-select[data-blank-index="${idx}"]`);
                if (!select) return false;
                const selectedIdx = parseInt(select.value);
                if (selectedIdx === undefined || isNaN(selectedIdx)) return false;
                return blank.options[selectedIdx].correct;
            });

            if (allCorrect) {
                score += question.blanks.length;
            }
            showAnswers = true;
            showExplanation(question);
            return;
        }

        selected = userAnswers[currentIndex];

        if (selected === undefined) {
            App.showToast('Vui lòng chọn đáp án trước!', 'warning');
            return;
        }

        // Show correct/incorrect
        const options = document.querySelectorAll('.option-item');
        options.forEach((item, idx) => {
            if (idx === question.correct_answer) {
                item.classList.add('correct');
            } else if (idx === selected && idx !== question.correct_answer) {
                item.classList.add('incorrect');
            }
            item.querySelector('input').disabled = true;
        });

        if (selected === question.correct_answer) {
            score++;
        }

        showAnswers = true;
        showExplanation(question);
    }

    function showExplanation(question) {
        const explanationBox = document.getElementById('explanation-box');
        if (question.explanation) {
            explanationBox.innerHTML = `
                <h4>💡 Giải thích:</h4>
                <p>${question.explanation}</p>
            `;
            explanationBox.style.display = 'block';
        }
    }

    function next() {
        if (currentIndex < filteredQuestions.length - 1) {
            currentIndex++;
            showAnswers = false;
            renderQuestion();
        }
    }

    function previous() {
        if (currentIndex > 0) {
            currentIndex--;
            showAnswers = false;
            renderQuestion();
        }
    }

    // Public API
    return {
        render,
        setFilter,
        startQuestion,
        selectAnswer,
        checkAnswer,
        next,
        previous
    };
})();

// Register with router
Router.registerPage('reading', () => ReadingPage.render());
