# Genera gli SVG dell'icona SaniFit (tema "Vice Sunset").
# Un poster al tramonto: cielo viola → rosa → arancio, grande sole a strisce
# sull'orizzonte, mare scuro con riflessi turchesi, due palme ai lati e, in
# controluce davanti al sole, l'atleta con il bilanciere sopra la testa.
# uso: python3 scripts/icon-gen.py <cartella-output>
import sys

out = sys.argv[1]

INK = "#1a0826"


def palm(x, flip):
    # Palma stilizzata: tronco curvo e cinque fronde, disegnata per il lato sinistro.
    s = -1 if flip else 1
    tf = f'translate({x} 0) scale({s} 1)'
    return f'''
    <g transform="{tf}" fill="{INK}">
      <path d="M-6 512 C 4 430, 18 360, 46 300 L 58 304 C 34 364, 22 432, 18 512 Z"/>
      <path d="M52 300 C 20 270, -20 268, -54 290 C -20 278, 14 286, 50 306 Z"/>
      <path d="M52 300 C 30 250, -6 232, -44 236 C -8 246, 22 268, 46 306 Z"/>
      <path d="M52 300 C 70 252, 104 236, 140 244 C 104 250, 78 272, 58 306 Z"/>
      <path d="M52 300 C 86 278, 126 282, 156 308 C 120 296, 88 296, 56 308 Z"/>
      <path d="M52 300 C 58 260, 50 226, 30 204 C 54 226, 66 262, 58 304 Z"/>
    </g>'''


def athlete():
    # Coordinate su 512 (stesso disegno delle versioni precedenti), tratto pieno scuro.
    return f'''
    <g fill="none" stroke="{INK}" stroke-width="30" stroke-linecap="round" stroke-linejoin="round">
      <path d="M112 150H400"/>
      <path d="M96 96V204M416 96V204"/>
      <path d="M140 116V184M372 116V184" stroke-width="26"/>
      <path d="M192 150 226 254H286L320 150"/>
      <circle cx="256" cy="198" r="31" fill="{INK}" stroke="none"/>
      <path d="M256 254V346"/>
      <path d="M256 346 206 392 218 452M256 346 306 392 294 452"/>
    </g>'''


def svg(rounded, fig_scale, palms=True):
    rx = ' rx="112"' if rounded else ''
    horizon = 372
    # strisce del sole: si assottigliano verso l'alto, come nei poster anni '80
    stripes = "".join(
        f'<rect x="0" y="{y}" width="512" height="{h}" fill="black"/>'
        for y, h in [(300, 5), (322, 8), (344, 12)]
    )
    sea_lines = "".join(
        f'<rect x="{256 - w / 2:g}" y="{y}" width="{w}" height="4" rx="2" fill="url(#reflex)" opacity="{o}"/>'
        for y, w, o in [(386, 250, .9), (404, 190, .75), (422, 140, .6), (440, 96, .5), (458, 60, .4)]
    )
    fig_tf = f'translate(256 {horizon}) scale({fig_scale}) translate(-256 -452)'
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512" role="img" aria-label="SaniFit">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="{horizon}" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#2a0f55"/>
      <stop offset=".45" stop-color="#8a1f8f"/>
      <stop offset=".78" stop-color="#ff4f8b"/>
      <stop offset="1" stop-color="#ff9a52"/>
    </linearGradient>
    <linearGradient id="sun" x1="0" y1="120" x2="0" y2="{horizon}" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#ffe066"/>
      <stop offset=".55" stop-color="#ffa64d"/>
      <stop offset="1" stop-color="#ff4fa3"/>
    </linearGradient>
    <linearGradient id="sea" x1="0" y1="{horizon}" x2="0" y2="512" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#3a1460"/>
      <stop offset="1" stop-color="#0c0920"/>
    </linearGradient>
    <linearGradient id="reflex" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#2ee6d6" stop-opacity="0"/>
      <stop offset=".5" stop-color="#ff8fc4"/>
      <stop offset="1" stop-color="#2ee6d6" stop-opacity="0"/>
    </linearGradient>
    <radialGradient id="halo" cx="256" cy="{horizon - 70}" r="260" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#ffb648" stop-opacity=".55"/>
      <stop offset="1" stop-color="#ffb648" stop-opacity="0"/>
    </radialGradient>
    <mask id="sunStripes">
      <rect width="512" height="512" fill="white"/>
      {stripes}
    </mask>
    <clipPath id="frame"><rect width="512" height="512"{rx}/></clipPath>
  </defs>
  <g clip-path="url(#frame)">
    <rect width="512" height="{horizon}" fill="url(#sky)"/>
    <rect width="512" height="{horizon}" fill="url(#halo)"/>
    <circle cx="256" cy="{horizon - 40}" r="168" fill="url(#sun)" mask="url(#sunStripes)"/>
    <rect y="{horizon}" width="512" height="{512 - horizon}" fill="url(#sea)"/>
    <rect y="{horizon - 2}" width="512" height="4" fill="#ffd25c" opacity=".85"/>
    {sea_lines}
    {palm(18, False) + palm(494, True) if palms else ''}
    <g transform="{fig_tf}">{athlete()}
    </g>
  </g>
</svg>
'''


variants = {
    "icon.svg":     (True,  0.66, True),    # scheda del browser: angoli arrotondati
    "full.svg":     (False, 0.66, True),    # PNG a pieno campo (iOS/Android applicano la loro maschera)
    "maskable.svg": (False, 0.54, False),   # figura dentro la safe zone maskable, senza palme ai bordi
}
for name, (rounded, scale, palms) in variants.items():
    with open(f"{out}/{name}", "w") as f:
        f.write(svg(rounded, scale, palms))
print("ok")
