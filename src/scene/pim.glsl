precision highp float;

uniform vec2 uRes;
uniform float uTime;
uniform vec3 uFig;
uniform vec3 uHead;
uniform vec3 uBody;
uniform vec3 uSkyA;
uniform vec3 uSkyB;
uniform vec3 uSkyC;
uniform vec3 uBodyLo;
uniform vec3 uBodyHi;
uniform vec3 uGlowCore;
uniform vec3 uGlowHalo;
uniform vec3 uGlowFx;
uniform vec2 uGlowScr;
uniform vec2 uGrain;
uniform vec4 uPeb[5];
uniform vec3 uPebCol[5];
uniform vec3 uFace;
uniform vec3 uEye;
uniform vec3 uInk;
uniform float uPebK;
uniform float uSoft;

const float CAM = 4.0;
const float THF = 0.2493;
const vec3 LIGHT = vec3(0.5426, 0.6412, 0.5426);
const float HEAD_S = 1.12;
// How the outline is drawn at Softness 0. At Softness 1 each value returns to the first, feathered look.
const float EDGE_FEATHER = 0.08;
const float EDGE_FEATHER_W = 0.18;
const float EDGE_MILK = 0.24;
const float EDGE_HALO = 0.12;
const float EDGE_HALO_W = 0.05;
const float EDGE_DEEP = 1.00;
const float EDGE_LIT = 0.25;
const float EDGE_TURN = 0.50;
const float EDGE_ORB = 0.25;
const float EDGE_ORB_SHELL = 0.60;
const float EDGE_ORB_CORE = 0.00;

mat2 rot(float a) { float c = cos(a); float s = sin(a); return mat2(c, -s, s, c); }
float smin(float a, float b, float k) { float h = max(k - abs(a - b), 0.0) / k; return min(a, b) - h * h * k * 0.25; }
float sdEllipsoid(vec3 p, vec3 r) { float k0 = length(p / r); float k1 = length(p / (r * r)); return k0 * (k0 - 1.0) / max(k1, 0.0001); }
float sdCapsule(vec3 p, vec3 a, vec3 b, float r) { vec3 pa = p - a; vec3 ba = b - a; float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0); return length(pa - ba * h) - r; }
float sdTorus(vec3 p, vec2 t) { vec2 q = vec2(length(p.xz) - t.x, p.y); return length(q) - t.y; }
float sdRoundBox(vec3 p, vec3 b, float r) { vec3 q = abs(p) - b; return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0) - r; }
float hash12(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }

vec3 toBody(vec3 p) {
    p.y += 1.3;
    p.xy = rot(-uBody.y) * p.xy;
    p.y -= 1.3;
    p.xz = rot(-uBody.x) * p.xz;
    return p;
}

vec3 toHead(vec3 b) {
    vec3 q = b - vec3(0.0, 0.16, 0.0);
    q.xz = rot(-uHead.x) * q.xz;
    q.yz = rot(uHead.y) * q.yz;
    q.xy = rot(-uHead.z) * q.xy;
    return q / HEAD_S;
}

float sdHead(vec3 q) {
    float d = sdEllipsoid(q - vec3(0.0, 0.375, -0.05), vec3(0.3, 0.315, 0.345));
    d = smin(d, sdEllipsoid(q - vec3(0.0, 0.215, 0.04), vec3(0.24, 0.225, 0.24)), 0.15);
    d = smin(d, length(q - vec3(0.0, 0.07, 0.15)) - 0.085, 0.12);
    d = smin(d, sdCapsule(q, vec3(0.0, 0.3, 0.25), vec3(0.0, 0.235, 0.283), 0.046), 0.13);
    return d;
}

float sdTorso(vec3 p) {
    float br = uBody.z;
    float d = sdCapsule(p, vec3(0.0, -0.15, -0.035), vec3(0.0, 0.3, -0.01), 0.172);
    vec3 c = p - vec3(0.0, 0.03, -0.012);
    c.yz = rot(-0.2) * c.yz;
    d = smin(d, sdTorus(c, vec2(0.204, 0.074)), 0.09);
    vec3 s = vec3(sqrt(p.x * p.x + 0.0036), p.y - br, p.z);
    float t = sdCapsule(s, vec3(0.07, -0.09, -0.04), vec3(0.54, -0.4, -0.03), 0.15);
    t = smin(t, sdCapsule(s, vec3(0.0, -0.5, -0.02), vec3(0.57, -0.52, -0.02), 0.2), 0.2);
    t = smin(t, sdEllipsoid(p - vec3(0.0, -0.88, -0.02), vec3(0.68, 0.6, 0.35 + br * 2.0)), 0.2);
    t = smin(t, sdCapsule(s, vec3(0.64, -0.58, -0.02), vec3(0.74, -4.2, -0.02), 0.18), 0.16);
    t = smin(t, sdRoundBox(p - vec3(0.0, -2.7, -0.02), vec3(0.4, 1.8, 0.09), 0.26), 0.2);
    return smin(d, t, 0.13);
}

float mapFig(vec3 p) {
    vec3 b = toBody(p);
    float hb = length(b - vec3(0.0, 0.55, 0.0)) - 0.68;
    float hd = hb > 0.35 ? hb : sdHead(toHead(b)) * HEAD_S;
    return smin(hd, sdTorso(b), 0.09);
}

float mapPeb(vec3 p) {
    float d = 1000.0;
    for (int i = 0; i < 5; i++) {
        vec4 s = uPeb[i];
        if (s.w > 0.002) {
            float fi = float(i);
            vec3 o = s.w * 0.42 * vec3(sin(uTime * 0.5 + fi * 2.1), cos(uTime * 0.43 + fi * 1.3), sin(uTime * 0.37 + fi * 4.0));
            float a = length(p - s.xyz) - s.w;
            float b = length(p - s.xyz - o) - s.w * 0.72;
            d = smin(d, smin(a, b, s.w * 0.6), uPebK);
        }
    }
    return d;
}

float map(vec3 p) {
    float f = uFace.z > 0.5 ? mapFig(p) : 1000.0;
    return smin(f, mapPeb(p), 0.06);
}

vec3 calcNormal(vec3 p) {
    const vec2 e = vec2(1.0, -1.0) * 0.003;
    return normalize(e.xyy * map(p + e.xyy) + e.yyx * map(p + e.yyx) + e.yxy * map(p + e.yxy) + e.xxx * map(p + e.xxx));
}

vec3 pebbleColor(vec3 p) {
    vec3 c = vec3(0.0);
    float ws = 0.0;
    for (int i = 0; i < 5; i++) {
        vec4 s = uPeb[i];
        if (s.w > 0.002) {
            float d = max(length(p - s.xyz) - s.w * 1.3, 0.0);
            float w = exp(-d * 18.0);
            c += uPebCol[i] * w;
            ws += w;
        }
    }
    return c / max(ws, 0.0001);
}

vec3 background(vec2 uv) {
    float t = uTime * 0.06;
    vec2 q = uv + 0.05 * vec2(sin(uv.y * 2.1 + t * 1.7), cos(uv.x * 1.7 - t * 1.3));
    float a = smoothstep(-0.75, 0.85, q.x * 0.55 - q.y * 0.6);
    vec3 col = mix(uSkyA, uSkyC, a);
    vec2 c = q - vec2(0.1, -0.02);
    float b = exp(-dot(c, c) * 1.6);
    col = mix(col, uSkyB, b * 0.75);
    return col;
}

void main() {
    vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
    vec3 bg = background(uv);
    vec2 q = (uv - uFig.xy) / uFig.z;
    vec3 ro = vec3(0.0, 0.0, CAM);
    vec3 rd = normalize(vec3(q * (2.0 * THF), -1.0));
    float t = (CAM - 1.7) / -rd.z;
    float tFar = (CAM + 2.2) / -rd.z;
    float minD = 1000.0;
    float tMin = t;
    float hit = 0.0;
    vec3 p = ro;
    for (int i = 0; i < 80; i++) {
        p = ro + rd * t;
        float d = map(p);
        if (d < minD) { minD = d; tMin = t; }
        if (d < 0.0018) { hit = 1.0; break; }
        t += d * 0.8;
        if (t > tFar) break;
    }

    float soft = clamp(uSoft, 0.0, 1.0);
    float coreAmt = 0.0;
    vec3 milk = vec3(1.0, 0.985, 0.985);

    // the light that spills past the outline
    float hl = 1.0 - smoothstep(0.0, mix(EDGE_HALO_W, 0.11, soft), minD);
    vec3 col = mix(bg, milk, hl * hl * mix(EDGE_HALO, 0.4, soft));

    // a clear outline has to be smoothed: a ray that only just misses still carries part of the surface
    float cov = hit;
    if (hit < 0.5) {
        float px = tMin * 2.0 * THF / (uRes.y * uFig.z);
        cov = (1.0 - smoothstep(0.0, px * 1.6, minD - 0.0018)) * (1.0 - smoothstep(0.8, 1.0, soft));
        p = ro + rd * tMin;
        t = tMin;
    }

    if (cov > 0.003) {
        vec3 n = calcNormal(p);
        float ndv = clamp(dot(n, -rd), 0.0, 1.0);
        float fres = pow(1.0 - ndv, 2.2);
        float wrap = dot(n, LIGHT) * 0.5 + 0.5;
        float df = uFace.z > 0.5 ? mapFig(p) : 1000.0;
        float dp = mapPeb(p);
        float m = smoothstep(-0.025, 0.025, df - dp);

        vec3 b = toBody(p);
        vec3 h = toHead(b);
        vec3 alb = mix(uBodyLo, uBodyHi, smoothstep(-0.7, 0.72, b.y));
        float headMask = 1.0 - smoothstep(0.0, 0.1, sdHead(h));
        float gd = length((h - vec3(0.0, 0.26, 0.24)) * vec3(1.0, 0.9, 1.0));
        float gi = uGlowFx.x;
        float core = exp(-gd * gd / 0.018) * headMask;
        float mid = exp(-gd * gd / 0.05) * headMask;
        float halo = exp(-gd * gd / 0.12) * headMask;
        alb = mix(alb, uGlowHalo, clamp(halo * 0.85 * gi, 0.0, 1.0));
        alb = mix(alb, mix(uGlowHalo, uGlowCore, 0.6), clamp(mid * 0.9 * gi, 0.0, 1.0));
        alb = mix(alb, uGlowCore, clamp(core * gi, 0.0, 1.0));
        coreAmt = mid * gi * (1.0 - m);
        float key = smoothstep(0.1, 0.95, wrap);
        float skyl = n.y * 0.5 + 0.5;
        vec3 shadeLo = mix(vec3(0.76, 0.79, 0.95), vec3(0.9, 0.7, 0.76), clamp(mid * gi, 0.0, 1.0));
        vec3 shade = mix(shadeLo, vec3(1.05, 1.03, 1.0), key * 0.7 + skyl * 0.3);
        vec3 fc = alb * shade;
        fc = mix(fc, alb, clamp(core * 0.6 * gi, 0.0, 1.0));

        vec3 pc = pebbleColor(p);
        vec3 shell = mix(uBodyHi, pc, mix(EDGE_ORB_SHELL, 0.25, soft));
        float pg = smoothstep(mix(EDGE_ORB_CORE, 0.2, soft), 1.0, ndv);
        vec3 pcol = mix(shell, pc, pg * 0.6);
        pcol = mix(pcol, pc * pc * 1.06, pow(pg, 3.0) * 0.6);
        pcol *= mix(0.94, 1.04, wrap);

        vec3 sc = mix(fc, pcol, m);

        float occ = clamp(map(p + n * 0.07) / 0.07, 0.0, 1.0);
        occ = mix(occ, clamp(map(p + n * 0.2) / 0.2, 0.0, 1.0), 0.5);
        sc *= mix(vec3(0.89, 0.88, 0.96), vec3(1.0), smoothstep(0.1, 0.9, occ));

        // where the form turns away it deepens toward the body colour, so the outline holds against a pale sky
        float turn = 1.0 - smoothstep(0.0, EDGE_TURN, ndv);
        vec3 deep = mix(vec3(0.9), uBodyLo, 0.5);
        sc *= mix(vec3(1.0), deep, clamp(turn * EDGE_DEEP * (1.0 - soft) * (1.0 - key * EDGE_LIT) * mix(1.0, EDGE_ORB, m), 0.0, 1.0));
        sc = mix(sc, milk, fres * mix(EDGE_MILK, 0.6, soft));

        if (uFace.x > 0.01) {
            vec2 e = vec2(abs(h.x - uEye.x) - 0.098, h.y - 0.3 - uEye.y);
            vec2 er = vec2(0.03, 0.044 * (1.0 - 0.92 * uFace.y) + 0.004);
            float em = 1.0 - smoothstep(0.72, 1.0, length(e / er));
            float cut = 1.0 - smoothstep(0.8, 1.0, length((e + vec2(0.0, 0.026)) / (er * vec2(1.2, 0.9))));
            em *= 1.0 - cut * uEye.z;
            em *= step(0.12, h.z) * uFace.x * (1.0 - m);
            sc = mix(sc, uInk, em);
        }

        float haze = smoothstep(CAM - 0.4, CAM + 2.0, t);
        sc = mix(sc, bg, haze * 0.55);
        float feather = 1.0 - smoothstep(0.0, mix(EDGE_FEATHER_W, 0.32, soft), ndv);
        sc = mix(sc, bg, feather * mix(EDGE_FEATHER, 0.6, soft));
        col = mix(col, sc, cov);
    }

    vec2 dv = uv - uGlowScr;
    float bloom = exp(-dot(dv, dv) / (uGlowFx.y * uGlowFx.y)) * uGlowFx.x * uFace.z;
    col = mix(col, mix(uGlowHalo, vec3(1.0), 0.35), bloom * 0.16);

    float gt = floor(uTime * 12.0) * uGrain.y;
    float g = hash12(gl_FragCoord.xy + gt * 17.13) - 0.5;
    col += g * uGrain.x * (1.0 + coreAmt * 2.5);
    gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
