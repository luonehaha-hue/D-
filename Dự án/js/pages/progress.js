/**
 * Progress Page
 * Theo dõi tiến độ học tập với biểu đồ
 */

const ProgressPage = (function() {
    function render() {
        const mainContent = document.getElementById('mainContent');
        const stats = App.getProgressStats();

        const html = `
            <div class="progress-page">
                <div class="page-header">
                    <h1>Tiến Độ Học Tập</h1>
                    <p>Theo dõi kết quả và cải thiện kỹ năng</p>
                </div>

                <!-- Overview Stats -->
                <section class="overview-stats">
                    <div class="stats-grid">
                        <div class="stat-card highlight">
                            <div class="stat-icon">🔥</div>
                            <div class="stat-value">${stats.streak.current}</div>
                            <div class="stat-label">Ngày học liên tiếp</div>
                            <div class="stat-subtitle">Cao nhất: ${stats.streak.longest} ngày</div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-icon">📚</div>
                            <div class="stat-value">${stats.vocabulary.learned}</div>
                            <div class="stat-label">Từ đã học</div>
                            <div class="progress-circle-sm">
                                <div class="progress" style="height: 6px;">
                                    <div class="progress-bar" style="width: ${stats.vocabulary.percentage}%"></div>
                                </div>
                                <small>${stats.vocabulary.percentage}%</small>
                            </div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-icon">✍️</div>
                            <div class="stat-value">${stats.grammar.completed}</div>
                            <div class="stat-label">Bài ngữ pháp</div>
                            <div class="progress-circle-sm">
                                <div class="progress" style="height: 6px;">
                                    <div class="progress-bar" style="width: ${stats.grammar.percentage}%"></div>
                                </div>
                                <small>${stats.grammar.percentage}%</small>
                            </div>
                        </div>
                        <div class="stat-card ${stats.listening.average >= 70 ? 'success' : ''}">
                            <div class="stat-icon">🎧</div>
                            <div class="stat-value">${stats.listening.average || '--'}%</div>
                            <div class="stat-label">Điểm Listening TB</div>
                            <div class="stat-subtitle">${stats.listening.attempts} lần thi</div>
                        </div>
                        <div class="stat-card ${stats.reading.average >= 70 ? 'success' : ''}">
                            <div class="stat-icon">📖</div>
                            <div class="stat-value">${stats.reading.average || '--'}%</div>
                            <div class="stat-label">Điểm Reading TB</div>
                            <div class="stat-subtitle">${stats.reading.attempts} lần thi</div>
                        </div>
                    </div>
                </section>

                <!-- Skills Overview -->
                <section class="skills-section mt-xl">
                    <h2 class="section-title">Biểu Đồ Tiến Độ</h2>
                    <div class="card">
                        <div class="chart-container" id="skills-chart" style="height: 300px; display: flex; align-items: center; justify-content: center; color: var(--gray-400);">
                            <div style="text-align: center;">
                                <div style="font-size: 4rem; margin-bottom: 1rem;">📊</div>
                                <p>Biểu đồ đang được phát triển</p>
                                <p style="font-size: 0.875rem;">Sẽ hiển thị: Listening, Reading scores theo thời gian</p>
                            </div>
                        </div>
                    </div>
                </section>

                <!-- Achievements -->
                <section class="achievements-section mt-xl">
                    <h2 class="section-title">Thành Tích</h2>
                    <div class="card">
                        <div class="achievements-grid">
                            <div class="achievement-item ${stats.streak.current >= 3 ? 'unlocked' : ''}">
                                <div class="achievement-icon">🔥</div>
                                <div class="achievement-info">
                                    <h4>3 Ngày Liên Tiếp</h4>
                                    <p>${stats.streak.current >= 3 ? 'Đã đạt!' : `Còn ${3 - stats.streak.current} ngày nữa`}</p>
                                </div>
                            </div>
                            <div class="achievement-item ${stats.streak.current >= 7 ? 'unlocked' : ''}">
                                <div class="achievement-icon">⭐</div>
                                <div class="achievement-info">
                                    <h4>1 Tuần Liên Tiếp</h4>
                                    <p>${stats.streak.current >= 7 ? 'Đã đạt!' : `Còn ${7 - stats.streak.current} ngày nữa`}</p>
                                </div>
                            </div>
                            <div class="achievement-item ${stats.streak.current >= 30 ? 'unlocked' : ''}">
                                <div class="achievement-icon">🏆</div>
                                <div class="achievement-info">
                                    <h4>1 Tháng Liên Tiếp</h4>
                                    <p>${stats.streak.current >= 30 ? 'Đã đạt!' : `Còn ${30 - stats.streak.current} ngày nữa`}</p>
                                </div>
                            </div>
                            <div class="achievement-item ${stats.vocabulary.learned >= 100 ? 'unlocked' : ''}">
                                <div class="achievement-icon">📚</div>
                                <div class="achievement-info">
                                    <h4>Học 100 Từ</h4>
                                    <p>${stats.vocabulary.learned >= 100 ? 'Đã đạt!' : `${100 - stats.vocabulary.learned} từ nữa`}</p>
                                </div>
                            </div>
                            <div class="achievement-item ${stats.vocabulary.learned >= 200 ? 'unlocked' : ''}">
                                <div class="achievement-icon">🎓</div>
                                <div class="achievement-info">
                                    <h4>Học 200 Từ</h4>
                                    <p>${stats.vocabulary.learned >= 200 ? 'Đã đạt!' : `${200 - stats.vocabulary.learned} từ nữa`}</p>
                                </div>
                            </div>
                            <div class="achievement-item ${stats.grammar.completed >= 8 ? 'unlocked' : ''}">
                                <div class="achievement-icon">✍️</div>
                                <div class="achievement-info">
                                    <h4>Hoàn Thành Ngữ Pháp</h4>
                                    <p>${stats.grammar.completed >= 8 ? 'Đã đạt!' : `${8 - stats.grammar.completed} bài nữa`}</p>
                                </div>
                            </div>
                            <div class="achievement-item ${(stats.listening.average || 0) >= 70 ? 'unlocked' : ''}">
                                <div class="achievement-icon">🎧</div>
                                <div class="achievement-info">
                                    <h4>Listening 70%+</h4>
                                    <p>${(stats.listening.average || 0) >= 70 ? 'Đã đạt!' : `Hiện tại ${stats.listening.average}%`}</p>
                                </div>
                            </div>
                            <div class="achievement-item ${(stats.reading.average || 0) >= 70 ? 'unlocked' : ''}">
                                <div class="achievement-icon">📖</div>
                                <div class="achievement-info">
                                    <h4>Reading 70%+</h4>
                                    <p>${(stats.reading.average || 0) >= 70 ? 'Đã đạt!' : `Hiện tại ${stats.reading.average}%`}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <!-- Weekly Progress -->
                <section class="weekly-section mt-xl">
                    <h2 class="section-title">Tiến Độ Tuần Tới</h2>
                    <div class="card">
                        ${Storage.get().weeklyProgress.length === 0 ? `
                            <div class="empty-state-inline">
                                <p>Chưa có dữ liệu tuần nào. Hãy bắt đầu học để theo dõi tiến độ!</p>
                            </div>
                        ` : `
                            <div class="weekly-table">
                                <table>
                                    <thead>
                                        <tr>
                                            <th>Tuần</th>
                                            <th>Ngày</th>
                                            <th>Vocab</th>
                                            <th>Grammar</th>
                                            <th>Listening</th>
                                            <th>Reading</th>
                                            <th>Total</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        ${Storage.get().weeklyProgress.map((week, idx) => `
                                            <tr>
                                                <td>Tuần ${week.week}</td>
                                                <td>${week.date}</td>
                                                <td>${week.vocabulary || 0}%</td>
                                                <td>${week.grammar || 0}%</td>
                                                <td>${week.listening || 0}%</td>
                                                <td>${week.reading || 0}%</td>
                                                <td><strong>${week.total || 0}%</strong></td>
                                            </tr>
                                        `).join('')}
                                    </tbody>
                                </table>
                            </div>
                        `}
                    </div>
                </section>

                <!-- Actions -->
                <section class="actions-section mt-xl">
                    <div class="card" style="text-align: center; padding: 2rem;">
                        <h3>Hành động</h3>
                        <div class="action-buttons" style="display: flex; gap: 1rem; justify-content: center; margin-top: 1rem; flex-wrap: wrap;">
                            <button class="btn btn-primary" onclick="router.navigate('vocabulary')">
                                📚 Học Từ Vựng
                            </button>
                            <button class="btn btn-primary" onclick="router.navigate('grammar')">
                                ✍️ Học Ngữ Pháp
                            </button>
                            <button class="btn btn-primary" onclick="router.navigate('listening')">
                                🎧 Luyện Nghe
                            </button>
                            <button class="btn btn-primary" onclick="router.navigate('reading')">
                                📖 Luyện Đọc
                            </button>
                            <button class="btn btn-primary" onclick="router.navigate('practice')">
                                📝 Làm Test
                            </button>
                        </div>
                    </div>
                </section>
            </div>

            <style>
                .progress-page {
                    animation: fadeIn 0.3s ease;
                }
                .page-header {
                    text-align: center;
                    margin-bottom: 1.5rem;
                }
                .stats-grid {
                    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
                }
                .stat-card {
                    position: relative;
                }
                .stat-card.highlight {
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: white;
                }
                .stat-card.highlight .stat-label,
                .stat-card.highlight .stat-subtitle {
                    color: rgba(255,255,255,0.8);
                }
                .stat-card.success {
                    border: 2px solid var(--success);
                }
                .stat-icon {
                    font-size: 2rem;
                    margin-bottom: 0.5rem;
                }
                .stat-value {
                    font-size: 2.5rem;
                    font-weight: 700;
                    margin-bottom: 0.25rem;
                }
                .stat-label {
                    font-size: 0.875rem;
                    color: var(--gray-500);
                    margin-bottom: 0.25rem;
                }
                .stat-subtitle {
                    font-size: 0.75rem;
                    color: var(--gray-400);
                }
                .progress-circle-sm {
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    margin-top: 0.75rem;
                }
                .progress-circle-sm .progress {
                    flex: 1;
                }
                .progress-circle-sm small {
                    font-size: 0.75rem;
                    color: var(--gray-500);
                }
                .section-title {
                    margin-bottom: 1rem;
                }
                .chart-container {
                    min-height: 300px;
                }
                .achievements-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
                    gap: 1rem;
                }
                .achievement-item {
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                    padding: 1rem;
                    background: var(--gray-50);
                    border-radius: var(--radius-lg);
                    border: 2px solid transparent;
                    opacity: 0.5;
                }
                .achievement-item.unlocked {
                    opacity: 1;
                    border-color: var(--success);
                    background: rgba(16, 185, 129, 0.05);
                }
                .achievement-icon {
                    font-size: 2.5rem;
                }
                .achievement-info h4 {
                    margin: 0 0 0.25rem 0;
                    font-size: 1rem;
                }
                .achievement-info p {
                    margin: 0;
                    font-size: 0.875rem;
                    color: var(--gray-500);
                }
                .achievement-item.unlocked .achievement-info p {
                    color: var(--success);
                }
                .empty-state-inline {
                    text-align: center;
                    padding: 2rem;
                    color: var(--gray-500);
                }
                .weekly-table {
                    overflow-x: auto;
                }
                .weekly-table table {
                    width: 100%;
                    border-collapse: collapse;
                }
                .weekly-table th,
                .weekly-table td {
                    padding: 0.75rem 1rem;
                    text-align: center;
                    border-bottom: 1px solid var(--gray-200);
                }
                .weekly-table th {
                    background: var(--gray-50);
                    font-weight: 600;
                    color: var(--gray-700);
                }
                .weekly-table tr:hover {
                    background: var(--gray-50);
                }
                @media (max-width: 768px) {
                    .stats-grid {
                        grid-template-columns: repeat(2, 1fr);
                    }
                    .achievements-grid {
                        grid-template-columns: 1fr;
                    }
                    .action-buttons {
                        flex-direction: column;
                        align-items: stretch;
                    }
                }
            </style>
        `;

        mainContent.innerHTML = html;
        document.title = 'Tiến Độ - TOEIC Prep';
    }

    // Public API
    return {
        render
    };
})();

// Register with router
Router.registerPage('progress', () => ProgressPage.render());
