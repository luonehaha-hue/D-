/**
 * Flashcard Component
 * Component lật thẻ học từ vựng
 */

const Flashcard = (function() {
    let currentIndex = 0;
    let cards = [];
    let onFlip = null;
    let onNext = null;
    let onPrevious = null;

    function create(container, options = {}) {
        const {
            cards: cardData = [],
            autoFlip = false,
            flipDelay = 3000,
            showControls = true,
            onCardFlip,
            onCardChange
        } = options;

        cards = cardData;
        currentIndex = 0;
        onFlip = onCardFlip;
        onNext = onCardChange;

        const wrapper = document.createElement('div');
        wrapper.className = 'flashcard-wrapper';
        wrapper.style.maxWidth = '500px';
        wrapper.style.margin = '0 auto';

        // Counter
        const counter = document.createElement('div');
        counter.className = 'flashcard-counter';
        counter.style.textAlign = 'center';
        counter.style.marginBottom = '1rem';
        counter.style.color = '#6b7280';
        counter.style.fontSize = '0.875rem';
        wrapper.appendChild(counter);

        // Flashcard container
        const cardContainer = document.createElement('div');
        cardContainer.className = 'flashcard-container';
        cardContainer.style.perspective = '1000px';
        cardContainer.style.marginBottom = showControls ? '1.5rem' : '0';

        const cardInner = document.createElement('div');
        cardInner.className = 'flashcard-inner';
        cardInner.style.position = 'relative';
        cardInner.style.width = '100%';
        cardInner.style.height = '300px';
        cardInner.style.transition = 'transform 0.6s';
        cardInner.style.transformStyle = 'preserve-3d';
        cardInner.style.cursor = 'pointer';

        // Front
        const cardFront = document.createElement('div');
        cardFront.className = 'flashcard-front';
        cardFront.style.position = 'absolute';
        cardFront.style.width = '100%';
        cardFront.style.height = '100%';
        cardFront.style.backfaceVisibility = 'hidden';
        cardFront.style.borderRadius = '1rem';
        cardFront.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
        cardFront.style.display = 'flex';
        cardFront.style.flexDirection = 'column';
        cardFront.style.alignItems = 'center';
        cardFront.style.justifyContent = 'center';
        cardFront.style.padding = '2rem';
        cardFront.style.boxShadow = '0 20px 40px rgba(0,0,0,0.2)';
        cardFront.style.color = 'white';

        const word = document.createElement('div');
        word.className = 'flashcard-word';
        word.style.fontSize = '2rem';
        word.style.fontWeight = '700';
        word.style.marginBottom = '0.5rem';
        word.id = 'flashcard-word';
        word.textContent = '';

        const pronunciation = document.createElement('div');
        pronunciation.className = 'flashcard-pronunciation';
        pronunciation.style.fontSize = '1rem';
        pronunciation.style.opacity = '0.8';
        pronunciation.style.marginBottom = '1rem';
        pronunciation.id = 'flashcard-pronunciation';
        pronunciation.textContent = '';

        const partOfSpeech = document.createElement('div');
        partOfSpeech.className = 'flashcard-pos';
        partOfSpeech.style.fontSize = '0.875rem';
        partOfSpeech.style.background = 'rgba(255,255,255,0.2)';
        partOfSpeech.style.padding = '0.25rem 0.75rem';
        partOfSpeech.style.borderRadius = '9999px';
        partOfSpeech.id = 'flashcard-pos';
        partOfSpeech.textContent = '';

        const tapHint = document.createElement('div');
        tapHint.style.fontSize = '0.75rem';
        tapHint.style.opacity = '0.7';
        tapHint.style.marginTop = 'auto';
        tapHint.textContent = '👆 Nhấn để lật thẻ';

        cardFront.appendChild(word);
        cardFront.appendChild(pronunciation);
        cardFront.appendChild(partOfSpeech);
        cardFront.appendChild(tapHint);

        // Back
        const cardBack = document.createElement('div');
        cardBack.className = 'flashcard-back';
        cardBack.style.position = 'absolute';
        cardBack.style.width = '100%';
        cardBack.style.height = '100%';
        cardBack.style.backfaceVisibility = 'hidden';
        cardBack.style.transform = 'rotateY(180deg)';
        cardBack.style.borderRadius = '1rem';
        cardBack.style.background = 'white';
        cardBack.style.display = 'flex';
        cardBack.style.flexDirection = 'column';
        cardBack.style.padding = '2rem';
        cardBack.style.boxShadow = '0 20px 40px rgba(0,0,0,0.1)';

        const meaningEn = document.createElement('div');
        meaningEn.className = 'flashcard-meaning-en';
        meaningEn.style.fontSize = '1.5rem';
        meaningEn.style.fontWeight = '600';
        meaningEn.style.color = '#374151';
        meaningEn.style.marginBottom = '0.5rem';
        meaningEn.id = 'flashcard-meaning-en';
        meaningEn.textContent = '';

        const meaningVi = document.createElement('div');
        meaningVi.className = 'flashcard-meaning-vi';
        meaningVi.style.fontSize = '1.125rem';
        meaningVi.style.color = '#6b7280';
        meaningVi.style.marginBottom = '1rem';
        meaningVi.id = 'flashcard-meaning-vi';
        meaningVi.textContent = '';

        const exampleEn = document.createElement('div');
        exampleEn.className = 'flashcard-example-en';
        exampleEn.style.fontSize = '0.875rem';
        exampleEn.style.fontStyle = 'italic';
        exampleEn.style.color = '#9ca3af';
        exampleEn.style.marginBottom = '0.5rem';
        exampleEn.id = 'flashcard-example-en';
        exampleEn.textContent = '';

        const exampleVi = document.createElement('div');
        exampleVi.className = 'flashcard-example-vi';
        exampleVi.style.fontSize = '0.875rem';
        exampleVi.style.color = '#d1d5db';
        exampleVi.id = 'flashcard-example-vi';
        exampleVi.textContent = '';

        const tapHintBack = document.createElement('div');
        tapHintBack.style.fontSize = '0.75rem';
        tapHintBack.style.color = '#9ca3af';
        tapHintBack.style.marginTop = 'auto';
        tapHintBack.textContent = '👆 Nhấn để lật lại';

        cardBack.appendChild(meaningEn);
        cardBack.appendChild(meaningVi);
        cardBack.appendChild(exampleEn);
        cardBack.appendChild(exampleVi);
        cardBack.appendChild(tapHintBack);

        cardInner.appendChild(cardFront);
        cardInner.appendChild(cardBack);
        cardContainer.appendChild(cardInner);

        cardContainer.addEventListener('click', () => {
            toggleFlip();
        });

        wrapper.appendChild(cardContainer);

        // Controls
        if (showControls) {
            const controls = document.createElement('div');
            controls.className = 'flashcard-controls';
            controls.style.display = 'flex';
            controls.style.gap = '1rem';
            controls.style.justifyContent = 'center';

            const prevBtn = document.createElement('button');
            prevBtn.className = 'btn btn-secondary btn-sm';
            prevBtn.textContent = '← Trước';
            prevBtn.onclick = (e) => {
                e.stopPropagation();
                previous();
            };

            const nextBtn = document.createElement('button');
            nextBtn.className = 'btn btn-primary btn-sm';
            nextBtn.textContent = 'Tiếp →';
            nextBtn.onclick = (e) => {
                e.stopPropagation();
                next();
            };

            controls.appendChild(prevBtn);
            controls.appendChild(nextBtn);
            wrapper.appendChild(controls);
        }

        container.appendChild(wrapper);

        // Render initial card
        renderCard();

        return {
            element: wrapper,
            next,
            previous,
            toggleFlip,
            goTo: (index) => {
                if (index >= 0 && index < cards.length) {
                    currentIndex = index;
                    cardInner.style.transform = 'rotateY(0deg)';
                    renderCard();
                }
            },
            getCurrentIndex: () => currentIndex,
            getCards: () => cards,
            shuffle: () => {
                cards = shuffleArray(cards);
                currentIndex = 0;
                renderCard();
            }
        };
    }

    function renderCard() {
        if (cards.length === 0) return;

        const card = cards[currentIndex];
        document.getElementById('flashcard-word').textContent = card.word;
        document.getElementById('flashcard-pronunciation').textContent = card.pronunciation || '';
        document.getElementById('flashcard-pos').textContent = card.part_of_speech || '';
        document.getElementById('flashcard-meaning-en').textContent = card.meaning_en || '';
        document.getElementById('flashcard-meaning-vi').textContent = card.meaning_vi || '';
        document.getElementById('flashcard-example-en').textContent = card.example_en || '';
        document.getElementById('flashcard-example-vi').textContent = card.example_vi || '';

        // Update counter
        const counter = document.querySelector('.flashcard-counter');
        if (counter) {
            counter.textContent = `${currentIndex + 1} / ${cards.length}`;
        }

        // Reset flip
        const cardInner = document.querySelector('.flashcard-inner');
        if (cardInner) {
            cardInner.style.transform = 'rotateY(0deg)';
        }

        if (onNext) onNext(card, currentIndex);
    }

    function toggleFlip() {
        const cardInner = document.querySelector('.flashcard-inner');
        if (cardInner) {
            const currentTransform = cardInner.style.transform;
            if (currentTransform === 'rotateY(180deg)') {
                cardInner.style.transform = 'rotateY(0deg)';
                if (onFlip) onFlip(false);
            } else {
                cardInner.style.transform = 'rotateY(180deg)';
                if (onFlip) onFlip(true);
            }
        }
    }

    function next() {
        if (currentIndex < cards.length - 1) {
            currentIndex++;
            renderCard();
        } else {
            showToast('Đã hết thẻ!', 'info');
        }
    }

    function previous() {
        if (currentIndex > 0) {
            currentIndex--;
            renderCard();
        }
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
        create,
        shuffleArray
    };
})();

// Make available globally
window.Flashcard = Flashcard;
