const ST = [
            { id: 'Idle', x: 70, y: 70, out: [] },
            { id: 'Fill1', x: 210, y: 70, out: ['valve', 'lock'] },
            { id: 'Wash', x: 350, y: 70, out: ['motor', 'lock'] },
            { id: 'Drain1', x: 490, y: 70, out: ['pump', 'lock'] },
            { id: 'Fill2', x: 630, y: 70, out: ['valve', 'lock'] },
            { id: 'Rinse', x: 630, y: 200, out: ['motor', 'lock'] },
            { id: 'Drain2', x: 490, y: 200, out: ['pump', 'lock'] },
            { id: 'Spin', x: 350, y: 200, out: ['motor', 'pump', 'lock'] },
            { id: 'Done', x: 210, y: 200, out: ['buzzer'], acc: true },
            { id: 'Error', x: 70, y: 200, out: ['buzzer'], err: true }
        ];

        const SYM = [
            ['s', 'start'],
            ['f', 'water full'],
            ['t', 'timer done'],
            ['e', 'drum empty'],
            ['d', 'door open'],
            ['r', 'reset']
        ];

        const D = {
            Idle: { s: 'Fill1' },
            Fill1: { f: 'Wash' },
            Wash: { t: 'Drain1' },
            Drain1: { e: 'Fill2' },
            Fill2: { f: 'Rinse' },
            Rinse: { t: 'Drain2' },
            Drain2: { e: 'Spin' },
            Spin: { t: 'Done' },
            Done: { r: 'Idle' },
            Error: { r: 'Idle' }
        };

        ['Fill1', 'Wash', 'Drain1', 'Fill2', 'Rinse', 'Drain2', 'Spin']
            .forEach(k => D[k].d = 'Error');

        const LAMPS = [
            ['valve', 'Inlet valve'],
            ['motor', 'Drum motor'],
            ['pump', 'Drain pump'],
            ['lock', 'Door lock'],
            ['buzzer', 'Buzzer']
        ];

        const $ = id => document.getElementById(id);
        const by = id => ST.find(s => s.id === id);

        let cur = 'Idle';
        let timer = null;

        const NS = 'http://www.w3.org/2000/svg';
        const R = 34;


        // Create SVG Elements
        function mk(t, a, p) {
            const e = document.createElementNS(NS, t);

            for (const k in a) {
                e.setAttribute(k, a[k]);
            }

            p && p.appendChild(e);

            return e;
        }


        // Draw State Diagram
        function drawDiagram() {
            const svg = $('dia');

            const defs = mk('defs', {}, svg);

            const m = mk('marker', {
                id: 'ar',
                viewBox: '0 0 10 10',
                refX: 9,
                refY: 5,
                markerWidth: 7,
                markerHeight: 7,
                orient: 'auto-start-reverse'
            }, defs);

            mk('path', {
                d: 'M0 0L10 5L0 10z',
                fill: 'var(--mut)'
            }, m);

            // Start arrow
            mk('line', {
                x1: 8,
                y1: 70,
                x2: 70 - R,
                y2: 70,
                class: 'edge',
                'marker-end': 'url(#ar)'
            }, svg);

            const drawn = [];

            for (const a in D) {
                for (const sym in D[a]) {

                    const b = D[a][sym];

                    if (sym === 'd') continue;

                    const A = by(a);
                    const B = by(b);

                    const dx = B.x - A.x;
                    const dy = B.y - A.y;
                    const L = Math.hypot(dx, dy);

                    const ux = dx / L;
                    const uy = dy / L;

                    const x1 = A.x + ux * R;
                    const y1 = A.y + uy * R;

                    const x2 = B.x - ux * (R + 2);
                    const y2 = B.y - uy * (R + 2);

                    mk('line', {
                        x1,
                        y1,
                        x2,
                        y2,
                        class: 'edge',
                        'marker-end': 'url(#ar)'
                    }, svg);

                    const t = mk('text', {
                        x: (x1 + x2) / 2 - uy * 14,
                        y: (y1 + y2) / 2 + ux * 14 + 5,
                        class: 'elab'
                    }, svg);

                    t.textContent = sym;
                }
            }

            // Door-open hint
            const busY = 290;

            mk('path', {
                d: 'M350 234V' + busY + 'H70V234',
                class: 'edge',
                stroke: 'var(--bad)',
                'stroke-dasharray': '5 4',
                'marker-end': 'url(#ar)'
            }, svg);

            const t = mk('text', {
                x: 210,
                y: busY - 6,
                class: 'elab',
                fill: 'var(--bad)',
                style: 'fill:var(--bad)'
            }, svg);

            t.textContent = 'd  (from Fill1 … Spin)';

            ST.forEach(s => {

                const g = mk('g', {
                    class: 'node' +
                        (s.acc ? ' acc' : '') +
                        (s.err ? ' err' : ''),
                    id: 'n-' + s.id
                }, svg);

                mk('circle', {
                    cx: s.x,
                    cy: s.y,
                    r: R
                }, g);

                if (s.acc) {
                    mk('circle', {
                        cx: s.x,
                        cy: s.y,
                        r: R - 5,
                        class: 'ring'
                    }, g);
                }

                mk('text', {
                    x: s.x,
                    y: s.y + 4
                }, g).textContent = s.id;

            });
        }


        // Draw Transition Table
        function drawTable() {
            const t = $('tbl');

            let h = '<tr><th>State</th>' +
                SYM.map(s => '<th>' + s[0] + '</th>').join('') +
                '</tr>';

            ST.forEach(s => {

                h += '<tr id="r-' + s.id + '"><td>' +
                    (s === ST[0] ? '→ ' : '') +
                    (s.acc ? '* ' : '') +
                    s.id +
                    '</td>';

                SYM.forEach(([c]) => {

                    const n = D[s.id][c];

                    h += n
                        ? '<td>' + n + '</td>'
                        : '<td class="self">·</td>';

                });

                h += '</tr>';
            });

            t.innerHTML = h;
        }


        // Draw Input Controls and Lamps
        function drawControls() {

            $('btns').innerHTML = SYM.map(([c, n]) =>
                '<button data-s="' + c + '">' +
                '<b>' + c + '</b>' + n +
                '</button>'
            ).join('');

            $('btns').onclick = e => {

                const b = e.target.closest('button');

                if (b) {
                    feed(b.dataset.s);
                }
            };

            $('lamps').innerHTML = LAMPS.map(([k, n]) =>
                '<span class="lamp" id="l-' + k + '">' +
                '<i></i>' + n +
                '</span>'
            ).join('');
        }


        // Update Current State and Output Lamps
        function render() {

            ST.forEach(s => {

                $('n-' + s.id).classList.toggle('cur', s.id === cur);

                $('r-' + s.id).classList.toggle('cur', s.id === cur);

            });

            $('cur').textContent = cur;

            const o = by(cur).out;

            LAMPS.forEach(([k]) => {
                $('l-' + k).classList.toggle('on', o.includes(k));
            });
        }


        // Add Event Log
        function log(msg, cls) {

            const d = document.createElement('div');

            d.textContent = msg;

            if (cls) {
                d.className = cls;
            }

            $('log').appendChild(d);
            $('log').scrollTop = 1e9;
        }


        // Process Input Symbol
        function feed(c) {

            const n = D[cur][c];

            if (n) {

                log(cur + '  --' + c + '-->  ' + n);

                cur = n;

            } else {

                log(cur + '  --' + c + '-->  ' + cur + '  (ignored)', 'ign');

            }

            render();
        }


        // Reset Simulator
        function reset() {

            clearInterval(timer);

            timer = null;
            cur = 'Idle';

            $('log').innerHTML = '';
            $('ver').textContent = '';
            $('ver').className = 'verdict';

            render();

            log('Machine at q0 = Idle', 'ign');
        }


        // Run Automatic Washing Cycle
        function auto() {

            reset();

            const seq = 'sfteftet'.split('');

            let i = 0;

            timer = setInterval(() => {

                if (i >= seq.length) {

                    clearInterval(timer);
                    timer = null;

                    return;
                }

                feed(seq[i++]);

            }, 700);
        }


        // Test Input String
        function test() {

            const s = $('str').value.trim().toLowerCase();
            const v = $('ver');

            clearInterval(timer);

            let q = 'Idle';
            let trace = ['Idle'];

            for (const c of s) {

                if (!SYM.some(x => x[0] === c)) {

                    v.className = 'verdict no';

                    v.textContent =
                        'Invalid symbol "' + c +
                        '". Alphabet is {s, f, t, e, d, r}.';

                    return;
                }

                q = D[q][c] || q;

                trace.push(q);
            }

            const ok = by(q).acc;

            v.className = 'verdict ' + (ok ? 'ok' : 'no');

            v.textContent =
                (ok ? 'Accepted' : 'Rejected') +
                '. Ends in ' + q +
                '. Path: ' + trace.join(' → ');
        }


        // Event Listeners
        $('auto').onclick = auto;
        $('rst').onclick = reset;
        $('test').onclick = test;

        $('str').addEventListener('keydown', e => {

            if (e.key === 'Enter') {
                test();
            }

        });


        // Initialize Simulator
        drawDiagram();
        drawTable();
        drawControls();
        reset();
