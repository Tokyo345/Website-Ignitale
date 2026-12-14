/*
  The hero's abstract frames: small flat compositions in the brand palette, solid fills only (no gradients, no
  photographs). Each names one idea of the craft. Static ones alternate with moving ones, the way the reference
  alternates stills with loops. The moving parts are CSS classes (ignitale.css, "stamp motion"), so reduced motion
  stills them. These strings are constants written here, never user input.
*/
const B = '#0E0E10', C = '#1A1A1F', S = '#2C2C33', E = '#FF6B1A', G = '#E8B86D', I = '#F5F1EA', A = '#A09A92'
const svg = (body: string) => `<svg viewBox="0 0 384 336" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${body}</svg>`

/** stills: one idea each */
export const stills: Record<string, string> = {
  // a spark: the moment an idea catches
  spark: svg(`<rect width="384" height="336" fill="${I}"/>
    <circle cx="156" cy="160" r="100" fill="${E}"/>
    <path d="M384 336H236A148 148 0 0 1 384 188Z" fill="${B}"/>
    <circle cx="292" cy="76" r="14" fill="${B}"/>`),
  // the 16:9 frame, recording
  frame: svg(`<rect width="384" height="336" fill="${C}"/>
    <rect x="60" y="88" width="264" height="148" rx="4" fill="none" stroke="${I}" stroke-width="10"/>
    <circle cx="292" cy="120" r="14" fill="${E}"/>
    <rect x="60" y="264" width="160" height="8" rx="4" fill="${A}"/>
    <rect x="60" y="264" width="64" height="8" rx="4" fill="${I}"/>`),
  // an act: the arc of a story over its ground line
  act: svg(`<rect width="384" height="336" fill="${G}"/>
    <path d="M64 236A128 128 0 0 1 320 236Z" fill="${B}"/>
    <rect x="40" y="252" width="304" height="20" fill="${I}"/>
    <rect x="292" y="60" width="36" height="36" fill="${E}"/>`),
  // the cut: one shot ends, the next begins
  cut: svg(`<rect width="384" height="336" fill="${S}"/>
    <path d="M0 0H300L0 260Z" fill="${E}"/>
    <path d="M384 336H96L384 84Z" fill="${I}"/>
    <circle cx="192" cy="168" r="10" fill="${B}"/>`),
  // the vertical 9:16 screen
  vertical: svg(`<rect width="384" height="336" fill="${E}"/>
    <rect x="132" y="36" width="120" height="264" rx="12" fill="${B}"/>
    <circle cx="192" cy="148" r="34" fill="${I}"/>
    <rect x="156" y="236" width="72" height="8" rx="4" fill="${G}"/>`),
}

/** loops: the moving frames */
export const loops: Record<string, string> = {
  // a reel turning
  reel: svg(`<rect width="384" height="336" fill="${B}"/>
    <circle cx="192" cy="168" r="104" fill="none" stroke="${S}" stroke-width="24"/>
    <g class="st-spin"><path d="M192 64A104 104 0 0 1 296 168" fill="none" stroke="${E}" stroke-width="24"/>
    <circle cx="192" cy="104" r="14" fill="${I}"/><circle cx="192" cy="232" r="14" fill="${I}"/>
    <circle cx="128" cy="168" r="14" fill="${I}"/><circle cx="256" cy="168" r="14" fill="${I}"/></g>
    <circle cx="192" cy="168" r="10" fill="${I}"/>`),
  // a timeline with its playhead running
  timeline: svg(`<rect width="384" height="336" fill="${I}"/>
    <rect x="44" y="96" width="220" height="28" rx="6" fill="${B}"/>
    <rect x="44" y="140" width="296" height="28" rx="6" fill="${S}"/>
    <rect x="44" y="184" width="152" height="28" rx="6" fill="${G}"/>
    <rect x="44" y="228" width="248" height="28" rx="6" fill="${B}"/>
    <g class="st-scan"><rect x="52" y="72" width="6" height="208" fill="${E}"/><circle cx="55" cy="72" r="10" fill="${E}"/></g>`),
  // a voice-over's waveform
  wave: svg(`<rect width="384" height="336" fill="${C}"/>
    ${[0, 1, 2, 3, 4, 5, 6].map((i) => `<rect class="st-bar" style="animation-delay:${-i * 0.13}s" x="${84 + i * 32}" y="88" width="16" height="160" rx="8" fill="${i === 3 ? E : G}"/>`).join('')}`),
  // a light coming on
  ignite: svg(`<rect width="384" height="336" fill="${S}"/>
    <circle class="st-ping" cx="192" cy="168" r="64" fill="none" stroke="${I}" stroke-width="6"/>
    <circle class="st-ping st-ping--late" cx="192" cy="168" r="64" fill="none" stroke="${I}" stroke-width="6"/>
    <circle cx="192" cy="168" r="56" fill="${E}"/>`),
}

export const stillOrder = ['frame', 'act', 'cut', 'vertical', 'spark']
export const loopOrder = ['reel', 'timeline', 'wave', 'ignite']
