/**
 * cat.js
 * Handgeïnkte gouache-illustraties van de dikke oranje poes in Nederlandse kartonboekstijl,
 * inclusief gelede onderdelen voor alle 7 tekenfilmbewegingen:
 * 1. peek (gluren: kopje/oortjes of zwiepende staartpunt)
 * 2. walk (waggelend binnenlopen met 4 losse pootjes, schommelende buik en hoge staart)
 * 3. sit  (zitten, staart zwiepen, knipperen en pupillen die meekijken)
 * 4. jump (blij omhoog springen met uitgespreide pootjes)
 * 5. roll (op de rug rollen met 4 sprelende pootjes en bruine voetzooltjes omhoog)
 * 6. stretch (kattenrug rekken en groot gapen voor het slapengaan)
 * 7. wave & sleep (met voorpootje zwaaien, daarna opgerold ademend slapen in het mandje)
 */

const INK = '#2C1A10';
const FUR = '#E45D15';
const FUR_WARM = '#ED6E24';
const FUR_DEEP = '#C94B0D';
const STRIPE = '#C3460A';
const PAD = '#5E2E14';
const EYE_WHITE = '#FFFDF7';
const YAWN_PINK = '#D96D55';

/**
 * Gedeelde SVG <defs> voor warme gouache-vulling van de poes.
 * Kan één keer in een SVG of los per standalone kat-SVG worden opgenomen.
 */
export function renderCatDefs(prefix = 'cat') {
  return `
    <radialGradient id="${prefix}-fur" cx="44%" cy="38%" r="64%">
      <stop offset="0%" stop-color="${FUR_WARM}" />
      <stop offset="68%" stop-color="${FUR}" />
      <stop offset="100%" stop-color="#D85210" />
    </radialGradient>
    <radialGradient id="${prefix}-fur-head" cx="48%" cy="40%" r="62%">
      <stop offset="0%" stop-color="#F07329" />
      <stop offset="72%" stop-color="${FUR}" />
      <stop offset="100%" stop-color="#D95311" />
    </radialGradient>
  `;
}

/**
 * Herbruikbaar kattenkopje gecentreerd op (0, 0).
 * Trouw aan het Nederlandse zoekboek:
 * - Effen warm oranje vacht zonder witte bef en zonder snorharen
 * - Twee spitse oranje oren die vloeiend uit de ronde kop lopen
 * - Kleine witte ovale oogjes met beweegbare zwarte pupil (.cat-pupils) en knipperende oogleden (.cat-eyelids)
 * - Klein oranje-bruin ovaal neusje en vriendelijk dubbel boogbekje
 */
function renderCatHead({
  prefix = 'cat',
  eyesClosed = false,
  yawning = false,
  happySquint = false,
  tilt = 0,
} = {}) {
  const eyesMarkup = eyesClosed
    ? `
      <path d="M -18 2 Q -12 7 -6 2" fill="none" stroke="${INK}" stroke-width="2.3" stroke-linecap="round" />
      <path d="M 6 2 Q 12 7 18 2" fill="none" stroke="${INK}" stroke-width="2.3" stroke-linecap="round" />
    `
    : happySquint
      ? `
      <path d="M -18 4 Q -12 -3 -6 4" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round" />
      <path d="M 6 4 Q 12 -3 18 4" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round" />
    `
      : `
      <g class="cat-eyes">
        <ellipse cx="-10.8" cy="2" rx="4.7" ry="5.6" fill="${EYE_WHITE}" stroke="${INK}" stroke-width="2.05" />
        <ellipse cx="10.8" cy="2" rx="4.7" ry="5.6" fill="${EYE_WHITE}" stroke="${INK}" stroke-width="2.05" />
        <g class="cat-pupils">
          <circle cx="-10.1" cy="2.8" r="2.75" fill="${INK}" />
          <circle cx="10.1" cy="2.8" r="2.75" fill="${INK}" />
        </g>
        <g class="cat-eyelids">
          <ellipse cx="-10.8" cy="2" rx="5.2" ry="6" fill="${FUR}" stroke="${INK}" stroke-width="1.8" />
          <ellipse cx="10.8" cy="2" rx="5.2" ry="6" fill="${FUR}" stroke="${INK}" stroke-width="1.8" />
        </g>
      </g>
    `;

  const mouthMarkup = yawning
    ? `
      <g class="cat-yawn-mouth">
        <ellipse cx="0" cy="18" rx="9.5" ry="8.2" fill="${YAWN_PINK}" stroke="${INK}" stroke-width="2.1" />
        <path d="M -6 21 Q 0 17 6 21" fill="none" stroke="#B94B38" stroke-width="1.8" stroke-linecap="round" />
      </g>
    `
    : `
      <path d="M -11.5 15.5 Q -5.8 21.5 0 16.2 Q 5.8 21.5 11.5 15.5" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M -13 14.2 Q -11.8 15.8 -10.4 15.8" fill="none" stroke="${INK}" stroke-width="1.9" stroke-linecap="round" />
      <path d="M 13 14.2 Q 11.8 15.8 10.4 15.8" fill="none" stroke="${INK}" stroke-width="1.9" stroke-linecap="round" />
    `;

  return `
    <g transform="rotate(${tilt})">
      <!-- Ronde kop die direct overloopt in twee spitse oren -->
      <path
        d="M -25 -18
           C -29 -31, -27 -41, -23 -45
           C -18 -42, -12 -35, -8 -29
           C -3 -30.5, 3 -30.5, 8 -29
           C 12 -35, 18 -42, 23 -45
           C 27 -41, 29 -31, 25 -18
           C 34 -9, 36 7, 30 19
           C 24 29, 12 33, 0 33
           C -12 33, -24 29, -30 19
           C -36 7, -34 -9, -25 -18 Z"
        fill="url(#${prefix}-fur-head)"
        stroke="${INK}"
        stroke-width="2.35"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <!-- Subtiele oorlijntjes aan de basis zoals in het boek -->
      <path d="M -22 -23 C -19 -28, -16 -31, -13 -28" fill="none" stroke="${INK}" stroke-width="1.7" stroke-linecap="round" opacity="0.65" />
      <path d="M 22 -23 C 19 -28, 16 -31, 13 -28" fill="none" stroke="${INK}" stroke-width="1.7" stroke-linecap="round" opacity="0.65" />
      <!-- Zachte oranje streepjes op het voorhoofd -->
      <path d="M -5 -24 Q -4 -17 -3 -13" fill="none" stroke="${STRIPE}" stroke-width="2.6" stroke-linecap="round" opacity="0.34" />
      <path d="M 0 -25 Q 0 -17 0 -12" fill="none" stroke="${STRIPE}" stroke-width="2.8" stroke-linecap="round" opacity="0.38" />
      <path d="M 5 -24 Q 4 -17 3 -13" fill="none" stroke="${STRIPE}" stroke-width="2.6" stroke-linecap="round" opacity="0.34" />

      ${eyesMarkup}

      <!-- Klein ovaal oranje-bruin neusje -->
      <ellipse cx="0" cy="10.2" rx="3.8" ry="2.6" fill="${FUR_DEEP}" stroke="${INK}" stroke-width="2.0" />
      <path d="M 0 12.8 L 0 16" fill="none" stroke="${INK}" stroke-width="2.0" stroke-linecap="round" />

      ${mouthMarkup}
    </g>
  `;
}

/**
 * Klein voetzooltje (zoals op de achterkant van het zoekboek) voor omhooggehouden pootjes.
 */
function renderPawPads(x = 0, y = 0, scale = 1) {
  return `
    <g transform="translate(${x}, ${y}) scale(${scale})">
      <ellipse cx="0" cy="2.5" rx="4.6" ry="3.4" fill="${PAD}" />
      <circle cx="-4.6" cy="-3.2" r="1.9" fill="${PAD}" />
      <circle cx="0" cy="-4.5" r="2.0" fill="${PAD}" />
      <circle cx="4.6" cy="-3.2" r="1.9" fill="${PAD}" />
    </g>
  `;
}

/**
 * Tekent de binnenkant van een poes-pose zonder buitenste <svg> tag,
 * gecentreerd rond een lokaal 220x200 vlak (grondlijn op y = 172).
 */
export function renderCatGroup(pose = 'sit', { prefix = 'cat' } = {}) {
  switch (pose) {
    case 'walk':
      // Driekwart waggel-looppose zoals op de voorkant van het zoekboek:
      // ronde rug, hoge vlag-staart, vier bewegende pootjes, kopje vriendelijk naar het kind gedraaid.
      return `
        <g class="cat-rig cat-rig-walk">
          <!-- Zachte grondschaduw -->
          <ellipse cx="108" cy="176" rx="64" ry="9" fill="#2C1A10" opacity="0.11" />

          <g class="cat-body-bob">
            <!-- Achterste pootjes -->
            <g transform="translate(92, 128)">
              <g class="cat-leg-bl">
                <path d="M -8 0 C -12 18, -11 33, -6 43 C -1 47, 10 47, 13 41 C 14 31, 11 15, 8 0 Z"
                  fill="${FUR_DEEP}" stroke="${INK}" stroke-width="2.3" stroke-linejoin="round" />
                <path d="M -1 44 Q 0 39 1 37 M 5 44 Q 6 39 6 37" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linecap="round" />
              </g>
            </g>

            <g transform="translate(132, 132)">
              <g class="cat-leg-fl">
                <path d="M -8 0 C -10 16, -8 31, -3 40 C 2 44, 13 43, 15 37 C 15 27, 11 14, 8 0 Z"
                  fill="${FUR_DEEP}" stroke="${INK}" stroke-width="2.3" stroke-linejoin="round" />
                <path d="M 3 41 Q 4 36 5 34 M 9 40 Q 10 36 10 34" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linecap="round" />
              </g>
            </g>

            <!-- Hoge, dikke, zacht wiegende oranje staart (zoals op de cover) -->
            <g transform="translate(56, 94)">
              <g class="cat-tail-joint cat-tail-walk">
                <path
                  d="M 4 10
                     C -6 -16, -9 -50, -3 -71
                     C 1 -81, 15 -81, 18 -69
                     C 22 -48, 18 -16, 16 12"
                  fill="url(#${prefix}-fur)"
                  stroke="${INK}"
                  stroke-width="2.35"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path d="M -3 -54 Q 7 -57 17 -53" fill="none" stroke="${STRIPE}" stroke-width="3.6" stroke-linecap="round" opacity="0.35" />
                <path d="M -3 -35 Q 8 -38 18 -34" fill="none" stroke="${STRIPE}" stroke-width="3.6" stroke-linecap="round" opacity="0.35" />
                <path d="M -1 -16 Q 8 -19 17 -15" fill="none" stroke="${STRIPE}" stroke-width="3.6" stroke-linecap="round" opacity="0.35" />
              </g>
            </g>

            <!-- Bolle, stevige oranje romp -->
            <path
              d="M 52 102
                 C 44 82, 62 66, 92 68
                 C 122 70, 147 82, 154 104
                 C 159 124, 145 142, 114 143
                 C 82 144, 58 128, 52 102 Z"
              fill="url(#${prefix}-fur)"
              stroke="${INK}"
              stroke-width="2.4"
              stroke-linejoin="round"
            />
            <!-- Subtiele rugstrepen in gouache -->
            <path d="M 80 71 Q 76 88 79 102" fill="none" stroke="${STRIPE}" stroke-width="4.4" stroke-linecap="round" opacity="0.32" />
            <path d="M 99 71 Q 96 90 99 105" fill="none" stroke="${STRIPE}" stroke-width="4.6" stroke-linecap="round" opacity="0.34" />
            <path d="M 118 75 Q 116 92 118 106" fill="none" stroke="${STRIPE}" stroke-width="4.2" stroke-linecap="round" opacity="0.3" />

            <!-- Voorste pootjes die naadloos uit de buik lopen (open bovenzijde zonder dwarsstreep) -->
            <!-- Achterpoot begint binnen de romp, zodat er ook tijdens het lopen geen gat tussen romp en poot valt -->
            <g transform="translate(76, 124)">
              <g class="cat-leg-br">
                <path d="M -10 -3 C -15 14, -14 35, -8 48 C -2 52, 10 52, 13 45 C 15 34, 13 14, 10 -2"
                  fill="url(#${prefix}-fur)" stroke="${INK}" stroke-width="2.35" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M -1 49 Q 0 44 1 41 M 5 49 Q 6 44 6 41" fill="none" stroke="${INK}" stroke-width="1.9" stroke-linecap="round" />
              </g>
            </g>

            <g transform="translate(120, 130)">
              <g class="cat-leg-fr">
                <path d="M -9 -5 C -11 15, -7 34, 0 44 C 6 48, 17 46, 19 39 C 18 28, 13 14, 9 -5"
                  fill="url(#${prefix}-fur)" stroke="${INK}" stroke-width="2.35" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M 6 45 Q 7 40 8 37 M 12 44 Q 13 39 13 37" fill="none" stroke="${INK}" stroke-width="1.9" stroke-linecap="round" />
              </g>
            </g>

            <!-- Kopje warm naar het kind gedraaid -->
            <g transform="translate(152, 102)">
              <g class="cat-head-joint cat-head-walk">
                ${renderCatHead({ prefix, tilt: 7 })}
              </g>
            </g>
          </g>
        </g>
      `;

    case 'jump':
      // Blije boogsprong in de lucht met alle vier de pootjes wijd uitgespreid
      return `
        <g class="cat-rig cat-rig-jump">
          <ellipse class="cat-jump-shadow" cx="110" cy="178" rx="46" ry="7" fill="#2C1A10" opacity="0.1" />
          <g class="cat-jump-body">
            <!-- Hoog zwiepende staart -->
            <g transform="translate(56, 86)">
              <g class="cat-tail-joint cat-tail-fast">
                <path
                  d="M 4 6 C -18 -8, -32 -34, -23 -54 C -17 -64, -4 -60, -2 -48 C 2 -28, 8 -10, 14 4 Z"
                  fill="url(#${prefix}-fur)" stroke="${INK}" stroke-width="2.35" stroke-linejoin="round"
                />
              </g>
            </g>

            <!-- Uitgestrekte achterpootjes -->
            <path d="M 64 114 C 44 126, 34 142, 39 151 C 44 158, 57 153, 74 134 Z"
              fill="url(#${prefix}-fur)" stroke="${INK}" stroke-width="2.35" stroke-linejoin="round" />
            <path d="M 80 122 C 66 138, 60 153, 67 160 C 74 165, 85 156, 95 135 Z"
              fill="url(#${prefix}-fur)" stroke="${INK}" stroke-width="2.35" stroke-linejoin="round" />

            <!-- Ronde springende buik -->
            <ellipse cx="106" cy="102" rx="48" ry="34" transform="rotate(-10 106 102)"
              fill="url(#${prefix}-fur)" stroke="${INK}" stroke-width="2.4" />
            <path d="M 88 73 Q 88 90 92 104" fill="none" stroke="${STRIPE}" stroke-width="4.2" stroke-linecap="round" opacity="0.32" />
            <path d="M 106 70 Q 106 88 110 102" fill="none" stroke="${STRIPE}" stroke-width="4.2" stroke-linecap="round" opacity="0.32" />

            <!-- Blij uitgestrekte voorpootjes met voetzooltjes -->
            <g transform="translate(142, 110) rotate(-26)">
              <path d="M -8 -6 C 12 -8, 32 -4, 38 5 C 41 13, 31 21, 12 18 C -2 16, -8 8, -8 -6 Z"
                fill="url(#${prefix}-fur)" stroke="${INK}" stroke-width="2.35" />
              ${renderPawPads(27, 7, 0.78)}
            </g>
            <g transform="translate(132, 124) rotate(12)">
              <path d="M -8 -6 C 12 -6, 30 0, 35 9 C 37 17, 27 24, 10 19 C -2 16, -8 8, -8 -6 Z"
                fill="url(#${prefix}-fur)" stroke="${INK}" stroke-width="2.35" />
              ${renderPawPads(24, 10, 0.78)}
            </g>

            <!-- Blij kopje -->
            <g transform="translate(145, 76)">
              ${renderCatHead({ prefix, tilt: -6 })}
            </g>
          </g>
        </g>
      `;

    case 'roll':
      // Op de rug rollen zoals op de achterkant van het zoekboek (IMG_2298):
      // ronde oranje buik omhoog, alle 4 de pootjes met bruine voetzooltjes sprelend in de lucht!
      return `
        <g class="cat-rig cat-rig-roll">
          <ellipse cx="110" cy="170" rx="68" ry="11" fill="#2C1A10" opacity="0.11" />
          <g class="cat-roll-rock">
            <!-- Zwiepende staart over de vloer -->
            <g transform="translate(56, 144)">
              <g class="cat-tail-joint cat-tail-swish">
                <path
                  d="M 4 -4 C -18 -6, -36 -22, -33 -40 C -30 -51, -17 -50, -15 -39 C -12 -24, -2 -14, 10 -10 Z"
                  fill="url(#${prefix}-fur)" stroke="${INK}" stroke-width="2.35" stroke-linejoin="round"
                />
              </g>
            </g>

            <!-- Twee sprelende achterpootjes met bruine voetzooltjes -->
            <g transform="translate(68, 118)">
              <g class="cat-roll-paw-1">
                <path d="M -8 6 C -18 -12, -18 -31, -8 -38 C 2 -43, 13 -34, 12 -16 C 11 -3, 4 6, -8 6 Z"
                  fill="url(#${prefix}-fur)" stroke="${INK}" stroke-width="2.35" />
                ${renderPawPads(-3, -27, 0.85)}
              </g>
            </g>
            <g transform="translate(94, 114)">
              <g class="cat-roll-paw-2">
                <path d="M -8 6 C -12 -14, -8 -33, 2 -39 C 12 -43, 21 -32, 16 -14 C 13 -2, 4 6, -8 6 Z"
                  fill="url(#${prefix}-fur)" stroke="${INK}" stroke-width="2.35" />
                ${renderPawPads(5, -27, 0.85)}
              </g>
            </g>

            <!-- Lekkere dikke oranje rug/buik op de grond -->
            <path
              d="M 52 136
                 C 46 112, 70 98, 108 100
                 C 144 102, 166 118, 162 142
                 C 158 164, 130 170, 98 169
                 C 68 168, 55 154, 52 136 Z"
              fill="url(#${prefix}-fur)"
              stroke="${INK}"
              stroke-width="2.4"
            />
            <!-- Zachte buik-ademlijn -->
            <path d="M 80 126 Q 106 118 132 128" fill="none" stroke="${FUR_WARM}" stroke-width="5" stroke-linecap="round" opacity="0.55" />

            <!-- Twee sprelende voorpootjes met voetzooltjes -->
            <g transform="translate(128, 114)">
              <g class="cat-roll-paw-3">
                <path d="M -7 8 C -10 -12, -5 -30, 5 -35 C 15 -38, 22 -27, 17 -10 C 13 1, 4 8, -7 8 Z"
                  fill="url(#${prefix}-fur)" stroke="${INK}" stroke-width="2.35" />
                ${renderPawPads(7, -23, 0.82)}
              </g>
            </g>
            <g transform="translate(148, 124)">
              <g class="cat-roll-paw-4">
                <path d="M -6 8 C 0 -10, 10 -25, 20 -27 C 29 -28, 33 -16, 23 -2 C 16 7, 5 10, -6 8 Z"
                  fill="url(#${prefix}-fur)" stroke="${INK}" stroke-width="2.35" />
                ${renderPawPads(18, -16, 0.8)}
              </g>
            </g>

            <!-- Gekanteld tevreden kopje -->
            <g transform="translate(162, 136)">
              ${renderCatHead({ prefix, happySquint: false, tilt: 24 })}
            </g>
          </g>
        </g>
      `;

    case 'stretch':
      // Kattenrug rekken en lekker groot gapen voor het slapengaan
      return `
        <g class="cat-rig cat-rig-stretch">
          <ellipse cx="112" cy="176" rx="74" ry="8" fill="#2C1A10" opacity="0.11" />
          <g class="cat-stretch-anim">
            <!-- Hoog trillende staart -->
            <g transform="translate(54, 88)">
              <g class="cat-tail-joint cat-tail-fast">
                <path
                  d="M 4 6 C -4 -18, -4 -48, 5 -66 C 10 -75, 22 -72, 22 -60 C 22 -40, 17 -16, 15 8 Z"
                  fill="url(#${prefix}-fur)" stroke="${INK}" stroke-width="2.35"
                />
              </g>
            </g>

            <!-- Hoog opgestrekte achterpoten -->
            <path d="M 56 108 C 52 132, 53 154, 58 171 C 63 175, 74 175, 76 168 C 77 149, 76 126, 74 108 Z"
              fill="${FUR_DEEP}" stroke="${INK}" stroke-width="2.3" />
            <path d="M 68 108 C 64 132, 65 156, 70 173 C 75 177, 87 177, 89 169 C 90 150, 88 126, 86 108 Z"
              fill="url(#${prefix}-fur)" stroke="${INK}" stroke-width="2.35" />

            <!-- Hoog opgetrokken kattenrug die schuin afloopt naar de voorpootjes -->
            <path
              d="M 50 100
                 C 48 68, 76 54, 102 68
                 C 122 79, 134 102, 148 118
                 C 155 132, 142 146, 122 142
                 C 102 138, 86 122, 66 120
                 C 54 119, 51 110, 50 100 Z"
              fill="url(#${prefix}-fur)"
              stroke="${INK}"
              stroke-width="2.4"
            />
            <path d="M 76 64 Q 76 82 78 96" fill="none" stroke="${STRIPE}" stroke-width="4.2" stroke-linecap="round" opacity="0.33" />
            <path d="M 94 67 Q 93 84 95 99" fill="none" stroke="${STRIPE}" stroke-width="4.2" stroke-linecap="round" opacity="0.33" />

            <!-- Ver naar voren uitgestrekte voorpootjes over de vloer -->
            <path d="M 136 134 C 156 146, 178 158, 194 162 C 201 164, 202 173, 192 174 C 172 174, 148 162, 128 146 Z"
              fill="${FUR_DEEP}" stroke="${INK}" stroke-width="2.3" />
            <path d="M 130 138 C 152 152, 176 163, 192 167 C 200 169, 200 178, 189 178 C 168 178, 142 165, 122 148 Z"
              fill="url(#${prefix}-fur)" stroke="${INK}" stroke-width="2.35" />

            <!-- Kopje laag bij de voorpoten met dichtgeknepen oogjes en grote geeuw -->
            <g transform="translate(154, 122)">
              ${renderCatHead({ prefix, eyesClosed: true, yawning: true, tilt: 8 })}
            </g>
          </g>
        </g>
      `;

    case 'wave':
      // Rechtop zittend vriendelijk gedag zwaaien met één voorpootje ("Dag dag!")
      return `
        <g class="cat-rig cat-rig-wave">
          <ellipse cx="110" cy="176" rx="58" ry="9" fill="#2C1A10" opacity="0.12" />
          <g class="cat-breath">
            <!-- Rustig zwiepende staart opzij -->
            <g transform="translate(144, 152)">
              <g class="cat-tail-joint cat-tail-swish">
                <path
                  d="M -4 0 C 18 2, 42 -8, 48 -28 C 51 -39, 39 -44, 33 -33 C 27 -18, 12 -12, -4 -12 Z"
                  fill="url(#${prefix}-fur)" stroke="${INK}" stroke-width="2.35" stroke-linejoin="round"
                />
              </g>
            </g>

            <!-- Bolle zittende buik -->
            <path
              d="M 68 122
                 C 62 148, 72 172, 108 173
                 C 144 172, 154 148, 146 120
                 C 140 96, 126 86, 108 86
                 C 88 86, 74 98, 68 122 Z"
              fill="url(#${prefix}-fur)"
              stroke="${INK}"
              stroke-width="2.4"
            />
            <!-- Achtervoetjes aan weerszijden -->
            <ellipse cx="74" cy="169" rx="13" ry="7.5" fill="url(#${prefix}-fur)" stroke="${INK}" stroke-width="2.3" />
            <ellipse cx="142" cy="169" rx="13" ry="7.5" fill="url(#${prefix}-fur)" stroke="${INK}" stroke-width="2.3" />

            <!-- Linker steunend voorpootje -->
            <path d="M 88 126 C 85 144, 86 160, 90 171 C 94 175, 106 175, 108 169 C 109 158, 107 142, 104 126 Z"
              fill="url(#${prefix}-fur)" stroke="${INK}" stroke-width="2.35" />
            <path d="M 96 173 Q 97 168 97 165 M 102 173 Q 103 168 103 165" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linecap="round" />

            <!-- Rechter zwaaiend voorpootje (scharnierend vanuit de schouder) -->
            <g transform="translate(132, 114)">
              <g class="cat-wave-arm">
                <path
                  d="M -6 6 C 8 -8, 22 -28, 22 -44 C 22 -55, 8 -58, 2 -48 C -6 -34, -12 -14, -14 4 Z"
                  fill="url(#${prefix}-fur)"
                  stroke="${INK}"
                  stroke-width="2.35"
                  stroke-linejoin="round"
                />
                ${renderPawPads(12, -44, 0.84)}
              </g>
            </g>

            <!-- Vriendelijk kopje -->
            <g transform="translate(108, 76)">
              <g class="cat-head-joint cat-head-nod">
                ${renderCatHead({ prefix, tilt: -4 })}
              </g>
            </g>
          </g>
        </g>
      `;

    case 'sleep':
      // Opgerold tot een warme oranje bol in zijn rieten mandje, staart om het snoetje, zacht ademend
      return `
        <g class="cat-rig cat-rig-sleep">
          <ellipse cx="110" cy="174" rx="82" ry="12" fill="#120B07" opacity="0.22" />
          <!-- Gevlochten rieten kattenmand met blauw dekenrandje (zoals in de woonkamerplaat) -->
          <path
            d="M 32 132 C 30 164, 58 178, 110 178 C 162 178, 190 164, 188 132 Z"
            fill="#D89A24"
            stroke="${INK}"
            stroke-width="2.4"
            stroke-linejoin="round"
          />
          <ellipse cx="110" cy="132" rx="79" ry="20" fill="#E6B23C" stroke="${INK}" stroke-width="2.4" />
          <ellipse cx="110" cy="134" rx="70" ry="15" fill="#5B788C" stroke="${INK}" stroke-width="2.1" />
          <!-- Rieten vlechtstreepjes -->
          <path d="M 48 148 Q 62 151 74 149 M 92 153 Q 110 155 128 153 M 146 149 Q 160 151 172 147"
            fill="none" stroke="${INK}" stroke-width="1.9" stroke-linecap="round" opacity="0.55" />
          <path d="M 58 162 Q 74 165 88 164 M 106 166 Q 124 166 140 164"
            fill="none" stroke="${INK}" stroke-width="1.9" stroke-linecap="round" opacity="0.55" />

          <!-- Zacht ademende opgerolde oranje poes -->
          <g class="cat-sleep-breath">
            <path
              d="M 54 126
                 C 50 96, 78 78, 114 80
                 C 148 82, 168 102, 162 128
                 C 156 144, 132 148, 106 148
                 C 76 148, 57 140, 54 126 Z"
              fill="url(#${prefix}-fur)"
              stroke="${INK}"
              stroke-width="2.4"
            />
            <path d="M 96 82 Q 94 98 98 112" fill="none" stroke="${STRIPE}" stroke-width="4.4" stroke-linecap="round" opacity="0.33" />
            <path d="M 116 82 Q 115 98 118 112" fill="none" stroke="${STRIPE}" stroke-width="4.4" stroke-linecap="round" opacity="0.33" />

            <!-- Slapend kopje rustend op het voorpootje -->
            <g transform="translate(82, 116)">
              ${renderCatHead({ prefix, eyesClosed: true, tilt: -12 })}
            </g>

            <!-- Dikke oranje staart warm om het lijfje gekruld -->
            <path
              d="M 156 124
                 C 162 139, 140 150, 110 148
                 C 94 147, 86 140, 92 133
                 C 97 128, 110 132, 124 132
                 C 140 132, 148 126, 152 118"
              fill="url(#${prefix}-fur)"
              stroke="${INK}"
              stroke-width="2.35"
              stroke-linecap="round"
            />
          </g>
        </g>
      `;

    case 'peek-head':
      // Glurend kopje + voorpootjes die nieuwsgierig boven een verstopplek uitpiepen
      return `
        <g class="cat-rig cat-rig-peek-head">
          <g class="cat-peek-bob">
            <g transform="translate(110, 118)">
              ${renderCatHead({ prefix, tilt: 0 })}
            </g>
            <!-- Twee kleine ronde pootjes op de rand -->
            <ellipse cx="82" cy="148" rx="11" ry="7.5" fill="url(#${prefix}-fur)" stroke="${INK}" stroke-width="2.3" />
            <ellipse cx="138" cy="148" rx="11" ry="7.5" fill="url(#${prefix}-fur)" stroke="${INK}" stroke-width="2.3" />
            <path d="M 79 151 L 79 146 M 85 151 L 85 146 M 135 151 L 135 146 M 141 151 L 141 146"
              fill="none" stroke="${INK}" stroke-width="1.7" stroke-linecap="round" />
          </g>
        </g>
      `;

    case 'peek-tail':
      // Dikke zwiepende oranje staartpunt die achter een struik, stoel of mand uitsteekt
      return `
        <g class="cat-rig cat-rig-peek-tail">
          <g transform="translate(110, 162)">
            <g class="cat-tail-joint cat-tail-peek">
              <path
                d="M -9 4
                   C -14 -24, -10 -58, 4 -78
                   C 11 -88, 25 -83, 24 -69
                   C 22 -46, 14 -20, 11 4 Z"
                fill="url(#${prefix}-fur)"
                stroke="${INK}"
                stroke-width="2.35"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path d="M -8 -54 Q 6 -58 20 -52" fill="none" stroke="${STRIPE}" stroke-width="3.8" stroke-linecap="round" opacity="0.36" />
              <path d="M -9 -32 Q 5 -36 17 -31" fill="none" stroke="${STRIPE}" stroke-width="3.8" stroke-linecap="round" opacity="0.36" />
            </g>
          </g>
        </g>
      `;

    case 'sit':
    default:
      // Rustig zittend, ademend buikje, zwiepende staart, knipperende oogjes en meekijkende pupillen
      return `
        <g class="cat-rig cat-rig-sit">
          <ellipse cx="110" cy="176" rx="58" ry="9" fill="#2C1A10" opacity="0.12" />
          <g class="cat-breath">
            <!-- Gelede zwiepende oranje staart -->
            <g transform="translate(144, 150)">
              <g class="cat-tail-joint cat-tail-swish">
                <path
                  d="M -4 2
                     C 20 4, 44 -10, 49 -34
                     C 52 -46, 38 -50, 33 -38
                     C 27 -21, 13 -12, -5 -12 Z"
                  fill="url(#${prefix}-fur)"
                  stroke="${INK}"
                  stroke-width="2.35"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path d="M 18 -13 Q 23 -22 30 -24" fill="none" stroke="${STRIPE}" stroke-width="3.5" stroke-linecap="round" opacity="0.35" />
                <path d="M 31 -25 Q 38 -31 46 -29" fill="none" stroke="${STRIPE}" stroke-width="3.5" stroke-linecap="round" opacity="0.35" />
              </g>
            </g>

            <!-- Bolle peer-vormige oranje romp -->
            <path
              d="M 67 122
                 C 60 148, 71 172, 108 173
                 C 145 172, 156 148, 148 120
                 C 141 96, 127 86, 108 86
                 C 89 86, 74 98, 67 122 Z"
              fill="url(#${prefix}-fur)"
              stroke="${INK}"
              stroke-width="2.4"
              stroke-linejoin="round"
            />
            <!-- Subtiele warme streepjes aan de zijkanten -->
            <path d="M 71 118 Q 84 121 91 118" fill="none" stroke="${STRIPE}" stroke-width="3.8" stroke-linecap="round" opacity="0.3" />
            <path d="M 144 118 Q 132 121 125 118" fill="none" stroke="${STRIPE}" stroke-width="3.8" stroke-linecap="round" opacity="0.3" />

            <!-- Achtervoetjes -->
            <ellipse cx="73" cy="169" rx="13" ry="7.5" fill="url(#${prefix}-fur)" stroke="${INK}" stroke-width="2.3" />
            <ellipse cx="143" cy="169" rx="13" ry="7.5" fill="url(#${prefix}-fur)" stroke="${INK}" stroke-width="2.3" />

            <!-- Twee stevige voorpootjes naast elkaar -->
            <path d="M 88 126 C 85 144, 86 160, 90 171 C 94 175, 106 175, 107 169 C 108 158, 106 142, 104 126 Z"
              fill="url(#${prefix}-fur)" stroke="${INK}" stroke-width="2.35" />
            <path d="M 112 126 C 110 142, 108 158, 109 169 C 111 175, 122 175, 126 171 C 130 160, 131 144, 128 126 Z"
              fill="url(#${prefix}-fur)" stroke="${INK}" stroke-width="2.35" />
            <path d="M 95 173 L 96 166 M 101 173 L 101 166 M 115 173 L 115 166 M 121 173 L 120 166"
              fill="none" stroke="${INK}" stroke-width="1.8" stroke-linecap="round" />

            <!-- Ronde kop -->
            <g transform="translate(108, 76)">
              <g class="cat-head-joint cat-head-idle">
                ${renderCatHead({ prefix, tilt: 0 })}
              </g>
            </g>
          </g>
        </g>
      `;
  }
}

/**
 * Standalone <svg> wrapper voor wanneer de poes buiten de wereld-SVG wordt getoond
 * (bijv. welkomstscherm, aaien & voeren, of het slaap-slot scherm).
 */
export function renderCatSvg(pose = 'sit', { prefix = `cat-${pose}`, className = 'cat-svg' } = {}) {
  return `
    <svg class="${className}" viewBox="0 0 220 195" aria-hidden="true">
      <defs>${renderCatDefs(prefix)}</defs>
      ${renderCatGroup(pose, { prefix })}
    </svg>
  `;
}
