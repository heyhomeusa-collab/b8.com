// Canvas drawing adapted from the approved Brain8 compact studio. Scheduling is owned by LivingBrand.
const TAU = Math.PI * 2;
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const wrap = x => ((x % 1) + 1) % 1;
const rgba = (c, a) => 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + clamp(a, 0, 1).toFixed(4) + ')';
const PALETTES = {
    spectrum: [[255, 91, 111], [181, 104, 246], [106, 165, 255], [56, 226, 173]]
};
const GOLD = [255, 195, 82], WHITE = [244, 248, 255];
function mix(a, b, p) { return a.map((v, i) => Math.round(v + (b[i] - v) * p)); }
function lut() {
    // Same Bernoulli lemniscate / arc-length parameterization as Hub v1.1.
    const raw = [], len = [0], N = 1800, M = 360;
    for (let i = 0; i <= N; i++) {
        const a = i / N * TAU, s = Math.sin(a), c = Math.cos(a), d = 1 + s * s;
        raw.push([c / d, -1.38 * s * c / d, s]);
        if (i)
            len.push(len[i - 1] + Math.hypot(raw[i][0] - raw[i - 1][0], raw[i][1] - raw[i - 1][1]));
    }
    let j = 0;
    const result = [];
    for (let i = 0; i < M; i++) {
        const d = i / M * len[N];
        while (j < N - 1 && len[j + 1] < d)
            j++;
        const f = (d - len[j]) / (len[j + 1] - len[j]);
        result.push(raw[j].map((v, k) => v + (raw[j + 1][k] - v) * f));
    }
    return result;
}
const LUT = lut();
const COUNT = 180;
const GRID = Array.from({ length: COUNT }, (_, i) => { const k = i * 2, p = LUT[k], a = LUT[(k + LUT.length - 1) % LUT.length], b = LUT[(k + 1) % LUT.length]; const dx = b[0] - a[0], dy = b[1] - a[1], n = Math.hypot(dx, dy) || 1; return { p, nx: -dy / n, ny: dx / n, u: i / COUNT, gate: Math.pow(Math.min(1, Math.hypot(p[0], p[1]) * 1.2), .78) }; });
function point(u) { const f = wrap(u) * LUT.length, i = Math.floor(f), q = f - i, a = LUT[i], b = LUT[(i + 1) % LUT.length]; return a.map((v, k) => v + (b[k] - v) * q); }
export function horizontalProjection(ratio, viewportWidth, desktopFactor = 1.55) {
    const baseline = clamp(ratio / 1.05, 1, 1.55);
    if (viewportWidth < 768 || desktopFactor === 1.55) return baseline;
    const blend = clamp((viewportWidth - 768) / (1440 - 768), 0, 1);
    const eased = blend * blend * (3 - 2 * blend);
    return baseline + (desktopFactor - baseline) * eased;
}

export class B8LemniscateField {
    constructor(canvas, options) {
        try {
            this.ctx = canvas.getContext('2d', { alpha: true });
        } catch {
            this.ctx = null;
        }
        this.options = options;
        this.width = 1;
        this.height = 1;
        this.pulseAge = 10;
        this.persps = new Float32Array(COUNT);
    }
    resize(width, height) { this.width = width; this.height = height; }
    // Layout: span most of a portrait center field while maintaining a recognizable 8.
    geometry(t) {
        const { width: w, height: h, options: o } = this, ratio = w / h;
        const portrait = clamp((1.20 - ratio) / .75, 0, 1);
        const angle = (o.angle) * Math.PI / 180;
        const rot = angle + Math.sin(t * .37) * .022;
        const cs = Math.cos(rot), sn = Math.sin(rot);
        const yScale = 1.03 + portrait * .09;
        let mx = 0, my = 0;
        for (const p of LUT) {
            mx = Math.max(mx, Math.abs(p[0] * cs - p[1] * yScale * sn));
            my = Math.max(my, Math.abs(p[0] * sn + p[1] * yScale * cs));
        }
        const scale = Math.min(w * .388 / mx, h * .373 / my) * o.spread;
        const horizontalStretch = horizontalProjection(ratio, o.viewportWidth ?? 0, o.desktopProjection);
        return { cx: w * o.centerX, cy: h * o.centerY, cs, sn, scale, yScale, horizontalStretch, unit: clamp(Math.min(w, h) / 440, .55, 2.6) };
    }
    color(x, t) { const p = PALETTES[this.options.palette]; const v = clamp((x + 1) / 2 + .025 * Math.sin(t * .48), 0, 1) * 3, i = Math.min(2, Math.floor(v)); return mix(p[i], p[i + 1], v - i); }
    project(u, exp = 1, offset = 0, twist = 0) {
        const p = point(u), next = point(u + .002), prior = point(u - .002), g = this.g;
        const dx = next[0] - prior[0], dy = next[1] - prior[1], n = Math.hypot(dx, dy) || 1;
        const gate = Math.pow(Math.min(1, Math.hypot(p[0], p[1]) * 1.2), .78);
        const persp = 1 + .06 * p[2] + .035 * Math.sin(this.t * .8 + u * TAU);
        let x = (p[0] * exp - dy / n * offset * gate) * persp;
        let y = (p[1] * exp + dx / n * offset * gate) * g.yScale * persp;
        y += twist * .16 * p[2] * gate;
        return { x: g.cx + (x * g.cs - y * g.sn) * g.scale * g.horizontalStretch, y: g.cy + (x * g.sn + y * g.cs) * g.scale, z: p[2], rawX: p[0] };
    }
    gridPoint(index, exp, offset, twist) {
        const k = index % COUNT, b = GRID[k], p = b.p, g = this.g, persp = this.persps[k];
        const x = (p[0] * exp + b.nx * offset * b.gate) * persp;
        const y = (p[1] * exp + b.ny * offset * b.gate) * g.yScale * persp + twist * .16 * p[2] * b.gate;
        return { x: g.cx + (x * g.cs - y * g.sn) * g.scale * g.horizontalStretch, y: g.cy + (x * g.sn + y * g.cs) * g.scale };
    }
    gradient(alpha, white = 0) {
        const g = this.g, c = this.ctx, p = PALETTES[this.options.palette];
        const grad = c.createLinearGradient(g.cx - g.cs * g.scale, g.cy - g.sn * g.scale, g.cx + g.cs * g.scale, g.cy + g.sn * g.scale);
        for (let i = 0; i < p.length; i++)
            grad.addColorStop(i / (p.length - 1), rgba(mix(p[i], this.options.theme === 'light' ? [55, 41, 122] : WHITE, white), alpha));
        return grad;
    }
    path(exp = 1, offset = 0, wave = 0, phase = 0, twist = 0) {
        const c = this.ctx;
        c.beginPath();
        for (let i = 0; i <= COUNT; i++) {
            const u = i / COUNT;
            const q = this.gridPoint(i, exp, offset + wave * Math.sin(u * TAU * 2 + phase), twist);
            if (i)
                c.lineTo(q.x, q.y);
            else
                c.moveTo(q.x, q.y);
        }
        c.closePath();
    }
    stroke(exp, offset, wave, phase, width, alpha, white = 0, twist = 0) {
        const c = this.ctx;
        this.path(exp, offset, wave, phase, twist);
        c.lineWidth = width * this.g.unit;
        c.strokeStyle = this.gradient(alpha, white);
        c.stroke();
    }
    ribbon(exp, offset, wave, phase, thickness, alpha, index) {
        const c = this.ctx;
        c.beginPath();
        for (let i = 0; i <= COUNT; i++) {
            const k = i + COUNT / 4, u = k / COUNT;
            const swell = .35 + .65 * Math.pow(Math.sin(u * TAU + phase * .5), 2);
            const o = offset + wave * Math.sin(u * TAU * 2 + phase);
            const p = this.gridPoint(k, exp, o + thickness * swell, index % 2 ? -.8 : .8);
            if (i) c.lineTo(p.x, p.y);
            else c.moveTo(p.x, p.y);
        }
        for (let i = COUNT; i >= 0; i--) {
            const k = i + COUNT / 4, u = k / COUNT;
            const o = offset + wave * Math.sin(u * TAU * 2 + phase);
            const p = this.gridPoint(k, exp, o - thickness * .18, index % 2 ? -.8 : .8);
            c.lineTo(p.x, p.y);
        }
        c.closePath();
        c.fillStyle = this.gradient(alpha, index % 3 === 0 ? .25 : 0);
        c.fill();
        c.strokeStyle = this.gradient(alpha * 1.5, .33);
        c.lineWidth = .75 * this.g.unit;
        c.stroke();
    }
    glow(x, y, r, color, alpha) {
        const c = this.ctx, grad = c.createRadialGradient(x, y, 0, x, y, r);
        grad.addColorStop(0, rgba(color, alpha));
        grad.addColorStop(.23, rgba(color, alpha * .52));
        grad.addColorStop(.58, rgba(color, alpha * .12));
        grad.addColorStop(1, rgba(color, 0));
        c.fillStyle = grad;
        c.fillRect(x - r, y - r, r * 2, r * 2);
    }
    renderAt(seconds) {
        if (this.disposed || !this.ctx)
            return;
        this.t = seconds;
        const c = this.ctx, o = this.options, g = this.g = this.geometry(seconds), q = o.intensity, unit = g.unit, light = o.theme === 'light', surge = Math.exp(-this.pulseAge * 2.8) * o.pulseScale;
        for (let i = 0; i < COUNT; i++) {
            const b = GRID[i];
            this.persps[i] = 1 + .06 * b.p[2] + .035 * Math.sin(seconds * .8 + b.u * TAU);
        }
        c.clearRect(0, 0, this.width, this.height);
        c.save();
        c.lineJoin = 'round';
        c.lineCap = 'round';
        c.globalCompositeOperation = light ? 'source-over' : 'screen';
        const a = (value) => value * q * (light ? .68 : 1);
        // Soft orbital haze is constrained to the same lemniscate, not an unrelated star field.
        for (let k = 0; k < 8; k++) {
            const f = k / 7;
            this.stroke(1.025, 0, .012, 0, 104 - 91 * f, a(.008 + .026 * f), .03);
        }
        // Translucent, curling plasma membranes: alternate mirrored folds, moving in phase.
        for (let j = 0; j < o.ribbonCount; j++) {
            const side = j % 2 === 0 ? 1 : -1, k = Math.floor(j / 2);
            const ph = seconds * .58 + j * .77;
            const pulse = .72 + .28 * Math.sin(seconds * .84 + j * .77);
            this.ribbon(1.015 + k * .072, side * (.025 + k * .023), side * (.057 + k * .013), ph, side * (.065 + k * .019), a((.105 - k * .008) * pulse), j);
        }
        // Traveling concentric ripples.
        for (let i = 0; i < o.rippleCount; i++) {
            const p = wrap(i / o.rippleCount + seconds * .175);
            const env = Math.sin(Math.PI * p) ** .82;
            const exp = .88 + p * .57, phase = seconds * .63 + i * .46;
            const alpha = a(env * .24 * o.rippleStrength * (1 + surge * .4));
            this.stroke(exp, 0, .018, phase, 15 * (1 - p * .38), alpha * .14, .13);
            this.stroke(exp, 0, .018, phase, 1.45 * (1 - p * .30), alpha, .21);
        }
        // Thin braided filaments and the brighter continuous orbit.
        this.stroke(1, 0, 0, 0, 18, a(.095 + surge * .08), .03);
        this.stroke(1, 0, 0, 0, 8, a(.18), .08);
        for (let i = 0; i < 7; i++) {
            const ph = seconds * 1.35 + i * TAU / 7;
            this.stroke(1, .017 * Math.sin(ph), .023 + (i % 3) * .012, ph, 1.1 + (i % 3) * .38, a(.22), .26);
        }
        this.stroke(1, 0, 0, 0, 1.7, a(.86), .48);
        // Focused central energy (kept compact so UI remains readable).
        this.glow(g.cx, g.cy, Math.min(g.scale * .56, 160 * unit), [104, 110, 255], a(.22 + surge * .18));
        this.glow(g.cx, g.cy, 46 * unit, [141, 166, 255], a(.28 + surge * .18));
        this.glow(g.cx, g.cy, 18 * unit, [205, 220, 255], a(.82 + surge * .2));
        // Electrons travel along the arc-length LUT with comet tails, depth ordered.
        const electrons = [];
        const phase = seconds * .165 * o.speed + o.phaseOffset;
        for (let i = 0; i < o.electronCount; i++) {
            const u = wrap(i / o.electronCount + phase);
            const p = this.project(u, 1, .007 * Math.sin(seconds * 1.1 + i * .7));
            electrons.push({ u, i, p, hero: i % 11 === 0 });
        }
        electrons.sort((a, b) => a.p.z - b.p.z);
        for (const e of electrons) {
            const { u, p, hero, i } = e, depth = .72 + .28 * (p.z + 1), col = hero ? GOLD : this.color(p.rawX, seconds);
            const tail = hero ? .058 : .021 + (i % 3) * .006, steps = hero ? 15 : 7;
            for (let j = steps; j >= 1; j--) {
                const f = j / steps, prev = this.project(u - tail * f), next = this.project(u - tail * (j - 1) / steps);
                c.beginPath();
                c.moveTo(prev.x, prev.y);
                c.lineTo(next.x, next.y);
                c.lineWidth = (hero ? 3.5 : 1.65) * unit * (1 - f * .7) * depth;
                c.strokeStyle = rgba(col, a((1 - f) * (.8 + surge * .15)));
                c.stroke();
            }
            this.glow(p.x, p.y, (hero ? 36 : 9) * unit * depth, col, a(hero ? .76 : .43));
            if (hero)
                this.glow(p.x, p.y, 13 * unit * depth, col, a(.95));
            const rad = (hero ? 4.3 : 1.5 + (i % 4) * .19) * unit * depth;
            c.beginPath();
            c.arc(p.x, p.y, rad, 0, TAU);
            c.fillStyle = rgba(mix(col, WHITE, hero ? .68 : .76), a(.97));
            c.fill();
            if (hero) {
                c.beginPath();
                c.arc(p.x, p.y, rad * .44, 0, TAU);
                c.fillStyle = rgba(WHITE, a(.95));
                c.fill();
            }
        }
        if (this.pulseAge < 1.2) {
            const p = this.pulseAge / 1.2;
            this.stroke(.8 + p * .95, 0, 0, 0, 3.3, a((1 - p) * .8 * o.pulseScale), .75);
        }
        c.restore();
    }
}
export function makeSparks(field, power, seed) {
    const sparks = [];
    if (!field?.g)
        return sparks;
    const g = field.g;
    for (let i = 0; i < 16; i++) {
        const u = (i / 16 + seed * .013) % 1, p = field.project(u, 1.03);
        const a = Math.atan2(p.y - g.cy, p.x - g.cx) + (Math.sin(i * 11.31 + seed) * .68);
        const speed = (.10 + .08 * (.5 + .5 * Math.sin(i * 8.13 + seed))) * Math.min(field.width, field.height) * power;
        sparks.push({ x: p.x / field.width, y: p.y / field.height, vx: Math.cos(a) * speed / field.width, vy: Math.sin(a) * speed / field.height, hero: i % 3 === 0, life: .48 + .36 * (.5 + .5 * Math.sin(i * 7.12)), age: 0 });
    }
    return sparks;
}
export function queueSynapsePulse(field, waves, sparks, config, seed) {
    const wave = { age: 0, duration: config.durationSeconds, power: config.intensity };
    return {
        waves: [...waves, wave].slice(-4),
        sparks: [...sparks, ...makeSparks(field, config.intensity, seed)].slice(-48),
    };
}
export function drawPulseExtras(field, waves, sparks, settings) {
    const c = field.ctx;
    if (!c || !field.g)
        return;
    c.save();
    c.globalCompositeOperation = settings.theme === "light" ? "source-over" : "screen";
    c.lineCap = "round";
    for (const wave of waves) {
        const p = wave.age / wave.duration;
        if (p >= 1)
            continue;
        const a = (1 - p) ** 1.65 * wave.power;
        field.stroke(.76 + p * 1.12, 0, 0, 0, 13 * (1 - p * .55), .13 * a, .45);
        field.stroke(.76 + p * 1.12, 0, 0, 0, 2.8, .85 * a, .8);
    }
    for (const sp of sparks) {
        const p = sp.age / sp.life;
        if (p >= 1)
            continue;
        const d = (1 - Math.exp(-sp.age * 3)) / 3, x = (sp.x + sp.vx * d) * field.width, y = (sp.y + sp.vy * d) * field.height, opacity = (1 - p) ** 1.4, unit = field.g.unit;
        const col = sp.hero ? [255, 198, 91] : [168, 166, 255];
        field.glow(x, y, (sp.hero ? 13 : 8) * unit, col, opacity * .65);
        c.beginPath();
        c.arc(x, y, (sp.hero ? 2.5 : 1.6) * unit * (1 - p * .25), 0, TAU);
        c.fillStyle = "rgba(" + col.join(",") + "," + opacity + ")";
        c.fill();
    }
    c.restore();
}
