/**
 * Router Module - Simple client-side routing
 * Handles page navigation without reload
 */

const Router = (function() {
    let currentPage = 'home';
    let pageHandlers = {};

    function registerPage(pageName, handler) {
        pageHandlers[pageName] = handler;
    }

    function navigate(pageName, params = {}) {
        // Update URL hash
        window.location.hash = pageName;

        // Show loading
        showLoading();

        // Update nav active state
        updateNavState(pageName);

        // Hide mobile menu if open
        hideMobileMenu();

        // Call page handler
        setTimeout(() => {
            if (pageHandlers[pageName]) {
                pageHandlers[pageName](params);
            } else {
                console.error('Page handler not found:', pageName);
                showError('Trang không tồn tại');
            }
            hideLoading();
            currentPage = pageName;
        }, 100);
    }

    function showLoading() {
        const loading = document.getElementById('pageLoading');
        if (loading) loading.classList.add('active');
    }

    function hideLoading() {
        const loading = document.getElementById('pageLoading');
        if (loading) loading.classList.remove('active');
    }

    function updateNavState(pageName) {
        // Desktop nav
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.dataset.page === pageName) {
                link.classList.add('active');
            }
        });

        // Mobile nav
        document.querySelectorAll('.mobile-link').forEach(link => {
            link.classList.remove('active');
            if (link.dataset.page === pageName) {
                link.classList.add('active');
            }
        });
    }

    function showError(message) {
        const mainContent = document.getElementById('mainContent');
        mainContent.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">⚠️</div>
                <h3 class="empty-state-title">${message}</h3>
                <button class="btn btn-primary" onclick="router.navigate('home')">
                    Về Trang Chủ
                </button>
            </div>
        `;
    }

    function hideMobileMenu() {
        const mobileMenu = document.getElementById('mobileMenu');
        const menuBtn = document.getElementById('mobileMenuBtn');
        if (mobileMenu) mobileMenu.classList.remove('active');
        if (menuBtn) menuBtn.classList.remove('active');
    }

    function handleHashChange() {
        const hash = window.location.hash.slice(1) || 'home';
        const [pageName, queryString] = hash.split('?');
        const params = {};

        if (queryString) {
            const searchParams = new URLSearchParams(queryString);
            for (const [key, value] of searchParams) {
                params[key] = value;
            }
        }

        if (pageName !== currentPage) {
            navigate(pageName, params);
        }
    }

    function init() {
        // Handle initial hash
        handleHashChange();

        // Listen for hash changes
        window.addEventListener('hashchange', handleHashChange);

        // Setup nav link clicks
        document.querySelectorAll('[data-page]').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const page = link.dataset.page;
                if (page) {
                    navigate(page);
                }
            });
        });

        // Mobile menu button
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        const mobileMenu = document.getElementById('mobileMenu');

        if (mobileMenuBtn && mobileMenu) {
            mobileMenuBtn.addEventListener('click', () => {
                mobileMenuBtn.classList.toggle('active');
                mobileMenu.classList.toggle('active');
            });
        }

        console.log('Router initialized');
    }

    // Public API
    return {
        init,
        navigate,
        registerPage,
        getCurrentPage: () => currentPage
    };
})();

// Make available globally
window.router = Router;
