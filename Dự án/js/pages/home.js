/**
 * Home Page
 * Dashboard với tiến độ học tập và quick actions
 */

const HomePage = (function() {
    function render() {
        const mainContent = document.getElementById('mainContent');
        mainContent.innerHTML = '';

        const stats = App.getProgressStats();
        const streak = App.getStreakDisplay();

        const html = `
            <div class="home-page">
                <!-- Welcome Banner -->
                <section class="welcome-banner card">
                    <div class="welcome-content">
                        <h1>Chào mừng bạn! 👋</h1>
                        <p>Học tiếng Anh TOEIC hiệu quả từ cơ bản đến nâng cao.</p>
                        <p class="welcome-goal">Mục tiêu: Vượt bài kiểm tra PTIT với <strong>350-450+</strong> điểm TOEIC</p>
                    </div>
                </section>

                <!-- Quick Stats -->
                <section class="stats-section">
                    <h2 class="section-title mb-lg">Tổng Quan Tiến Độ</h2>
                    <div class="stats-grid">
                        <div class="stat-card">
                            <div class="stat-value">${streak.current}</div>
                            <div class="stat-label">Ngày học liên tiếp 🔥</div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-value">${stats.vocabulary.learned}</div>
                            <div class="stat-label">Từ vựng đã học / ${stats.vocabulary.total}</div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-value">${stats.grammar.completed}</div>
                            <div class="stat-label">Bài ngữ pháp / ${stats.grammar.total}</div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-value">${stats.listening.average || '--'}%</div>
                            <div class="stat-label">Điểm Listening TB</div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-value">${stats.reading.average || '--'}%</div>
                            <div class="stat-label">Điểm Reading TB</div>
                        </div>
                    </div>
                </section>

                <!-- Progress Overview -->
                <section class="progress-section">
                    <h2 class="section-title mb-lg">Tiến Độ Từng Phần</h2>
                    <div class="card">
                        <div class="progress-item">
                            <div class="progress-header">
                                <span>Từ Vựng</span>
                                <span>${stats.vocabulary.percentage}%</span>
                            </div>
                            <div class="progress">
                                <div class="progress-bar" style="width: ${stats.vocabulary.percentage}%"></div>
                            </div>
                        </div>
                        <div class="progress-item">
                            <div class="progress-header">
                                <span>Ngữ Pháp</span>
                                <span>${stats.grammar.percentage}%</span>
                            </div>
                            <div class="progress">
                                <div class="progress-bar" style="width: ${stats.grammar.percentage}%"></div>
                            </div>
                        </div>
                    </div>
                </section>

                <!-- Quick Actions -->
                <section class="actions-section">
                    <h2 class="section-title mb-lg">Học Hôm Nay</h2>
                    <div class="actions-grid">
                        <a href="#vocabulary" class="action-card card" onclick="router.navigate('vocabulary')">
                            <div class="action-icon">📚</div>
                            <h3>Từ Vựng</h3>
                            <p>Học 20 từ mới mỗi ngày</p>
                        </a>
                        <a href="#grammar" class="action-card card" onclick="router.navigate('grammar')">
                            <div class="action-icon">✍️</div>
                            <h3>Ngữ Pháp</h3>
                            <p>Ôn tập và bài tập</p>
                        </a>
                        <a href="#listening" class="action-card card" onclick="router.navigate('listening')">
                            <div class="action-icon">🎧</div>
                            <h3>Nghe</h3>
                            <p>Luyện Part 2 mỗi ngày</p>
                        </a>
                        <a href="#reading" class="action-card card" onclick="router.navigate('reading')">
                            <div class="action-icon">📖</div>
                            <h3>Đọc</h3>
                            <p>Phần 5 & 6</p>
                        </a>
                        <a href="#practice" class="action-card card" onclick="router.navigate('practice')">
                            <div class="action-icon">📝</div>
                            <h3>Thi Thử</h3>
                            <p>Kiểm tra trình độ</p>
                        </a>
                        <a href="#progress" class="action-card card" onclick="router.navigate('progress')">
                            <div class="action-icon">📊</div>
                            <h3>Tiến Độ</h3>
                            <p>Xem chi tiết</p>
                        </a>
                    </div>
                </section>

                <!-- Study Plan -->
                <section class="plan-section">
                    <h2 class="section-title mb-lg">Lộ Trình Học 12 Tuần</h2>
                    <div class="card">
                        <div class="timeline">
                            <div class="timeline-item ${stats.grammar.completed >= 2 ? 'completed' : ''}">
                                <div class="timeline-marker"></div>
                                <div class="timeline-content">
                                    <h4>Tuần 1-4: Nền Tảng</h4>
                                    <p>Từ vựng 300 từ + Ngữ pháp cơ bản (Tenses, S-V)</p>
                                </div>
                            </div>
                            <div class="timeline-item ${stats.grammar.completed >= 4 ? 'completed' : ''}">
                                <div class="timeline-marker"></div>
                                <div class="timeline-content">
                                    <h4>Tuần 5-8: Phát Triển</h4>
                                    <p>Thì hoàn thiện + Bị động + Prepositions + Listening Part 2</p>
                                </div>
                            </div>
                            <div class="timeline-item ${stats.grammar.completed >= 6 ? 'completed' : ''}">
                                <div class="timeline-marker"></div>
                                <div class="timeline-content">
                                    <h4>Tuần 9-12: Ổn Định</h4>
                                    <p>Relative Clauses + Reading Part 5-6 + Full listening</p>
                                </div>
                            </div>
                            <div class="timeline-item ${stats.tests && stats.tests.length > 0 ? 'completed' : ''}">
                                <div class="timeline-marker"></div>
                                <div class="timeline-content">
                                    <h4>Tuần 13+: Luyện Thi</h4>
                                    <p>Full tests, review, cải thiện điểm yếu</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <!-- Motivational Quote -->
                <section class="quote-section">
                    <div class="quote-card card">
                        <p class="quote-text">"Học tiếng Anh mỗi ngày một chút, sau một năm bạn sẽ thấy sự khác biệt lớn."</p>
                        <p class="quote-author">— Học và Thành Công</p>
                    </div>
                </section>
            </div>

            <style>
                .home-page {
                    animation: fadeIn 0.3s ease;
                }
                .welcome-banner {
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: white;
                    text-align: center;
                    padding: 2rem;
                    margin-bottom: 2rem;
                }
                .welcome-content h1 {
                    color: white;
                    margin-bottom: 0.5rem;
                }
                .welcome-goal {
                    font-size: 1.125rem;
                    opacity: 0.9;
                    margin-bottom: 0;
                }
                .section-title {
                    margin-bottom: 1rem !important;
                }
                .actions-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                    gap: 1rem;
                }
                .action-card {
                    display: block;
                    padding: 1.5rem;
                    text-align: center;
                    cursor: pointer;
                    transition: transform 0.2s ease, box-shadow 0.2s ease;
                }
                .action-card:hover {
                    transform: translateY(-4px);
                    box-shadow: 0 12px 20px rgba(0,0,0,0.15);
                }
                .action-icon {
                    font-size: 2.5rem;
                    margin-bottom: 0.75rem;
                }
                .action-card h3 {
                    margin-bottom: 0.5rem;
                    color: var(--gray-800);
                }
                .action-card p {
                    margin: 0;
                    font-size: 0.875rem;
                    color: var(--gray-500);
                }
                .progress-item {
                    margin-bottom: 1.5rem;
                }
                .progress-item:last-child {
                    margin-bottom: 0;
                }
                .progress-header {
                    display: flex;
                    justify-content: space-between;
                    margin-bottom: 0.5rem;
                    font-size: 0.875rem;
                    font-weight: 500;
                }
                .timeline {
                    position: relative;
                    padding-left: 2rem;
                }
                .timeline::before {
                    content: '';
                    position: absolute;
                    left: 6px;
                    top: 8px;
                    bottom: 8px;
                    width: 2px;
                    background: var(--gray-200);
                }
                .timeline-item {
                    position: relative;
                    margin-bottom: 1.5rem;
                    padding-left: 1.5rem;
                }
                .timeline-item:last-child {
                    margin-bottom: 0;
                }
                .timeline-marker {
                    position: absolute;
                    left: -1.5rem;
                    top: 0.25rem;
                    width: 12px;
                    height: 12px;
                    border-radius: 50%;
                    background: var(--gray-300);
                    border: 2px solid white;
                    box-shadow: 0 0 0 2px var(--gray-300);
                }
                .timeline-item.completed .timeline-marker {
                    background: var(--success);
                    box-shadow: 0 0 0 2px var(--success);
                }
                .timeline-item h4 {
                    margin-bottom: 0.25rem;
                    font-size: 1rem;
                }
                .timeline-item p {
                    margin: 0;
                    font-size: 0.875rem;
                    color: var(--gray-600);
                }
                .quote-card {
                    text-align: center;
                    padding: 2rem;
                    background: linear-gradient(135deg, #f5f7fa 0%, #e4e8ec 100%);
                }
                .quote-text {
                    font-size: 1.125rem;
                    font-style: italic;
                    color: var(--gray-700);
                    margin-bottom: 1rem;
                }
                .quote-author {
                    color: var(--gray-500);
                    font-size: 0.875rem;
                }
                .mb-lg { margin-bottom: 1.5rem; }
                @media (max-width: 768px) {
                    .welcome-banner {
                        padding: 1.5rem;
                    }
                    .stats-grid {
                        grid-template-columns: repeat(2, 1fr);
                    }
                }
            </style>
        `;

        mainContent.innerHTML = html;
        document.title = 'Trang Chủ - TOEIC Prep';
    }

    function refresh() {
        render();
    }

    // Public API
    return {
        render,
        refresh
    };
})();

// Register with router
Router.registerPage('home', () => HomePage.render());
