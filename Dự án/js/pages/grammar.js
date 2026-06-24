/**
 * Grammar Page
 * Học ngữ pháp với bài tập
 */

const GrammarPage = (function() {
    let grammarData = null;
    let currentLessonId = null;
    let quizQuestions = [];
    let quizIndex = 0;
    let quizScore = 0;

    async function render() {
        const mainContent = document.getElementById('mainContent');
        mainContent.innerHTML = '';

        try {
            const response = await fetch('js/data/grammar.json');
            grammarData = await response.json();
        } catch (error) {
            console.error('Failed to load grammar data:', error);
            mainContent.innerHTML = `
                <div class="empty-state">
                    <div class="empty-state-icon">⚠️</div>
                    <h3 class="empty-state-title">Không thể tải dữ liệu ngữ pháp</h3>
                </div>
            `;
            return;
        }

        const completedLessons = Storage.get().grammar.completedLessons;

        const html = `
            <div class="grammar-page">
                <div class="page-header">
                    <h1>Ngữ Pháp TOEIC</h1>
                    <p>Học ${grammarData.lessons.length} chủ đề ngữ pháp quan trọng</p>
                </div>

                <div class="progress-info card mb-lg">
                    <div class="flex items-center justify-between">
                        <div>
                            <span class="badge badge-primary">Tiến độ</span>
                            <span style="margin-left: 0.5rem; font-weight: 600;">
                                ${completedLessons.length}/${grammarData.lessons.length} bài đã hoàn thành
                            </span>
                        </div>
                        <div class="progress" style="width: 200px; height: 8px;">
                            <div class="progress-bar" style="width: ${(completedLessons.length / grammarData.lessons.length) * 100}%"></div>
                        </div>
                    </div>
                </div>

                <div class="lessons-grid">
                    ${grammarData.lessons.map(lesson => `
                        <div class="lesson-card card ${completedLessons.includes(lesson.lesson_id) ? 'completed' : ''}">
                            <div class="lesson-header">
                                <div>
                                    <h3>${lesson.title_vi}</h3>
                                    <p class="lesson-category">${lesson.category} • ${lesson.duration_minutes} phút</p>
                                </div>
                                <span class="badge ${lesson.difficulty === 'beginner' ? 'badge-success' : lesson.difficulty === 'intermediate' ? 'badge-warning' : 'badge-error'}">
                                    ${lesson.difficulty === 'beginner' ? 'Dễ' : lesson.difficulty === 'intermediate' ? 'Trung bình' : 'Khó'}
                                </span>
                            </div>
                            <div class="lesson-body">
                                <p>${lesson.explanation.substring(0, 100)}...</p>
                                <div class="lesson-meta">
                                    <span>📚 ${lesson.quiz.length} câu quiz</span>
                                    <span>📈 ${lesson.toeic_relevance === 'very_high' ? 'Rất quan trọng' : lesson.toeic_relevance === 'high' ? 'Quan trọng' : 'Bình thường'}</span>
                                </div>
                            </div>
                            <div class="lesson-actions">
                                <button class="btn ${completedLessons.includes(lesson.lesson_id) ? 'btn-success' : 'btn-primary'}"
                                        onclick="GrammarPage.startLesson('${lesson.lesson_id}')">
                                    ${completedLessons.includes(lesson.lesson_id) ? '✓ Đã học' : 'Học ngay'}
                                </button>
                                ${completedLessons.includes(lesson.lesson_id) ? `
                                    <button class="btn btn-outline" onclick="GrammarPage.startQuiz('${lesson.lesson_id}')">
                                        Làm quiz lại
                                    </button>
                                ` : ''}
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>

            <style>
                .grammar-page {
                    animation: fadeIn 0.3s ease;
                }
                .page-header {
                    text-align: center;
                    margin-bottom: 1.5rem;
                }
                .progress-info {
                    padding: 1rem 1.5rem;
                }
                .lessons-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
                    gap: 1.5rem;
                }
                .lesson-card {
                    display: flex;
                    flex-direction: column;
                }
                .lesson-card.completed {
                    border: 2px solid var(--success);
                }
                .lesson-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: flex-start;
                    margin-bottom: 1rem;
                    padding-bottom: 1rem;
                    border-bottom: 1px solid var(--gray-200);
                }
                .lesson-header h3 {
                    margin: 0 0 0.25rem 0;
                    font-size: 1.125rem;
                }
                .lesson-category {
                    font-size: 0.875rem;
                    color: var(--gray-500);
                    margin: 0;
                }
                .lesson-body {
                    flex: 1;
                    margin-bottom: 1rem;
                }
                .lesson-body p {
                    color: var(--gray-600);
                    font-size: 0.875rem;
                    line-height: 1.6;
                    margin-bottom: 1rem;
                }
                .lesson-meta {
                    display: flex;
                    gap: 1rem;
                    font-size: 0.875rem;
                    color: var(--gray-500);
                }
                .lesson-actions {
                    display: flex;
                    gap: 0.5rem;
                }
                @media (max-width: 768px) {
                    .lessons-grid {
                        grid-template-columns: 1fr;
                    }
                }
            </style>
        `;

        mainContent.innerHTML = html;
        document.title = 'Ngữ Pháp - TOEIC Prep';
    }

    function startLesson(lessonId) {
        const lesson = grammarData.lessons.find(l => l.lesson_id === lessonId);
        if (!lesson) return;

        currentLessonId = lessonId;
        const mainContent = document.getElementById('mainContent');

        const html = `
            <div class="lesson-view">
                <div class="lesson-nav mb-md">
                    <button class="btn btn-secondary btn-sm" onclick="GrammarPage.render()">
                        ← Quay lại
                    </button>
                </div>

                <div class="card">
                    <div class="lesson-header-section">
                        <h1>${lesson.title_vi}</h1>
                        <p class="lesson-subtitle">${lesson.title}</p>
                    </div>

                    <div class="lesson-content">
                        <section class="content-section">
                            <h2>📖 Giải thích</h2>
                            <p>${lesson.explanation}</p>
                            <div class="structure-box">
                                <strong>Cấu trúc:</strong> ${lesson.structure}
                            </div>
                            ${lesson.time_markers ? `
                                <div class="markers-box">
                                    <strong>Dấu hiệu nhận biết:</strong> ${lesson.time_markers.map(m => `<span class="marker-tag">${m}</span>`).join(' ')}
                                </div>
                            ` : ''}
                        </section>

                        ${lesson.rules ? `
                            <section class="content-section">
                                <h2>📝 Quy tắc</h2>
                                <ul class="rules-list">
                                    ${lesson.rules.map(rule => `<li>${rule}</li>`).join('')}
                                </ul>
                            </section>
                        ` : ''}

                        <section class="content-section">
                            <h2>💡 Ví dụ</h2>
                            <div class="examples-grid">
                                ${lesson.examples.map(ex => `
                                    <div class="example-card">
                                        <p class="example-en">${ex.en}</p>
                                        <p class="example-vi">${ex.vi}</p>
                                    </div>
                                `).join('')}
                            </div>
                        </section>

                        ${lesson.common_mistakes ? `
                            <section class="content-section">
                                <h2>⚠️ Lỗi thường gặp</h2>
                                <div class="mistakes-list">
                                    ${lesson.common_mistakes.map(mistake => `
                                        <div class="mistake-item">
                                            <div class="mistake-wrong">
                                                <span class="label">Sai:</span> ${mistake.mistake}
                                            </div>
                                            <div class="mistake-correct">
                                                <span class="label">Đúng:</span> ${mistake.correct}
                                            </div>
                                            <div class="mistake-explanation">
                                                <small>${mistake.explanation}</small>
                                            </div>
                                        </div>
                                    `).join('')}
                                </div>
                            </section>
                        ` : ''}

                        <section class="content-section">
                            <h2>✅ Làm bài tập</h2>
                            <button class="btn btn-primary btn-lg" onclick="GrammarPage.startQuiz('${lessonId}')">
                                Bắt đầu Quiz (${lesson.quiz.length} câu)
                            </button>
                        </section>
                    </div>
                </div>
            </div>

            <style>
                .lesson-view {
                    animation: fadeIn 0.3s ease;
                }
                .lesson-nav {
                    margin-bottom: 1rem;
                }
                .lesson-header-section {
                    text-align: center;
                    margin-bottom: 2rem;
                    padding-bottom: 1.5rem;
                    border-bottom: 1px solid var(--gray-200);
                }
                .lesson-header-section h1 {
                    margin-bottom: 0.5rem;
                }
                .lesson-subtitle {
                    color: var(--gray-500);
                    margin: 0;
                }
                .lesson-content {
                    max-width: 800px;
                    margin: 0 auto;
                }
                .content-section {
                    margin-bottom: 2rem;
                }
                .content-section h2 {
                    font-size: 1.25rem;
                    margin-bottom: 1rem;
                    padding-bottom: 0.5rem;
                    border-bottom: 2px solid var(--primary);
                }
                .structure-box {
                    background: var(--gray-50);
                    padding: 1rem;
                    border-radius: var(--radius-md);
                    margin: 1rem 0;
                    font-family: monospace;
                    font-size: 1.1rem;
                }
                .markers-box {
                    margin-top: 1rem;
                }
                .marker-tag {
                    display: inline-block;
                    padding: 0.25rem 0.75rem;
                    background: var(--gray-100);
                    border-radius: var(--radius-full);
                    font-size: 0.875rem;
                    margin: 0.25rem;
                }
                .examples-grid {
                    display: grid;
                    gap: 1rem;
                }
                .example-card {
                    padding: 1rem;
                    background: var(--gray-50);
                    border-radius: var(--radius-md);
                    border-left: 3px solid var(--primary);
                }
                .example-en {
                    font-weight: 500;
                    margin-bottom: 0.25rem;
                }
                .example-vi {
                    color: var(--gray-600);
                    font-size: 0.875rem;
                }
                .rules-list {
                    padding-left: 1.5rem;
                }
                .rules-list li {
                    margin-bottom: 0.5rem;
                    color: var(--gray-700);
                }
                .mistakes-list {
                    display: grid;
                    gap: 1rem;
                }
                .mistake-item {
                    padding: 1rem;
                    background: #fef2f2;
                    border-radius: var(--radius-md);
                    border-left: 3px solid var(--error);
                }
                .mistake-wrong {
                    color: var(--error);
                    margin-bottom: 0.25rem;
                }
                .mistake-correct {
                    color: var(--success);
                    margin-bottom: 0.25rem;
                }
                .mistake-explanation {
                    color: var(--gray-600);
                    font-size: 0.875rem;
                }
                .label {
                    font-weight: 600;
                }
            </style>
        `;

        mainContent.innerHTML = html;
        document.title = `${lesson.title_vi} - TOEIC Prep`;
    }

    function startQuiz(lessonId) {
        const lesson = grammarData.lessons.find(l => l.lesson_id === lessonId);
        if (!lesson) return;

        quizQuestions = [...lesson.quiz];
        quizIndex = 0;
        quizScore = 0;

        const mainContent = document.getElementById('mainContent');

        const html = `
            <div class="grammar-quiz">
                <div class="quiz-header card mb-lg">
                    <div class="quiz-info">
                        <span>${lesson.title_vi}</span>
                        <span>Câu ${quizIndex + 1} / ${quizQuestions.length}</span>
                    </div>
                    <div class="progress">
                        <div class="progress-bar" style="width: ${((quizIndex) / quizQuestions.length) * 100}%"></div>
                    </div>
                </div>

                <div id="quiz-container"></div>

                <div class="quiz-actions mt-lg" style="text-align: center;">
                    <button class="btn btn-secondary" onclick="GrammarPage.render()">
                        Thoát Quiz
                    </button>
                </div>
            </div>

            <style>
                .grammar-quiz {
                    max-width: 700px;
                    margin: 0 auto;
                    animation: fadeIn 0.3s ease;
                }
                .quiz-header {
                    padding: 1rem 1.5rem;
                }
                .quiz-info {
                    display: flex;
                    justify-content: space-between;
                    margin-bottom: 1rem;
                    font-weight: 600;
                }
                .question-card {
                    padding: 1.5rem;
                }
                .question-text {
                    font-size: 1.125rem;
                    margin-bottom: 1.5rem;
                }
                .options-grid {
                    display: flex;
                    flex-direction: column;
                    gap: 0.75rem;
                }
                .option-btn {
                    padding: 1rem;
                    text-align: left;
                    border: 2px solid var(--gray-200);
                    border-radius: var(--radius-md);
                    background: white;
                    cursor: pointer;
                    transition: all 0.2s ease;
                }
                .option-btn:hover:not(:disabled) {
                    border-color: var(--primary);
                    background: rgba(79, 70, 229, 0.05);
                }
                .option-btn.selected {
                    border-color: var(--primary);
                    background: rgba(79, 70, 229, 0.1);
                }
                .option-btn:disabled {
                    cursor: not-allowed;
                }
            </style>
        `;

        mainContent.innerHTML = html;
        renderQuestion();
    }

    function renderQuestion() {
        if (quizIndex >= quizQuestions.length) {
            showQuizResult();
            return;
        }

        const question = quizQuestions[quizIndex];
        const container = document.getElementById('quiz-container');

        container.innerHTML = `
            <div class="card question-card">
                <div class="question-text">${question.question}</div>
                <div class="options-grid">
                    ${question.options.map((option, idx) => `
                        <button class="option-btn" data-index="${idx}" onclick="GrammarPage.selectAnswer(${idx})">
                            ${String.fromCharCode(65 + idx)}. ${option}
                        </button>
                    `).join('')}
                </div>
                <div id="explanation" class="quiz-explanation" style="display: none; margin-top: 1rem; padding: 1rem; background: rgba(79, 70, 229, 0.05); border-radius: 0.5rem;">
                </div>
            </div>
        `;

        // Update progress
        const progressBar = document.querySelector('.progress-bar');
        if (progressBar) {
            progressBar.style.width = `${(quizIndex / quizQuestions.length) * 100}%`;
        }

        // Update counter
        const info = document.querySelector('.quiz-info');
        if (info) {
            info.innerHTML = `
                <span>${grammarData.lessons.find(l => l.lesson_id === currentLessonId).title_vi}</span>
                <span>Câu ${quizIndex + 1} / ${quizQuestions.length}</span>
            `;
        }
    }

    function selectAnswer(selectedIndex) {
        const question = quizQuestions[quizIndex];
        const isCorrect = selectedIndex === question.correct;

        // Disable buttons and show results
        document.querySelectorAll('.option-btn').forEach(btn => {
            btn.disabled = true;
            const idx = parseInt(btn.dataset.index);
            if (idx === question.correct) {
                btn.classList.add('selected');
                btn.style.borderColor = 'var(--success)';
                btn.style.background = 'rgba(16, 185, 129, 0.1)';
            } else if (idx === selectedIndex) {
                btn.style.borderColor = 'var(--error)';
                btn.style.background = 'rgba(239, 68, 68, 0.1)';
            }
        });

        // Show explanation
        const explanationDiv = document.getElementById('explanation');
        explanationDiv.innerHTML = `
            <strong>Giải thích:</strong> ${question.explanation}
        `;
        explanationDiv.style.display = 'block';

        if (isCorrect) {
            quizScore++;
        }

        // Next button after delay
        setTimeout(() => {
            const nextBtn = document.createElement('button');
            nextBtn.className = 'btn btn-primary';
            nextBtn.style.marginTop = '1rem';
            nextBtn.textContent = quizIndex === quizQuestions.length - 1 ? 'Hoàn thành' : 'Tiếp tục';
            nextBtn.onclick = () => {
                quizIndex++;
                renderQuestion();
            };
            document.querySelector('.question-card').appendChild(nextBtn);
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
                    ${passed ? 'Đạt yêu cầu!' : 'Cần ôn tập thêm'}
                </h3>
                <p style="font-size: 2rem; font-weight: 700; color: var(--primary); margin-bottom: 0.5rem;">
                    ${percentage}% (${quizScore}/${total})
                </p>
                <p style="color: var(--gray-600); margin-bottom: 1.5rem;">
                    ${passed ? 'Bạn đã sẵn sàng chuyển sang bài tiếp theo!' : 'Hãy xem lại bài học và thử lại.'}
                </p>
                <div style="display: flex; gap: 1rem; justify-content: center;">
                    <button class="btn btn-primary" onclick="GrammarPage.startQuiz('${currentLessonId}')">
                        Làm lại
                    </button>
                    <button class="btn btn-secondary" onclick="GrammarPage.render()">
                        Quay lại danh sách
                    </button>
                </div>
            </div>
        `;

        // Mark lesson as completed if passed
        if (passed) {
            const data = Storage.get();
            if (!data.grammar.completedLessons.includes(currentLessonId)) {
                data.grammar.completedLessons.push(currentLessonId);
                Storage.save(data);
                App.showToast('✅ Đã hoàn thành bài học!', 'success');
            }
        }

        // Record quiz score
        App.recordQuizResult('grammar', quizScore, total);
    }

    // Public API
    return {
        render,
        startLesson,
        startQuiz,
        selectAnswer
    };
})();

// Register with router
Router.registerPage('grammar', () => GrammarPage.render());
