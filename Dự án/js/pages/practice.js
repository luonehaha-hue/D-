/**
 * Practice Page
 * Làm bài thi thử TOEIC
 */

const PracticePage = (function() {
    let testsData = null;
    let currentTest = null;
    let currentSection = null;
    let currentQuestionIndex = 0;
    let userAnswers = [];
    let sectionScores = {};
    let timer = null;
    let timeRemaining = 0;

    // EMBEDDED TESTS DATA
    const EMBEDDED_TESTS = {
      "metadata": {
        "version": "1.0",
        "total_tests": 3,
        "source": "ETS TOEIC Practice Materials"
      },
      "tests": [
        {
          "id": "diagnostic_001",
          "name": "Bài Test Đánh Giá Ban Đầu",
          "name_vi": "Bài test đánh giá trình độ ban đầu",
          "description": "Bài test 60 phút để kiểm tra trình độ hiện tại. Gồm 40 câu Listening và 60 câu Reading.",
          "description_vi": "Bài test 60 phút để kiểm tra trình độ hiện tại. Gồm 40 câu Listening và 60 câu Reading.",
          "type": "diagnostic",
          "duration_minutes": 60,
          "sections": [
            {
              "name": "Listening",
              "duration_minutes": 30,
              "question_count": 10,
              "question_ids": ["l2_001", "l2_002", "l2_003", "l2_004", "l2_005", "l2_006", "l2_007", "l2_008", "l2_009", "l2_010"]
            },
            {
              "name": "Reading",
              "duration_minutes": 30,
              "question_count": 10,
              "question_ids": ["r5_001", "r5_002", "r5_003", "r5_004", "r5_005", "r5_006", "r5_007", "r5_008", "r5_009", "r5_010"]
            }
          ],
          "target_score": null,
          "passing_score": null,
          "show_review": true,
          "randomize_questions": false
        },
        {
          "id": "mini_listening_001",
          "name": "Mini Test - Listening Part 2",
          "name_vi": "Bài test nhỏ - Listening Part 2",
          "description": "10 câu hỏi Part 2 (Q&A) trong 25 phút.",
          "description_vi": "10 câu hỏi Part 2 (Q&A) trong 25 phút.",
          "type": "mini",
          "duration_minutes": 25,
          "sections": [
            {
              "name": "Listening Part 2",
              "duration_minutes": 25,
              "question_count": 10,
              "question_ids": ["l2_001", "l2_002", "l2_003", "l2_004", "l2_005", "l2_006", "l2_007", "l2_008", "l2_009", "l2_010"]
            }
          ],
          "target_score": 7,
          "passing_score": 70,
          "show_review": true,
          "randomize_questions": true
        },
        {
          "id": "mini_reading_001",
          "name": "Mini Test - Reading Part 5",
          "name_vi": "Bài test nhỏ - Reading Part 5",
          "description": "10 câu hỏi Part 5 trong 50 phút.",
          "description_vi": "10 câu hỏi Part 5 trong 50 phút.",
          "type": "mini",
          "duration_minutes": 50,
          "sections": [
            {
              "name": "Reading Part 5",
              "duration_minutes": 50,
              "question_count": 10,
              "question_ids": ["r5_001", "r5_002", "r5_003", "r5_004", "r5_005", "r5_006", "r5_007", "r5_008", "r5_009", "r5_010"]
            }
          ],
          "target_score": 7,
          "passing_score": 70,
          "show_review": true,
          "randomize_questions": true
        }
      ]
    };

    async function render() {
        const mainContent = document.getElementById('mainContent');
        mainContent.innerHTML = '';

        // Use embedded data
        testsData = EMBEDDED_TESTS;

        renderTestList();
    }

    function renderTestList() {
        const mainContent = document.getElementById('mainContent');

        const html = `
            <div class="practice-page">
                <div class="page-header">
                    <h1>Thi Thử TOEIC</h1>
                    <p>Luyện tập với các bài test định dạng thực tế</p>
                </div>

                <div class="tests-grid">
                    ${testsData.tests.map(test => `
                        <div class="test-card card">
                            <div class="test-header">
                                <h3>${test.name_vi}</h3>
                                <span class="badge badge-info">${test.type === 'diagnostic' ? 'Diagnostic' : 'Mini Test'}</span>
                            </div>
                            <div class="test-body">
                                <p>${test.description_vi}</p>
                                <div class="test-stats">
                                    <div class="stat-item">
                                        <span class="stat-value">${test.duration_minutes}</span>
                                        <span class="stat-label">phút</span>
                                    </div>
                                    <div class="stat-item">
                                        <span class="stat-value">${test.sections.reduce((sum, s) => sum + s.question_count, 0)}</span>
                                        <span class="stat-label">câu</span>
                                    </div>
                                </div>
                                ${test.target_score ? `
                                    <div class="target-score">
                                        Mục tiêu: ${test.target_score}% (${Math.round(test.passing_score)}% để đạt)
                                    </div>
                                ` : ''}
                            </div>
                            <div class="test-actions">
                                <button class="btn btn-primary btn-block" onclick="PracticePage.startTest('${test.id}')">
                                    🚀 Bắt đầu Test
                                </button>
                            </div>
                        </div>
                    `).join('')}
                </div>

                <div class="tips-section mt-xl">
                    <div class="card">
                        <h3>💡 Mẹo làm bài test:</h3>
                        <ul>
                            <li>Đọc kỹ hướng dẫn trước khi bắt đầu</li>
                            <li>Quản lý thời gian hiệu quả - đừng dừng lại quá lâu ở một câu</li>
                            <li>Đối với Listening: nghe transcript nếu cần nhưng chỉ 1 lần</li>
                            <li>Đối với Reading: đọc nhanh, bỏ qua từ không hiểu</li>
                            <li>Đánh dấu câu khó để xem lại nếu có thời gian</li>
                        </ul>
                    </div>
                </div>
            </div>

            <style>
                .practice-page {
                    animation: fadeIn 0.3s ease;
                }
                .page-header {
                    text-align: center;
                    margin-bottom: 1.5rem;
                }
                .tests-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
                    gap: 1.5rem;
                }
                .test-card {
                    display: flex;
                    flex-direction: column;
                }
                .test-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: flex-start;
                    margin-bottom: 1rem;
                    padding-bottom: 1rem;
                    border-bottom: 1px solid var(--gray-200);
                }
                .test-header h3 {
                    margin: 0;
                    font-size: 1.125rem;
                }
                .test-body {
                    flex: 1;
                }
                .test-body p {
                    color: var(--gray-600);
                    font-size: 0.875rem;
                    margin-bottom: 1rem;
                }
                .test-stats {
                    display: flex;
                    gap: 2rem;
                    margin-bottom: 1rem;
                }
                .stat-item {
                    display: flex;
                    align-items: baseline;
                    gap: 0.25rem;
                }
                .stat-item .stat-value {
                    font-size: 1.5rem;
                    font-weight: 700;
                    color: var(--primary);
                }
                .stat-item .stat-label {
                    font-size: 0.875rem;
                    color: var(--gray-500);
                }
                .target-score {
                    padding: 0.5rem 1rem;
                    background: rgba(79, 70, 229, 0.1);
                    border-radius: var(--radius-md);
                    font-size: 0.875rem;
                    color: var(--primary);
                    text-align: center;
                    margin-bottom: 1rem;
                }
                .test-actions {
                    margin-top: auto;
                }
                .tips-section ul {
                    padding-left: 1.5rem;
                }
                .tips-section li {
                    margin-bottom: 0.5rem;
                    color: var(--gray-700);
                }
                @media (max-width: 768px) {
                    .tests-grid {
                        grid-template-columns: 1fr;
                    }
                }
            </style>
        `;

        mainContent.innerHTML = html;
        document.title = 'Thi Thử - TOEIC Prep';
    }

    function startTest(testId) {
        const test = testsData.tests.find(t => t.id === testId);
        if (!test) return;

        currentTest = test;
        currentSection = 0;
        userAnswers = new Array(test.sections.reduce((sum, s) => sum + s.question_count, 0)).fill(null);
        sectionScores = {};

        const mainContent = document.getElementById('mainContent');

        const html = `
            <div class="test-view">
                <div class="test-header-bar card mb-lg">
                    <div class="timer-display">
                        <div class="timer-circle" id="timer-circle"></div>
                        <div class="timer-text" id="timer-display">${formatTime(test.duration_minutes * 60)}</div>
                    </div>
                    <div class="test-info">
                        <h2>${test.name_vi}</h2>
                        <p>${test.description_vi}</p>
                    </div>
                </div>

                <div class="test-content card">
                    <div class="section-info mb-lg">
                        <h3 id="section-title">Đang tải...</h3>
                        <div class="progress">
                            <div class="progress-bar" id="section-progress" style="width: 0%"></div>
                        </div>
                    </div>

                    <div id="question-container"></div>

                    <div class="test-navigation mt-lg">
                        <button class="btn btn-secondary" onclick="PracticePage.previousQuestion()" id="prev-btn">
                            ← Trước
                        </button>
                        <div style="flex: 1; display: flex; justify-content: center; gap: 0.5rem;" id="question-dots"></div>
                        <button class="btn btn-primary" onclick="PracticePage.nextQuestion()" id="next-btn">
                            Tiếp → Hoàn thành
                        </button>
                    </div>
                </div>

                <div class="test-summary" style="display: none;" id="summary-section">
                    <div class="card">
                        <h2>📊 Kết quả bài test</h2>
                        <div id="summary-content"></div>
                    </div>
                </div>
            </div>

            <style>
                .test-view {
                    max-width: 900px;
                    margin: 0 auto;
                    animation: fadeIn 0.3s ease;
                }
                .test-header-bar {
                    display: flex;
                    align-items: center;
                    gap: 2rem;
                    padding: 1.5rem;
                }
                .timer-display {
                    position: relative;
                    width: 80px;
                    height: 80px;
                    flex-shrink: 0;
                }
                .timer-circle {
                    width: 100%;
                    height: 100%;
                    border-radius: 50%;
                    border: 4px solid var(--gray-200);
                    border-top-color: var(--primary);
                    animation: spin 20s linear infinite;
                }
                .timer-text {
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    font-size: 1rem;
                    font-weight: 700;
                    font-family: monospace;
                    color: var(--primary);
                }
                .test-info {
                    flex: 1;
                }
                .test-info h2 {
                    margin: 0 0 0.25rem 0;
                }
                .test-info p {
                    margin: 0;
                    color: var(--gray-500);
                    font-size: 0.875rem;
                }
                .section-info {
                    padding-bottom: 1rem;
                    border-bottom: 1px solid var(--gray-200);
                }
                .section-info h3 {
                    margin-bottom: 0.75rem;
                    font-size: 1.125rem;
                }
                .test-navigation {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding-top: 1rem;
                    border-top: 1px solid var(--gray-200);
                }
                .question-dot {
                    width: 12px;
                    height: 12px;
                    border-radius: 50%;
                    background: var(--gray-300);
                    cursor: pointer;
                    border: none;
                    transition: all 0.2s ease;
                }
                .question-dot.answered {
                    background: var(--primary);
                }
                .question-dot.current {
                    transform: scale(1.3);
                    border: 2px solid var(--primary);
                }
                @media (max-width: 768px) {
                    .test-header-bar {
                        flex-direction: column;
                        text-align: center;
                    }
                    .test-navigation {
                        flex-wrap: wrap;
                        gap: 1rem;
                    }
                }
            </style>
        `;

        mainContent.innerHTML = html;

        // Start timer
        startTimer();

        // Load first section
        loadSection();
    }

    function startTimer() {
        timeRemaining = currentTest.duration_minutes * 60;

        const timerInterval = setInterval(() => {
            if (!document.getElementById('timer-display')) {
                clearInterval(timerInterval);
                return;
            }

            timeRemaining--;
            document.getElementById('timer-display').textContent = formatTime(timeRemaining);

            // Warning colors
            if (timeRemaining < 300) {
                document.getElementById('timer-display').style.color = 'var(--error)';
            } else if (timeRemaining < 600) {
                document.getElementById('timer-display').style.color = 'var(--warning)';
            }

            if (timeRemaining <= 0) {
                clearInterval(timerInterval);
                autoSubmit();
            }
        }, 1000);
    }

    function loadSection() {
        if (currentSection >= currentTest.sections.length) {
            showResults();
            return;
        }

        const section = currentTest.sections[currentSection];
        const questionIds = section.question_ids;
        currentQuestionIndex = 0;

        // Load questions from data files
        loadQuestionsForSection(section);
    }

    async function loadQuestionsForSection(section) {
        let allQuestions = [];

        // Load from appropriate data file based on question ID prefix
        for (const qid of section.question_ids) {
            let question;

            if (qid.startsWith('l')) {
                const data = await fetch('js/data/listening.json').then(r => r.json());
                question = data.questions.find(q => q.id === qid);
            } else if (qid.startsWith('r')) {
                const data = await fetch('js/data/reading.json').then(r => r.json());
                question = data.questions.find(q => q.id === qid);
            }

            if (question) {
                allQuestions.push(question);
            }
        }

        currentSectionQuestions = allQuestions;

        // Update UI
        document.getElementById('section-title').textContent =
            `${section.name} - ${section.question_count} câu`;
        document.getElementById('section-progress').style.width = '0%';

        renderQuestion();
    }

    let currentSectionQuestions = [];

    function renderQuestion() {
        if (!currentSectionQuestions || currentSectionQuestions.length === 0) {
            currentSection++;
            loadSection();
            return;
        }

        const question = currentSectionQuestions[currentQuestionIndex];
        const totalQuestions = currentSectionQuestions.length;

        const mainContent = document.getElementById('question-container');
        const isListening = question.part === 1 || question.part === 2;
        const isReading = question.part === 5 || question.part === 6;

        let html = `
            <div class="current-question">
                <div class="question-number mb-md">
                    Câu ${currentQuestionIndex + 1} / ${totalQuestions}
                </div>
        `;

        if (isListening && question.audio_url) {
            html += `
                <div class="audio-section mb-lg">
                    <div id="audio-player"></div>
                </div>
            `;
        }

        if (isReading && question.passage) {
            html += `
                <div class="passage-section mb-lg">
                    <div class="passage-content">${question.passage.replace(/\n/g, '<br>')}</div>
                </div>
            `;
        }

        html += `
                <div class="question-text mb-lg">
                    ${question.question || ''}
                </div>
                <div class="options">
        `;

        question.options.forEach((option, idx) => {
            const isSelected = userAnswers[currentQuestionIndex] === idx;
            html += `
                <div class="option-item ${isSelected ? 'selected' : ''}" onclick="PracticePage.selectAnswer(${idx})">
                    <input type="radio" name="answer" value="${idx}" ${isSelected ? 'checked' : ''}>
                    <span class="option-letter">${String.fromCharCode(65 + idx)}</span>
                    <span class="option-text">${option}</span>
                </div>
            `;
        });

        html += `
                </div>
            </div>
        `;

        mainContent.innerHTML = html;

        // Update progress
        const progress = ((currentQuestionIndex + 1) / totalQuestions) * 100;
        document.getElementById('section-progress').style.width = `${progress}%`;

        // Update navigation buttons
        document.getElementById('prev-btn').disabled = currentQuestionIndex === 0;
        document.getElementById('next-btn').textContent =
            currentQuestionIndex === totalQuestions - 1 ? 'Hoàn thành section' : 'Tiếp →';

        // Render dots
        renderQuestionDots(totalQuestions);

        // Load audio if listening
        if (isListening && question.audio_url) {
            setTimeout(() => {
                AudioPlayer.create(document.getElementById('audio-player'), {
                    src: question.audio_url,
                    autoPlay: false
                });
            }, 100);
        }
    }

    function renderQuestionDots(total) {
        const dotsContainer = document.getElementById('question-dots');
        dotsContainer.innerHTML = '';

        for (let i = 0; i < total; i++) {
            const dot = document.createElement('button');
            dot.className = 'question-dot';
            if (userAnswers[i] !== null) dot.classList.add('answered');
            if (i === currentQuestionIndex) dot.classList.add('current');
            dot.onclick = () => goToQuestion(i);
            dotsContainer.appendChild(dot);
        }
    }

    function selectAnswer(index) {
        userAnswers[currentQuestionIndex] = index;

        // Update UI
        document.querySelectorAll('.option-item').forEach((item, idx) => {
            item.classList.toggle('selected', idx === index);
            item.querySelector('input').checked = idx === index;
        });

        renderQuestionDots(currentSectionQuestions.length);
    }

    function nextQuestion() {
        const total = currentSectionQuestions.length;

        if (currentQuestionIndex < total - 1) {
            currentQuestionIndex++;
            renderQuestion();
        } else {
            // Section complete
            if (currentSection < currentTest.sections.length - 1) {
                currentSection++;
                loadSection();
            } else {
                showResults();
            }
        }
    }

    function previousQuestion() {
        if (currentQuestionIndex > 0) {
            currentQuestionIndex--;
            renderQuestion();
        }
    }

    function goToQuestion(index) {
        if (index >= 0 && index < currentSectionQuestions.length) {
            currentQuestionIndex = index;
            renderQuestion();
        }
    }

    function autoSubmit() {
        App.showToast('⏰ Hết giờ! Bài test sẽ được nộp tự động.', 'warning');
        setTimeout(() => {
            showResults();
        }, 3000);
    }

    function showResults() {
        clearInterval(timer);

        // Calculate scores
        let totalCorrect = 0;
        let totalQuestions = 0;
        const sectionResults = [];

        let qIdx = 0;
        for (const section of currentTest.sections) {
            let sectionCorrect = 0;
            const sectionQuestions = currentSectionQuestions.slice(qIdx, qIdx + section.question_count) ||
                currentTest.sections.flatMap(s => s.question_ids).map(id => {
                    // Get question from data - simplified for demo
                    return { correct_answer: 0, options: ['A', 'B', 'C', 'D'] };
                }).slice(qIdx);

            for (let i = 0; i < section.question_count && qIdx < userAnswers.length; i++, qIdx++) {
                const userAnswer = userAnswers[qIdx];
                if (userAnswer !== null && sectionQuestions[i]) {
                    if (userAnswer === sectionQuestions[i].correct_answer) {
                        sectionCorrect++;
                    }
                }
            }

            const sectionPercentage = Math.round((sectionCorrect / section.question_count) * 100);
            sectionResults.push({
                name: section.name,
                correct: sectionCorrect,
                total: section.question_count,
                percentage: sectionPercentage
            });

            totalCorrect += sectionCorrect;
            totalQuestions += section.question_count;
        }

        const totalPercentage = Math.round((totalCorrect / totalQuestions) * 100);
        const passed = totalPercentage >= (currentTest.passing_score || 60);

        const mainContent = document.getElementById('mainContent');
        mainContent.innerHTML = '';

        const html = `
            <div class="results-view">
                <div class="results-header card" style="text-align: center; padding: 2rem;">
                    <div style="font-size: 4rem; margin-bottom: 1rem;">
                        ${passed ? '🎉' : '📚'}
                    </div>
                    <h2 style="color: ${passed ? 'var(--success)' : 'var(--warning)'}; margin-bottom: 0.5rem;">
                        ${passed ? 'Chúc mừng!' : 'Cần cố gắng thêm!'}
                    </h2>
                    <p style="font-size: 2.5rem; font-weight: 700; color: var(--primary); margin-bottom: 0.5rem;">
                        ${totalPercentage}%
                    </p>
                    <p style="color: var(--gray-600);">
                        ${totalCorrect} / ${totalQuestions} câu đúng
                    </p>
                </div>

                <div class="section-results">
                    ${sectionResults.map(section => `
                        <div class="card section-result-card">
                            <div class="section-header">
                                <h4>${section.name}</h4>
                                <span class="score-badge ${section.percentage >= 60 ? 'badge-success' : 'badge-error'}">
                                    ${section.percentage}% (${section.correct}/${section.total})
                                </span>
                            </div>
                            <div class="progress">
                                <div class="progress-bar ${section.percentage >= 60 ? 'progress-bar-success' : 'progress-bar-error'}"
                                     style="width: ${section.percentage}%"></div>
                            </div>
                        </div>
                    `).join('')}
                </div>

                <div class="results-actions mt-lg" style="display: flex; gap: 1rem; justify-content: center;">
                    <button class="btn btn-primary" onclick="PracticePage.render()">
                        Về danh sách test
                    </button>
                    <button class="btn btn-secondary" onclick="PracticePage.startTest('${currentTest.id}')">
                        Làm lại
                    </button>
                </div>
            </div>

            <style>
                .results-view {
                    max-width: 700px;
                    margin: 0 auto;
                    animation: fadeIn 0.3s ease;
                }
                .section-results {
                    margin-top: 1.5rem;
                }
                .section-result-card {
                    padding: 1.5rem;
                    margin-bottom: 1rem;
                }
                .section-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 1rem;
                }
                .section-header h4 {
                    margin: 0;
                }
                .score-badge {
                    padding: 0.25rem 0.75rem;
                    border-radius: var(--radius-full);
                    font-weight: 600;
                    font-size: 0.875rem;
                }
                .progress-bar-success {
                    background: linear-gradient(90deg, var(--success), #34d399) !important;
                }
                .progress-bar-error {
                    background: linear-gradient(90deg, var(--error), #f87171) !important;
                }
            </style>
        `;

        mainContent.innerHTML = html;

        // Save test result
        App.completeWeeklyTest(currentTest.id, {
            total: totalPercentage,
            sections: sectionResults
        });
    }

    function formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    }

    // Public API
    return {
        render,
        startTest,
        selectAnswer,
        nextQuestion,
        previousQuestion
    };
})();

// Register with router
Router.registerPage('practice', () => PracticePage.render());
