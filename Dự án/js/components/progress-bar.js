/**
 * Progress Bar Component
 * Hiển thị progress bar với nhiều styles
 */

const ProgressBar = (function() {
    function create(container, options = {}) {
        const {
            type = 'linear', // 'linear' or 'circle'
            value = 0,
            max = 100,
            showLabel = true,
            color = 'primary',
            size = 'medium',
            animated = true
        } = options;

        if (type === 'linear') {
            return createLinear(container, { value, max, showLabel, color, size, animated });
        } else {
            return createCircle(container, { value, max, showLabel, color, size, animated });
        }
    }

    function createLinear(container, options) {
        const wrapper = document.createElement('div');
        wrapper.className = 'progress-linear-wrapper';
        wrapper.style.marginBottom = '1rem';

        if (options.showLabel) {
            const labelRow = document.createElement('div');
            labelRow.style.display = 'flex';
            labelRow.style.justifyContent = 'space-between';
            labelRow.style.marginBottom = '0.5rem';

            const label = document.createElement('span');
            label.className = 'progress-label';
            label.textContent = options.label || 'Tiến độ';
            label.style.fontSize = '0.875rem';
            label.style.color = '#6b7280';

            const valueText = document.createElement('span');
            valueText.className = 'progress-value';
            valueText.textContent = `${Math.round(options.value)}%`;
            valueText.style.fontSize = '0.875rem';
            valueText.style.fontWeight = '600';
            valueText.style.color = getColor(options.color);

            labelRow.appendChild(label);
            labelRow.appendChild(valueText);
            wrapper.appendChild(labelRow);
        }

        const progress = document.createElement('div');
        progress.className = 'progress';
        progress.style.height = options.size === 'small' ? '6px' : options.size === 'large' ? '12px' : '8px';
        progress.style.borderRadius = '9999px';
        progress.style.background = '#e5e7eb';
        progress.style.overflow = 'hidden';

        const bar = document.createElement('div');
        bar.className = `progress-bar progress-bar-${options.color}`;
        bar.style.height = '100%';
        bar.style.width = `${Math.min(100, Math.max(0, options.value))}%`;
        bar.style.background = getGradient(options.color);
        bar.style.transition = options.animated ? 'width 0.5s ease' : 'none';

        progress.appendChild(bar);
        wrapper.appendChild(progress);

        container.appendChild(wrapper);

        return {
            element: wrapper,
            bar: bar,
            valueText: options.showLabel ? wrapper.querySelector('.progress-value') : null,
            setValue: (newValue) => {
                bar.style.width = `${Math.min(100, Math.max(0, newValue))}%`;
                if (options.showLabel) {
                    valueText.textContent = `${Math.round(newValue)}%`;
                }
            }
        };
    }

    function createCircle(container, options) {
        const wrapper = document.createElement('div');
        wrapper.className = 'progress-circle-wrapper';
        wrapper.style.display = 'flex';
        wrapper.style.flexDirection = 'column';
        wrapper.style.alignItems = 'center';
        wrapper.style.gap = '0.5rem';

        const size = options.size === 'small' ? 80 : options.size === 'large' ? 160 : 120;
        const strokeWidth = options.size === 'small' ? 6 : options.size === 'large' ? 12 : 8;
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
        fillCircle.setAttribute('stroke', getColor(options.color));
        fillCircle.setAttribute('stroke-width', strokeWidth);
        fillCircle.setAttribute('stroke-linecap', 'round');
        fillCircle.setAttribute('stroke-dasharray', circumference);
        fillCircle.setAttribute('stroke-dashoffset', circumference);
        fillCircle.style.transition = options.animated ? 'stroke-dashoffset 0.5s ease' : 'none';
        fillCircle.id = 'progress-circle-fill';

        svg.appendChild(bgCircle);
        svg.appendChild(fillCircle);
        wrapper.appendChild(svg);

        if (options.showLabel) {
            const text = document.createElement('div');
            text.className = 'progress-circle-text';
            text.style.position = 'absolute';
            text.style.top = '50%';
            text.style.left = '50%';
            text.style.transform = 'translate(-50%, -50%)';
            text.style.fontSize = options.size === 'small' ? '1rem' : options.size === 'large' ? '2rem' : '1.5rem';
            text.style.fontWeight = '700';
            text.style.color = '#374151';
            text.textContent = `${Math.round(options.value)}%`;
            text.id = 'progress-circle-text';

            const textWrapper = document.createElement('div');
            textWrapper.style.position = 'relative';
            textWrapper.style.width = `${size}px`;
            textWrapper.style.height = `${size}px`;
            textWrapper.appendChild(svg);
            textWrapper.appendChild(text);
            wrapper.appendChild(textWrapper);
        } else {
            wrapper.appendChild(svg);
        }

        container.appendChild(wrapper);

        const setValue = (newValue) => {
            const percent = Math.min(100, Math.max(0, newValue));
            const offset = circumference - (percent / 100) * circumference;
            fillCircle.setAttribute('stroke-dashoffset', offset);
            if (options.showLabel) {
                document.getElementById('progress-circle-text').textContent = `${Math.round(percent)}%`;
            }
        };

        // Initial set
        setTimeout(() => setValue(options.value), 50);

        return {
            element: wrapper,
            setValue
        };
    }

    function getColor(color) {
        const colors = {
            primary: '#4f46e5',
            secondary: '#0ea5e9',
            success: '#10b981',
            warning: '#f59e0b',
            error: '#ef4444',
            info: '#3b82f6'
        };
        return colors[color] || colors.primary;
    }

    function getGradient(color) {
        const gradients = {
            primary: 'linear-gradient(90deg, #4f46e5, #6366f1)',
            secondary: 'linear-gradient(90deg, #0ea5e9, #38bdf8)',
            success: 'linear-gradient(90deg, #10b981, #34d399)',
            warning: 'linear-gradient(90deg, #f59e0b, #fbbf24)',
            error: 'linear-gradient(90deg, #ef4444, #f87171)',
            info: 'linear-gradient(90deg, #3b82f6, #60a5fa)'
        };
        return gradients[color] || gradients.primary;
    }

    function createStatCard(container, options) {
        const card = document.createElement('div');
        card.className = 'stat-card';
        card.style.animation = 'fadeIn 0.3s ease';

        if (options.icon) {
            const icon = document.createElement('div');
            icon.className = 'stat-icon';
            icon.style.fontSize = '2rem';
            icon.style.marginBottom = '0.5rem';
            icon.textContent = options.icon;
            card.appendChild(icon);
        }

        const value = document.createElement('div');
        value.className = 'stat-value';
        value.style.color = options.color || 'var(--primary)';
        value.textContent = options.value || '0';
        card.appendChild(value);

        const label = document.createElement('div');
        label.className = 'stat-label';
        label.textContent = options.label || '';
        card.appendChild(label);

        if (options.subtitle) {
            const subtitle = document.createElement('div');
            subtitle.style.fontSize = '0.75rem';
            subtitle.style.color = '#9ca3af';
            subtitle.style.marginTop = '0.25rem';
            subtitle.textContent = options.subtitle;
            card.appendChild(subtitle);
        }

        container.appendChild(card);

        return {
            element: card,
            value: value,
            update: (newValue) => {
                value.textContent = newValue;
            }
        };
    }

    // Public API
    return {
        create,
        createStatCard,
        getColor,
        getGradient
    };
})();

// Make available globally
window.ProgressBar = ProgressBar;
