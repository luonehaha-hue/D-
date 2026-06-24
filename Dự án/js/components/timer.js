/**
 * Timer Component
 * Countdown timer cho bài thi
 */

const Timer = (function() {
    let intervalId = null;
    let timeLeft = 0;
    let onEnd = null;
    let onTick = null;

    function create(container, options = {}) {
        const {
            duration = 60, // seconds
            showSeconds = true,
            showProgress = true,
            onEnded,
            onTick: tickCallback
        } = options;

        onEnd = onEnded;
        onTick = tickCallback;
        timeLeft = duration;

        const wrapper = document.createElement('div');
        wrapper.className = 'timer';
        wrapper.style.textAlign = 'center';

        // Progress circle
        if (showProgress) {
            const circleWrapper = document.createElement('div');
            circleWrapper.style.display = 'inline-block';
            circleWrapper.style.position = 'relative';
            circleWrapper.style.marginBottom = '1rem';

            const size = 100;
            const strokeWidth = 6;
            const radius = (size - strokeWidth) / 2;
            const circumference = 2 * Math.PI * radius;

            const svg = document.createElement('svg');
            svg.style.width = `${size}px`;
            svg.style.height = `${size}px`;

            const bgCircle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            bgCircle.setAttribute('cx', size / 2);
            bgCircle.setAttribute('cy', size / 2);
            bgCircle.setAttribute('r', radius);
            bgCircle.setAttribute('fill', 'none');
            bgCircle.setAttribute('stroke', '#e5e7eb');
            bgCircle.setAttribute('stroke-width', strokeWidth);

            const fillCircle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            fillCircle.setAttribute('cx', size / 2);
            fillCircle.setAttribute('cy', size / 2);
            fillCircle.setAttribute('r', radius);
            fillCircle.setAttribute('fill', 'none');
            fillCircle.setAttribute('stroke', 'var(--primary)');
            fillCircle.setAttribute('stroke-width', strokeWidth);
            fillCircle.setAttribute('stroke-linecap', 'round');
            fillCircle.setAttribute('stroke-dasharray', circumference);
            fillCircle.setAttribute('stroke-dashoffset', 0);
            fillCircle.style.transition = 'stroke-dashoffset 1s linear';
            fillCircle.id = 'timer-progress';

            svg.appendChild(bgCircle);
            svg.appendChild(fillCircle);
            circleWrapper.appendChild(svg);

            // Time text
            const timeText = document.createElement('div');
            timeText.style.position = 'absolute';
            timeText.style.top = '50%';
            timeText.style.left = '50%';
            timeText.style.transform = 'translate(-50%, -50%)';
            timeText.style.fontSize = '1.5rem';
            timeText.style.fontWeight = '700';
            timeText.style.fontFamily = 'monospace';
            timeText.id = 'timer-display';
            timeText.textContent = formatTime(timeLeft);

            circleWrapper.appendChild(timeText);
            wrapper.appendChild(circleWrapper);
        } else {
            // Simple text display
            const display = document.createElement('div');
            display.style.fontSize = '3rem';
            display.style.fontWeight = '700';
            display.style.fontFamily = 'monospace';
            display.style.color = 'var(--primary)';
            display.id = 'timer-display';
            display.textContent = formatTime(timeLeft);
            wrapper.appendChild(display);
        }

        // Control buttons
        const controls = document.createElement('div');
        controls.style.display = 'flex';
        controls.style.gap = '0.5rem';
        controls.style.justifyContent = 'center';
        controls.style.marginTop = '1rem';

        const startBtn = document.createElement('button');
        startBtn.className = 'btn btn-primary btn-sm';
        startBtn.textContent = 'Bắt đầu';
        startBtn.onclick = start;

        const pauseBtn = document.createElement('button');
        pauseBtn.className = 'btn btn-secondary btn-sm';
        pauseBtn.textContent = 'Tạm dừng';
        pauseBtn.onclick = pause;

        const resetBtn = document.createElement('button');
        resetBtn.className = 'btn btn-secondary btn-sm';
        resetBtn.textContent = 'Đặt lại';
        resetBtn.onclick = reset;

        controls.appendChild(startBtn);
        controls.appendChild(pauseBtn);
        controls.appendChild(resetBtn);
        wrapper.appendChild(controls);

        // Warning message
        const warning = document.createElement('div');
        warning.id = 'timer-warning';
        warning.style.marginTop = '0.5rem';
        warning.style.fontSize = '0.875rem';
        warning.style.color = 'var(--warning)';
        warning.style.fontWeight = '500';
        warning.style.display = 'none';
        wrapper.appendChild(warning);

        container.appendChild(wrapper);

        updateDisplay();

        return {
            element: wrapper,
            start,
            pause,
            reset,
            stop,
            getTimeLeft: () => timeLeft,
            isRunning: () => intervalId !== null
        };
    }

    function start() {
        if (intervalId) return;

        const warning = document.getElementById('timer-warning');
        if (warning) warning.style.display = 'none';

        intervalId = setInterval(() => {
            timeLeft--;
            updateDisplay();

            if (onTick) onTick(timeLeft);

            // Warning when 5 minutes left
            if (timeLeft === 300) {
                showWarning('Còn 5 phút!');
            }
            // Warning when 1 minute left
            if (timeLeft === 60) {
                showWarning('Còn 1 phút! Hãy nhanh lên!');
            }

            if (timeLeft <= 0) {
                stop();
                if (onEnd) onEnd();
                showToast('Hết giờ!', 'warning');
            }
        }, 1000);
    }

    function pause() {
        if (intervalId) {
            clearInterval(intervalId);
            intervalId = null;
        }
    }

    function reset() {
        pause();
        const initialDuration = parseInt(document.getElementById('timer-display')?.dataset?.duration || 60);
        timeLeft = initialDuration;
        updateDisplay();
    }

    function stop() {
        pause();
        if (onEnd) onEnd();
    }

    function updateDisplay() {
        const display = document.getElementById('timer-display');
        if (display) {
            display.textContent = formatTime(timeLeft);
            display.dataset.duration = timeLeft;
        }

        // Update progress circle
        const progress = document.getElementById('timer-progress');
        if (progress) {
            const totalDuration = parseInt(display?.dataset?.initialDuration || timeLeft + (timeLeft > 0 ? 1 : 0));
            const circumference = 2 * Math.PI * ((100 - 6) / 2);
            const offset = circumference - (timeLeft / totalDuration) * circumference;
            progress.setAttribute('stroke-dashoffset', offset);

            // Change color when time is low
            if (timeLeft < 60) {
                progress.setAttribute('stroke', 'var(--error)');
            } else if (timeLeft < 300) {
                progress.setAttribute('stroke', 'var(--warning)');
            }
        }
    }

    function formatTime(seconds) {
        if (seconds < 0) seconds = 0;
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    }

    function showWarning(message) {
        const warning = document.getElementById('timer-warning');
        if (warning) {
            warning.textContent = message;
            warning.style.display = 'block';
        }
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
        create,
        start,
        pause,
        reset,
        stop,
        getTimeLeft: () => timeLeft,
        isRunning: () => intervalId !== null
    };
})();

// Make available globally
window.Timer = Timer;
