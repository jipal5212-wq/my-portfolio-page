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
        const hasPanel = Array.from(viewPanels).some(p => p.dataset.viewName === viewName);
        if (!hasPanel) return;

        viewPanels.forEach(panel => {
            panel.classList.toggle('active', panel.dataset.viewName === viewName);
        });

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
            let target = null;
            try {
                target = document.querySelector(scrollSelector);
            } catch {
                target = null;
            }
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
            modeToggle.setAttribute('aria-pressed', String(isFull));
            if (isFull && !labStarted) {
                labStarted = true;
                window.dispatchEvent(new CustomEvent('start-lab'));
            }
            if (!isFull) {
                window.scrollTo({ top: 0, behavior: 'smooth' });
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

    function handleHashRoute(rawHash) {
        if (!rawHash || rawHash === '#') return;
        const id = rawHash.slice(1);
        const mappedView = hashToView[rawHash];
        const targetEl = document.getElementById(id);
        const panelView = targetEl ? targetEl.closest('.view-panel')?.dataset.viewName : null;
        const viewName = mappedView || panelView;
        if (!viewName) return;

        if (targetEl && targetEl.classList.contains('note-card')) {
            const noteBtn = document.querySelector(`.blog-tab-btn[data-note="${id}"]`);
            if (noteBtn) noteBtn.click();
        }
        switchView(viewName, targetEl ? `#${CSS.escape(id)}` : null);
    }

    // ── Lightweight Role Typewriter ──
    const roleTypedEl = document.getElementById('role-typed');
    if (roleTypedEl) {
        const phrases = [
            'Framework-Free AI Agents & C++ Contest Solving',
            'ICPC 2026-27 · 400+ LeetCode · 1010 Codeforces',
            'Agentic RAG, Local LLMs & C++ Contest Prep',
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
        let currentRunId = 0;

        function run(selected) {
            const d = scenarios[selected];
            if (!d) return;
            timers.forEach(clearTimeout);
            timers = [];
            const runId = ++currentRunId;
            mode = selected;
            if (specEl) specEl.textContent = d.spec;
            if (repoEl) {
                repoEl.textContent = d.repoText;
                repoEl.href = d.repoUrl;
            }

            pipeEl.innerHTML = d.steps.map((s, i) => `<span class="pipe-pill" data-i="${i}">${i + 1}. ${s}</span>`).join('');
            termEl.innerHTML = '';
            const pills = pipeEl.querySelectorAll('.pipe-pill');

            d.traces.forEach((t, idx) => {
                timers.push(setTimeout(() => {
                    if (runId !== currentRunId) return;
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
                            if (runId !== currentRunId) return;
                            pills.forEach(p => { p.classList.remove('active'); p.classList.add('done'); });
                        }, 350));
                    }
                }, idx * 360));
            });
        }

        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                labStarted = true;
                tabs.forEach(t => {
                    t.classList.remove('active');
                    t.setAttribute('aria-selected', 'false');
                });
                tab.classList.add('active');
                tab.setAttribute('aria-selected', 'true');
                run(tab.dataset.mode);
            });
        });

        if (replay) replay.addEventListener('click', () => { labStarted = true; run(mode); });
        window.addEventListener('start-lab', () => run(mode));
        if (labStarted) run(mode);
    })();

    // ── Project Filters ──
    const filterBtns = document.querySelectorAll('#project-filters .filter-btn');
    const projectCards = document.querySelectorAll('#view-work .cards-grid .paper-card[data-category]');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.dataset.filter || 'all';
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
        const nameEl = document.getElementById('form-name');
        const emailEl = document.getElementById('form-email');
        const msgEl = document.getElementById('form-message');
        const status = document.getElementById('form-status');

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            form.querySelectorAll('.form-group').forEach(g => g.classList.remove('error'));
            if (status) status.textContent = '';
            if (!nameEl || !emailEl || !msgEl) return;

            const name = nameEl.value.trim();
            const email = emailEl.value.trim();
            const msg = msgEl.value.trim();
            let firstInvalid = null;

            if (!name) { nameEl.closest('.form-group')?.classList.add('error'); firstInvalid = firstInvalid || nameEl; }
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { emailEl.closest('.form-group')?.classList.add('error'); firstInvalid = firstInvalid || emailEl; }
            if (!msg) { msgEl.closest('.form-group')?.classList.add('error'); firstInvalid = firstInvalid || msgEl; }
            if (firstInvalid) { firstInvalid.focus(); return; }

            const subject = encodeURIComponent(`Portfolio Note from ${name}`);
            const body = encodeURIComponent(`Hi Ashish,\n\n${msg}\n\nBest,\n${name} (${email})`);
            if (status) status.textContent = 'Opening email draft for ashishpal2186@gmail.com...';
            window.location.href = `mailto:ashishpal2186@gmail.com?subject=${subject}&body=${body}`;
        });

        form.querySelectorAll('input, textarea').forEach(el => {
            el.addEventListener('input', () => {
                el.closest('.form-group')?.classList.remove('error');
                if (status) status.textContent = '';
            });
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
        let aiTimer = null;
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

        function setStatus(text, icon) {
            if (statusText) statusText.textContent = text;
            if (statusIcon) statusIcon.textContent = icon;
        }

        function reset() {
            clearTimeout(aiTimer);
            aiTimer = null;
            state.fill('');
            active = true;
            turn = 'X';
            cells.forEach(c => { c.textContent = ''; c.className = 'ttt-cell'; });
            setStatus('Your turn (X)', '✏️');
            if (factEl) factEl.textContent = facts[Math.floor(Math.random() * facts.length)];
        }

        function move(i, p) {
            if (!cells[i]) return;
            state[i] = p;
            cells[i].textContent = p;
            cells[i].classList.add(p.toLowerCase());
            const win = checkWin(p);
            if (win) {
                active = false;
                win.forEach(idx => cells[idx]?.classList.add('winner'));
                if (p === 'X') {
                    scores.X++;
                    if (scoreX) scoreX.textContent = scores.X;
                    setStatus('You won! 🎉', '🏆');
                } else {
                    scores.O++;
                    if (scoreO) scoreO.textContent = scores.O;
                    setStatus('AI wins! 🤖', '😅');
                }
            } else if (!state.includes('')) {
                active = false;
                scores.D++;
                if (scoreD) scoreD.textContent = scores.D;
                setStatus("It's a draw!", '🤝');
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
            diff = b.dataset.difficulty || 'easy';
            reset();
        }));

        cells.forEach(c => c.addEventListener('click', () => {
            const i = parseInt(c.dataset.index, 10);
            if (Number.isNaN(i) || state[i] || !active || turn !== 'X') return;
            move(i, 'X');
            if (active) {
                turn = 'O';
                setStatus('AI thinking...', '🤔');
                clearTimeout(aiTimer);
                aiTimer = setTimeout(() => {
                    aiTimer = null;
                    if (!active || turn !== 'O') return;
                    const pick = aiPick();
                    if (pick !== -1) move(pick, 'O');
                    if (active) { turn = 'X'; setStatus('Your turn (X)', '✏️'); }
                }, 320);
            }
        }));

        if (resetBtn) resetBtn.addEventListener('click', reset);
    })();

    // Route initial deep-link hash after all modules (including AI Lab & Notes) are initialized
    handleHashRoute(window.location.hash);
    window.addEventListener('hashchange', () => handleHashRoute(window.location.hash));
});
