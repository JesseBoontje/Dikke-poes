/**
 * worlds.js
 * Alle 8 prentenboek-zoekplaten geïnspireerd op de thema's uit het zoekboek:
 * 1. In de woonkamer
 * 2. In de keuken
 * 3. In de tuin
 * 4. In het washok
 * 5. Op de boerderij
 * 6. In het bos
 * 7. Aan het strand
 * 8. In de sneeuw
 *
 * Elke wereld wordt als één samenhangende handgeïnkte gouache-plaat getekend
 * (één penlijn #2C1A10, geen losse 2x2-kaarten of emoji's), met:
 * - 4 ruimtelijk geplaatste verstopplekken waar de poes achter gluurt en tevoorschijn komt
 * - 4 tikbare woord-voorwerpen/dieren die zowel in de plaat als in de blauwe zoekboek-rand staan
 */

const INK = '#2C1A10';

/**
 * Handgetekende miniatuur-illustraties (gecentreerd op 0,0 binnen -38..38)
 * voor zowel de tikbare dingen in de grote plaat als in de blauwe zoekrand onderaan,
 * plus kleine verrassingsvriendjes achter lege verstopplekken.
 */
export function renderItemArt(id) {
  switch (id) {
    case 'klok':
      return `
        <circle cx="0" cy="0" r="26" fill="#C4D4E0" stroke="${INK}" stroke-width="2.3" />
        <circle cx="0" cy="0" r="21" fill="#F7F3EA" stroke="${INK}" stroke-width="1.9" />
        <circle cx="0" cy="-16" r="1.5" fill="${INK}" />
        <circle cx="16" cy="0" r="1.5" fill="${INK}" />
        <circle cx="0" cy="16" r="1.5" fill="${INK}" />
        <circle cx="-16" cy="0" r="1.5" fill="${INK}" />
        <path d="M 0 0 L 0 -12 M 0 0 L 9 3" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round" />
        <circle cx="0" cy="0" r="2.4" fill="${INK}" />
      `;

    case 'theepot':
      return `
        <path d="M -20 -2 C -28 -6, -31 -14, -25 -16 C -21 -17, -17 -10, -15 -6" fill="#4E3423" stroke="${INK}" stroke-width="2.2" />
        <path d="M 16 -8 C 27 -10, 29 6, 16 10" fill="none" stroke="${INK}" stroke-width="4.2" stroke-linecap="round" />
        <ellipse cx="0" cy="3" rx="19" ry="16" fill="#593B28" stroke="${INK}" stroke-width="2.3" />
        <circle cx="-7" cy="-1" r="2.6" fill="#F7F1E3" />
        <circle cx="2" cy="-3" r="2.6" fill="#F7F1E3" />
        <circle cx="9" cy="2" r="2.5" fill="#F7F1E3" />
        <circle cx="-10" cy="8" r="2.5" fill="#F7F1E3" />
        <circle cx="0" cy="7" r="2.7" fill="#F7F1E3" />
        <circle cx="8" cy="10" r="2.4" fill="#F7F1E3" />
        <ellipse cx="0" cy="-12" rx="11" ry="4.5" fill="#4A3020" stroke="${INK}" stroke-width="2.1" />
        <circle cx="0" cy="-17" r="3.4" fill="#E45D15" stroke="${INK}" stroke-width="2" />
      `;

    case 'wol':
      return `
        <circle cx="-2" cy="0" r="21" fill="#E45D15" stroke="${INK}" stroke-width="2.3" />
        <path d="M -16 -9 Q -2 -18 13 -7 M -19 2 Q -2 -6 17 4 M -13 13 Q 2 5 15 13 M -8 -19 Q 4 -3 -5 18 M 5 -18 Q 14 -2 6 18"
          fill="none" stroke="${INK}" stroke-width="1.8" stroke-linecap="round" opacity="0.75" />
        <path d="M 16 12 C 24 18, 30 12, 34 19" fill="none" stroke="#E45D15" stroke-width="3.2" stroke-linecap="round" />
        <path d="M 16 12 C 24 18, 30 12, 34 19" fill="none" stroke="${INK}" stroke-width="1.6" stroke-linecap="round" />
      `;

    case 'muis':
      return `
        <path d="M -18 8 C -29 6, -33 -2, -27 -8" fill="none" stroke="#B66B52" stroke-width="2.3" stroke-linecap="round" />
        <path d="M -18 10 C -18 -5, 4 -11, 20 2 C 25 6, 25 11, 18 12 L -15 12 Z"
          fill="#859E3B" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round" />
        <path d="M -6 -3 Q -5 5 -6 11 M 2 -3 Q 3 5 2 11 M 9 -1 Q 10 5 9 11"
          fill="none" stroke="#536822" stroke-width="2" stroke-linecap="round" />
        <circle cx="11" cy="-3" r="5" fill="#9BB34B" stroke="${INK}" stroke-width="2" />
        <circle cx="16" cy="4" r="1.9" fill="${INK}" />
        <circle cx="23" cy="8" r="2.2" fill="#D96B4E" stroke="${INK}" stroke-width="1.6" />
      `;

    case 'waterkan':
      return `
        <path d="M 12 -10 C 24 -12, 26 8, 13 11" fill="none" stroke="#E7B928" stroke-width="5" stroke-linecap="round" />
        <path d="M 12 -10 C 24 -12, 26 8, 13 11" fill="none" stroke="${INK}" stroke-width="2.1" stroke-linecap="round" />
        <path d="M -15 -18 L -21 -23 L -10 -22 L 10 -22 C 13 -12, 17 4, 14 18 C 12 23, -12 23, -15 18 C -18 4, -14 -8, -15 -18 Z"
          fill="#EBC02E" stroke="${INK}" stroke-width="2.3" stroke-linejoin="round" />
        <ellipse cx="-2" cy="-21" rx="11" ry="3.2" fill="#F7DA69" stroke="${INK}" stroke-width="1.9" />
      `;

    case 'pan':
      return `
        <path d="M -28 -2 L -20 -2 M 20 -2 L 28 -2" stroke="${INK}" stroke-width="4" stroke-linecap="round" />
        <path d="M -21 -6 L 21 -6 L 18 17 C 17 21, -17 21, -18 17 Z"
          fill="#35686A" stroke="${INK}" stroke-width="2.3" stroke-linejoin="round" />
        <path d="M -23 -6 C -16 -16, 16 -16, 23 -6 Z"
          fill="#437E80" stroke="${INK}" stroke-width="2.3" stroke-linejoin="round" />
        <ellipse cx="0" cy="-16" rx="4.5" ry="2.6" fill="#2B5254" stroke="${INK}" stroke-width="2" />
      `;

    case 'wortels':
      return `
        <g transform="rotate(-14)">
          <path d="M -12 -14 C -18 -23, -24 -22, -21 -14 M -10 -14 C -13 -25, -17 -26, -15 -14" fill="none" stroke="#4D7B34" stroke-width="3" stroke-linecap="round" />
          <path d="M -13 -14 C -6 -16, 14 -6, 25 3 C 14 8, -7 2, -14 -6 Z" fill="#E46318" stroke="${INK}" stroke-width="2.1" stroke-linejoin="round" />
        </g>
        <g transform="translate(-3, 9) rotate(8)">
          <path d="M -14 -10 C -21 -18, -26 -16, -22 -9 M -13 -10 C -19 -21, -22 -21, -18 -10" fill="none" stroke="#4D7B34" stroke-width="3" stroke-linecap="round" />
          <path d="M -14 -11 C -6 -13, 14 -5, 24 2 C 13 7, -7 3, -15 -3 Z" fill="#EE7624" stroke="${INK}" stroke-width="2.1" stroke-linejoin="round" />
        </g>
      `;

    case 'beer':
      return `
        <circle cx="-13" cy="-18" r="6.5" fill="#A6531D" stroke="${INK}" stroke-width="2.2" />
        <circle cx="13" cy="-18" r="6.5" fill="#A6531D" stroke="${INK}" stroke-width="2.2" />
        <ellipse cx="0" cy="10" rx="18" ry="16" fill="#B35B20" stroke="${INK}" stroke-width="2.3" />
        <circle cx="0" cy="-9" r="14" fill="#BD6326" stroke="${INK}" stroke-width="2.3" />
        <ellipse cx="0" cy="-5" rx="6.5" ry="5" fill="#E2A468" stroke="${INK}" stroke-width="1.8" />
        <circle cx="-5" cy="-12" r="2" fill="${INK}" />
        <circle cx="5" cy="-12" r="2" fill="${INK}" />
        <circle cx="0" cy="-7" r="2.2" fill="${INK}" />
        <ellipse cx="-16" cy="19" rx="6.5" ry="5" fill="#9E4D19" stroke="${INK}" stroke-width="2.1" />
        <ellipse cx="16" cy="19" rx="6.5" ry="5" fill="#9E4D19" stroke="${INK}" stroke-width="2.1" />
        <!-- Gele peer in pootjes zoals in de keukenplaat -->
        <path d="M 0 3 C 5 3, 8 9, 7 15 C 6 19, -5 19, -6 15 C -7 9, -4 3, 0 3 Z" fill="#E8CA3C" stroke="${INK}" stroke-width="1.9" />
      `;

    case 'eend':
      return `
        <path d="M -22 8 C -22 -4, -6 -6, 6 -2 C 15 -2, 22 4, 23 11 C 17 18, -17 18, -22 8 Z"
          fill="#F5F1E8" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round" />
        <circle cx="-11" cy="-9" r="9.5" fill="#F5F1E8" stroke="${INK}" stroke-width="2.2" />
        <path d="M -20 -9 C -27 -10, -29 -6, -20 -5 Z" fill="#E69B24" stroke="${INK}" stroke-width="1.9" />
        <circle cx="-13" cy="-11" r="1.9" fill="${INK}" />
        <path d="M -6 5 Q 4 1 12 7" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linecap="round" />
      `;

    case 'kikker':
      return `
        <ellipse cx="-11" cy="12" rx="9" ry="5" fill="#6F9436" stroke="${INK}" stroke-width="2.1" />
        <ellipse cx="11" cy="12" rx="9" ry="5" fill="#6F9436" stroke="${INK}" stroke-width="2.1" />
        <ellipse cx="0" cy="4" rx="16" ry="13" fill="#84AA42" stroke="${INK}" stroke-width="2.3" />
        <circle cx="-8" cy="-9" r="6" fill="#84AA42" stroke="${INK}" stroke-width="2.1" />
        <circle cx="8" cy="-9" r="6" fill="#84AA42" stroke="${INK}" stroke-width="2.1" />
        <circle cx="-8" cy="-9" r="3.2" fill="#FFFDF7" stroke="${INK}" stroke-width="1.6" />
        <circle cx="8" cy="-9" r="3.2" fill="#FFFDF7" stroke="${INK}" stroke-width="1.6" />
        <circle cx="-8" cy="-9" r="1.6" fill="${INK}" />
        <circle cx="8" cy="-9" r="1.6" fill="${INK}" />
        <path d="M -9 3 Q 0 9 9 3" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round" />
      `;

    case 'bal':
      return `
        <circle cx="0" cy="0" r="21" fill="#E3C329" stroke="${INK}" stroke-width="2.3" />
        <circle cx="-8" cy="-8" r="2.6" fill="${INK}" />
        <circle cx="5" cy="-11" r="2.5" fill="${INK}" />
        <circle cx="12" cy="-2" r="2.6" fill="${INK}" />
        <circle cx="-12" cy="4" r="2.5" fill="${INK}" />
        <circle cx="0" cy="2" r="2.7" fill="${INK}" />
        <circle cx="-4" cy="13" r="2.5" fill="${INK}" />
        <circle cx="9" cy="10" r="2.5" fill="${INK}" />
      `;

    case 'lieveheersbeestje':
      return `
        <path d="M -7 -15 L -12 -22 M 7 -15 L 12 -22" stroke="${INK}" stroke-width="2" stroke-linecap="round" />
        <ellipse cx="0" cy="-11" rx="9" ry="6" fill="${INK}" />
        <ellipse cx="0" cy="4" rx="16" ry="17" fill="#D9451E" stroke="${INK}" stroke-width="2.3" />
        <line x1="0" y1="-12" x2="0" y2="21" stroke="${INK}" stroke-width="2.1" />
        <circle cx="-7" cy="-2" r="2.6" fill="${INK}" />
        <circle cx="7" cy="-2" r="2.6" fill="${INK}" />
        <circle cx="-8" cy="9" r="2.8" fill="${INK}" />
        <circle cx="8" cy="9" r="2.8" fill="${INK}" />
      `;

    case 'strijkijzer':
      return `
        <path d="M 16 6 C 26 6, 28 -10, 20 -14 C 14 -17, 18 -24, 26 -22" fill="none" stroke="#E29A7E" stroke-width="2.6" stroke-linecap="round" />
        <path d="M -16 -6 C -14 -17, 8 -18, 13 -6" fill="none" stroke="#6892B5" stroke-width="5.5" stroke-linecap="round" />
        <path d="M -16 -6 C -14 -17, 8 -18, 13 -6" fill="none" stroke="${INK}" stroke-width="2.1" stroke-linecap="round" />
        <path d="M -24 12 C -18 -5, -2 -9, 17 -6 L 19 12 Z"
          fill="#7AA6C9" stroke="${INK}" stroke-width="2.3" stroke-linejoin="round" />
        <rect x="-25" y="12" width="45" height="5" rx="2" fill="#EDE6D8" stroke="${INK}" stroke-width="2" />
      `;

    case 'plantenspuit':
      return `
        <path d="M -6 -16 L 8 -16 L 14 -10 L 6 -9 L 4 -4 L -5 -4 Z" fill="#5D8EB3" stroke="${INK}" stroke-width="2.1" stroke-linejoin="round" />
        <path d="M -13 -16 L -6 -16 L -6 -12 L -13 -13 Z" fill="#E45D15" stroke="${INK}" stroke-width="1.9" />
        <path d="M -5 -4 L 5 -4 L 13 19 C 14 23, -14 23, -13 19 Z"
          fill="#79A8CA" stroke="${INK}" stroke-width="2.3" stroke-linejoin="round" />
      `;

    case 'wasmachine':
      return `
        <rect x="-23" y="-25" width="46" height="50" rx="4" fill="#EDE7DC" stroke="${INK}" stroke-width="2.3" />
        <line x1="-23" y1="-13" x2="23" y2="-13" stroke="${INK}" stroke-width="2" />
        <circle cx="-13" cy="-19" r="2.5" fill="#7AA6C9" stroke="${INK}" stroke-width="1.6" />
        <circle cx="12" cy="-19" r="3.2" fill="#E45D15" stroke="${INK}" stroke-width="1.7" />
        <circle cx="0" cy="6" r="15" fill="#8BA4B8" stroke="${INK}" stroke-width="2.3" />
        <circle cx="0" cy="6" r="11" fill="#BDD2E2" stroke="${INK}" stroke-width="1.9" />
        <path d="M -10 7 Q -4 2 2 7 Q 7 11 10 6" fill="none" stroke="#537996" stroke-width="2.2" stroke-linecap="round" />
      `;

    case 'schoen':
      return `
        <path d="M -21 -8 C -15 -8, -11 2, -2 6 C 8 10, 21 8, 24 14 C 25 18, 13 20, -4 19 L -14 19 L -15 12 L -21 12 Z"
          fill="#E45D15" stroke="${INK}" stroke-width="2.3" stroke-linejoin="round" />
        <path d="M -16 -6 C -10 -1, -6 4, 2 7" fill="none" stroke="#F4D39B" stroke-width="2.4" stroke-linecap="round" />
      `;

    case 'koe':
      return `
        <path d="M -17 -16 C -23 -22, -26 -15, -19 -11 M 17 -16 C 23 -22, 26 -15, 19 -11" fill="#E5D8C5" stroke="${INK}" stroke-width="2" />
        <ellipse cx="-20" cy="-7" rx="6" ry="3.6" fill="#9E7E66" stroke="${INK}" stroke-width="2" />
        <ellipse cx="20" cy="-7" rx="6" ry="3.6" fill="#9E7E66" stroke="${INK}" stroke-width="2" />
        <path d="M -15 -14 C -15 -22, 15 -22, 15 -14 L 17 6 C 17 16, -17 16, -17 6 Z"
          fill="#F5EFE4" stroke="${INK}" stroke-width="2.3" />
        <path d="M -15 -13 C -6 -13, -3 -4, -14 0 Z" fill="#8B6C56" />
        <ellipse cx="0" cy="9" rx="15" ry="9.5" fill="#EAB8A4" stroke="${INK}" stroke-width="2.1" />
        <circle cx="-7" cy="-4" r="2.2" fill="${INK}" />
        <circle cx="7" cy="-4" r="2.2" fill="${INK}" />
        <circle cx="-5" cy="8" r="2" fill="${INK}" />
        <circle cx="5" cy="8" r="2" fill="${INK}" />
      `;

    case 'schaap':
      return `
        <line x1="-11" y1="12" x2="-11" y2="24" stroke="${INK}" stroke-width="3" stroke-linecap="round" />
        <line x1="-3" y1="13" x2="-3" y2="24" stroke="${INK}" stroke-width="3" stroke-linecap="round" />
        <line x1="7" y1="13" x2="7" y2="24" stroke="${INK}" stroke-width="3" stroke-linecap="round" />
        <line x1="14" y1="12" x2="14" y2="24" stroke="${INK}" stroke-width="3" stroke-linecap="round" />
        <path d="M -16 0 C -22 -8, -14 -18, -5 -15 C 1 -21, 13 -19, 16 -11 C 24 -9, 25 3, 18 9 C 14 16, -11 17, -16 8 C -23 7, -22 1, -16 0 Z"
          fill="#F7F4EC" stroke="${INK}" stroke-width="2.3" stroke-linejoin="round" />
        <ellipse cx="-14" cy="-3" rx="8" ry="9.5" fill="#E6B284" stroke="${INK}" stroke-width="2.2" />
        <ellipse cx="-22" cy="-6" rx="4.5" ry="2.5" fill="#E6B284" stroke="${INK}" stroke-width="1.9" />
        <circle cx="-16" cy="-5" r="1.8" fill="${INK}" />
      `;

    case 'varken':
      return `
        <path d="M 19 -2 C 26 -6, 27 2, 22 3 C 26 5, 25 10, 20 8" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round" />
        <ellipse cx="2" cy="4" rx="20" ry="14" fill="#E59B82" stroke="${INK}" stroke-width="2.3" />
        <circle cx="8" cy="0" r="4.5" fill="#8C5239" opacity="0.55" />
        <circle cx="-2" cy="10" r="3.5" fill="#8C5239" opacity="0.5" />
        <circle cx="-12" cy="1" r="11" fill="#EBA48C" stroke="${INK}" stroke-width="2.2" />
        <path d="M -19 -7 L -23 -15 L -13 -11 Z M -7 -8 L -5 -16 L -1 -9 Z" fill="#E59B82" stroke="${INK}" stroke-width="2" stroke-linejoin="round" />
        <ellipse cx="-15" cy="4" rx="5.5" ry="4" fill="#D97F66" stroke="${INK}" stroke-width="1.9" />
        <circle cx="-16.8" cy="4" r="1.2" fill="${INK}" />
        <circle cx="-13.2" cy="4" r="1.2" fill="${INK}" />
        <circle cx="-11" cy="-2" r="1.9" fill="${INK}" />
      `;

    case 'kip':
      return `
        <path d="M -9 -18 C -9 -24, -4 -24, -3 -19 C -1 -24, 4 -23, 3 -17" fill="#D8431E" stroke="${INK}" stroke-width="1.8" />
        <path d="M -14 2 C -14 -12, -2 -18, 5 -10 C 12 -6, 18 -12, 21 -5 C 23 6, 14 16, 0 16 C -11 16, -15 10, -14 2 Z"
          fill="#D97D1E" stroke="${INK}" stroke-width="2.3" stroke-linejoin="round" />
        <path d="M -14 -5 L -21 -3 L -14 0 Z" fill="#EBB928" stroke="${INK}" stroke-width="1.9" />
        <circle cx="-8" cy="-7" r="1.9" fill="${INK}" />
        <line x1="-3" y1="16" x2="-4" y2="24" stroke="${INK}" stroke-width="2.2" stroke-linecap="round" />
        <line x1="5" y1="16" x2="5" y2="24" stroke="${INK}" stroke-width="2.2" stroke-linecap="round" />
      `;

    case 'uil':
    case 'winteruil':
      return `
        <path d="M -12 0 C -26 -10, -28 4, -14 10 Z M 12 0 C 26 -10, 28 4, 14 10 Z"
          fill="${id === 'winteruil' ? '#8B949C' : '#9B632E'}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round" />
        <ellipse cx="0" cy="3" rx="14" ry="17" fill="${id === 'winteruil' ? '#9EA7AF' : '#AD7137'}" stroke="${INK}" stroke-width="2.3" />
        <circle cx="-5.5" cy="-4" r="5" fill="#FFFDF7" stroke="${INK}" stroke-width="1.9" />
        <circle cx="5.5" cy="-4" r="5" fill="#FFFDF7" stroke="${INK}" stroke-width="1.9" />
        <circle cx="-5.5" cy="-4" r="2.2" fill="${INK}" />
        <circle cx="5.5" cy="-4" r="2.2" fill="${INK}" />
        <path d="M -2.5 1 L 2.5 1 L 0 6 Z" fill="#E59B23" stroke="${INK}" stroke-width="1.7" />
        <path d="M -6 10 Q -3 13 0 10 M 0 10 Q 3 13 6 10" fill="none" stroke="${INK}" stroke-width="1.6" stroke-linecap="round" />
      `;

    case 'konijn':
      return `
        <circle cx="18" cy="10" r="5" fill="#F7F2E7" stroke="${INK}" stroke-width="2" />
        <ellipse cx="3" cy="8" rx="16" ry="12" fill="#D99B28" stroke="${INK}" stroke-width="2.3" />
        <path d="M -11 -8 C -15 -24, -8 -27, -6 -12 M -5 -9 C -5 -25, 2 -25, 0 -10"
          fill="#DFAC3C" stroke="${INK}" stroke-width="2.1" stroke-linecap="round" />
        <circle cx="-10" cy="-1" r="9.5" fill="#E3AF38" stroke="${INK}" stroke-width="2.2" />
        <circle cx="-13" cy="-2" r="1.9" fill="${INK}" />
        <ellipse cx="-12" cy="18" rx="6" ry="3.5" fill="#D99B28" stroke="${INK}" stroke-width="2" />
        <ellipse cx="9" cy="18" rx="7" ry="4" fill="#D99B28" stroke="${INK}" stroke-width="2" />
      `;

    case 'paddenstoel':
      return `
        <path d="M -7 3 L -9 20 C -9 23, 9 23, 9 20 L 7 3 Z" fill="#F3EAD8" stroke="${INK}" stroke-width="2.2" />
        <path d="M -23 4 C -24 -14, 24 -14, 23 4 Z" fill="#DE541E" stroke="${INK}" stroke-width="2.3" stroke-linejoin="round" />
        <circle cx="-10" cy="-3" r="3" fill="#F8F2E4" />
        <circle cx="2" cy="-6" r="3.4" fill="#F8F2E4" />
        <circle cx="12" cy="-1" r="2.7" fill="#F8F2E4" />
      `;

    case 'egel':
      return `
        <path d="M -14 10 L -19 4 L -15 0 L -18 -6 L -11 -8 L -11 -15 L -4 -12 L 1 -18 L 6 -12 L 13 -15 L 14 -8 L 21 -5 L 17 2 L 21 8 L 14 12 Z"
          fill="#7D5638" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round" />
        <path d="M -12 0 C -22 2, -26 8, -25 12 C -21 15, -10 15, 12 14 C 15 8, 8 0, -12 0 Z"
          fill="#C98849" stroke="${INK}" stroke-width="2.1" />
        <circle cx="-25" cy="11" r="2.3" fill="${INK}" />
        <circle cx="-16" cy="6" r="1.9" fill="${INK}" />
      `;

    case 'meeuw':
      return `
        <path d="M -26 -6 C -16 -16, -4 -12, 0 -4 C 6 -14, 18 -18, 27 -8 C 17 -6, 9 -2, 4 4 L -6 4 C -12 -2, -18 -5, -26 -6 Z"
          fill="#F7F5EE" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round" />
        <ellipse cx="-2" cy="3" rx="10" ry="6" fill="#F7F5EE" stroke="${INK}" stroke-width="2.1" />
        <path d="M -12 2 L -20 4 L -12 6 Z" fill="#E47A1E" stroke="${INK}" stroke-width="1.8" />
        <circle cx="-8" cy="1" r="1.6" fill="${INK}" />
      `;

    case 'zeehond':
      return `
        <path d="M -20 -10 C -14 -14, -6 -9, -2 2 C 4 10, 16 12, 25 16 C 18 20, 2 20, -10 15 C -18 11, -21 0, -20 -10 Z"
          fill="#C26A1D" stroke="${INK}" stroke-width="2.3" stroke-linejoin="round" />
        <ellipse cx="-12" cy="14" rx="7" ry="3.5" transform="rotate(-18 -12 14)" fill="#B35E16" stroke="${INK}" stroke-width="2" />
        <circle cx="-15" cy="-6" r="1.9" fill="${INK}" />
        <circle cx="-21" cy="-7" r="1.7" fill="${INK}" />
      `;

    case 'krab':
      return `
        <path d="M -22 4 L -14 2 M -21 10 L -13 7 M 22 4 L 14 2 M 21 10 L 13 7" stroke="${INK}" stroke-width="2.2" stroke-linecap="round" />
        <path d="M -14 -4 C -22 -10, -23 -18, -15 -18 C -11 -18, -13 -12, -10 -10" fill="#DF5C18" stroke="${INK}" stroke-width="2.1" />
        <path d="M 14 -4 C 22 -10, 23 -18, 15 -18 C 11 -18, 13 -12, 10 -10" fill="#DF5C18" stroke="${INK}" stroke-width="2.1" />
        <ellipse cx="0" cy="4" rx="15" ry="11" fill="#E4631B" stroke="${INK}" stroke-width="2.3" />
        <circle cx="-5" cy="-9" r="3" fill="#FFFDF7" stroke="${INK}" stroke-width="1.8" />
        <circle cx="5" cy="-9" r="3" fill="#FFFDF7" stroke="${INK}" stroke-width="1.8" />
        <circle cx="-5" cy="-9" r="1.4" fill="${INK}" />
        <circle cx="5" cy="-9" r="1.4" fill="${INK}" />
      `;

    case 'strandbal':
      return `
        <circle cx="0" cy="0" r="20" fill="#F8F3E8" stroke="${INK}" stroke-width="2.3" />
        <path d="M 0 -20 A 20 20 0 0 1 18 8 Q 6 2 0 -20 Z" fill="#D94A21" stroke="${INK}" stroke-width="1.9" />
        <path d="M 0 -20 Q -8 2 -18 8 A 20 20 0 0 1 0 -20 Z" fill="#E59B23" stroke="${INK}" stroke-width="1.9" />
        <circle cx="0" cy="-17" r="3.2" fill="#F8F3E8" stroke="${INK}" stroke-width="1.8" />
      `;

    case 'ster':
      return `
        <path d="M 0 -22 L 6 -7 L 22 -6 L 10 4 L 14 20 L 0 11 L -14 20 L -10 4 L -22 -6 L -6 -7 Z"
          fill="#EBC73B" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round" />
      `;

    case 'sneeuwpoes':
      return `
        <ellipse cx="0" cy="10" rx="17" ry="14" fill="#F5F2EA" stroke="${INK}" stroke-width="2.2" />
        <path d="M -11 -13 L -13 -23 L -4 -17 Q 0 -18 4 -17 L 13 -23 L 11 -13 C 15 -8, 15 1, 0 2 C -15 1, -15 -8, -11 -13 Z"
          fill="#F5F2EA" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round" />
        <circle cx="-4.5" cy="-8" r="1.7" fill="${INK}" />
        <circle cx="4.5" cy="-8" r="1.7" fill="${INK}" />
        <path d="M -12 0 Q 0 4 12 0 L 14 5 Q 0 8 -12 5 Z" fill="#E47A1E" stroke="${INK}" stroke-width="1.8" />
        <path d="M 6 3 L 11 16 L 5 17 L 2 4 Z" fill="#E8C236" stroke="${INK}" stroke-width="1.8" />
      `;

    case 'laarzen':
      return `
        <g transform="translate(-8, 0)">
          <path d="M -8 -12 L 4 -12 L 4 10 L 10 14 C 12 18, 6 20, -8 20 Z" fill="#E4631B" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round" />
          <ellipse cx="-2" cy="-13" rx="7" ry="3.5" fill="#F7F3EA" stroke="${INK}" stroke-width="2" />
        </g>
        <g transform="translate(9, 2)">
          <path d="M -6 -12 L 6 -12 L 6 10 L 12 14 C 14 18, 8 20, -6 20 Z" fill="#EC7326" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round" />
          <ellipse cx="0" cy="-13" rx="7" ry="3.5" fill="#F7F3EA" stroke="${INK}" stroke-width="2" />
        </g>
      `;

    case 'vis':
      return `
        <path d="M 14 0 L 25 -10 L 24 10 Z" fill="#E47A1E" stroke="${INK}" stroke-width="2.1" stroke-linejoin="round" />
        <ellipse cx="-2" cy="0" rx="17" ry="11" fill="#EBB42C" stroke="${INK}" stroke-width="2.3" />
        <circle cx="-10" cy="-2" r="2.2" fill="${INK}" />
        <path d="M -4 -5 Q 0 0 -4 5 M 4 -5 Q 8 0 4 5" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linecap="round" />
      `;

    case 'melk':
      return `
        <path d="M -22 -4 L 22 -4 L 17 14 C 15 18, -15 18, -17 14 Z" fill="#7AA6C9" stroke="${INK}" stroke-width="2.3" />
        <ellipse cx="0" cy="-4" rx="22" ry="6.5" fill="#5D88AB" stroke="${INK}" stroke-width="2.2" />
        <ellipse cx="0" cy="-3.2" rx="18" ry="4.4" fill="#FFFDF8" />
      `;

    case 'vlinder':
    default:
      return `
        <ellipse cx="-10" cy="-4" rx="10" ry="8" fill="#EBB928" stroke="${INK}" stroke-width="2.1" />
        <ellipse cx="10" cy="-4" rx="10" ry="8" fill="#EBB928" stroke="${INK}" stroke-width="2.1" />
        <ellipse cx="-8" cy="7" rx="7" ry="6" fill="#E4631B" stroke="${INK}" stroke-width="2" />
        <ellipse cx="8" cy="7" rx="7" ry="6" fill="#E4631B" stroke="${INK}" stroke-width="2" />
        <line x1="0" y1="-12" x2="0" y2="14" stroke="${INK}" stroke-width="2.8" stroke-linecap="round" />
      `;
  }
}

/**
 * Tekent de 32 unieke verstopplekken (4 per wereld), gecentreerd rond (0, 0).
 * De poes gluurt hierachter vandaan, dus elk object heeft een dekkende gouache-vorm.
 */
export function renderSpotArt(spotId) {
  switch (spotId) {
    // 1. WOONKAMER
    case 'fauteuil':
      return `
        <path d="M -46 38 L -42 50 M 44 38 L 40 50" stroke="#7E481C" stroke-width="5" stroke-linecap="round" />
        <path d="M -48 -14 C -54 -44, -24 -56, 0 -55 C 26 -56, 54 -44, 48 -14 L 50 32 C 50 42, -50 42, -50 32 Z"
          fill="#E5CA38" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round" />
        <path d="M -52 -6 C -60 -4, -60 28, -46 36 L -34 36 L -34 0 C -34 -8, -44 -8, -52 -6 Z"
          fill="#DEC02E" stroke="${INK}" stroke-width="2.3" />
        <path d="M 52 -6 C 60 -4, 60 28, 46 36 L 34 36 L 34 0 C 34 -8, 44 -8, 52 -6 Z"
          fill="#DEC02E" stroke="${INK}" stroke-width="2.3" />
        <rect x="-34" y="8" width="68" height="24" rx="8" fill="#ECD44B" stroke="${INK}" stroke-width="2.2" />
        <!-- Blauw gebreid dekentje over het kussen -->
        <path d="M -32 10 C -18 6, 4 12, 16 10 L 10 34 C -4 36, -24 34, -30 28 Z"
          fill="#5D7C90" stroke="${INK}" stroke-width="2.1" />
      `;

    case 'plantenpot':
      return `
        <!-- Weelderige donkergroene kamerplantbladeren -->
        <g fill="#497039" stroke="${INK}" stroke-width="2.2">
          <ellipse cx="-24" cy="-24" rx="16" ry="10" transform="rotate(-28 -24 -24)" />
          <ellipse cx="24" cy="-24" rx="16" ry="10" transform="rotate(28 24 -24)" />
          <ellipse cx="-14" cy="-40" rx="15" ry="10" transform="rotate(-14 -14 -40)" />
          <ellipse cx="14" cy="-40" rx="15" ry="10" transform="rotate(14 14 -40)" />
          <ellipse cx="0" cy="-48" rx="14" ry="11" />
          <ellipse cx="-26" cy="-8" rx="15" ry="9" transform="rotate(-12 -26 -8)" />
          <ellipse cx="26" cy="-8" rx="15" ry="9" transform="rotate(12 26 -8)" />
          <ellipse cx="0" cy="-22" rx="17" ry="11" />
        </g>
        <!-- Terracotta bloempot -->
        <path d="M -28 0 L 28 0 L 21 44 C 19 48, -19 48, -21 44 Z"
          fill="#C86322" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round" />
        <rect x="-31" y="-5" width="62" height="9" rx="3" fill="#D56E2B" stroke="${INK}" stroke-width="2.3" />
      `;

    case 'gordijn':
      return `
        <!-- Raamkozijn met uitzicht op boomtak -->
        <rect x="-42" y="-48" width="84" height="92" rx="3" fill="#C9D8C5" stroke="${INK}" stroke-width="2.4" />
        <path d="M -40 16 Q -14 6 12 20 L 12 42 L -40 42 Z" fill="#6F8F42" />
        <line x1="-48" y1="-50" x2="48" y2="-50" stroke="#A65E20" stroke-width="4.5" stroke-linecap="round" />
        <circle cx="-48" cy="-50" r="4" fill="#C97B28" stroke="${INK}" stroke-width="1.9" />
        <circle cx="48" cy="-50" r="4" fill="#C97B28" stroke="${INK}" stroke-width="1.9" />
        <!-- Geel gordijn met blaadjespatroon -->
        <path d="M -42 -48 L 16 -48 C 14 -16, 22 14, 14 44 C 2 47, -14 43, -24 45 C -34 47, -42 43, -42 43 Z"
          fill="#EACA5B" stroke="${INK}" stroke-width="2.3" stroke-linejoin="round" />
        <path d="M -26 -34 Q -22 -28 -26 -24 M -8 -26 Q -4 -20 -8 -16 M -28 2 Q -24 8 -28 12 M -6 10 Q -2 16 -6 20"
          fill="none" stroke="#C59326" stroke-width="2.2" stroke-linecap="round" />
      `;

    case 'mand':
      return `
        <ellipse cx="0" cy="-14" rx="46" ry="15" fill="#C4871C" stroke="${INK}" stroke-width="2.3" />
        <path d="M -46 -14 L 46 -14 L 39 28 C 36 38, -36 38, -39 28 Z"
          fill="#DDA028" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round" />
        <ellipse cx="0" cy="-14" rx="46" ry="11" fill="none" stroke="${INK}" stroke-width="2.2" />
        <path d="M -32 0 Q -18 3 -6 1 M 6 1 Q 20 3 32 0 M -28 14 Q -14 17 0 15 M 10 15 Q 22 17 30 14"
          fill="none" stroke="${INK}" stroke-width="1.9" stroke-linecap="round" opacity="0.6" />
      `;

    // 2. KEUKEN
    case 'tafelkleed':
      return `
        <!-- Houten tafelpoten -->
        <rect x="-42" y="-12" width="8" height="56" fill="#B67418" stroke="${INK}" stroke-width="2.2" />
        <rect x="34" y="-12" width="8" height="56" fill="#B67418" stroke="${INK}" stroke-width="2.2" />
        <!-- Gezellig afhangend tafelkleed met gele bloemetjes -->
        <path d="M -50 -24 L 50 -24 L 52 14 C 38 20, 24 12, 10 18 C -4 23, -18 13, -32 19 C -42 22, -52 15, -52 15 Z"
          fill="#F5EFE2" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round" />
        <circle cx="-28" cy="-4" r="4.5" fill="#E8C63B" />
        <circle cx="0" cy="0" r="4.5" fill="#E8C63B" />
        <circle cx="26" cy="-5" r="4.5" fill="#E8C63B" />
        <circle cx="-12" cy="-14" r="4" fill="#E8C63B" />
        <circle cx="15" cy="-14" r="4" fill="#E8C63B" />
      `;

    case 'kastje':
      return `
        <rect x="-48" y="-38" width="96" height="78" rx="3" fill="#1F4262" stroke="${INK}" stroke-width="2.4" />
        <rect x="-42" y="-31" width="39" height="64" rx="2" fill="#274F73" stroke="${INK}" stroke-width="2.1" />
        <rect x="3" y="-31" width="39" height="64" rx="2" fill="#274F73" stroke="${INK}" stroke-width="2.1" />
        <circle cx="-10" cy="0" r="3.2" fill="#E6D8C3" stroke="${INK}" stroke-width="1.7" />
        <circle cx="10" cy="0" r="3.2" fill="#E6D8C3" stroke="${INK}" stroke-width="1.7" />
      `;

    case 'oven':
      return `
        <rect x="-46" y="-38" width="92" height="76" rx="4" fill="#9E978B" stroke="${INK}" stroke-width="2.4" />
        <line x1="-46" y1="-20" x2="46" y2="-20" stroke="${INK}" stroke-width="2.1" />
        <circle cx="-28" cy="-29" r="3.5" fill="#DAD2C4" stroke="${INK}" stroke-width="1.8" />
        <circle cx="-14" cy="-29" r="3.5" fill="#DAD2C4" stroke="${INK}" stroke-width="1.8" />
        <circle cx="24" cy="-29" r="3.5" fill="#DAD2C4" stroke="${INK}" stroke-width="1.8" />
        <!-- Warm verlicht ovenraampje met appeltaart -->
        <rect x="-32" y="-10" width="64" height="36" rx="4" fill="#DFBE5E" stroke="${INK}" stroke-width="2.2" />
        <path d="M -20 18 L 20 18 L 17 10 C 8 6, -8 6, -17 10 Z" fill="#C9731C" stroke="${INK}" stroke-width="2" />
      `;

    case 'keukenton':
      return `
        <path d="M -32 -26 L 32 -26 L 29 40 C 28 45, -28 45, -29 40 Z"
          fill="#C7C2B8" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round" />
        <ellipse cx="0" cy="-28" rx="35" ry="9" fill="#D8D3CA" stroke="${INK}" stroke-width="2.3" />
        <path d="M -10 -36 C -10 -43, 10 -43, 10 -36" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round" />
      `;

    // 3. TUIN
    case 'boomstam':
      return `
        <path d="M -18 -52 L 16 -52 C 18 -14, 22 20, 28 44 L -26 44 C -20 18, -18 -14, -18 -52 Z"
          fill="#A95E1E" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round" />
        <path d="M 14 -24 L 46 -38 L 44 -28 L 16 -12 Z" fill="#A95E1E" stroke="${INK}" stroke-width="2.2" />
        <path d="M -42 -42 C -46 -60, -22 -70, -4 -62 C 14 -72, 42 -62, 40 -42 C 50 -30, 36 -14, 18 -18 C 4 -10, -26 -12, -42 -42 Z"
          fill="#6C8C3A" stroke="${INK}" stroke-width="2.3" stroke-linejoin="round" />
      `;

    case 'struik':
      return `
        <!-- Oranje gestippeld picknickkleed onder de struik -->
        <path d="M -48 22 L 46 18 L 54 36 L -40 40 Z" fill="#F5EDE0" stroke="${INK}" stroke-width="2.1" />
        <circle cx="-24" cy="30" r="3" fill="#E45D15" />
        <circle cx="0" cy="28" r="3" fill="#E45D15" />
        <circle cx="24" cy="27" r="3" fill="#E45D15" />
        <!-- Bolle groene tuinstruik -->
        <path d="M -44 16 C -54 2, -44 -20, -26 -22 C -18 -38, 12 -40, 24 -24 C 44 -22, 54 -2, 42 16 C 32 26, -30 26, -44 16 Z"
          fill="#5C7D37" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round" />
        <path d="M -22 -6 Q -14 -14 -6 -6 M 10 -10 Q 18 -18 24 -8 M -8 8 Q 0 2 8 9"
          fill="none" stroke="#3E5723" stroke-width="2" stroke-linecap="round" />
      `;

    case 'kruiwagen':
      return `
        <line x1="-22" y1="8" x2="50" y2="-10" stroke="#8C521E" stroke-width="4.5" stroke-linecap="round" />
        <path d="M 10 8 L 20 34 L 28 32" fill="none" stroke="#5A391C" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M -40 -14 L 28 -16 L 16 18 L -28 18 Z"
          fill="#C9591D" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round" />
        <circle cx="-32" cy="24" r="14" fill="#634328" stroke="${INK}" stroke-width="2.3" />
        <circle cx="-32" cy="24" r="5" fill="#D8B377" stroke="${INK}" stroke-width="1.9" />
      `;

    case 'bloemen':
      return `
        <path d="M -46 34 C -40 8, -22 4, -10 20 C 0 2, 22 2, 30 20 C 42 8, 50 18, 46 34 Z"
          fill="#557A31" stroke="${INK}" stroke-width="2.2" />
        <!-- Drie grote blauwe tuinbloemen zoals rechtsonder in de tuinplaat -->
        ${[
          [-24, -6, 1],
          [6, -16, 1.08],
          [28, 2, 0.94],
        ]
          .map(
            ([bx, by, sc]) => `
            <g transform="translate(${bx}, ${by}) scale(${sc})">
              <line x1="0" y1="8" x2="0" y2="36" stroke="#456926" stroke-width="3.2" />
              <circle cx="0" cy="-12" r="8" fill="#5D93CE" stroke="${INK}" stroke-width="2" />
              <circle cx="11" cy="-3" r="8" fill="#5D93CE" stroke="${INK}" stroke-width="2" />
              <circle cx="7" cy="10" r="8" fill="#5D93CE" stroke="${INK}" stroke-width="2" />
              <circle cx="-7" cy="10" r="8" fill="#5D93CE" stroke="${INK}" stroke-width="2" />
              <circle cx="-11" cy="-3" r="8" fill="#5D93CE" stroke="${INK}" stroke-width="2" />
              <circle cx="0" cy="0" r="6" fill="#E8C638" stroke="${INK}" stroke-width="1.9" />
            </g>`
          )
          .join('')}
      `;

    // 4. WASHOK
    case 'wasmand':
      return `
        <!-- Blauw wasgoed bovenin de mand -->
        <path d="M -32 -32 C -22 -44, -4 -42, 6 -34 C 16 -43, 30 -40, 34 -30 Z"
          fill="#6C9AC0" stroke="${INK}" stroke-width="2.1" />
        <path d="M -38 -30 L 38 -30 L 31 40 C 29 45, -29 45, -31 40 Z"
          fill="#EAB923" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round" />
        <path d="M -38 -28 C -46 -28, -46 -14, -36 -14 M 38 -28 C 46 -28, 46 -14, 36 -14"
          fill="none" stroke="#EAB923" stroke-width="4" stroke-linecap="round" />
        <path d="M -38 -28 C -46 -28, -46 -14, -36 -14 M 38 -28 C 46 -28, 46 -14, 36 -14"
          fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round" />
        <path d="M -26 -12 L 26 -12 M -24 4 L 24 4 M -22 20 L 22 20"
          stroke="#C29112" stroke-width="2.4" stroke-dasharray="5 5" stroke-linecap="round" />
      `;

    case 'handdoek':
      return `
        <line x1="-38" y1="-48" x2="38" y2="-48" stroke="#7B5028" stroke-width="3.5" stroke-linecap="round" />
        <path d="M -26 -48 L 26 -48 L 30 42 L -28 40 Z"
          fill="#EAD054" stroke="${INK}" stroke-width="2.3" stroke-linejoin="round" />
        <path d="M -26 -28 L 27 -28 M -27 -8 L 28 -8 M -27 12 L 29 12 M -28 30 L 29 30"
          stroke="#F7F1DF" stroke-width="5" />
      `;

    case 'klerenberg':
      return `
        <!-- Gele regenlaars naast de stapel -->
        <path d="M -46 10 L -34 10 L -34 32 L -24 36 L -46 36 Z" fill="#E3C329" stroke="${INK}" stroke-width="2.2" />
        <!-- Berg gestreepte oranje-witte truien -->
        <path d="M -36 34 C -40 8, -22 -14, 4 -14 C 30 -14, 48 6, 44 34 Z"
          fill="#E45D15" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round" />
        <path d="M -28 16 Q 4 4 36 16 M -20 2 Q 4 -6 28 2 M -32 28 Q 4 18 38 28"
          fill="none" stroke="#F6EFE2" stroke-width="5" stroke-linecap="round" />
      `;

    case 'emmer':
      return `
        <!-- Omgekeerde donkerblauwe emmer zoals in het washok -->
        <path d="M -30 -32 L 28 -32 L 38 32 C 36 38, -38 38, -38 32 Z"
          fill="#354A61" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round" />
        <ellipse cx="-1" cy="-32" rx="29" ry="7" fill="#445E7A" stroke="${INK}" stroke-width="2.2" />
        <path d="M -36 22 C -20 38, 22 38, 40 20" fill="none" stroke="#8C97A3" stroke-width="2.4" stroke-linecap="round" />
      `;

    // 5. BOERDERIJ
    case 'hooiberg':
      return `
        <!-- Hooivork naast het hooi -->
        <line x1="34" y1="-44" x2="22" y2="36" stroke="#D95B1C" stroke-width="4" stroke-linecap="round" />
        <path d="M 26 -44 C 24 -56, 44 -54, 42 -42 M 34 -44 L 36 -56" fill="none" stroke="#5A534C" stroke-width="2.3" stroke-linecap="round" />
        <!-- Grote zachte berg goudgeel hooi -->
        <path d="M -52 34 C -54 2, -34 -24, -4 -26 C 24 -28, 46 -4, 48 34 Z"
          fill="#E8CA3A" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round" />
        <path d="M -32 14 L -20 4 M -8 -6 L 6 -12 M 12 10 L 26 4 M -22 26 L -6 22 M 10 26 L 26 24"
          stroke="#B99418" stroke-width="2.2" stroke-linecap="round" />
      `;

    case 'voertrog':
      return `
        <!-- Houten boerderijhek en voertrog met hooi -->
        <rect x="-44" y="-34" width="8" height="68" fill="#C9963B" stroke="${INK}" stroke-width="2.1" />
        <rect x="36" y="-34" width="8" height="68" fill="#C9963B" stroke="${INK}" stroke-width="2.1" />
        <rect x="-48" y="-22" width="96" height="9" fill="#DDA847" stroke="${INK}" stroke-width="2.1" />
        <rect x="-48" y="-2" width="96" height="9" fill="#DDA847" stroke="${INK}" stroke-width="2.1" />
        <path d="M -38 10 L 38 10 L 32 36 L -32 36 Z" fill="#9E6224" stroke="${INK}" stroke-width="2.3" />
        <path d="M -32 10 Q -14 -2 0 8 Q 16 -2 32 10 Z" fill="#E8CA3A" stroke="${INK}" stroke-width="2" />
      `;

    case 'boerderijboom':
      return `
        <path d="M -22 -52 L 18 -52 L 24 44 L -26 44 Z" fill="#AC611F" stroke="${INK}" stroke-width="2.4" />
        <!-- Blauw vogelhuisje aan de boom zoals op de boerderijplaat -->
        <path d="M -10 -12 L 10 -12 L 10 8 L -10 8 Z" fill="#DDA028" stroke="${INK}" stroke-width="2" />
        <path d="M -13 -12 L 0 -22 L 13 -12 Z" fill="#46729C" stroke="${INK}" stroke-width="2" />
        <circle cx="0" cy="-2" r="3.2" fill="${INK}" />
        <path d="M -44 -44 C -44 -66, 42 -66, 44 -42 C 44 -26, -42 -26, -44 -44 Z"
          fill="#587A38" stroke="${INK}" stroke-width="2.3" />
      `;

    case 'voermand':
      return `
        <path d="M -40 -10 L 38 -10 L 32 36 L -34 36 Z" fill="#C98A26" stroke="${INK}" stroke-width="2.4" />
        <circle cx="-18" cy="-14" r="8" fill="#89A838" stroke="${INK}" stroke-width="2" />
        <circle cx="0" cy="-16" r="8.5" fill="#D9531E" stroke="${INK}" stroke-width="2" />
        <circle cx="17" cy="-13" r="8" fill="#89A838" stroke="${INK}" stroke-width="2" />
        <line x1="-35" y1="6" x2="35" y2="6" stroke="${INK}" stroke-width="2" />
        <line x1="-33" y1="21" x2="33" y2="21" stroke="${INK}" stroke-width="2" />
      `;

    // 6. BOS
    case 'bosstruik':
      return `
        <path d="M -48 24 C -56 6, -46 -18, -26 -20 C -18 -38, 14 -38, 24 -20 C 46 -18, 54 6, 44 24 C 30 34, -32 34, -48 24 Z"
          fill="#4A6E6B" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round" />
        <path d="M -34 28 C -38 12, -20 -2, 0 4 C 18 -4, 38 10, 34 28 Z"
          fill="#708E3B" stroke="${INK}" stroke-width="2.2" />
        <circle cx="-18" cy="-6" r="2.6" fill="#2A1D17" />
        <circle cx="14" cy="-10" r="2.6" fill="#2A1D17" />
        <circle cx="22" cy="4" r="2.6" fill="#2A1D17" />
      `;

    case 'boomtak':
      return `
        <path d="M -20 -54 L 18 -54 L 24 46 L -26 46 Z" fill="#A95E20" stroke="${INK}" stroke-width="2.4" />
        <path d="M -18 -6 L -48 -18 L -46 -8 L -18 8 Z" fill="#A95E20" stroke="${INK}" stroke-width="2.2" />
        <path d="M -52 -22 C -56 -40, -28 -48, -14 -34 C -2 -48, 36 -46, 40 -24 C 42 -8, -46 -6, -52 -22 Z"
          fill="#78943E" stroke="${INK}" stroke-width="2.3" />
      `;

    case 'boomstronk':
      return `
        <path d="M -32 -14 L 30 -14 C 33 8, 38 24, 46 34 L -46 34 C -36 22, -33 8, -32 -14 Z"
          fill="#9B551D" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round" />
        <ellipse cx="-1" cy="-14" rx="31" ry="10" fill="#DFB878" stroke="${INK}" stroke-width="2.3" />
        <ellipse cx="-1" cy="-14" rx="19" ry="5.5" fill="none" stroke="#9B551D" stroke-width="1.7" />
        <path d="M -12 4 L -12 22 M 8 8 L 10 26" stroke="${INK}" stroke-width="1.9" stroke-linecap="round" />
      `;

    case 'bladerhoop':
      return `
        <path d="M -48 28 C -46 0, -24 -18, 2 -18 C 28 -18, 48 2, 48 28 Z"
          fill="#C96A1B" stroke="${INK}" stroke-width="2.4" />
        <path d="M -30 18 C -22 2, -6 2, 0 18 Z" fill="#DF8B24" stroke="${INK}" stroke-width="2" />
        <path d="M 2 20 C 12 2, 28 4, 34 20 Z" fill="#9E561D" stroke="${INK}" stroke-width="2" />
        <path d="M -10 -2 C 0 -20, 16 -16, 14 2 Z" fill="#E4A72C" stroke="${INK}" stroke-width="2" />
      `;

    // 7. STRAND
    case 'rotsen':
      return `
        <!-- Duinriet en ronde strandstenen -->
        <path d="M -36 10 L -44 -34 L -30 6 M -26 8 L -28 -38 L -18 8 M -16 10 L -12 -30 L -8 10"
          fill="#6C8F3F" stroke="${INK}" stroke-width="2" stroke-linejoin="round" />
        <ellipse cx="-16" cy="18" rx="26" ry="18" fill="#9D8F7F" stroke="${INK}" stroke-width="2.3" />
        <ellipse cx="18" cy="14" rx="24" ry="20" fill="#B2A392" stroke="${INK}" stroke-width="2.3" />
        <ellipse cx="2" cy="26" rx="22" ry="13" fill="#8D7F70" stroke="${INK}" stroke-width="2.2" />
      `;

    case 'roeiboot':
      return `
        <!-- Houten roeispaan -->
        <line x1="-18" y1="-8" x2="36" y2="34" stroke="#B65B1C" stroke-width="4.2" stroke-linecap="round" />
        <ellipse cx="38" cy="36" rx="9" ry="4.5" transform="rotate(38 38 36)" fill="#C96822" stroke="${INK}" stroke-width="2" />
        <!-- Donkergroene houten roeiboot op het water -->
        <path d="M -52 -6 L 52 -6 C 46 22, 26 30, 0 30 C -28 30, -46 22, -52 -6 Z"
          fill="#26473E" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round" />
        <ellipse cx="0" cy="-6" rx="52" ry="8" fill="#46695E" stroke="${INK}" stroke-width="2.2" />
        <line x1="-14" y1="-13" x2="-14" y2="1" stroke="#A66A2C" stroke-width="5" />
        <line x1="16" y1="-13" x2="16" y2="1" stroke="#A66A2C" stroke-width="5" />
      `;

    case 'parasol':
      return `
        <line x1="-6" y1="-12" x2="-18" y2="42" stroke="#6E5338" stroke-width="4" stroke-linecap="round" />
        <path d="M -48 -6 C -42 -42, 42 -42, 48 -6 C 32 -2, 16 -10, 0 -4 C -16 -10, -32 -2, -48 -6 Z"
          fill="#B6C6D4" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round" />
        <path d="M 0 -35 C -12 -24, -16 -14, -16 -6 M 0 -35 C 12 -24, 16 -14, 16 -6"
          fill="none" stroke="${INK}" stroke-width="2" />
      `;

    case 'strandmand':
      return `
        <path d="M -18 -20 C -18 -34, 8 -34, 8 -20" fill="none" stroke="#8C5824" stroke-width="3.4" />
        <path d="M -38 -20 L 28 -20 L 22 32 L -32 32 Z"
          fill="#DDA63A" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round" />
        <!-- Rood strandemmertje ernaast -->
        <path d="M 16 4 L 44 4 L 40 34 L 20 34 Z" fill="#D94B22" stroke="${INK}" stroke-width="2.2" />
        <ellipse cx="30" cy="4" rx="14" ry="4" fill="#EA6538" stroke="${INK}" stroke-width="2" />
      `;

    // 8. SNEEUW
    case 'winterboom':
      return `
        <path d="M -18 -54 L 16 -54 L 22 44 L -24 44 Z" fill="#7D491E" stroke="${INK}" stroke-width="2.4" />
        <path d="M 14 -20 L 44 -34 M -16 -28 L -42 -40" stroke="#7D491E" stroke-width="6" stroke-linecap="round" />
        <path d="M -26 42 C -14 34, 14 34, 26 42 Z" fill="#ECE8DF" stroke="${INK}" stroke-width="2" />
      `;

    case 'sneeuwpop':
      return `
        <!-- Bezem in de sneeuwpop-arm -->
        <line x1="-36" y1="-32" x2="-20" y2="38" stroke="#8C5422" stroke-width="3.5" stroke-linecap="round" />
        <path d="M -46 -32 L -26 -36 L -30 -48 L -50 -44 Z" fill="#B67C2A" stroke="${INK}" stroke-width="2" />
        <!-- Ronde sneeuwpop met oranje muts en wortelneus -->
        <circle cx="4" cy="18" r="26" fill="#F2EEE6" stroke="${INK}" stroke-width="2.4" />
        <circle cx="4" cy="-16" r="18" fill="#F5F1EA" stroke="${INK}" stroke-width="2.3" />
        <path d="M 4 -15 L -16 -12 L 4 -10 Z" fill="#E4631B" stroke="${INK}" stroke-width="1.9" />
        <circle cx="-2" cy="-21" r="2" fill="${INK}" />
        <circle cx="9" cy="-21" r="2" fill="${INK}" />
        <path d="M -13 -26 C -10 -46, 18 -46, 21 -26 Z" fill="#E4631B" stroke="${INK}" stroke-width="2.2" />
        <rect x="-15" y="-28" width="38" height="6" rx="3" fill="#F7F3EA" stroke="${INK}" stroke-width="1.9" />
        <circle cx="18" cy="-42" r="5" fill="#F7F3EA" stroke="${INK}" stroke-width="1.9" />
      `;

    case 'sneeuwhoop':
      return `
        <path d="M -50 32 C -50 0, -26 -20, 2 -20 C 30 -20, 50 2, 50 32 Z"
          fill="#F4F0E8" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round" />
        <path d="M -26 12 Q -12 4 2 12 M 12 20 Q 24 14 34 20"
          fill="none" stroke="#BDB6A8" stroke-width="2.2" stroke-linecap="round" />
      `;

    case 'slee':
    default:
      return `
        <!-- Donkerblauwe houten slee zoals in de sneeuwplaat -->
        <path d="M -48 24 L 38 24 C 48 24, 52 14, 46 8" fill="none" stroke="#243750" stroke-width="4.5" stroke-linecap="round" />
        <line x1="-32" y1="6" x2="-32" y2="24" stroke="#243750" stroke-width="4.5" />
        <line x1="20" y1="6" x2="20" y2="24" stroke="#243750" stroke-width="4.5" />
        <rect x="-44" y="-2" width="82" height="10" rx="3" fill="#365173" stroke="${INK}" stroke-width="2.3" />
        <rect x="-42" y="-10" width="78" height="7" rx="2" fill="#47678F" stroke="${INK}" stroke-width="2.1" />
      `;
  }
}

/**
 * Tekent de specifieke kamermuur, vloer, tuin, zee of sneeuw-achtergrond van elke wereld (400 x 620).
 */
export function renderWorldSceneBackdrop(worldId) {
  switch (worldId) {
    case 'woonkamer':
      return `
        <rect x="-120" y="-140" width="640" height="535" fill="#EAE2D3" />
        <!-- Blauwgrijze houten plankenvloer -->
        <rect x="-120" y="395" width="640" height="385" fill="#7B92A8" />
        <line x1="-120" y1="395" x2="520" y2="395" stroke="${INK}" stroke-width="2.3" />
        <path d="M -120 438 L 520 438 M -120 484 L 520 484 M -120 534 L 520 534 M -120 584 L 520 584 M -120 634 L 520 634"
          stroke="${INK}" stroke-width="1.5" opacity="0.45" />
        <!-- Gestreept vloerkleed linksonder -->
        <path d="M -60 500 L 146 500 L 164 720 L -60 720 Z" fill="#4A6B49" stroke="${INK}" stroke-width="2.1" />
        <path d="M -60 524 L 149 524 M -60 552 L 151 552 M -60 582 L 154 582 M -60 612 L 157 612" stroke="#2D4459" stroke-width="8" />
        <!-- Houten wandplank met kindertekeningen -->
        <rect x="150" y="102" width="128" height="7" rx="2" fill="#C68128" stroke="${INK}" stroke-width="2" />
        <rect x="166" y="122" width="32" height="36" fill="#F8F4EA" stroke="${INK}" stroke-width="1.8" />
        <circle cx="176" cy="138" r="4" fill="#E45D15" />
        <circle cx="188" cy="138" r="4" fill="#E45D15" />
        <rect x="214" y="124" width="32" height="34" fill="#E6DF7E" stroke="${INK}" stroke-width="1.8" />
        <circle cx="230" cy="141" r="6" fill="#E45D15" stroke="${INK}" stroke-width="1.5" />
        <!-- Houten bijzettafel onder het raam rechts -->
        <rect x="266" y="402" width="110" height="12" rx="2" fill="#C47420" stroke="${INK}" stroke-width="2.2" />
        <rect x="274" y="414" width="9" height="82" fill="#B56718" stroke="${INK}" stroke-width="2" />
        <rect x="358" y="414" width="9" height="82" fill="#B56718" stroke="${INK}" stroke-width="2" />
      `;

    case 'keuken':
      return `
        <rect x="-120" y="-140" width="640" height="558" fill="#E3DBCC" />
        <rect x="-120" y="418" width="640" height="362" fill="#CFBFA5" />
        <line x1="-120" y1="418" x2="520" y2="418" stroke="${INK}" stroke-width="2.3" />
        <!-- Okergele keukendeur linksachter -->
        <rect x="18" y="88" width="98" height="225" fill="#CF931D" stroke="${INK}" stroke-width="2.2" />
        <path d="M 96 196 C 104 196, 104 204, 94 204" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round" />
        <!-- Wandplank en afzuigkap -->
        <rect x="64" y="164" width="92" height="6" fill="#8E7F6D" stroke="${INK}" stroke-width="1.9" />
        <path d="M 196 86 L 284 86 L 304 162 L 176 162 Z" fill="#D5CEC0" stroke="${INK}" stroke-width="2.1" />
        <!-- Aanrechtblad -->
        <rect x="158" y="274" width="224" height="12" fill="#465D6E" stroke="${INK}" stroke-width="2.2" />
      `;

    case 'tuin':
      return `
        <rect x="-120" y="-140" width="640" height="395" fill="#D3DAE2" />
        <!-- Groen tuingras -->
        <path d="M -120 238 Q 190 216 520 248 L 520 780 L -120 780 Z" fill="#93A53E" stroke="${INK}" stroke-width="2.2" />
        <!-- Bloesemtak met groen blad waar het lieveheersbeestje op zit -->
        <path d="M 278 148 C 254 142, 232 140, 206 146" fill="none" stroke="#7E4C20" stroke-width="4.2" stroke-linecap="round" />
        <ellipse cx="236" cy="142" rx="28" ry="15" transform="rotate(-10 236 142)" fill="#6B8E3A" stroke="${INK}" stroke-width="2" />
        <!-- Bakstenen achtergevel met deur rechts -->
        <rect x="278" y="128" width="160" height="186" fill="#DFB89E" stroke="${INK}" stroke-width="2.2" />
        <rect x="294" y="152" width="58" height="162" fill="#C68743" stroke="${INK}" stroke-width="2.2" />
        <ellipse cx="306" cy="232" rx="3" ry="6" fill="#7D5429" />
        <!-- Vijver links -->
        <path d="M -80 282 C 68 272, 168 302, 154 374 C 142 434, 58 448, -80 440 Z"
          fill="#A2B8C9" stroke="${INK}" stroke-width="2.2" />
        <!-- Graspolletjes -->
        <path d="M 198 456 L 202 446 L 206 456 M 248 512 L 252 502 L 256 512 M 162 574 L 166 564 L 170 574"
          fill="none" stroke="#536820" stroke-width="2" stroke-linecap="round" />
      `;

    case 'washok':
      return `
        <rect x="-120" y="-140" width="640" height="554" fill="#E4DDD1" />
        <!-- Blauwe tegelvloer -->
        <rect x="-120" y="414" width="640" height="366" fill="#5682A0" />
        <line x1="-120" y1="414" x2="520" y2="414" stroke="${INK}" stroke-width="2.3" />
        <path d="M -120 462 L 520 462 M -120 516 L 520 516 M -120 570 L 520 570 M -120 624 L 520 624 M 80 414 L 40 740 M 168 414 L 146 740 M 256 414 L 272 740 M 340 414 L 372 740"
          stroke="${INK}" stroke-width="1.5" opacity="0.4" />
        <!-- Houten wandplank boven -->
        <rect x="56" y="158" width="198" height="8" rx="2" fill="#C9882C" stroke="${INK}" stroke-width="2.1" />
      `;

    case 'boerderij':
      return `
        <rect x="-120" y="-140" width="640" height="354" fill="#DDE2E6" />
        <!-- Glooiend weiland met boerderijstal in de verte -->
        <path d="M -120 188 Q 140 160 276 190 L 520 184 L 520 780 L -120 780 Z" fill="#95A643" stroke="${INK}" stroke-width="2.2" />
        <!-- Kleine boerderij op de heuvel -->
        <rect x="172" y="138" width="46" height="32" fill="#F2EAD9" stroke="${INK}" stroke-width="2" />
        <path d="M 168 138 L 195 118 L 222 138 Z" fill="#DF6C20" stroke="${INK}" stroke-width="2" />
        <!-- Modderpoel voor het varkentje onderaan -->
        <ellipse cx="216" cy="564" rx="76" ry="34" fill="#6F4724" stroke="${INK}" stroke-width="2.1" />
      `;

    case 'bos':
      return `
        <rect x="-120" y="-140" width="640" height="392" fill="#E8E3D6" />
        <!-- Mosgroene bosgrond -->
        <path d="M -120 230 Q 186 212 520 238 L 520 780 L -120 780 Z" fill="#7D8E34" stroke="${INK}" stroke-width="2.2" />
        <!-- Kronkelend zandpad door het bos -->
        <path d="M 168 232 C 148 310, 258 370, 224 470 C 204 532, 140 595, 118 760 L 246 760 C 266 582, 304 504, 294 434 C 284 358, 214 300, 224 232 Z"
          fill="#CFA162" stroke="${INK}" stroke-width="2" />
        <!-- Achtergrond-dennenbomen -->
        <path d="M 244 228 L 266 154 L 288 228 Z" fill="#436647" stroke="${INK}" stroke-width="2" />
      `;

    case 'strand':
      return `
        <rect x="-120" y="-140" width="640" height="336" fill="#D5D6CE" />
        <!-- Warme zonnegloed linksboven -->
        <circle cx="52" cy="82" r="48" fill="#E8D258" opacity="0.45" />
        <!-- Rustige grijsblauwe zee met groene sleepboot aan de horizon -->
        <rect x="-120" y="196" width="640" height="236" fill="#82929E" />
        <line x1="-120" y1="196" x2="520" y2="196" stroke="${INK}" stroke-width="2" />
        <path d="M 232 194 L 288 194 L 282 178 L 238 178 Z" fill="#3B5B3E" stroke="${INK}" stroke-width="1.9" />
        <rect x="252" y="164" width="18" height="14" fill="#E6CA3C" stroke="${INK}" stroke-width="1.8" />
        <!-- Goudgele zandduinen -->
        <path d="M -120 412 C 66 392, 186 436, 266 414 C 336 396, 406 384, 520 394 L 520 780 L -120 780 Z"
          fill="#E1BE32" stroke="${INK}" stroke-width="2.3" />
      `;

    case 'sneeuw':
    default:
      return `
        <!-- Diepe winteravondlucht met halve maan en sterretjes -->
        <rect x="-120" y="-140" width="640" height="396" fill="#202531" />
        <path d="M 332 76 C 316 78, 308 96, 320 110 C 330 120, 344 118, 350 112 C 336 112, 328 96, 336 82 C 340 77, 344 76, 332 76 Z"
          fill="#F5F1E6" stroke="${INK}" stroke-width="1.6" />
        <circle cx="96" cy="88" r="2.2" fill="#F5F1E6" />
        <circle cx="148" cy="70" r="2.4" fill="#F5F1E6" />
        <circle cx="252" cy="84" r="2.2" fill="#F5F1E6" />
        <!-- Donkere dennenbomen -->
        <path d="M 152 248 L 176 174 L 200 248 Z M 196 248 L 222 166 L 248 248 Z" fill="#1D382B" stroke="${INK}" stroke-width="2" />
        <!-- Dik pak zachte sneeuw -->
        <path d="M -120 240 Q 186 224 520 248 L 520 780 L -120 780 Z" fill="#E6E1D8" stroke="${INK}" stroke-width="2.2" />
        <!-- Bevroren vijver links -->
        <path d="M -80 282 C 64 278, 128 308, 114 358 C 102 396, 42 408, -80 404 Z"
          fill="#8E9FAE" stroke="${INK}" stroke-width="2.1" />
        <!-- Gezellig bakstenen huisje rechts met warm verlicht raam -->
        <rect x="308" y="168" width="140" height="174" fill="#C99A82" stroke="${INK}" stroke-width="2.2" />
        <rect x="322" y="198" width="52" height="144" fill="#B88228" stroke="${INK}" stroke-width="2.1" />
      `;
  }
}

/**
 * Volledige definitie van alle 8 zoekplaten.
 */
export const ZOEKBOEK_WORLDS = [
  {
    id: 'woonkamer',
    shortName: 'Woonkamer',
    title: 'In de woonkamer',
    darkHeader: false,
    words: [
      { id: 'klok', label: 'de klok', sound: 'clock', x: 82, y: 118 },
      { id: 'theepot', label: 'de theepot', sound: 'teapot', x: 318, y: 374 },
      { id: 'wol', label: 'het bolletje wol', sound: 'bounce', x: 84, y: 556 },
      { id: 'muis', label: 'de muis', sound: 'squeak', x: 214, y: 566 },
    ],
    spots: [
      {
        id: 'fauteuil',
        label: 'de gele stoel',
        x: 96,
        y: 322,
        peek: { type: 'peek-head', dx: 4, dy: -56, scale: 0.44 },
        surprise: { id: 'wol', label: 'het bolletje wol', sound: 'bounce' },
      },
      {
        id: 'plantenpot',
        label: 'de grote plant',
        x: 212,
        y: 288,
        peek: { type: 'peek-tail', dx: 30, dy: 24, scale: 0.45, rotate: 28 },
        surprise: { id: 'vlinder', label: 'de vlinder', sound: 'chime' },
      },
      {
        id: 'gordijn',
        label: 'het gordijn',
        x: 324,
        y: 236,
        peek: { type: 'peek-tail', dx: -24, dy: 44, scale: 0.44, rotate: -14 },
        surprise: { id: 'klok', label: 'een vogeltje', sound: 'bird' },
      },
      {
        id: 'mand',
        label: 'de rieten mand',
        x: 210,
        y: 462,
        peek: { type: 'peek-head', dx: 0, dy: -34, scale: 0.45 },
        surprise: { id: 'muis', label: 'de muis', sound: 'squeak' },
      },
    ],
  },
  {
    id: 'keuken',
    shortName: 'Keuken',
    title: 'In de keuken',
    darkHeader: false,
    words: [
      { id: 'waterkan', label: 'de waterkan', sound: 'splash', x: 108, y: 134 },
      { id: 'pan', label: 'de pan', sound: 'splash', x: 236, y: 250 },
      { id: 'wortels', label: 'de wortels', sound: 'crunch', x: 334, y: 252 },
      { id: 'beer', label: 'Beer', sound: 'bounce', x: 318, y: 552 },
    ],
    spots: [
      {
        id: 'tafelkleed',
        label: 'onder de tafel',
        x: 92,
        y: 374,
        peek: { type: 'peek-tail', dx: 26, dy: 26, scale: 0.44, rotate: 24 },
        surprise: { id: 'muis', label: 'de keukenmuis', sound: 'squeak' },
      },
      {
        id: 'kastje',
        label: 'het blauwe kastje',
        x: 222,
        y: 368,
        peek: { type: 'peek-head', dx: 0, dy: -46, scale: 0.43 },
        surprise: { id: 'theepot', label: 'de theepot', sound: 'teapot' },
      },
      {
        id: 'oven',
        label: 'bij de oven',
        x: 104,
        y: 534,
        peek: { type: 'peek-head', dx: -6, dy: -46, scale: 0.43 },
        surprise: { id: 'wortels', label: 'een warme taart', sound: 'chime' },
      },
      {
        id: 'keukenton',
        label: 'de grote ton',
        x: 326,
        y: 414,
        peek: { type: 'peek-head', dx: 0, dy: -44, scale: 0.43 },
        surprise: { id: 'beer', label: 'Beer', sound: 'bounce' },
      },
    ],
  },
  {
    id: 'tuin',
    shortName: 'Tuin',
    title: 'In de tuin',
    darkHeader: false,
    words: [
      {
        id: 'lieveheersbeestje',
        label: 'het lieveheersbeestje',
        displayLabel: 'het lieveheers-\nbeestje',
        sound: 'chime',
        x: 236,
        y: 138,
      },
      { id: 'eend', label: 'de eend', sound: 'duck', x: 78, y: 354 },
      { id: 'kikker', label: 'de kikker', sound: 'frog', x: 162, y: 422 },
      { id: 'bal', label: 'de bal', sound: 'bounce', x: 212, y: 556 },
    ],
    spots: [
      {
        id: 'boomstam',
        label: 'de tuinboom',
        x: 92,
        y: 204,
        peek: { type: 'peek-tail', dx: 26, dy: 16, scale: 0.44, rotate: 26 },
        surprise: { id: 'vlinder', label: 'een vogeltje', sound: 'bird' },
      },
      {
        id: 'struik',
        label: 'de groene struik',
        x: 218,
        y: 296,
        peek: { type: 'peek-head', dx: 0, dy: -38, scale: 0.45 },
        surprise: { id: 'konijn', label: 'het konijntje', sound: 'bounce' },
      },
      {
        id: 'kruiwagen',
        label: 'de kruiwagen',
        x: 316,
        y: 404,
        peek: { type: 'peek-head', dx: -8, dy: -28, scale: 0.45 },
        surprise: { id: 'muis', label: 'het tuinmuisje', sound: 'squeak' },
      },
      {
        id: 'bloemen',
        label: 'de blauwe bloemen',
        x: 94,
        y: 526,
        peek: { type: 'peek-head', dx: 2, dy: -34, scale: 0.45 },
        surprise: { id: 'lieveheersbeestje', label: 'het lieveheersbeestje', sound: 'chime' },
      },
    ],
  },
  {
    id: 'washok',
    shortName: 'Washok',
    title: 'In het washok',
    darkHeader: false,
    words: [
      { id: 'strijkijzer', label: 'het strijkijzer', sound: 'teapot', x: 98, y: 128 },
      { id: 'plantenspuit', label: 'de plantenspuit', sound: 'splash', x: 206, y: 124 },
      { id: 'wasmachine', label: 'de wasmachine', sound: 'wash', x: 210, y: 316 },
      { id: 'schoen', label: 'de schoen', sound: 'bounce', x: 216, y: 562 },
    ],
    spots: [
      {
        id: 'wasmand',
        label: 'de gele wasmand',
        x: 88,
        y: 326,
        peek: { type: 'peek-head', dx: 0, dy: -46, scale: 0.44 },
        surprise: { id: 'beer', label: 'Beer in de wasmand', sound: 'bounce' },
      },
      {
        id: 'handdoek',
        label: 'de gele handdoek',
        x: 332,
        y: 278,
        peek: { type: 'peek-head', dx: -14, dy: 28, scale: 0.43 },
        surprise: { id: 'muis', label: 'de muis', sound: 'squeak' },
      },
      {
        id: 'klerenberg',
        label: 'de stapel truien',
        x: 96,
        y: 514,
        peek: { type: 'peek-tail', dx: 30, dy: -6, scale: 0.45, rotate: 24 },
        surprise: { id: 'vis', label: 'het speelgoedvisje', sound: 'splash' },
      },
      {
        id: 'emmer',
        label: 'de blauwe emmer',
        x: 316,
        y: 498,
        peek: { type: 'peek-tail', dx: -30, dy: 20, scale: 0.44, rotate: -26 },
        surprise: { id: 'schoen', label: 'een sokje', sound: 'bounce' },
      },
    ],
  },
  {
    id: 'boerderij',
    shortName: 'Boerderij',
    title: 'Op de boerderij',
    darkHeader: false,
    words: [
      { id: 'koe', label: 'de koe', sound: 'cow', x: 96, y: 214 },
      { id: 'schaap', label: 'het schaap', sound: 'sheep', x: 216, y: 232 },
      { id: 'kip', label: 'de kip', sound: 'chicken', x: 322, y: 374 },
      { id: 'varken', label: 'het varken', sound: 'pig', x: 214, y: 548 },
    ],
    spots: [
      {
        id: 'boerderijboom',
        label: 'de dikke boom',
        x: 328,
        y: 214,
        peek: { type: 'peek-tail', dx: -26, dy: 18, scale: 0.44, rotate: -24 },
        surprise: { id: 'uil', label: 'de uil', sound: 'owl' },
      },
      {
        id: 'hooiberg',
        label: 'het gele hooi',
        x: 96,
        y: 376,
        peek: { type: 'peek-head', dx: -4, dy: -32, scale: 0.46 },
        surprise: { id: 'muis', label: 'het hooimuisje', sound: 'squeak' },
      },
      {
        id: 'voertrog',
        label: 'het houten hek',
        x: 216,
        y: 376,
        peek: { type: 'peek-head', dx: 0, dy: -36, scale: 0.44 },
        surprise: { id: 'kip', label: 'een kuikentje', sound: 'squeak' },
      },
      {
        id: 'voermand',
        label: 'de boerenmand',
        x: 92,
        y: 534,
        peek: { type: 'peek-head', dx: 0, dy: -30, scale: 0.44 },
        surprise: { id: 'vlinder', label: 'de vlinder', sound: 'chime' },
      },
    ],
  },
  {
    id: 'bos',
    shortName: 'Bos',
    title: 'In het bos',
    darkHeader: false,
    words: [
      { id: 'uil', label: 'de uil', sound: 'owl', x: 106, y: 132 },
      { id: 'konijn', label: 'het konijn', sound: 'bounce', x: 214, y: 344 },
      { id: 'paddenstoel', label: 'de paddenstoel', sound: 'bounce', x: 198, y: 558 },
      { id: 'egel', label: 'de egel', sound: 'squeak', x: 320, y: 548 },
    ],
    spots: [
      {
        id: 'boomtak',
        label: 'in de bosboom',
        x: 314,
        y: 222,
        peek: { type: 'peek-head', dx: -16, dy: -34, scale: 0.44 },
        surprise: { id: 'uil', label: 'een bosvogeltje', sound: 'bird' },
      },
      {
        id: 'bosstruik',
        label: 'de bessenstruik',
        x: 96,
        y: 294,
        peek: { type: 'peek-head', dx: 4, dy: -36, scale: 0.45 },
        surprise: { id: 'konijn', label: 'het konijn', sound: 'bounce' },
      },
      {
        id: 'bladerhoop',
        label: 'de herfstbladeren',
        x: 316,
        y: 414,
        peek: { type: 'peek-tail', dx: -24, dy: -14, scale: 0.45, rotate: -18 },
        surprise: { id: 'egel', label: 'de egel', sound: 'squeak' },
      },
      {
        id: 'boomstronk',
        label: 'de boomstronk',
        x: 92,
        y: 492,
        peek: { type: 'peek-head', dx: 0, dy: -28, scale: 0.45 },
        surprise: { id: 'muis', label: 'het bosmuisje', sound: 'squeak' },
      },
    ],
  },
  {
    id: 'strand',
    shortName: 'Strand',
    title: 'Aan het strand',
    darkHeader: false,
    words: [
      { id: 'meeuw', label: 'de meeuw', sound: 'gull', x: 128, y: 124 },
      { id: 'zeehond', label: 'de zeehond', sound: 'splash', x: 278, y: 366 },
      { id: 'krab', label: 'de krab', sound: 'crunch', x: 96, y: 558 },
      { id: 'strandbal', label: 'de strandbal', sound: 'bounce', x: 224, y: 560 },
    ],
    spots: [
      {
        id: 'rotsen',
        label: 'de duinrotsen',
        x: 92,
        y: 266,
        peek: { type: 'peek-head', dx: 8, dy: -22, scale: 0.44 },
        surprise: { id: 'krab', label: 'de krab', sound: 'crunch' },
      },
      {
        id: 'roeiboot',
        label: 'de groene roeiboot',
        x: 162,
        y: 378,
        peek: { type: 'peek-head', dx: -6, dy: -22, scale: 0.45 },
        surprise: { id: 'vis', label: 'de vis', sound: 'splash' },
      },
      {
        id: 'strandmand',
        label: 'de strandtas',
        x: 94,
        y: 454,
        peek: { type: 'peek-tail', dx: 26, dy: -16, scale: 0.44, rotate: 20 },
        surprise: { id: 'muis', label: 'het strandmuisje', sound: 'squeak' },
      },
      {
        id: 'parasol',
        label: 'de strandparasol',
        x: 318,
        y: 468,
        peek: { type: 'peek-tail', dx: -26, dy: 20, scale: 0.45, rotate: -22 },
        surprise: { id: 'strandbal', label: 'een schelpje', sound: 'chime' },
      },
    ],
  },
  {
    id: 'sneeuw',
    shortName: 'Sneeuw',
    title: 'In de sneeuw',
    darkHeader: true,
    words: [
      { id: 'ster', label: 'de ster', sound: 'chime', x: 196, y: 112 },
      { id: 'winteruil', label: 'de uil', sound: 'owl', x: 294, y: 124 },
      { id: 'sneeuwpoes', label: 'de sneeuwpoes', sound: 'meow-soft', x: 224, y: 340 },
      { id: 'laarzen', label: 'de laarzen', sound: 'crunch', x: 228, y: 556 },
    ],
    spots: [
      {
        id: 'winterboom',
        label: 'de winterboom',
        x: 86,
        y: 234,
        peek: { type: 'peek-tail', dx: 24, dy: 14, scale: 0.44, rotate: 24 },
        surprise: { id: 'winteruil', label: 'een wintervogeltje', sound: 'bird' },
      },
      {
        id: 'sneeuwpop',
        label: 'de sneeuwpop',
        x: 130,
        y: 416,
        peek: { type: 'peek-head', dx: 24, dy: -16, scale: 0.44 },
        surprise: { id: 'eend', label: 'het wintereendje', sound: 'duck' },
      },
      {
        id: 'sneeuwhoop',
        label: 'de sneeuwberg',
        x: 318,
        y: 394,
        peek: { type: 'peek-tail', dx: -20, dy: -14, scale: 0.45, rotate: -16 },
        surprise: { id: 'sneeuwpoes', label: 'een sneeuwballetje', sound: 'crunch' },
      },
      {
        id: 'slee',
        label: 'de blauwe slee',
        x: 102,
        y: 544,
        peek: { type: 'peek-head', dx: 0, dy: -22, scale: 0.45 },
        surprise: { id: 'muis', label: 'het wintermuisje', sound: 'squeak' },
      },
    ],
  },
];
