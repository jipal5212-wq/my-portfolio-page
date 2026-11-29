/* =========================================================
   LIGHTWEIGHT PORTFOLIO SCRIPT — Ashish Kumar Pal
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
    const viewPanels = document.querySelectorAll('.view-panel');
    const tabPills = document.querySelectorAll('.tab-pill');
    const modeToggle = document.getElementById('mode-toggle');
    const modeLabel = document.getElementById('mode-toggle-label');
    let labStarted = false;

    // ── View Switching (Tab Mode vs Full Page Mode) ──
    function switchView(viewName, scrollSelector) {
        if (!document.body.classList.contains('full-scroll')) {
            viewPanels.forEach(panel => {
                panel.classList.toggle('active', panel.dataset.viewName === viewName);
            });
        }

        tabPills.forEach(pill => {
            const active = pill.dataset.view === viewName;
            pill.classList.toggle('active', active);
            pill.setAttribute('aria-selected', String(active));
        });

        if (viewName === 'work' && !labStarted) {
            labStarted = true;
            window.dispatchEvent(new CustomEvent('start-lab'));
        }

        if (scrollSelector) {
            const target = document.querySelector(scrollSelector);
            if (target) {
                requestAnimationFrame(() => {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                });
                return;
            }
        }

        if (!document.body.classList.contains('full-scroll')) {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
            const panel = document.getElementById(`view-${viewName}`);
            if (panel) panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }

    tabPills.forEach(pill => {
        pill.addEventListener('click', () => switchView(pill.dataset.view));
    });

    document.querySelectorAll('[data-goto-view]').forEach(btn => {
        btn.addEventListener('click', () => {
            switchView(btn.dataset.gotoView, btn.dataset.scroll || null);
        });
    });

    document.querySelectorAll('[data-view-target]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            switchView(link.dataset.viewTarget);
        });
    });

    if (modeToggle && modeLabel) {
        modeToggle.addEventListener('click', () => {
            const isFull = document.body.classList.toggle('full-scroll');
            modeLabel.textContent = isFull ? 'Tab View' : 'Full Page';
            if (isFull && !labStarted) {
                labStarted = true;
                window.dispatchEvent(new CustomEvent('start-lab'));
            }
        });
    }

    // Deep-link hash support (#projects -> work, #contact -> connect, etc.)
    const hashToView = {
        '#overview': 'overview',
        '#ai-lab': 'work',
        '#projects': 'work',
        '#achievements': 'skills',
        '#skills': 'skills',
        '#experience': 'journey',
        '#blog': 'connect',
        '#tictactoe': 'connect',
        '#contact': 'connect'
    };

    if (window.location.hash && hashToView[window.location.hash]) {
        switchView(hashToView[window.location.hash], window.location.hash);
    }

    // ── Lightweight Role Typewriter ──
    const roleTypedEl = document.getElementById('role-typed');
    if (roleTypedEl) {
        const phrases = [
            'Framework-Free AI Agents & C++ Contest Solving',
            'ICPC 2026-27 · 400+ LeetCode · 1010 Codeforces',
            'IsroPR (7-Language Voice AI) & Agentic RAG',
            '549 GitHub Contributions · B.Tech AI & ML (9.34 CGPA)'
        ];
        let pIdx = 0;
        let cIdx = phrases[0].length;
        let deleting = false;

        function stepRole() {
            const word = phrases[pIdx];
            if (deleting) {
                cIdx--;
                roleTypedEl.textContent = word.slice(0, cIdx);
                if (cIdx === 0) {
                    deleting = false;
                    pIdx = (pIdx + 1) % phrases.length;
                    setTimeout(stepRole, 300);
                    return;
                }
                setTimeout(stepRole, 24);
            } else {
                cIdx++;
                roleTypedEl.textContent = word.slice(0, cIdx);
                if (cIdx === word.length) {
                    deleting = true;
                    setTimeout(stepRole, 2200);
                    return;
                }
                setTimeout(stepRole, 40);
            }
        }

        setTimeout(() => { deleting = true; stepRole(); }, 2000);
    }

    // ── Interactive AI & CP Workbench ──
    (function initLab() {
        const pipeEl = document.getElementById('lab-pipeline');
        const termEl = document.getElementById('lab-terminal');
        const specEl = document.getElementById('lab-spec');
        const repoEl = document.getElementById('lab-repo-link');
        const tabs = document.querySelectorAll('.lab-tab');
        const replay = document.getElementById('lab-replay');
        if (!pipeEl || !termEl) return;

        const scenarios = {
            agent: {
                spec: 'Modules: simple_python_ai.py · tools.py · memory.py · Ollama',
                repoText: 'Inspect ADVANCED-AI-AGENT →',
                repoUrl: 'https://github.com/jipal5212-wq/ADVANCED-AI-AGENT',
                steps: ['load_chat()', 'stream_chat()', 'tc.index reassembly', 'MAX_STEPS=5', 'os.replace() save'],
                traces: [
                    { step: 0, tag: 'MEM', cls: 'sys', text: '/resume → loaded chats/2026-11-26.json via memory.load_chat()' },
                    { step: 0, tag: 'USER', cls: 'user', text: 'Ashish: "Maternity leave policy and Bangalore weather?"' },
                    { step: 1, tag: 'LLM', cls: 'sys', text: 'OpenAI-compatible Ollama stream=True, tools=TOOLS' },
                    { step: 2, tag: 'TOOL', cls: 'tool', text: 'search_knowledge_base({"query": "maternity leave"})' },
                    { step: 3, tag: 'TOOL', cls: 'tool', text: 'get_city_weather({"city": "Bangalore"}) via wttr.in' },
                    { step: 4, tag: 'OK', cls: 'ok', text: 'Cited answer (leave_policy.txt #3) saved atomically via os.replace().' }
                ]
            },
            rag: {
                spec: 'Modules: rag.py (NumPy cosine) · chroma_simple.py (HNSW)',
                repoText: 'Read rag.py on GitHub →',
                repoUrl: 'https://github.com/jipal5212-wq/ADVANCED-AI-AGENT/blob/main/rag.py',
                steps: ['load_documents()', 'chunk("\\n\\n")', 'nomic-embed-text', 'cosine_similarity()', 'Cite Source'],
                traces: [
                    { step: 0, tag: 'KB', cls: 'rag', text: 'Loaded 7 .txt files (leave_policy.txt, tech_docs.txt, ...)' },
                    { step: 1, tag: 'RAG', cls: 'rag', text: 'Split sections into chunks & cached vector_store.json' },
                    { step: 2, tag: 'EMB', cls: 'sys', text: 'Embedded chunks; also benchmarked ChromaDB HNSW cosine store' },
                    { step: 3, tag: 'SIM', cls: 'rag', text: 'Top cosine matches: 0.91 [leave_policy.txt #3], 0.84 [medical_policy.txt #1]' },
                    { step: 4, tag: 'OK', cls: 'ok', text: 'Grounded response: "26 weeks paid leave (leave_policy.txt #3)".' }
                ]
            },
            cp: {
                spec: 'Repos: LEETCODE-DAILY (164 files) · Codeforces-DAILY (58 files) · ICPC',
                repoText: 'Browse Codeforces-DAILY →',
                repoUrl: 'https://github.com/jipal5212-wq/Codeforces-DAILY',
                steps: ['Constraints', 'Invariant', 'Complexity', 'C++ Code', 'Accepted'],
                traces: [
                    { step: 0, tag: 'CF', cls: 'user', text: 'Codeforces-DAILY [1913/B - Swap and Delete, 1904/A - Forked!] · N ≤ 2×10⁵' },
                    { step: 1, tag: 'ALGO', cls: 'sys', text: 'LEETCODE-DAILY [0004 Median of Two Sorted Arrays] → Partition Binary Search' },
                    { step: 2, tag: 'MATH', cls: 'rag', text: 'O(log(min(m, n))) time · O(1) space' },
                    { step: 3, tag: 'C++', cls: 'tool', text: 'Handled ±INF boundary splits cleanly for odd & even totals' },
                    { step: 4, tag: 'AC', cls: 'ok', text: 'Accepted! Part of 400+ LeetCode & 1010 Codeforces contest prep.' }
                ]
            }
        };

        let mode = 'agent';
        let timers = [];

        function run(selected) {
            timers.forEach(clearTimeout);
            timers = [];
            mode = selected;
            const d = scenarios[selected];
            specEl.textContent = d.spec;
            repoEl.textContent = d.repoText;
            repoEl.href = d.repoUrl;

            pipeEl.innerHTML = d.steps.map((s, i) => `<span class="pipe-pill" data-i="${i}">${i + 1}. ${s}</span>`).join('');
            termEl.innerHTML = '';
            const pills = pipeEl.querySelectorAll('.pipe-pill');

            d.traces.forEach((t, idx) => {
                timers.push(setTimeout(() => {
                    pills.forEach((p, pi) => {
                        p.classList.toggle('done', pi < t.step);
                        p.classList.toggle('active', pi === t.step);
                    });
                    const row = document.createElement('div');
                    row.className = 'trace-line';
                    const badge = document.createElement('span');
                    badge.className = `trace-tag trace-tag--${t.cls}`;
                    badge.textContent = t.tag;
                    const txt = document.createElement('span');
                    txt.textContent = t.text;
                    row.appendChild(badge);
                    row.appendChild(txt);
                    termEl.appendChild(row);

                    if (idx === d.traces.length - 1) {
                        timers.push(setTimeout(() => {
                            pills.forEach(p => { p.classList.remove('active'); p.classList.add('done'); });
                        }, 350));
                    }
                }, idx * 360));
            });
        }

        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                labStarted = true;
                tabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                run(tab.dataset.mode);
            });
        });

        if (replay) replay.addEventListener('click', () => run(mode));
        window.addEventListener('start-lab', () => run(mode));
    })();

    // ── Project Filters ──
    const filterBtns = document.querySelectorAll('#project-filters .filter-btn');
    const projectCards = document.querySelectorAll('#projects-grid .paper-card, .cards-grid .paper-card[data-category]');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.dataset.filter;
            projectCards.forEach(card => {
                const match = filter === 'all' || card.dataset.category === filter;
                card.classList.toggle('hidden', !match);
            });
        });
    });

    // ── Engineering Notes Tabs ──
    const noteBtns = document.querySelectorAll('.blog-tab-btn');
    const noteCards = document.querySelectorAll('.note-card');
    noteBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            noteBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            noteCards.forEach(c => c.classList.toggle('hidden-note', c.id !== btn.dataset.note));
        });
    });

    // ── Contact Form (Draft Mailto) ──
    const form = document.getElementById('contact-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            form.querySelectorAll('.form-group').forEach(g => g.classList.remove('error'));

            const name = document.getElementById('form-name').value.trim();
            const email = document.getElementById('form-email').value.trim();
            const msg = document.getElementById('form-message').value.trim();
            const status = document.getElementById('form-status');
            let bad = false;

            if (!name) { document.getElementById('form-name').closest('.form-group').classList.add('error'); bad = true; }
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { document.getElementById('form-email').closest('.form-group').classList.add('error'); bad = true; }
            if (!msg) { document.getElementById('form-message').closest('.form-group').classList.add('error'); bad = true; }
            if (bad) return;

            const subject = encodeURIComponent(`Portfolio Note from ${name}`);
            const body = encodeURIComponent(`Hi Ashish,\n\n${msg}\n\nBest,\n${name} (${email})`);
            status.textContent = 'Opening email draft for ashishpal2186@gmail.com...';
            window.location.href = `mailto:ashishpal2186@gmail.com?subject=${subject}&body=${body}`;
        });

        form.querySelectorAll('input, textarea').forEach(el => {
            el.addEventListener('input', () => el.closest('.form-group').classList.remove('error'));
        });
    }

    // ── Tic-Tac-Toe vs Minimax AI ──
    (function initTTT() {
        const board = document.getElementById('ttt-board');
        if (!board) return;

        const cells = board.querySelectorAll('.ttt-cell');
        const statusText = document.getElementById('ttt-status-text');
        const statusIcon = document.querySelector('.ttt-status-icon');
        const resetBtn = document.getElementById('ttt-reset');
        const scoreX = document.getElementById('ttt-score-x');
        const scoreO = document.getElementById('ttt-score-o');
        const scoreD = document.getElementById('ttt-score-draw');
        const factEl = document.getElementById('ttt-fact');
        const diffBtns = document.querySelectorAll('.ttt-diff-btn');

        let state = Array(9).fill('');
        let active = true;
        let turn = 'X';
        let diff = 'easy';
        const scores = { X: 0, O: 0, D: 0 };
        const wins = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
        const facts = [
            'Hard mode uses Minimax game-tree search — it can never lose!',
            'Tic-Tac-Toe has 255,168 possible games and 138 unique winning positions.',
            'In 1952, OXO was one of the earliest AI games programmed on EDSAC.',
            'Cosine similarity ranks chunks in rag.py by measuring vector angles.'
        ];

        function checkWin(p) {
            return wins.find(c => c.every(i => state[i] === p)) || null;
        }

        function reset() {
            state.fill('');
            active = true;
            turn = 'X';
            cells.forEach(c => { c.textContent = ''; c.className = 'ttt-cell'; });
            statusText.textContent = 'Your turn (X)';
            statusIcon.textContent = '✏️';
            factEl.textContent = facts[Math.floor(Math.random() * facts.length)];
        }

        function move(i, p) {
            state[i] = p;
            cells[i].textContent = p;
            cells[i].classList.add(p.toLowerCase());
            const win = checkWin(p);
            if (win) {
                active = false;
                win.forEach(idx => cells[idx].classList.add('winner'));
                if (p === 'X') { scores.X++; scoreX.textContent = scores.X; statusText.textContent = 'You won! 🎉'; statusIcon.textContent = '🏆'; }
                else { scores.O++; scoreO.textContent = scores.O; statusText.textContent = 'AI wins! 🤖'; statusIcon.textContent = '😅'; }
            } else if (!state.includes('')) {
                active = false;
                scores.D++; scoreD.textContent = scores.D;
                statusText.textContent = "It's a draw!";
                statusIcon.textContent = '🤝';
            }
        }

        function minimax(depth, maxing) {
            if (checkWin('O')) return 10 - depth;
            if (checkWin('X')) return depth - 10;
            if (!state.includes('')) return 0;
            let best = maxing ? -Infinity : Infinity;
            for (let i = 0; i < 9; i++) {
                if (!state[i]) {
                    state[i] = maxing ? 'O' : 'X';
                    const val = minimax(depth + 1, !maxing);
                    state[i] = '';
                    best = maxing ? Math.max(best, val) : Math.min(best, val);
                }
            }
            return best;
        }

        function aiPick() {
            const empty = state.map((v, i) => v ? -1 : i).filter(i => i !== -1);
            if (!empty.length) return -1;
            if (diff === 'easy') return empty[Math.floor(Math.random() * empty.length)];
            if (diff === 'medium') {
                for (const p of ['O', 'X']) {
                    for (const i of empty) {
                        state[i] = p;
                        const w = checkWin(p);
                        state[i] = '';
                        if (w) return i;
                    }
                }
                return empty.includes(4) ? 4 : empty[Math.floor(Math.random() * empty.length)];
            }
            let bestScore = -Infinity, bestMove = empty[0];
            for (const i of empty) {
                state[i] = 'O';
                const s = minimax(0, false);
                state[i] = '';
                if (s > bestScore) { bestScore = s; bestMove = i; }
            }
            return bestMove;
        }

        diffBtns.forEach(b => b.addEventListener('click', () => {
            diffBtns.forEach(x => x.classList.remove('active'));
            b.classList.add('active');
            diff = b.dataset.difficulty;
            reset();
        }));

        cells.forEach(c => c.addEventListener('click', () => {
            const i = parseInt(c.dataset.index, 10);
            if (state[i] || !active || turn !== 'X') return;
            move(i, 'X');
            if (active) {
                turn = 'O';
                statusText.textContent = 'AI thinking...';
                statusIcon.textContent = '🤔';
                setTimeout(() => {
                    const pick = aiPick();
                    if (pick !== -1) move(pick, 'O');
                    if (active) { turn = 'X'; statusText.textContent = 'Your turn (X)'; statusIcon.textContent = '✏️'; }
                }, 320);
            }
        }));

        resetBtn.addEventListener('click', reset);
    })();
});
