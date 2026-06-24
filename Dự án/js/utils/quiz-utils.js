/**
 * Quiz Utilities
 * Xử lý logic quiz, grading, explanations
 */

const Quiz = (function() {
    let currentQuiz = null;
    let answers = [];
    let currentIndex = 0;
    let score = 0;
    let onComplete = null;
    let onAnswer = null;

    function start(container, quizData, options = {}) {
        const {
            shuffle = false,
            showAnswers = true,
            passingScore = 70,
            onQuizComplete
        } = options;

        onComplete = onQuizComplete;
        currentQuiz = quizData;
        currentIndex = 0;
        score = 0;
        answers = [];

        // Prepare questions
        let questions = [...quizData.questions];
        if (shuffle) {
            questions = shuffleArray(questions);
        }

        const wrapper = document.createElement('div');
        wrapper.className = 'quiz-wrapper';
        wrapper.style.maxWidth = '800px';
        wrapper.style.margin = '0 auto';

        // Question container
        const questionContainer = document.createElement('div');
        questionContainer.id = 'quiz-question-container';
        wrapper.appendChild(questionContainer);

        container.appendChild(wrapper);

        renderQuestion(questionContainer, questions[currentIndex], currentIndex, questions.length);

        return {
            element: wrapper,
            getScore: () => score,
            getAnswers: () => answers,
            getTotal: () => questions.length,
            next: () => {
                if (currentIndex < questions.length - 1) {
                    currentIndex++;
                    renderQuestion(questionContainer, questions[currentIndex], currentIndex, questions.length);
                } else {
                    finishQuiz(questions);
                }
            },
            previous: () => {
                if (currentIndex > 0) {
                    currentIndex--;
                    renderQuestion(questionContainer, questions[currentIndex], currentIndex, questions.length);
                }
            },
            goTo: (index) => {
                if (index >= 0 && index < questions.length) {
                    currentIndex = index;
                    renderQuestion(questionContainer, questions[currentIndex], currentIndex, questions.length);
                }
            }
        };
    }

    function renderQuestion(container, question, index, total) {
        container.innerHTML = '';

        const questionCard = document.createElement('div');
        questionCard.className = 'question-card card';
        questionCard.style.animation = 'fadeIn 0.3s ease';

        // Question header
        const header = document.createElement('div');
        header.style.display = 'flex';
        header.style.justifyContent = 'space-between';
        header.style.alignItems = 'center';
        header.style.marginBottom = '1.5rem';

        const questionNum = document.createElement('span');
        questionNum.style.fontWeight = '600';
        questionNum.style.color = 'var(--primary)';
        questionNum.textContent = `Câu ${index + 1}/${total}`;

        const difficulty = document.createElement('span');
        difficulty.className = 'badge';
        difficulty.className += ` badge-${question.difficulty === 'easy' ? 'success' : question.difficulty === 'hard' ? 'error' : 'warning'}`;
        difficulty.textContent = question.difficulty === 'easy' ? 'Dễ' : question.difficulty === 'hard' ? 'Khó' : 'Trung bình';
        header.appendChild(questionNum);
        header.appendChild(difficulty);

        questionCard.appendChild(header);

        // Question text
        const questionText = document.createElement('div');
        questionText.className = 'question-text';
        questionText.style.fontSize = '1.125rem';
        questionText.style.marginBottom = '1.5rem';
        questionText.style.color = 'var(--gray-800)';
        questionText.innerHTML = question.question;
        questionCard.appendChild(questionText);

        // If there's a passage/context
        if (question.passage) {
            const passage = document.createElement('div');
            passage.className = 'question-passage';
            passage.style.background = 'var(--gray-50)';
            passage.style.padding = '1rem';
            passage.style.borderRadius = '0.5rem';
            passage.style.marginBottom = '1.5rem';
            passage.style.fontSize = '0.875rem';
            passage.style.lineHeight = '1.6';
            passage.innerHTML = question.passage.replace(/\n/g, '<br>');
            questionCard.appendChild(passage);
        }

        // Options
        const optionsContainer = document.createElement('div');
        optionsContainer.className = 'question-options';
        optionsContainer.style.display = 'flex';
        optionsContainer.style.flexDirection = 'column';
        optionsContainer.style.gap = '0.75rem';

        const options = question.options || [];
        options.forEach((option, optIndex) => {
            const optionBtn = document.createElement('button');
            optionBtn.className = 'option-btn';
            optionBtn.style.display = 'flex';
            optionBtn.style.alignItems = 'flex-start';
            optionBtn.style.gap = '0.75rem';
            optionBtn.style.padding = '1rem';
            optionBtn.style.background = 'var(--white)';
            optionBtn.style.border = '2px solid var(--gray-200)';
            optionBtn.style.borderRadius = '0.5rem';
            optionBtn.style.cursor = 'pointer';
            optionBtn.style.transition = 'all 0.2s ease';
            optionBtn.style.textAlign = 'left';
            optionBtn.dataset.index = optIndex;

            const optionLabel = document.createElement('div');
            optionLabel.style.flexShrink = '0';
            optionLabel.style.width = '28px';
            optionLabel.style.height = '28px';
            optionLabel.style.display = 'flex';
            optionLabel.style.alignItems = 'center';
            optionLabel.style.justifyContent = 'center';
            optionLabel.style.background = 'var(--gray-100)';
            optionLabel.style.borderRadius = '50%';
            optionLabel.style.fontWeight = '600';
            optionLabel.style.fontSize = '0.875rem';
            optionLabel.textContent = String.fromCharCode(65 + optIndex); // A, B, C, D

            const optionText = document.createElement('div');
            optionText.style.flex = '1';
            optionText.textContent = option.text || option;

            optionBtn.appendChild(optionLabel);
            optionBtn.appendChild(optionText);

            optionBtn.onclick = () => selectOption(optIndex, optionBtn);

            // Check if already answered
            const savedAnswer = answers.find(a => a.questionId === question.id);
            if (savedAnswer) {
                if (savedAnswer.selected === optIndex) {
                    optionBtn.style.background = 'rgba(79, 70, 229, 0.1)';
                    optionBtn.style.borderColor = 'var(--primary)';
                }
                // Show correct/incorrect
                if (question.correct !== undefined) {
                    if (optIndex === question.correct) {
                        optionBtn.style.background = 'rgba(16, 185, 129, 0.1)';
                        optionBtn.style.borderColor = 'var(--success)';
                        optionLabel.style.background = 'var(--success)';
                        optionLabel.style.color = 'white';
                    } else if (savedAnswer.selected === optIndex && optIndex !== question.correct) {
                        optionBtn.style.background = 'rgba(239, 68, 68, 0.1)';
                        optionBtn.style.borderColor = 'var(--error)';
                        optionLabel.style.background = 'var(--error)';
                        optionLabel.style.color = 'white';
                    }
                }
                optionBtn.onclick = null; // Disable after answering
            }

            optionsContainer.appendChild(optionBtn);
        });

        questionCard.appendChild(optionsContainer);

        // Explanation
        if (question.explanation) {
            const explanation = document.createElement('div');
            explanation.id = 'question-explanation';
            explanation.style.marginTop = '1.5rem';
            explanation.style.padding = '1rem';
            explanation.style.background = 'rgba(79, 70, 229, 0.05)';
            explanation.style.borderRadius = '0.5rem';
            explanation.style.display = 'none';
            explanation.innerHTML = `<strong>Giải thích:</strong> ${question.explanation}`;
            questionCard.appendChild(explanation);
        }

        // Navigation buttons
        const nav = document.createElement('div');
        nav.style.display = 'flex';
        nav.style.justifyContent = 'space-between';
        nav.style.alignItems = 'center';
        nav.style.marginTop = '1.5rem';
        nav.style.paddingTop = '1.5rem';
        nav.style.borderTop = '1px solid var(--gray-200)';

        const prevBtn = document.createElement('button');
        prevBtn.className = 'btn btn-secondary btn-sm';
        prevBtn.textContent = '← Trước';
        prevBtn.disabled = index === 0;
        prevBtn.onclick = () => {
            if (index > 0) {
                const quiz = container.querySelector('.quiz-wrapper');
                if (quiz) quiz.dispatchEvent(new CustomEvent('previous'));
            }
        };

        const nextBtn = document.createElement('button');
        nextBtn.className = 'btn btn-primary btn-sm';
        nextBtn.textContent = index === total - 1 ? 'Hoàn thành' : 'Tiếp →';
        nextBtn.onclick = () => {
            const savedAnswer = answers.find(a => a.questionId === question.id);
            if (!savedAnswer) {
                showToast('Vui lòng chọn đáp án trước khi tiếp tục', 'warning');
                return;
            }
            if (index === total - 1) {
                finishQuiz(questions);
            } else {
                const quiz = container.querySelector('.quiz-wrapper');
                if (quiz) quiz.dispatchEvent(new CustomEvent('next'));
            }
        };

        nav.appendChild(prevBtn);
        nav.appendChild(nextBtn);
        questionCard.appendChild(nav);

        container.appendChild(questionCard);
    }

    function selectOption(index, button) {
        const question = currentQuiz.questions[currentIndex];

        // Disable all options
        const allOptions = document.querySelectorAll('.option-btn');
        allOptions.forEach(btn => {
            btn.onclick = null;
        });

        // Highlight selected
        allOptions.forEach((btn, idx) => {
            btn.style.borderColor = idx === index ? 'var(--primary)' : 'var(--gray-200)';
            btn.style.background = idx === index ? 'rgba(79, 70, 229, 0.1)' : 'white';
        });

        // Check answer
        const isCorrect = question.correct !== undefined && index === question.correct;

        // Show correct answer
        if (question.correct !== undefined) {
            allOptions[question.correct].style.background = 'rgba(16, 185, 129, 0.1)';
            allOptions[question.correct].style.borderColor = 'var(--success)';
            allOptions[question.correct].querySelector('div:first-child').style.background = 'var(--success)';
            allOptions[question.correct].querySelector('div:first-child').style.color = 'white';
        }

        if (!isCorrect) {
            button.style.background = 'rgba(239, 68, 68, 0.1)';
            button.style.borderColor = 'var(--error)';
            button.querySelector('div:first-child').style.background = 'var(--error)';
            button.querySelector('div:first-child').style.color = 'white';
        }

        // Show explanation
        if (question.explanation) {
            const explanation = document.getElementById('question-explanation');
            if (explanation) {
                explanation.style.display = 'block';
            }
        }

        // Save answer
        const existingIndex = answers.findIndex(a => a.questionId === question.id);
        if (existingIndex >= 0) {
            answers[existingIndex].selected = index;
            answers[existingIndex].correct = isCorrect;
        } else {
            answers.push({
                questionId: question.id,
                selected: index,
                correct: isCorrect
            });
        }

        // Update score
        const correctCount = answers.filter(a => a.correct).length;
        score = Math.round((correctCount / questions.length) * 100);

        if (onAnswer) onAnswer(question, index, isCorrect);
    }

    function finishQuiz(questions) {
        const correctCount = answers.filter(a => a.correct).length;
        const total = questions.length;
        const finalScore = Math.round((correctCount / total) * 100);
        const passed = finalScore >= (onComplete?.passingScore || 70);

        const resultCard = document.createElement('div');
        resultCard.className = 'quiz-result card';
        resultCard.style.textAlign = 'center';
        resultCard.style.padding = '2rem';

        const scoreIcon = document.createElement('div');
        scoreIcon.style.fontSize = '4rem';
        scoreIcon.style.marginBottom = '1rem';
        scoreIcon.textContent = passed ? '🎉' : '📚';

        const scoreTitle = document.createElement('h3');
        scoreTitle.textContent = passed ? 'Chúc mừng!' : 'Cần ôn tập thêm';
        scoreTitle.style.color = passed ? 'var(--success)' : 'var(--warning)';
        scoreTitle.style.marginBottom = '0.5rem';

        const scoreText = document.createElement('p');
        scoreText.style.fontSize = '2rem';
        scoreText.style.fontWeight = '700';
        scoreText.style.color = 'var(--primary)';
        scoreText.style.marginBottom = '0.5rem';
        scoreText.textContent = `${finalScore}%`;

        const scoreDetail = document.createElement('p');
        scoreDetail.style.color = 'var(--gray-600)';
        scoreDetail.textContent = `${correctCount}/${total} câu đúng`;

        resultCard.appendChild(scoreIcon);
        resultCard.appendChild(scoreTitle);
        resultCard.appendChild(scoreText);
        resultCard.appendChild(scoreDetail);

        // Review button
        if (!passed) {
            const reviewBtn = document.createElement('button');
            reviewBtn.className = 'btn btn-primary';
            reviewBtn.style.marginTop = '1rem';
            reviewBtn.textContent = 'Xem lại bài làm';
            reviewBtn.onclick = () => showReview();
            resultCard.appendChild(reviewBtn);
        }

        // Retry button
        const retryBtn = document.createElement('button');
        retryBtn.className = 'btn btn-secondary';
        retryBtn.style.marginTop = '0.5rem';
        retryBtn.textContent = 'Làm lại';
        retryBtn.onclick = () => {
            container.innerHTML = '';
            currentIndex = 0;
            score = 0;
            answers = [];
            renderQuestion(container, questions[0], 0, questions.length);
        };
        resultCard.appendChild(retryBtn);

        container.innerHTML = '';
        container.appendChild(resultCard);

        if (onComplete) {
            onComplete({
                score: finalScore,
                passed,
                correct: correctCount,
                total: total,
                answers: answers
            });
        }
    }

    function showReview() {
        // Show all questions with correct answers
        // Implementation depends on data structure
        showToast('Tính năng đang được phát triển', 'info');
    }

    function shuffleArray(array) {
        const newArray = [...array];
        for (let i = newArray.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
        }
        return newArray;
    }

    function showToast(message, type = 'info') {
        const toast = document.getElementById('toast');
        if (toast) {
            toast.textContent = message;
            toast.className = `toast ${type} show`;
            setTimeout(() => {
                toast.classList.remove('show');
            }, 2000);
        }
    }

    // Public API
    return {
        start,
        getScore: () => score,
        getAnswers: () => answers
    };
})();

// Make available globally
window.Quiz = Quiz;
