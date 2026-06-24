/**
 * Audio Player Component
 * Custom audio player cho listening exercises
 */

const AudioPlayer = (function() {
    let audio = null;
    let onEnded = null;
    let onTimeUpdate = null;
    let onPlay = null;
    let onPause = null;

    function create(container, options = {}) {
        const {
            src = '',
            autoPlay = false,
            showTranscript = false,
            transcript = '',
            onEnded: endedCallback,
            onTimeUpdate: timeCallback,
            onPlay: playCallback,
            onPause: pauseCallback
        } = options;

        onEnded = endedCallback;
        onTimeUpdate = timeCallback;
        onPlay = playCallback;
        onPause = pauseCallback;

        const wrapper = document.createElement('div');
        wrapper.className = 'audio-player';
        wrapper.style.background = 'white';
        wrapper.style.borderRadius = '1rem';
        wrapper.style.padding = '1.5rem';
        wrapper.style.boxShadow = 'var(--shadow-md)';
        wrapper.style.marginBottom = '1.5rem';

        // Header với controls
        const header = document.createElement('div');
        header.style.display = 'flex';
        header.style.alignItems = 'center';
        header.style.gap = '1rem';
        header.style.marginBottom = '1rem';

        // Play/Pause button
        const playBtn = document.createElement('button');
        playBtn.className = 'btn btn-primary btn-lg';
        playBtn.style.width = '60px';
        playBtn.style.height = '60px';
        playBtn.style.borderRadius = '50%';
        playBtn.style.display = 'flex';
        playBtn.style.alignItems = 'center';
        playBtn.style.justifyContent = 'center';
        playBtn.style.fontSize = '1.5rem';
        playBtn.style.flexShrink = '0';
        playBtn.id = 'audio-play-btn';
        playBtn.textContent = '▶';
        playBtn.onclick = togglePlay;

        // Progress area
        const progressArea = document.createElement('div');
        progressArea.style.flex = '1';
        progressArea.style.display = 'flex';
        progressArea.style.flexDirection = 'column';
        progressArea.style.gap = '0.5rem';

        // Time display
        const timeDisplay = document.createElement('div');
        timeDisplay.style.display = 'flex';
        timeDisplay.style.justifyContent = 'space-between';
        timeDisplay.style.fontSize = '0.875rem';
        timeDisplay.style.color = '#6b7280';

        const currentTime = document.createElement('span');
        currentTime.id = 'audio-current-time';
        currentTime.textContent = '0:00';

        const duration = document.createElement('span');
        duration.id = 'audio-duration';
        duration.textContent = '0:00';

        timeDisplay.appendChild(currentTime);
        timeDisplay.appendChild(duration);
        progressArea.appendChild(timeDisplay);

        // Progress bar
        const progressBar = document.createElement('input');
        progressBar.type = 'range';
        progressBar.min = 0;
        progressBar.max = 100;
        progressBar.value = 0;
        progressBar.style.width = '100%';
        progressBar.style.height = '6px';
        progressBar.style.borderRadius = '3px';
        progressBar.style.cursor = 'pointer';
        progressBar.style.accentColor = 'var(--primary)';
        progressBar.id = 'audio-progress';

        progressBar.addEventListener('input', (e) => {
            if (audio) {
                const time = (e.target.value / 100) * audio.duration;
                audio.currentTime = time;
            }
        });

        progressArea.appendChild(progressBar);

        header.appendChild(playBtn);
        header.appendChild(progressArea);

        // Speed control
        const speedControl = document.createElement('div');
        speedControl.style.display = 'flex';
        speedControl.style.alignItems = 'center';
        speedControl.style.gap = '0.5rem';

        const speedLabel = document.createElement('span');
        speedLabel.textContent = 'Tốc độ:';
        speedLabel.style.fontSize = '0.875rem';
        speedLabel.style.color = '#6b7280';

        const speedSelect = document.createElement('select');
        speedSelect.className = 'form-control';
        speedSelect.style.width = 'auto';
        speedSelect.style.padding = '0.25rem 0.5rem';
        speedSelect.style.fontSize = '0.875rem';

        [0.5, 0.75, 1, 1.25, 1.5].forEach(speed => {
            const option = document.createElement('option');
            option.value = speed;
            option.textContent = speed === 1 ? 'Bình thường' : `${speed}x`;
            if (speed === 1) option.selected = true;
            speedSelect.appendChild(option);
        });

        speedSelect.addEventListener('change', (e) => {
            if (audio) {
                audio.playbackRate = parseFloat(e.target.value);
            }
        });

        speedControl.appendChild(speedLabel);
        speedControl.appendChild(speedSelect);

        // Transcript toggle
        const transcriptControl = document.createElement('button');
        transcriptControl.className = 'btn btn-secondary btn-sm';
        transcriptControl.textContent = '📝 Hiện Transcript';
        transcriptControl.style.display = showTranscript ? 'block' : 'none';
        transcriptControl.onclick = () => {
            const transcriptDiv = document.getElementById('audio-transcript');
            if (transcriptDiv) {
                transcriptDiv.style.display = transcriptDiv.style.display === 'none' ? 'block' : 'none';
                transcriptControl.textContent = transcriptDiv.style.display === 'none' ? '📝 Hiện Transcript' : '📝 Ẩn Transcript';
            }
        };

        // Assemble
        wrapper.appendChild(header);
        wrapper.appendChild(speedControl);

        if (showTranscript && transcript) {
            const transcriptDiv = document.createElement('div');
            transcriptDiv.id = 'audio-transcript';
            transcriptDiv.style.marginTop = '1rem';
            transcriptDiv.style.padding = '1rem';
            transcriptDiv.style.background = '#f9fafb';
            transcriptDiv.style.borderRadius = '0.5rem';
            transcriptDiv.style.display = 'block';
            transcriptDiv.style.fontSize = '0.875rem';
            transcriptDiv.style.lineHeight = '1.6';
            transcriptDiv.style.color = '#374151';
            transcriptDiv.innerHTML = transcript.replace(/\n/g, '<br>');
            wrapper.appendChild(transcriptDiv);
        }

        container.appendChild(wrapper);

        // Setup audio
        if (src) {
            loadAudio(src);
        }

        return {
            element: wrapper,
            load: loadAudio,
            play: () => audio?.play(),
            pause: () => audio?.pause(),
            stop: () => {
                if (audio) {
                    audio.pause();
                    audio.currentTime = 0;
                }
            },
            getCurrentTime: () => audio?.currentTime || 0,
            getDuration: () => audio?.duration || 0
        };
    }

    function loadAudio(src) {
        if (audio) {
            audio.pause();
            audio.removeEventListener('ended', handleEnded);
            audio.removeEventListener('timeupdate', handleTimeUpdate);
        }

        audio = new Audio(src);
        audio.addEventListener('ended', handleEnded);
        audio.addEventListener('timeupdate', handleTimeUpdate);
        audio.addEventListener('loadedmetadata', () => {
            document.getElementById('audio-duration').textContent = formatTime(audio.duration);
        });

        if (onEnded) onEnded();
    }

    function togglePlay() {
        if (!audio) return;

        const btn = document.getElementById('audio-play-btn');

        if (audio.paused) {
            audio.play();
            btn.textContent = '⏸';
            if (onPlay) onPlay();
        } else {
            audio.pause();
            btn.textContent = '▶';
            if (onPause) onPause();
        }
    }

    function handleEnded() {
        const btn = document.getElementById('audio-play-btn');
        if (btn) btn.textContent = '▶';
        if (onEnded) onEnded();
    }

    function handleTimeUpdate() {
        if (!audio) return;

        const progress = document.getElementById('audio-progress');
        const currentTime = document.getElementById('audio-current-time');

        if (progress && audio.duration) {
            progress.value = (audio.currentTime / audio.duration) * 100;
        }

        if (currentTime) {
            currentTime.textContent = formatTime(audio.currentTime);
        }

        if (onTimeUpdate) onTimeUpdate(audio.currentTime, audio.duration);
    }

    function formatTime(seconds) {
        if (isNaN(seconds)) return '0:00';
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    }

    // Public API
    return {
        create,
        formatTime
    };
})();

// Make available globally
window.AudioPlayer = AudioPlayer;
