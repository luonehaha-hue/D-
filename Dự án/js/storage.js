/**
 * Storage Module - LocalStorage wrapper với versioning
 * Quản lý lưu trữ tiến độ học tập
 */

const Storage = (function() {
    const STORAGE_KEY = 'toeic_prep_data';
    const VERSION = '1.0.0';

    // Default data structure
    const defaultData = {
        version: VERSION,
        user: {
            id: generateUserId(),
            startDate: new Date().toISOString().split('T')[0],
            name: ''
        },
        streak: {
            current: 0,
            longest: 0,
            lastStudyDate: null
        },
        vocabulary: {
            learned: [],
            mastered: [],
            inProgress: [],
            quizScores: []
        },
        grammar: {
            completedLessons: [],
            quizScores: {},
            currentLesson: null
        },
        listening: {
            completed: [],
            scores: [],
            bestScore: 0
        },
        reading: {
            completed: [],
            scores: [],
            bestScore: 0
        },
        practiceTests: [],
        weeklyProgress: [],
        settings: {
            language: 'vi',
            darkMode: false,
            fontSize: 'medium',
            audioSpeed: 1,
            showTranscript: false
        },
        achievements: []
    };

    function generateUserId() {
        return 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }

    function getStorage() {
        try {
            const data = localStorage.getItem(STORAGE_KEY);
            if (!data) return defaultData;

            const parsed = JSON.parse(data);

            // Migrate if version mismatch
            if (parsed.version !== VERSION) {
                console.log('Migrating data from version', parsed.version, 'to', VERSION);
                return migrateData(parsed);
            }

            return parsed;
        } catch (e) {
            console.error('Error reading from storage:', e);
            return defaultData;
        }
    }

    function saveStorage(data) {
        try {
            data.version = VERSION;
            localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
            return true;
        } catch (e) {
            console.error('Error saving to storage:', e);
            return false;
        }
    }

    function migrateData(oldData) {
        // Simple migration - merge with defaults
        const newData = { ...defaultData };
        newData.version = VERSION;

        // Preserve user data that exists
        if (oldData.user) {
            newData.user = { ...newData.user, ...oldData.user };
        }
        if (oldData.vocabulary) {
            newData.vocabulary = { ...newData.vocabulary, ...oldData.vocabulary };
        }
        if (oldData.grammar) {
            newData.grammar = { ...newData.grammar, ...oldData.grammar };
        }
        if (oldData.listening) {
            newData.listening = { ...newData.listening, ...oldData.listening };
        }
        if (oldData.reading) {
            newData.reading = { ...newData.reading, ...oldData.reading };
        }
        if (oldData.streak) {
            newData.streak = { ...newData.streak, ...oldData.streak };
        }
        if (oldData.achievements) {
            newData.achievements = oldData.achievements;
        }

        saveStorage(newData);
        return newData;
    }

    function resetData() {
        if (confirm('Bạn có chắc chắn muốn xóa tất cả dữ liệu học tập? Hành động này không thể hoàn tác.')) {
            localStorage.removeItem(STORAGE_KEY);
            window.location.reload();
        }
    }

    function exportData() {
        const data = getStorage();
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `toeic_prep_backup_${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        URL.revokeObjectURL(url);
        return true;
    }

    function importData(jsonString) {
        try {
            const data = JSON.parse(jsonString);
            if (!data.version) {
                throw new Error('Invalid data format');
            }
            saveStorage(data);
            return { success: true, message: 'Import thành công!' };
        } catch (e) {
            return { success: false, message: 'Import thất bại: ' + e.message };
        }
    }

    // Public API
    return {
        get: getStorage,
        save: saveStorage,
        reset: resetData,
        export: exportData,
        import: importData,
        getDefault: () => defaultData
    };
})();

// Make available globally
window.Storage = Storage;
