/* =========================================
   Portfolio — JavaScript
   Ashish Kumar Pal — Agentic AI & Competitive Programming
   ========================================= */

document.addEventListener('DOMContentLoaded', () => {

    // ──────────── Scroll Progress & Navbar Scroll Effect ────────────
    const scrollProgress = document.getElementById('scroll-progress');
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section, .hero');

    function handleScrollUI() {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (scrollProgress && docHeight > 0) {
            const pct = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
            scrollProgress.style.width = `${pct}%`;
        }

        if (navbar) {
            navbar.classList.toggle('scrolled', scrollTop > 50);
        }

        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 130;
            if (scrollTop >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', handleScrollUI, { passive: true });
    handleScrollUI();

    // ──────────── Mobile Navigation Toggle ────────────
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-links');

    if (navToggle && navMenu) {
        function closeMobileNav() {
            navToggle.classList.remove('active');
            navMenu.classList.remove('open');
            navToggle.setAttribute('aria-expanded', 'false');
        }

        navToggle.addEventListener('click', () => {
            const isOpen = navMenu.classList.toggle('open');
            navToggle.classList.toggle('active', isOpen);
            navToggle.setAttribute('aria-expanded', String(isOpen));
        });

        navLinks.forEach(link => {
            link.addEventListener('click', closeMobileNav);
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && navMenu.classList.contains('open')) {
                closeMobileNav();
            }
        });

        document.addEventListener('click', (e) => {
            if (navMenu.classList.contains('open') && !navMenu.contains(e.target) && !navToggle.contains(e.target)) {
                closeMobileNav();
            }
        });
    }

    // ──────────── Hero Role Typewriter ────────────
    const roleTypedEl = document.getElementById('role-typed');
    if (roleTypedEl) {
        const phrases = [
            'Writing Framework-Free AI Agents & C++ Contest Solutions',
            'ICPC 2026-27 · 400+ LeetCode · 1010 Codeforces Max',
            'Shipping IsroPR (7-Language Voice AI) & Agentic RAG',
            '549 GitHub Contributions · B.Tech AI & ML (9.34 CGPA)'
        ];
        let phraseIdx = 0;
        let charIdx = phrases[0].length;
        let isDeleting = false;

        function tickRole() {
            const currentPhrase = phrases[phraseIdx];
            if (isDeleting) {
                charIdx--;
                roleTypedEl.textContent = currentPhrase.slice(0, charIdx);
                if (charIdx === 0) {
                    isDeleting = false;
                    phraseIdx = (phraseIdx + 1) % phrases.length;
                    setTimeout(tickRole, 320);
                    return;
                }
                setTimeout(tickRole, 26);
            } else {
                charIdx++;
                roleTypedEl.textContent = currentPhrase.slice(0, charIdx);
                if (charIdx === currentPhrase.length) {
                    isDeleting = true;
                    setTimeout(tickRole, 2100);
                    return;
                }
                setTimeout(tickRole, 45);
            }
        }

        setTimeout(() => {
            isDeleting = true;
            tickRole();
        }, 1800);
    }

    // ──────────── Stat Counter Animation (supports decimals) ────────────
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
                const target = parseFloat(num.getAttribute('data-target'));
                const decimals = parseInt(num.getAttribute('data-decimals') || '0', 10);
                const duration = 1400;
                const start = performance.now();

                function update(currentTime) {
                    const elapsed = currentTime - start;
                    const progress = Math.min(elapsed / duration, 1);
                    const eased = 1 - Math.pow(1 - progress, 3);
                    const value = target * eased;
                    num.textContent = decimals > 0 ? value.toFixed(decimals) : Math.round(value);
                    if (progress < 1) {
                        requestAnimationFrame(update);
                    } else {
                        num.textContent = decimals > 0 ? target.toFixed(decimals) : target;
                    }
                }
                requestAnimationFrame(update);
            });
        }
    }

    window.addEventListener('scroll', animateStats, { passive: true });
    animateStats();

    // ──────────── Skill Bar & Scroll Reveal (IntersectionObserver) ────────────
    const skillFills = document.querySelectorAll('.skill-fill');
    const revealTargets = document.querySelectorAll(
        '.section-header, .track-card, .about-text, .about-cards, .achievements-board, .module-strip, .lab-notebook, .skill-card, .project-filters, .project-card, .cp-event-banner, .exp-card, .hardware-strip, .blog-tabs, .blog-card, .contact-form-wrapper, .contact-sidebar, .ttt-intro, .ttt-game-area, .ttt-sidebar'
    );
    revealTargets.forEach(el => el.classList.add('reveal'));

    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.01, rootMargin: '0px 0px -20px 0px' });

        revealTargets.forEach(el => revealObserver.observe(el));

        const skillObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const bar = entry.target;
                    bar.style.width = `${bar.getAttribute('data-width')}%`;
                    observer.unobserve(bar);
                }
            });
        }, { threshold: 0.15 });

        skillFills.forEach(bar => skillObserver.observe(bar));
    } else {
        revealTargets.forEach(el => el.classList.add('visible'));
        skillFills.forEach(bar => {
            bar.style.width = `${bar.getAttribute('data-width')}%`;
        });
    }

    // ──────────── Interactive Agentic AI & CP Workbench ────────────
    (function initEngineeringLab() {
        const pipelineEl = document.getElementById('lab-pipeline');
        const terminalEl = document.getElementById('lab-terminal');
        const specEl = document.getElementById('lab-spec');
        const repoLinkEl = document.getElementById('lab-repo-link');
        const tabBtns = document.querySelectorAll('.lab-tab');
        const replayBtn = document.getElementById('lab-replay');

        if (!pipelineEl || !terminalEl) return;

        const scenarios = {
            agent: {
                spec: 'Modules: simple_python_ai.py · tools.py · memory.py · OpenAI Python SDK · Ollama',
                repoText: 'Inspect ADVANCED-AI-AGENT on GitHub →',
                repoUrl: 'https://github.com/jipal5212-wq/ADVANCED-AI-AGENT',
                steps: [
                    'memory.load_chat()',
                    'stream_chat(history)',
                    'Reassemble tc.index',
                    'run_tool() [MAX=5]',
                    'os.replace() Save'
                ],
                traces: [
                    { step: 0, tag: 'MEM', cls: 'sys', text: '/resume → loaded chats/2026-11-26.json via memory.load_chat()' },
                    { step: 0, tag: 'USER', cls: 'user', text: 'Ashish: "What is our maternity leave policy and current Bangalore weather?"' },
                    { step: 1, tag: 'LLM', cls: 'sys', text: 'stream_chat() → OpenAI-compatible Ollama stream=True, tools=TOOLS' },
                    { step: 2, tag: 'TOOL', cls: 'tool', text: 'Delta reassembly [idx=0] → search_knowledge_base({"query": "maternity leave"})' },
                    { step: 3, tag: 'TOOL', cls: 'tool', text: 'Delta reassembly [idx=1] → get_city_weather({"city": "Bangalore"}) via wttr.in' },
                    { step: 3, tag: 'SYS', cls: 'sys', text: 'Round 2/5 inside MAX_STEPS guard · Ctrl+C safe KeyboardInterrupt catch ready' },
                    { step: 4, tag: 'OK', cls: 'ok', text: 'Cited answer streamed (leave_policy.txt #3) & saved atomically via tmp + os.replace().' }
                ]
            },
            rag: {
                spec: 'Modules: rag.py (NumPy cosine + vector_store.json) · chroma_simple.py (HNSW cosine)',
                repoText: 'Read rag.py & chroma_simple.py →',
                repoUrl: 'https://github.com/jipal5212-wq/ADVANCED-AI-AGENT/blob/main/rag.py',
                steps: [
                    'load_documents()',
                    'chunk_document("\\n\\n")',
                    'get_embedding()',
                    'cosine_similarity()',
                    'Source Citation'
                ],
                traces: [
                    { step: 0, tag: 'KB', cls: 'rag', text: 'Loaded 7 .txt KB files: leave_policy.txt, medical_policy.txt, tech_docs.txt...' },
                    { step: 1, tag: 'RAG', cls: 'rag', text: 'chunk_document() split by "\\n\\n" sections → cached in vector_store.json' },
                    { step: 2, tag: 'EMB', cls: 'sys', text: 'Embedded via nomic-embed-text; also tested chromadb.PersistentClient("./chromadbStorage")' },
                    { step: 3, tag: 'SIM', cls: 'rag', text: 'Top-2 cosine matches: 0.91 [leave_policy.txt #3], 0.84 [medical_policy.txt #1]' },
                    { step: 4, tag: 'OK', cls: 'ok', text: 'Grounded prompt returned: "26 weeks paid leave (leave_policy.txt #3)".' }
                ]
            },
            cp: {
                spec: 'Repos: LEETCODE-DAILY (164 files) · Codeforces-DAILY (58 files) · ICPC 2026–27',
                repoText: 'Browse Codeforces-DAILY (C++) →',
                repoUrl: 'https://github.com/jipal5212-wq/Codeforces-DAILY',
                steps: [
                    'Constraint Bounds',
                    'Invariant / Pattern',
                    'Complexity Proof',
                    'C++ Fast I/O Code',
                    'Accepted Verdict'
                ],
                traces: [
                    { step: 0, tag: 'CF', cls: 'user', text: 'Codeforces-DAILY [1913/B - Swap and Delete, 1904/A - Forked!] · N ≤ 2×10⁵' },
                    { step: 1, tag: 'ALGO', cls: 'sys', text: 'LEETCODE-DAILY [0004 Median of Two Sorted Arrays] → Partition Binary Search' },
                    { step: 2, tag: 'MATH', cls: 'rag', text: 'Time O(log(min(m, n))) · Space O(1) — zero extra merge array allocation' },
                    { step: 3, tag: 'C++', cls: 'tool', text: 'Checked ±INF sentinel bounds for i=0 and i=m splits; verified odd/even median' },
                    { step: 4, tag: 'AC', cls: 'ok', text: 'Accepted! Archived cleanly in C++ alongside 400+ LeetCode & 1010 CF Rating.' }
                ]
            }
        };

        let activeMode = 'agent';
        let activeTimers = [];
        let labStarted = false;

        function clearTimers() {
            activeTimers.forEach(id => clearTimeout(id));
            activeTimers = [];
        }

        function runScenario(mode) {
            clearTimers();
            activeMode = mode;
            const data = scenarios[mode];

            specEl.textContent = data.spec;
            repoLinkEl.textContent = data.repoText;
            repoLinkEl.href = data.repoUrl;

            pipelineEl.innerHTML = `<div class="pipe-title">Execution Pipeline</div>` +
                data.steps.map((label, idx) => `
                    <div class="pipe-node" data-step="${idx}">
                        <span class="pipe-step-num">${idx + 1}</span>
                        <span>${label}</span>
                    </div>
                `).join('');

            terminalEl.innerHTML = '';
            const nodes = pipelineEl.querySelectorAll('.pipe-node');

            data.traces.forEach((item, idx) => {
                const timer = setTimeout(() => {
                    nodes.forEach((node, nIdx) => {
                        node.classList.remove('active');
                        if (nIdx < item.step) node.classList.add('done');
                        if (nIdx === item.step) node.classList.add('active');
                    });

                    const line = document.createElement('div');
                    line.className = 'trace-line';
                    const tagEl = document.createElement('span');
                    tagEl.className = `trace-tag trace-tag--${item.cls}`;
                    tagEl.textContent = item.tag;
                    const textEl = document.createElement('span');
                    textEl.textContent = item.text;
                    line.appendChild(tagEl);
                    line.appendChild(textEl);
                    terminalEl.appendChild(line);

                    if (idx === data.traces.length - 1) {
                        const finishTimer = setTimeout(() => {
                            nodes.forEach(node => {
                                node.classList.remove('active');
                                node.classList.add('done');
                            });
                        }, 450);
                        activeTimers.push(finishTimer);
                    }
                }, idx * 420);
                activeTimers.push(timer);
            });
        }

        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                labStarted = true;
                tabBtns.forEach(b => {
                    b.classList.remove('active');
                    b.setAttribute('aria-selected', 'false');
                });
                btn.classList.add('active');
                btn.setAttribute('aria-selected', 'true');
                runScenario(btn.getAttribute('data-mode'));
            });
        });

        if (replayBtn) {
            replayBtn.addEventListener('click', () => {
                labStarted = true;
                runScenario(activeMode);
            });
        }

        if ('IntersectionObserver' in window) {
            const labObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting && !labStarted) {
                        labStarted = true;
                        runScenario(activeMode);
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.1 });
            labObserver.observe(document.getElementById('ai-lab'));
        } else {
            runScenario(activeMode);
        }
    })();

    // ──────────── Project Filters ────────────
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filter === 'all' || category === filter) {
                    card.classList.remove('hidden');
                    card.classList.add('visible');
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });

    // ──────────── Engineering Notebook (Blog) Tabs ────────────
    const blogTabBtns = document.querySelectorAll('.blog-tab-btn');
    const blogCards = document.querySelectorAll('.blog-card');

    blogTabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-note');
            blogTabBtns.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-selected', 'false');
            });
            btn.classList.add('active');
            btn.setAttribute('aria-selected', 'true');

            blogCards.forEach(card => {
                if (card.id === targetId) {
                    card.classList.remove('hidden-note');
                    card.classList.add('visible');
                } else {
                    card.classList.add('hidden-note');
                }
            });
        });
    });

    // ──────────── Contact Form Handling (opens pre-filled mailto) ────────────
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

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

            submitBtn.classList.add('loading');
            statusEl.textContent = '';
            statusEl.className = 'form-status';

            const subject = encodeURIComponent(`Portfolio Note from ${name}`);
            const body = encodeURIComponent(`Hi Ashish,\n\n${message}\n\nBest,\n${name} (${email})`);
            const mailtoUrl = `mailto:ashishpal2186@gmail.com?subject=${subject}&body=${body}`;

            setTimeout(() => {
                submitBtn.classList.remove('loading');
                submitBtn.classList.add('success');
                statusEl.textContent = 'Email draft ready! Launching your mail app for ashishpal2186@gmail.com.';
                statusEl.classList.add('success');
                window.location.href = mailtoUrl;

                setTimeout(() => {
                    contactForm.reset();
                    submitBtn.classList.remove('success');
                    statusEl.textContent = '';
                    statusEl.className = 'form-status';
                }, 4000);
            }, 600);
        });

        document.querySelectorAll('.form-input').forEach(input => {
            input.addEventListener('input', () => {
                input.closest('.form-group').classList.remove('error');
            });
        });
    }

    // ──────────── Smooth Scroll for all anchor links ────────────
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (!href || href === '#') return;
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // ──────────── Tic-Tac-Toe Game (Minimax AI) ────────────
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
        let currentPlayer = 'X';
        let difficulty = 'easy';
        let scores = { X: 0, O: 0, draw: 0 };

        const winConditions = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8],
            [0, 3, 6], [1, 4, 7], [2, 5, 8],
            [0, 4, 8], [2, 4, 6]
        ];

        const funFacts = [
            "Tic-Tac-Toe has 255,168 possible games, but only 138 unique winning positions!",
            "Hard mode uses the Minimax algorithm — the classic zero-sum game-tree search!",
            "If both players play perfectly under Minimax, the game always ends in a draw.",
            "In 1952, OXO (Tic-Tac-Toe) was one of the first AI games ever programmed on EDSAC.",
            "Cosine similarity powers RAG retrieval by measuring the angle between embedding vectors!",
            "Tool-calling agents turn unstructured LLM reasoning into strict JSON Schema execution.",
            "Corner openings give the first player the highest number of winning branches.",
            "A depth-penalized Minimax score prefers faster wins and slower losses."
        ];

        diffBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                diffBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                difficulty = btn.getAttribute('data-difficulty');
                resetGame();
            });
        });

        cells.forEach(cell => {
            cell.addEventListener('click', () => {
                const index = parseInt(cell.getAttribute('data-index'), 10);
                if (gameState[index] !== '' || !isGameActive || currentPlayer !== 'X') return;

                makeMove(index, 'X');

                if (isGameActive) {
                    currentPlayer = 'O';
                    statusText.textContent = "AI is thinking...";
                    statusIcon.textContent = '🤔';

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
                    }, 380 + Math.random() * 250);
                }
            });
        });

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

            board.querySelectorAll('.ttt-confetti').forEach(c => c.remove());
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
            void el.offsetWidth;
            el.classList.add('bump');
        }

        function spawnConfetti() {
            const colors = ['#d94040', '#3b6b9c', '#6a9f5b', '#e07830', '#7b5ea7', '#f0c330'];
            const boardWidth = board.clientWidth || 300;
            for (let i = 0; i < 24; i++) {
                const confetti = document.createElement('div');
                confetti.className = 'ttt-confetti';
                confetti.style.left = `${Math.random() * boardWidth}px`;
                confetti.style.top = `${Math.random() * 100}px`;
                confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                confetti.style.animationDelay = `${Math.random() * 0.5}s`;
                confetti.style.width = `${4 + Math.random() * 6}px`;
                confetti.style.height = confetti.style.width;
                board.appendChild(confetti);
                setTimeout(() => confetti.remove(), 1500);
            }
        }

        function getAIMove() {
            const empty = gameState.map((v, i) => v === '' ? i : -1).filter(i => i !== -1);
            if (empty.length === 0) return -1;

            if (difficulty === 'easy') {
                return empty[Math.floor(Math.random() * empty.length)];
            }

            if (difficulty === 'medium') {
                for (const i of empty) {
                    gameState[i] = 'O';
                    if (checkWin('O')) { gameState[i] = ''; return i; }
                    gameState[i] = '';
                }
                for (const i of empty) {
                    gameState[i] = 'X';
                    if (checkWin('X')) { gameState[i] = ''; return i; }
                    gameState[i] = '';
                }
                if (empty.includes(4)) return 4;
                const corners = [0, 2, 6, 8].filter(c => empty.includes(c));
                if (corners.length) return corners[Math.floor(Math.random() * corners.length)];
                return empty[Math.floor(Math.random() * empty.length)];
            }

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
