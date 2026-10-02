/* =========================================
   Portfolio — JavaScript
   Ashish Kumar Pal
   ========================================= */

document.addEventListener('DOMContentLoaded', () => {

    // ──────────── Navbar Scroll Effect ────────────
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section, .hero');

    window.addEventListener('scroll', () => {
        // Shrink navbar on scroll
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active nav link highlighting
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // ──────────── Mobile Navigation Toggle ────────────
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-links');

    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('open');
        });

        // Close menu on link click
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('active');
                navMenu.classList.remove('open');
            });
        });
    }

    // ──────────── Stat Counter Animation ────────────
    const statNumbers = document.querySelectorAll('.stat-number');
    let statsAnimated = false;

    function animateStats() {
        if (statsAnimated) return;
        const statsSection = document.querySelector('.hero-stats');
        if (!statsSection) return;

        const rect = statsSection.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            statsAnimated = true;
            statNumbers.forEach(num => {
                const target = parseInt(num.getAttribute('data-target'));
                const duration = 1500;
                const start = performance.now();

                function update(currentTime) {
                    const elapsed = currentTime - start;
                    const progress = Math.min(elapsed / duration, 1);
                    // Ease-out cubic
                    const eased = 1 - Math.pow(1 - progress, 3);
                    num.textContent = Math.round(target * eased);
                    if (progress < 1) {
                        requestAnimationFrame(update);
                    }
                }
                requestAnimationFrame(update);
            });
        }
    }

    window.addEventListener('scroll', animateStats);
    animateStats(); // Check on load

    // ──────────── Skill Bar Animation ────────────
    const skillFills = document.querySelectorAll('.skill-fill');

    function animateSkillBars() {
        skillFills.forEach(bar => {
            const rect = bar.getBoundingClientRect();
            if (rect.top < window.innerHeight - 50) {
                const width = bar.getAttribute('data-width');
                bar.style.width = `${width}%`;
            }
        });
    }

    window.addEventListener('scroll', animateSkillBars);

    // ──────────── Scroll Reveal Animation ────────────
    function addRevealClasses() {
        const revealTargets = document.querySelectorAll(
            '.section-header, .about-text, .about-cards, .skill-card, .exp-card, .contact-card, .contact-subtitle, .project-card, .project-filters, .contact-form-wrapper, .contact-sidebar, .ttt-intro, .ttt-game-area, .ttt-sidebar'
        );
        revealTargets.forEach(el => el.classList.add('reveal'));
    }
    addRevealClasses();

    function handleReveal() {
        const reveals = document.querySelectorAll('.reveal');
        reveals.forEach((el, index) => {
            const rect = el.getBoundingClientRect();
            const isVisible = rect.top < window.innerHeight - 80;
            if (isVisible) {
                // Stagger animation for sibling cards
                setTimeout(() => {
                    el.classList.add('visible');
                }, index * 60);
            }
        });
    }

    window.addEventListener('scroll', handleReveal);
    handleReveal(); // Check on load

    // ──────────── Project Filters ────────────
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active state
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filter === 'all' || category === filter) {
                    card.classList.remove('hidden');
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });

    // ──────────── Contact Form Handling ────────────
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Clear previous errors
            document.querySelectorAll('.form-group').forEach(g => g.classList.remove('error'));

            const name = document.getElementById('form-name').value.trim();
            const email = document.getElementById('form-email').value.trim();
            const message = document.getElementById('form-message').value.trim();
            const submitBtn = document.getElementById('form-submit');
            const statusEl = document.getElementById('form-status');

            let hasError = false;

            if (!name) {
                document.getElementById('form-name').closest('.form-group').classList.add('error');
                hasError = true;
            }

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!email || !emailRegex.test(email)) {
                document.getElementById('form-email').closest('.form-group').classList.add('error');
                hasError = true;
            }

            if (!message) {
                document.getElementById('form-message').closest('.form-group').classList.add('error');
                hasError = true;
            }

            if (hasError) return;

            // Show loading state
            submitBtn.classList.add('loading');
            statusEl.textContent = '';
            statusEl.className = 'form-status';

            // Simulate sending (replace with actual API call)
            setTimeout(() => {
                submitBtn.classList.remove('loading');
                submitBtn.classList.add('success');
                statusEl.textContent = 'Message sent successfully! I\'ll get back to you soon.';
                statusEl.classList.add('success');

                // Reset form after delay
                setTimeout(() => {
                    contactForm.reset();
                    submitBtn.classList.remove('success');
                    statusEl.textContent = '';
                    statusEl.className = 'form-status';
                }, 3000);
            }, 1500);
        });

        // Clear error on input
        document.querySelectorAll('.form-input').forEach(input => {
            input.addEventListener('input', () => {
                input.closest('.form-group').classList.remove('error');
            });
        });
    }

    // ──────────── Smooth Scroll for all anchor links ────────────
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // ──────────── Tic-Tac-Toe Game ────────────
    (function initTicTacToe() {
        const board = document.getElementById('ttt-board');
        if (!board) return;

        const cells = document.querySelectorAll('.ttt-cell');
        const statusEl = document.getElementById('ttt-status');
        const statusText = document.getElementById('ttt-status-text');
        const statusIcon = document.querySelector('.ttt-status-icon');
        const resetBtn = document.getElementById('ttt-reset');
        const scoreXEl = document.getElementById('ttt-score-x');
        const scoreOEl = document.getElementById('ttt-score-o');
        const scoreDrawEl = document.getElementById('ttt-score-draw');
        const factEl = document.getElementById('ttt-fact');
        const diffBtns = document.querySelectorAll('.ttt-diff-btn');

        let gameState = ['', '', '', '', '', '', '', '', ''];
        let isGameActive = true;
        let currentPlayer = 'X'; // Human is X
        let difficulty = 'easy';
        let scores = { X: 0, O: 0, draw: 0 };

        const winConditions = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
            [0, 3, 6], [1, 4, 7], [2, 5, 8], // cols
            [0, 4, 8], [2, 4, 6]              // diagonals
        ];

        const funFacts = [
            "Tic-Tac-Toe has 255,168 possible games, but only 138 unique winning positions!",
            "The game dates back to ancient Egypt around 1300 BC!",
            "If both players play perfectly, the game always ends in a draw.",
            "The center square is the most powerful position to control.",
            "There are 362,880 ways to place X's and O's on the board.",
            "In 1952, it was one of the first games programmed on a computer (OXO).",
            "Corner openings give the first player the most winning chances.",
            "A perfect AI can never lose — only win or draw!",
            "The game is called 'Noughts and Crosses' in the UK.",
            "Mathematically, X has 131,184 ways to win and O has 77,904."
        ];

        // ── Difficulty handlers ──
        diffBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                diffBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                difficulty = btn.getAttribute('data-difficulty');
                resetGame();
            });
        });

        // ── Cell click handler ──
        cells.forEach(cell => {
            cell.addEventListener('click', () => {
                const index = parseInt(cell.getAttribute('data-index'));
                if (gameState[index] !== '' || !isGameActive || currentPlayer !== 'X') return;

                makeMove(index, 'X');

                if (isGameActive) {
                    currentPlayer = 'O';
                    statusText.textContent = "AI is thinking...";
                    statusIcon.textContent = '🤔';

                    // Small delay for AI to feel "real"
                    setTimeout(() => {
                        const aiMove = getAIMove();
                        if (aiMove !== -1) {
                            makeMove(aiMove, 'O');
                            if (isGameActive) {
                                currentPlayer = 'X';
                                statusText.textContent = "Your turn (X)";
                                statusIcon.textContent = '✏️';
                            }
                        }
                    }, 400 + Math.random() * 300);
                }
            });
        });

        // ── Reset ──
        resetBtn.addEventListener('click', resetGame);

        function resetGame() {
            gameState = ['', '', '', '', '', '', '', '', ''];
            isGameActive = true;
            currentPlayer = 'X';

            cells.forEach(cell => {
                cell.textContent = '';
                cell.classList.remove('x', 'o', 'taken', 'winner', 'game-over');
            });

            statusEl.className = 'ttt-status';
            statusText.textContent = "Your turn (X)";
            statusIcon.textContent = '✏️';

            // Remove any confetti
            board.querySelectorAll('.ttt-confetti').forEach(c => c.remove());

            // Show a new fun fact
            factEl.textContent = funFacts[Math.floor(Math.random() * funFacts.length)];
        }

        function makeMove(index, player) {
            gameState[index] = player;
            const cell = cells[index];
            cell.textContent = player;
            cell.classList.add(player.toLowerCase(), 'taken');

            const result = checkWin(player);
            if (result) {
                isGameActive = false;
                cells.forEach(c => c.classList.add('game-over'));

                // Highlight winning cells
                result.forEach(i => cells[i].classList.add('winner'));

                if (player === 'X') {
                    scores.X++;
                    scoreXEl.textContent = scores.X;
                    bumpScore(scoreXEl);
                    statusEl.className = 'ttt-status win';
                    statusText.textContent = "You won! 🎉";
                    statusIcon.textContent = '🏆';
                    spawnConfetti();
                } else {
                    scores.O++;
                    scoreOEl.textContent = scores.O;
                    bumpScore(scoreOEl);
                    statusEl.className = 'ttt-status lose';
                    statusText.textContent = "AI wins! 🤖";
                    statusIcon.textContent = '😅';
                }
            } else if (!gameState.includes('')) {
                isGameActive = false;
                cells.forEach(c => c.classList.add('game-over'));
                scores.draw++;
                scoreDrawEl.textContent = scores.draw;
                bumpScore(scoreDrawEl);
                statusEl.className = 'ttt-status draw';
                statusText.textContent = "It's a draw!";
                statusIcon.textContent = '🤝';
            }
        }

        function checkWin(player) {
            for (const condition of winConditions) {
                if (condition.every(i => gameState[i] === player)) {
                    return condition;
                }
            }
            return null;
        }

        function bumpScore(el) {
            el.classList.remove('bump');
            void el.offsetWidth; // force reflow
            el.classList.add('bump');
        }

        function spawnConfetti() {
            const colors = ['#d94040', '#3b6b9c', '#6a9f5b', '#e07830', '#7b5ea7', '#f0c330'];
            for (let i = 0; i < 24; i++) {
                const confetti = document.createElement('div');
                confetti.className = 'ttt-confetti';
                confetti.style.left = `${Math.random() * 300}px`;
                confetti.style.top = `${Math.random() * 100}px`;
                confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                confetti.style.animationDelay = `${Math.random() * 0.5}s`;
                confetti.style.width = `${4 + Math.random() * 6}px`;
                confetti.style.height = confetti.style.width;
                board.appendChild(confetti);
                setTimeout(() => confetti.remove(), 1500);
            }
        }

        // ── AI Logic ──
        function getAIMove() {
            const empty = gameState.map((v, i) => v === '' ? i : -1).filter(i => i !== -1);
            if (empty.length === 0) return -1;

            if (difficulty === 'easy') {
                return empty[Math.floor(Math.random() * empty.length)];
            }

            if (difficulty === 'medium') {
                // Try to win
                for (const i of empty) {
                    gameState[i] = 'O';
                    if (checkWin('O')) { gameState[i] = ''; return i; }
                    gameState[i] = '';
                }
                // Try to block
                for (const i of empty) {
                    gameState[i] = 'X';
                    if (checkWin('X')) { gameState[i] = ''; return i; }
                    gameState[i] = '';
                }
                // Take center
                if (empty.includes(4)) return 4;
                // Random corner
                const corners = [0, 2, 6, 8].filter(c => empty.includes(c));
                if (corners.length) return corners[Math.floor(Math.random() * corners.length)];
                // Random
                return empty[Math.floor(Math.random() * empty.length)];
            }

            // Hard — Minimax
            let bestScore = -Infinity;
            let bestMove = empty[0];

            for (const i of empty) {
                gameState[i] = 'O';
                const score = minimax(gameState, 0, false);
                gameState[i] = '';
                if (score > bestScore) {
                    bestScore = score;
                    bestMove = i;
                }
            }
            return bestMove;
        }

        function minimax(state, depth, isMaximizing) {
            if (checkWin('O')) return 10 - depth;
            if (checkWin('X')) return depth - 10;
            const empty = state.filter(v => v === '').length;
            if (empty === 0) return 0;

            if (isMaximizing) {
                let best = -Infinity;
                for (let i = 0; i < 9; i++) {
                    if (state[i] === '') {
                        state[i] = 'O';
                        best = Math.max(best, minimax(state, depth + 1, false));
                        state[i] = '';
                    }
                }
                return best;
            } else {
                let best = Infinity;
                for (let i = 0; i < 9; i++) {
                    if (state[i] === '') {
                        state[i] = 'X';
                        best = Math.min(best, minimax(state, depth + 1, true));
                        state[i] = '';
                    }
                }
                return best;
            }
        }
    })();
});
