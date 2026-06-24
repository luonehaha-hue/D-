/**
 * TOEIC Prep - Main Application
 * Khởi tạo và điều phối toàn bộ ứng dụng
 */

const App = (function() {
    let initialized = false;

    async function init() {
        if (initialized) return;

        console.log('🚀 Initializing TOEIC Prep App...');

        // Initialize storage first
        const storageData = Storage.get();
        console.log('📦 Storage loaded:', storageData.user.id);

        // Initialize router
        Router.init();
        console.log('🛣️ Router initialized');

        // Setup global event listeners
        setupEventListeners();

        // Check for first time user
        if (storageData.weeklyProgress.length === 0) {
            console.log('👋 First time user - showing welcome');
            showWelcomeMessage();
        }

        // Update streak
        updateStreak();

        // Load current page
        console.log('✅ App initialization complete');

        initialized = true;
    }

    function setupEventListeners() {
        // Handle visibility change (pause audio when tab hidden)
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                // Pause any playing audio
                const audioPlayer = document.querySelector('[data-audio-player]');
                if (audioPlayer) {
                    // Could implement pause logic here
                }
            }
        });

        // Handle before unload - save any pending data
        window.addEventListener('beforeunload', () => {
            // Ensure data is saved
            Storage.save(Storage.get());
        });

        // Error handling
        window.addEventListener('error', (e) => {
            console.error('Global error:', e.error);
            showToast('Đã xảy ra lỗi. Vui lòng thử lại.', 'error');
        });
    }

    function showWelcomeMessage() {
        const toast = document.getElementById('toast');
        if (toast) {
            toast.innerHTML = `
                <div style="text-align: center;">
                    <div style="font-size: 2rem; margin-bottom: 0.5rem;">👋</div>
                    <div>Chào mừng bạn đến với TOEIC Prep!</div>
                    <div style="font-size: 0.875rem; margin-top: 0.25rem; opacity: 0.8;">
                        Hãy bắt đầu với bài học đầu tiên nhé!
                    </div>
                </div>
            `;
            toast.className = 'toast show';
            setTimeout(() => {
                toast.classList.remove('show');
            }, 5000);
        }
    }

    function updateStreak() {
        const data = Storage.get();
        const today = new Date().toISOString().split('T')[0];
        const lastStudy = data.streak.lastStudyDate;

        if (lastStudy !== today) {
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            const yesterdayStr = yesterday.toISOString().split('T')[0];

            if (lastStudy === yesterdayStr) {
                // Consecutive day
                data.streak.current++;
                if (data.streak.current > data.streak.longest) {
                    data.streak.longest = data.streak.current;
                    showToast(`🏆 Cảm ơn ${data.streak.longest} ngày liên tiếp!`, 'success');
                } else {
                    showToast(`🔥 ${data.streak.current} ngày liên tiếp! Tiếp tục nào!`, 'success');
                }
            } else {
                // Streak broken
                data.streak.current = 1;
                showToast('✨ Hôm nay bạn chưa học. Hãy bắt đầu nào!', 'info');
            }

            data.streak.lastStudyDate = today;
            Storage.save(data);
        }
    }

    function getStreakDisplay() {
        const data = Storage.get();
        return {
            current: data.streak.current,
            longest: data.streak.longest
        };
    }

    function getProgressStats() {
        const data = Storage.get();
        const vocabularyTotal = 200; // Our target
        const vocabularyLearned = data.vocabulary.learned.length;
        const grammarCompleted = data.grammar.completedLessons.length;
        const totalGrammar = 8; // Our total lessons
        const listeningScores = data.listening.scores;
        const readingScores = data.reading.scores;
        const avgListening = listeningScores.length > 0
            ? Math.round(listeningScores.reduce((a, b) => a + b, 0) / listeningScores.length)
            : 0;
        const avgReading = readingScores.length > 0
            ? Math.round(readingScores.reduce((a, b) => a + b, 0) / readingScores.length)
            : 0;

        return {
            vocabulary: {
                learned: vocabularyLearned,
                total: vocabularyTotal,
                percentage: Math.round((vocabularyLearned / vocabularyTotal) * 100)
            },
            grammar: {
                completed: grammarCompleted,
                total: totalGrammar,
                percentage: Math.round((grammarCompleted / totalGrammar) * 100)
            },
            listening: {
                average: avgListening,
                attempts: listeningScores.length
            },
            reading: {
                average: avgReading,
                attempts: readingScores.length
            },
            streak: getStreakDisplay()
        };
    }

    function recordQuizResult(type, score, totalQuestions) {
        const data = Storage.get();
        const percentage = Math.round((score / totalQuestions) * 100);

        if (type === 'vocabulary') {
            data.vocabulary.quizScores.push(percentage);
        } else if (type === 'grammar') {
            // Grammar scores stored per lesson
        } else if (type === 'listening') {
            data.listening.scores.push(percentage);
            if (percentage > data.listening.bestScore) {
                data.listening.bestScore = percentage;
            }
        } else if (type === 'reading') {
            data.reading.scores.push(percentage);
            if (percentage > data.reading.bestScore) {
                data.reading.bestScore = percentage;
            }
        }

        Storage.save(data);
        console.log(`📊 Recorded ${type} score: ${percentage}%`);

        return percentage;
    }

    function markWordAsLearned(wordId) {
        const data = Storage.get();
        if (!data.vocabulary.learned.includes(wordId)) {
            data.vocabulary.learned.push(wordId);
            Storage.save(data);
            console.log(`📖 Word marked as learned: ${wordId}`);
            return true;
        }
        return false;
    }

    function markWordAsMastered(wordId) {
        const data = Storage.get();
        if (!data.vocabulary.mastered.includes(wordId)) {
            data.vocabulary.mastered.push(wordId);
            Storage.save(data);
            console.log(`⭐ Word marked as mastered: ${wordId}`);
            return true;
        }
        return false;
    }

    function completeGrammarLesson(lessonId) {
        const data = Storage.get();
        if (!data.grammar.completedLessons.includes(lessonId)) {
            data.grammar.completedLessons.push(lessonId);
            Storage.save(data);
            console.log(`📚 Grammar lesson completed: ${lessonId}`);
            return true;
        }
        return false;
    }

    function recordListeningAttempt(score) {
        const data = Storage.get();
        data.listening.attempts.push({
            date: new Date().toISOString().split('T')[0],
            score: score
        });
        Storage.save(data);
        console.log(`🎧 Listening attempt recorded: ${score}%`);
    }

    function recordReadingAttempt(score) {
        const data = Storage.get();
        data.reading.attempts.push({
            date: new Date().toISOString().split('T')[0],
            score: score
        });
        Storage.save(data);
        console.log(`📖 Reading attempt recorded: ${score}%`);
    }

    function completeWeeklyTest(testId, scores) {
        const data = Storage.get();
        data.tests.push({
            id: testId,
            date: new Date().toISOString().split('T')[0],
            ...scores
        });

        // Update weekly progress
        const currentWeek = {
            week: data.weeklyProgress.length + 1,
            date: new Date().toISOString().split('T')[0],
            ...scores
        };
        data.weeklyProgress.push(currentWeek);

        Storage.save(data);
        console.log(`📋 Weekly test completed:`, scores);
    }

    function showToast(message, type = 'info') {
        const toast = document.getElementById('toast');
        if (toast) {
            toast.textContent = message;
            toast.className = `toast ${type} show`;
            setTimeout(() => {
                toast.classList.remove('show');
            }, 3000);
        }
    }

    // Public API
    return {
        init,
        getProgressStats,
        recordQuizResult,
        markWordAsLearned,
        markWordAsMastered,
        completeGrammarLesson,
        recordListeningAttempt,
        recordReadingAttempt,
        completeWeeklyTest,
        getStreakDisplay,
        showToast
    };
})();

// Make available globally
window.App = App;

// Auto-initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});
