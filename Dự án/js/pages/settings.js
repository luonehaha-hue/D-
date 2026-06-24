/**
 * Settings Page
 * Cài đặt ứng dụng
 */

const SettingsPage = (function() {
    function render() {
        const mainContent = document.getElementById('mainContent');
        const data = Storage.get();

        const html = `
            <div class="settings-page">
                <div class="page-header">
                    <h1>Cài Đặt</h1>
                    <p>Tùy chỉnh trải nghiệm học tập</p>
                </div>

                <div class="settings-sections">
                    <div class="card settings-section">
                        <h3>🌐 Ngôn Ngữ</h3>
                        <div class="setting-item">
                            <label>Ngôn ngữ hiển thị:</label>
                            <select class="form-control" style="width: 200px;" onchange="SettingsPage.setLanguage(this.value)">
                                <option value="vi" ${data.settings.language === 'vi' ? 'selected' : ''}>Tiếng Việt</option>
                                <option value="en" ${data.settings.language === 'en' ? 'selected' : ''}>English</option>
                            </select>
                        </div>
                    </div>

                    <div class="card settings-section">
                        <h3>🎨 Giao Diện</h3>
                        <div class="setting-item">
                            <label>Cỡ chữ:</label>
                            <select class="form-control" style="width: 200px;" onchange="SettingsPage.setFontSize(this.value)">
                                <option value="small" ${data.settings.fontSize === 'small' ? 'selected' : ''}>Nhỏ</option>
                                <option value="medium" ${data.settings.fontSize === 'medium' ? 'selected' : ''}>Vừa</option>
                                <option value="large" ${data.settings.fontSize === 'large' ? 'selected' : ''}>Lớn</option>
                            </select>
                        </div>
                        <div class="setting-item">
                            <label>
                                <input type="checkbox" ${data.settings.darkMode ? 'checked' : ''} onchange="SettingsPage.toggleDarkMode(this.checked)">
                                Chế độ tối
                            </label>
                        </div>
                    </div>

                    <div class="card settings-section">
                        <h3>🔊 Âm Thanh</h3>
                        <div class="setting-item">
                            <label>Tốc độ phát âm thanh:</label>
                            <select class="form-control" style="width: 200px;" onchange="SettingsPage.setAudioSpeed(this.value)">
                                <option value="0.5" ${data.settings.audioSpeed === 0.5 ? 'selected' : ''}>0.5x (chậm)</option>
                                <option value="0.75" ${data.settings.audioSpeed === 0.75 ? 'selected' : ''}>0.75x</option>
                                <option value="1" ${data.settings.audioSpeed === 1 ? 'selected' : ''}>1x (bình thường)</option>
                                <option value="1.25" ${data.settings.audioSpeed === 1.25 ? 'selected' : ''}>1.25x</option>
                                <option value="1.5" ${data.settings.audioSpeed === 1.5 ? 'selected' : ''}>1.5x (nhanh)</option>
                            </select>
                        </div>
                        <div class="setting-item">
                            <label>
                                <input type="checkbox" ${data.settings.showTranscript ? 'checked' : ''} onchange="SettingsPage.toggleTranscript(this.checked)">
                                Hiển thị transcript mặc định
                            </label>
                        </div>
                    </div>

                    <div class="card settings-section">
                        <h3>💾 Dữ Liệu</h3>
                        <div class="setting-item">
                            <button class="btn btn-outline" onclick="SettingsPage.exportData()">
                                📤 Xuất dữ liệu
                            </button>
                            <span style="margin-left: 1rem; color: var(--gray-500); font-size: 0.875rem;">
                                Lưu trữ: ~${Math.round(JSON.stringify(data).length / 1024)} KB
                            </span>
                        </div>
                        <div class="setting-item">
                            <button class="btn btn-outline" onclick="SettingsPage.importData()">
                                📥 Nhập dữ liệu
                            </button>
                        </div>
                        <div class="setting-item">
                            <button class="btn btn-error" onclick="SettingsPage.resetData()">
                                🗑️ Xóa tất cả dữ liệu
                            </button>
                            <span style="margin-left: 1rem; color: var(--error); font-size: 0.875rem;">
                                Hành động này không thể hoàn tác!
                            </span>
                        </div>
                    </div>

                    <div class="card settings-section">
                        <h3>ℹ️ Thông Tin</h3>
                        <div class="info-item">
                            <strong>Phiên bản:</strong> 1.0.0
                        </div>
                        <div class="info-item">
                            <strong>Ngày bắt đầu:</strong> ${data.user.startDate || 'Chưa có'}
                        </div>
                        <div class="info-item">
                            <strong>User ID:</strong> ${data.user.id.substring(0, 20)}...
                        </div>
                    </div>
                </div>
            </div>

            <style>
                .settings-page {
                    max-width: 700px;
                    margin: 0 auto;
                    animation: fadeIn 0.3s ease;
                }
                .page-header {
                    text-align: center;
                    margin-bottom: 1.5rem;
                }
                .settings-sections {
                    display: flex;
                    flex-direction: column;
                    gap: 1.5rem;
                }
                .settings-section {
                    padding: 1.5rem;
                }
                .settings-section h3 {
                    margin-bottom: 1.5rem;
                    padding-bottom: 0.75rem;
                    border-bottom: 1px solid var(--gray-200);
                }
                .setting-item {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    padding: 0.75rem 0;
                    border-bottom: 1px solid var(--gray-100);
                }
                .setting-item:last-child {
                    border-bottom: none;
                }
                .setting-item label {
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    cursor: pointer;
                }
                .info-item {
                    padding: 0.5rem 0;
                    color: var(--gray-600);
                }
                .info-item strong {
                    color: var(--gray-800);
                    margin-right: 0.5rem;
                }
                @media (max-width: 768px) {
                    .setting-item {
                        flex-direction: column;
                        align-items: flex-start;
                        gap: 0.5rem;
                    }
                }
            </style>
        `;

        mainContent.innerHTML = html;
        document.title = 'Cài Đặt - TOEIC Prep';
    }

    function setLanguage(lang) {
        const data = Storage.get();
        data.settings.language = lang;
        Storage.save(data);
        App.showToast(`Đã đặt ngôn ngữ: ${lang === 'vi' ? 'Tiếng Việt' : 'English'}`, 'success');
    }

    function setFontSize(size) {
        const data = Storage.get();
        data.settings.fontSize = size;
        Storage.save(data);
        document.body.style.fontSize = size === 'small' ? '14px' : size === 'large' ? '18px' : '16px';
        App.showToast('Đã thay đổi cỡ chữ', 'success');
    }

    function toggleDarkMode(enabled) {
        const data = Storage.get();
        data.settings.darkMode = enabled;
        Storage.save(data);
        if (enabled) {
            document.body.classList.add('dark-mode');
        } else {
            document.body.classList.remove('dark-mode');
        }
        App.showToast(enabled ? 'Đã bật chế độ tối' : 'Đã tắt chế độ tối', 'success');
    }

    function setAudioSpeed(speed) {
        const data = Storage.get();
        data.settings.audioSpeed = parseFloat(speed);
        Storage.save(data);
        App.showToast(`Tốc độ âm thanh: ${speed}x`, 'success');
    }

    function toggleTranscript(enabled) {
        const data = Storage.get();
        data.settings.showTranscript = enabled;
        Storage.save(data);
        App.showToast(enabled ? 'Sẽ hiển thị transcript' : 'Sẽ ẩn transcript', 'success');
    }

    function exportData() {
        Storage.export();
        App.showToast('Dữ liệu đã được xuất thành công!', 'success');
    }

    function importData() {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.json';
        input.onchange = (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (event) => {
                    const result = Storage.import(event.target.result);
                    App.showToast(result.message, result.success ? 'success' : 'error');
                    if (result.success) {
                        setTimeout(() => window.location.reload(), 1000);
                    }
                };
                reader.readAsText(file);
            }
        };
        input.click();
    }

    function resetData() {
        if (confirm('Bạn có chắc chắn muốn xóa TẤT CẢ dữ liệu học tập?\n\nHành động này KHÔNG THỂ hoàn tác!')) {
            if (confirm('Xác nhận lần nữa: Dữ liệu sẽ bị mất vĩnh viễn!')) {
                Storage.reset();
            }
        }
    }

    // Public API
    return {
        render,
        setLanguage,
        setFontSize,
        toggleDarkMode,
        setAudioSpeed,
        toggleTranscript,
        exportData,
        importData,
        resetData
    };
})();

// Register with router
Router.registerPage('settings', () => SettingsPage.render());
