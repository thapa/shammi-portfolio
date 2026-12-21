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
uniform float uArm;

const float CAM = 4.0;
const float THF = 0.2493;
const vec3 LIGHT = vec3(0.5426, 0.6412, 0.5426);
const float HEAD_S = 1.02;
// Softness parameters matching Pim's original feathered translucent look.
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
float sdRoundRect2D(vec2 p, vec2 b, float r) { vec2 d = abs(p) - b + r; return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - r; }
float sdSeg2D(vec2 p, vec2 a, vec2 b) { vec2 pa = p - a, ba = b - a; float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0); return length(pa - ba * h); }
float hash12(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }

// 2D "</>" code emblem distance for hoodie chest and laptop lid.
float sdCodeMark(vec2 p, float s) {
    p /= s;
    float d = 100.0;
    d = min(d, sdSeg2D(p, vec2(-0.62, 0.0), vec2(-0.28, 0.28)));
    d = min(d, sdSeg2D(p, vec2(-0.62, 0.0), vec2(-0.28, -0.28)));
    d = min(d, sdSeg2D(p, vec2(-0.08, -0.36), vec2(0.10, 0.36)));
    d = min(d, sdSeg2D(p, vec2(0.62, 0.0), vec2(0.28, 0.28)));
    d = min(d, sdSeg2D(p, vec2(0.62, 0.0), vec2(0.28, -0.28)));
    return (d - 0.075) * s;
}

vec3 toBody(vec3 p) {
    p.y += 1.3;
    p.xy = rot(-uBody.y) * p.xy;
    p.y -= 1.3;
    p.xz = rot(-uBody.x) * p.xz;
    return p;
}

vec3 toHead(vec3 b) {
    vec3 q = b - vec3(0.0, 0.135, 0.0);
    q.xz = rot(-uHead.x) * q.xz;
    q.yz = rot(uHead.y) * q.yz;
    q.xy = rot(-uHead.z) * q.xy;
    return q / HEAD_S;
}

float sdHeadSkin(vec3 q) {
    // Wide friendly developer head with soft cheeks
    float d = sdEllipsoid(q - vec3(0.0, 0.285, 0.0), vec3(0.365, 0.30, 0.325));
    d = smin(d, sdEllipsoid(q - vec3(0.0, 0.185, 0.03), vec3(0.31, 0.18, 0.275)), 0.13);
    d = smin(d, sdEllipsoid(q - vec3(0.0, 0.215, 0.192), vec3(0.125, 0.085, 0.095)), 0.09);
    return d;
}

float sdGlasses(vec3 q) {
    // Sleek rounded-rectangle frames curving cleanly ahead of the cheeks and brow
    float curveZ = 0.352 - 0.38 * q.x * q.x;
    vec2 fp = vec2(abs(q.x) - 0.124, q.y - 0.268);
    fp.x -= 0.06 * fp.y;
    float d2 = abs(sdRoundRect2D(fp, vec2(0.092, 0.068), 0.036)) - 0.0065;
    float dz = abs(q.z - curveZ) - 0.0055;
    float rim = length(max(vec2(d2, dz), 0.0)) + min(max(d2, dz), 0.0) - 0.0025;
    float bridge = sdCapsule(q, vec3(-0.038, 0.286, 0.350), vec3(0.038, 0.286, 0.350), 0.008);
    float armL = sdCapsule(q, vec3(-0.216, 0.286, 0.332), vec3(-0.354, 0.278, 0.01), 0.0075);
    float armR = sdCapsule(q, vec3(0.216, 0.286, 0.332), vec3(0.354, 0.278, 0.01), 0.0075);
    return min(min(rim, bridge), min(armL, armR));
}

// Detailed over-ear headphones: dark plush oval ear-pads, metallic silver housings, and neckband.
float sdHeadphonePad(vec3 p) {
    vec3 cp = vec3(abs(p.x), p.y, p.z) - vec3(0.186, 0.056, 0.104);
    cp.xz = rot(-0.52) * cp.xz;
    cp.xy = rot(-0.22) * cp.xy;
    vec3 pq = cp - vec3(-0.010, 0.0, 0.0);
    pq.y *= 0.86;
    float donut = length(vec2(length(pq.yz) - 0.044, pq.x)) - 0.021;
    float inner = sdEllipsoid(cp - vec3(-0.012, 0.0, 0.0), vec3(0.012, 0.044, 0.040));
    return min(donut, inner);
}

float sdHeadphoneMetal(vec3 p) {
    vec3 hp = vec3(abs(p.x), p.y, p.z);
    // Neckband curving behind the neck above the hoodie collar into the cup yokes
    float band = sdCapsule(hp, vec3(0.0, 0.106, -0.165), vec3(0.135, 0.110, -0.125), 0.018);
    band = smin(band, sdCapsule(hp, vec3(0.135, 0.110, -0.125), vec3(0.198, 0.102, -0.025), 0.017), 0.022);
    band = smin(band, sdCapsule(hp, vec3(0.198, 0.102, -0.025), vec3(0.214, 0.078, 0.072), 0.015), 0.018);
    band = smin(band, sdCapsule(hp, vec3(0.214, 0.078, 0.072), vec3(0.212, 0.058, 0.100), 0.013), 0.012);
    vec3 cp = hp - vec3(0.186, 0.056, 0.104);
    cp.xz = rot(-0.52) * cp.xz;
    cp.xy = rot(-0.22) * cp.xy;
    vec3 sq = cp - vec3(0.016, 0.0, 0.0);
    sq.y *= 0.86;
    float housing = length(vec2(max(length(sq.yz) - 0.044, 0.0), abs(sq.x) - 0.008)) - 0.011;
    float cap = length(vec2(max(length(sq.yz) - 0.028, 0.0), abs(sq.x - 0.012) - 0.004)) - 0.006;
    return min(band, min(housing, cap));
}

float sdHeadphones(vec3 p) {
    return min(sdHeadphonePad(p), sdHeadphoneMetal(p));
}

float sdHoodie(vec3 p) {
    float br = uBody.z;
    // Cozy tapered hoodie torso, rolled collar, front kangaroo pocket, and sleeves
    float body = sdEllipsoid(p - vec3(0.0, -0.09, -0.005), vec3(0.25, 0.16, 0.195 + br));
    body = smin(body, sdEllipsoid(p - vec3(0.0, -0.22, 0.0), vec3(0.23, 0.175, 0.185 + br)), 0.08);
    body = smin(body, sdRoundBox(p - vec3(0.0, -0.335, 0.0), vec3(0.155, 0.024, 0.125), 0.032), 0.035);
    // Rolled hood rim around neck (tucked cleanly beneath the headphone band)
    vec3 hc = p - vec3(0.0, 0.026, -0.042);
    hc.yz = rot(-0.30) * hc.yz;
    body = smin(body, sdTorus(hc, vec2(0.165, 0.042)), 0.042);
    // Front kangaroo pocket
    float pocket = sdRoundBox(p - vec3(0.0, -0.245, 0.155), vec3(0.108, 0.054, 0.036), 0.026);
    body = smin(body, pocket, 0.022);
    // Left arm tucked into pocket, right arm reaching out to cradle the laptop
    float armL = sdCapsule(p, vec3(0.21, -0.05 + br, 0.0), vec3(0.265, -0.185 + br, 0.075), 0.066);
    armL = smin(armL, sdCapsule(p, vec3(0.265, -0.185 + br, 0.075), vec3(0.135, -0.245 + br, 0.180), 0.056), 0.04);
    float lift = uArm * 0.025;
    float armR = sdCapsule(p, vec3(-0.21, -0.05 + br, 0.0), vec3(-0.285, -0.185 + br, 0.105), 0.066);
    armR = smin(armR, sdCapsule(p, vec3(-0.285, -0.185 + br, 0.105), vec3(-0.235, -0.245 + br + lift, 0.255), 0.054), 0.04);
    return smin(body, min(armL, armR), 0.055);
}

float sdBackpack(vec3 p) {
    // Chunky backpack peeking behind the shoulders and back
    float pack = sdRoundBox(p - vec3(0.0, -0.15, -0.245), vec3(0.155, 0.165, 0.088), 0.060);
    pack = smin(pack, sdRoundBox(p - vec3(0.0, -0.22, -0.315), vec3(0.125, 0.078, 0.038), 0.028), 0.022);
    vec3 lp = p - vec3(0.0, 0.025, -0.248);
    lp.yz = rot(0.35) * lp.yz;
    pack = min(pack, sdTorus(lp, vec2(0.045, 0.013)));
    vec3 sp = vec3(abs(p.x), p.y, p.z);
    float strap = sdCapsule(sp, vec3(0.135, 0.01, -0.155), vec3(0.175, 0.025, 0.035), 0.024);
    strap = smin(strap, sdCapsule(sp, vec3(0.175, 0.025, 0.035), vec3(0.155, -0.16, 0.140), 0.022), 0.02);
    return min(pack, strap);
}

vec3 toLaptop(vec3 p) {
    float lift = uArm * 0.025;
    vec3 q = p - vec3(-0.205, -0.215 - uBody.z * 0.5 - lift, 0.340);
    q.xz = rot(0.46) * q.xz;
    q.yz = rot(0.16) * q.yz;
    return q;
}

float sdLaptop(vec3 p) {
    vec3 q = toLaptop(p);
    float base = sdRoundBox(q - vec3(0.0, 0.0, 0.01), vec3(0.105, 0.008, 0.078), 0.006);
    vec3 l = q - vec3(0.0, 0.004, -0.072);
    l.yz = rot(-0.24) * l.yz;
    float lid = sdRoundBox(l - vec3(0.0, 0.082, 0.0), vec3(0.105, 0.078, 0.007), 0.006);
    return smin(base, lid, 0.008);
}

float sdSkinBody(vec3 p) {
    float br = uBody.z;
    float d = sdCapsule(p, vec3(0.0, 0.02, 0.0), vec3(0.0, 0.17, 0.0), 0.125);
    float handL = sdEllipsoid(p - vec3(0.112, -0.245 + br, 0.190), vec3(0.048, 0.046, 0.048));
    float lift = uArm * 0.025;
    float handR = sdEllipsoid(p - vec3(-0.225, -0.238 + br + lift, 0.285), vec3(0.052, 0.046, 0.052));
    float legL = sdCapsule(p, vec3(-0.095, -0.315, 0.0), vec3(-0.118, -0.492, 0.015), 0.084);
    float legR = sdCapsule(p, vec3(0.095, -0.315, 0.0), vec3(0.118, -0.492, 0.015), 0.084);
    return min(min(d, min(handL, handR)), min(legL, legR));
}

float mapFig(vec3 p) {
    vec3 b = toBody(p);
    float fb = length(b - vec3(0.0, 0.06, 0.0)) - 0.90;
    if (fb > 0.35) return fb;

    float hb = length(b - vec3(0.0, 0.42, 0.02)) - 0.48;
    float hd = 1000.0;
    if (hb > 0.24) {
        hd = hb;
    } else {
        vec3 q = toHead(b);
        hd = min(sdHeadSkin(q), sdGlasses(q)) * HEAD_S;
    }

    float hp = length(b - vec3(0.0, 0.07, -0.02)) - 0.34;
    float hpd = hp > 0.20 ? hp : sdHeadphones(b);

    float bp = length(b - vec3(0.0, -0.15, -0.20)) - 0.38;
    float bpd = bp > 0.22 ? bp : sdBackpack(b);

    float lb = length(b - vec3(-0.205, -0.17, 0.340)) - 0.24;
    float lpd = lb > 0.18 ? lb : sdLaptop(b);

    return min(smin(sdSkinBody(b), hd, 0.06), min(sdHoodie(b), min(hpd, min(bpd, lpd))));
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
    return smin(f, mapPeb(p), 0.04);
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

    // Soft ground contact shadow beneath the mascot's feet
    if (uFace.z > 0.5) {
        vec2 sh = (q - vec2(0.0, -0.292)) / vec2(0.28, 0.032);
        float shMask = exp(-dot(sh, sh) * 1.5);
        bg = mix(bg, mix(bg, vec3(0.75, 0.70, 0.86), 0.36), shMask);
    }

    vec3 ro = vec3(0.0, 0.0, CAM);
    vec3 rd = normalize(vec3(q * (2.0 * THF), -1.0));
    float t = (CAM - 1.7) / -rd.z;
    float tFar = (CAM + 2.2) / -rd.z;
    float minD = 1000.0;
    float tMin = t;
    float hit = 0.0;
    vec3 p = ro;
    for (int i = 0; i < 84; i++) {
        p = ro + rd * t;
        float d = map(p);
        if (d < minD) { minD = d; tMin = t; }
        if (d < 0.0018) { hit = 1.0; break; }
        t += d * 0.78;
        if (t > tFar) break;
    }

    float soft = clamp(uSoft, 0.0, 1.0);
    float coreAmt = 0.0;
    vec3 milk = vec3(1.0, 0.985, 0.985);

    float hl = 1.0 - smoothstep(0.0, mix(EDGE_HALO_W, 0.11, soft), minD);
    vec3 col = mix(bg, milk, hl * hl * mix(EDGE_HALO, 0.4, soft));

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

        float dSkin = min(sdHeadSkin(h) * HEAD_S, sdSkinBody(b));
        float dGlass = sdGlasses(h) * HEAD_S;
        float dPhones = sdHeadphones(b);
        float dHoodie = sdHoodie(b);
        float dPack = sdBackpack(b);
        float dLap = sdLaptop(b);
        float dGear = min(min(dHoodie, dPack), min(dPhones, dLap));

        // Base Pim skin gradient + subsurface coral-pink glow
        vec3 alb = mix(uBodyLo, uBodyHi, smoothstep(-0.55, 0.52, b.y));
        float headMask = 1.0 - smoothstep(0.0, 0.10, sdHeadSkin(h));
        float gd = length((h - vec3(-0.08, 0.24, 0.22)) * vec3(0.95, 0.95, 1.0));
        float gi = uGlowFx.x;
        float core = exp(-gd * gd / 0.022) * headMask;
        float mid = exp(-gd * gd / 0.060) * headMask;
        float halo = exp(-gd * gd / 0.140) * headMask;
        alb = mix(alb, uGlowHalo, clamp(halo * 0.85 * gi, 0.0, 1.0));
        alb = mix(alb, mix(uGlowHalo, uGlowCore, 0.6), clamp(mid * 0.9 * gi, 0.0, 1.0));
        alb = mix(alb, uGlowCore, clamp(core * gi, 0.0, 1.0));
        coreAmt = mid * gi * (1.0 - m);

        float key = smoothstep(0.1, 0.95, wrap);
        float skyl = n.y * 0.5 + 0.5;
        vec3 shadeLo = mix(vec3(0.76, 0.79, 0.95), vec3(0.9, 0.7, 0.76), clamp(mid * gi, 0.0, 1.0));
        vec3 shade = mix(shadeLo, vec3(1.05, 1.03, 1.0), key * 0.7 + skyl * 0.3);
        vec3 skinCol = alb * shade;
        skinCol = mix(skinCol, alb, clamp(core * 0.6 * gi, 0.0, 1.0));

        // Soft matte charcoal-lavender developer gear (hoodie, backpack, laptop) + distinct headphones
        float isGear = 1.0 - smoothstep(-0.008, 0.008, dGear - dSkin);
        float isGlass = 1.0 - smoothstep(-0.004, 0.004, dGlass - min(dSkin, dGear));
        vec3 gearBase = mix(vec3(0.28, 0.27, 0.37), vec3(0.41, 0.39, 0.52), smoothstep(-0.36, 0.12, b.y));
        float isLap = 1.0 - smoothstep(-0.005, 0.005, dLap - min(dHoodie, dPack));
        gearBase = mix(gearBase, vec3(0.46, 0.44, 0.58), isLap * 0.55);
        float dPad = sdHeadphonePad(b);
        float dMetal = sdHeadphoneMetal(b);
        float isPad = 1.0 - smoothstep(-0.003, 0.003, dPad - min(min(dHoodie, dPack), dMetal));
        float isMetal = 1.0 - smoothstep(-0.003, 0.003, dMetal - min(min(dHoodie, dPack), dPad));
        gearBase = mix(gearBase, vec3(0.17, 0.16, 0.23), isPad);
        gearBase = mix(gearBase, vec3(0.62, 0.62, 0.76), isMetal);
        vec3 bounceTint = mix(vec3(0.86, 0.87, 0.99), mix(uGlowHalo, uGlowCore, 0.35), smoothstep(0.12, -0.04, b.y) * 0.35);
        vec3 gearCol = gearBase * mix(vec3(0.74, 0.76, 0.90), vec3(1.12, 1.08, 1.15), key * 0.7 + skyl * 0.3) * bounceTint;
        gearCol += isMetal * vec3(0.22, 0.23, 0.28) * (pow(max(dot(n, LIGHT), 0.0), 6.0) + fres * 0.65);

        // Crisp glowing "</>" badge centered on upper hoodie chest and on laptop lid
        float chestMark = 1.0 - smoothstep(0.0, 0.0045, sdCodeMark(b.xy - vec2(0.0, -0.088), 0.045));
        chestMark *= step(0.11, b.z) * (1.0 - smoothstep(-0.005, 0.005, dHoodie - dSkin)) * isGear;
        vec3 lq = toLaptop(b);
        lq.z += 0.072;
        lq.yz = rot(-0.24) * lq.yz;
        float lapMark = 1.0 - smoothstep(0.0, 0.0045, sdCodeMark(lq.xy - vec2(0.0, 0.082), 0.042));
        lapMark *= step(0.0, lq.z) * (1.0 - smoothstep(-0.005, 0.005, dLap - dHoodie)) * isGear;
        vec3 codeGlow = vec3(0.84, 0.90, 1.0);
        gearCol = mix(gearCol, codeGlow, clamp(chestMark * 0.88 + lapMark * 0.95, 0.0, 1.0));

        vec3 glassCol = uInk * mix(vec3(0.88), vec3(1.25), key * 0.5 + fres * 0.5);

        vec3 fc = mix(skinCol, gearCol, isGear);
        fc = mix(fc, glassCol, isGlass);

        // Subtle glass lens sheen over eyes inside the frames
        vec2 fp = vec2(abs(h.x) - 0.124, h.y - 0.268);
        fp.x -= 0.06 * fp.y;
        float inLens = 1.0 - smoothstep(-0.004, 0.004, sdRoundRect2D(fp, vec2(0.085, 0.062), 0.032));
        float lensSheen = inLens * step(0.12, h.z) * (1.0 - isGlass) * (1.0 - isGear) * (1.0 - m);
        fc = mix(fc, vec3(1.0, 0.98, 1.0), lensSheen * (0.07 + 0.09 * smoothstep(-0.04, 0.06, fp.x + fp.y)));

        vec3 pc = pebbleColor(p);
        vec3 shell = mix(uBodyHi, pc, mix(EDGE_ORB_SHELL, 0.25, soft));
        float pg = smoothstep(mix(EDGE_ORB_CORE, 0.2, soft), 1.0, ndv);
        vec3 pcol = mix(shell, pc, pg * 0.6);
        pcol = mix(pcol, pc * pc * 1.06, pow(pg, 3.0) * 0.6);
        pcol *= mix(0.94, 1.04, wrap);

        vec3 sc = mix(fc, pcol, m);

        float occ = clamp(map(p + n * 0.07) / 0.07, 0.0, 1.0);
        occ = mix(occ, clamp(map(p + n * 0.2) / 0.2, 0.0, 1.0), 0.5);
        sc *= mix(vec3(0.87, 0.86, 0.95), vec3(1.0), smoothstep(0.1, 0.9, occ));

        float turn = 1.0 - smoothstep(0.0, EDGE_TURN, ndv);
        vec3 deep = mix(vec3(0.9), uBodyLo, 0.5);
        sc *= mix(vec3(1.0), deep, clamp(turn * EDGE_DEEP * (1.0 - soft) * (1.0 - key * EDGE_LIT) * mix(1.0, EDGE_ORB, m) * (1.0 - isGear * 0.45), 0.0, 1.0));
        sc = mix(sc, milk, fres * mix(EDGE_MILK, 0.6, soft) * (1.0 - isGlass * 0.6));

        if (uFace.x > 0.01) {
            vec2 e = vec2(abs(h.x - uEye.x) - 0.118, h.y - 0.265 - uEye.y);
            vec2 er = vec2(0.028, 0.041 * (1.0 - 0.92 * uFace.y) + 0.004);
            float em = 1.0 - smoothstep(0.72, 1.0, length(e / er));
            float cut = 1.0 - smoothstep(0.8, 1.0, length((e + vec2(0.0, 0.024)) / (er * vec2(1.2, 0.9))));
            em *= 1.0 - cut * uEye.z;
            float faceFront = step(0.14, h.z) * uFace.x * (1.0 - m) * (1.0 - isGlass) * (1.0 - isGear);
            em *= faceFront;
            sc = mix(sc, uInk, em);

            vec2 gOff = vec2(h.x - sign(h.x) * 0.118 - uEye.x + 0.009, h.y - 0.265 - uEye.y - 0.014);
            float glint = (1.0 - smoothstep(0.004, 0.008, length(gOff))) * em * (1.0 - uFace.y) * (1.0 - uEye.z);
            sc = mix(sc, vec3(1.0), glint * 0.9);

            vec2 sm = vec2(h.x - uEye.x * 0.65, h.y - 0.178 - uEye.y * 0.25);
            float sx = clamp(sm.x, -0.031, 0.031);
            float sy = 6.5 * sx * sx - 0.006;
            float smD = length(sm - vec2(sx, sy));
            float smile = (1.0 - smoothstep(0.0042, 0.008, smD)) * faceFront;
            sc = mix(sc, uInk, smile);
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
