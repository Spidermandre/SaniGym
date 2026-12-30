# Genera gli SVG dell'icona SaniFit (tema "Fight Night").
# Nero da palazzetto con un faro rosso, tre graffi obliqui rossi sullo sfondo,
# un ring ottagonale rosso e, al centro, l'atleta bianco con il bilanciere sopra
# la testa, con l'ombra rossa piena spostata di lato come sui poster dei match.
# uso: python3 scripts/icon-gen.py <cartella-output>
import math
import sys

out = sys.argv[1]

RED = "#ff1f3d"
RED_DEEP = "#8a0016"


def athlete(color, width=30):
    # Coordinate su 512 (stesso disegno delle versioni precedenti).
    return f'''
    <g fill="none" stroke="{color}" stroke-width="{width}" stroke-linecap="round" stroke-linejoin="round">
      <path d="M112 150H400"/>
      <path d="M96 96V204M416 96V204"/>
      <path d="M140 116V184M372 116V184" stroke-width="{width - 4}"/>
      <path d="M192 150 226 254H286L320 150"/>
      <circle cx="256" cy="198" r="31" fill="{color}" stroke="none"/>
      <path d="M256 254V346"/>
      <path d="M256 346 206 392 218 452M256 346 306 392 294 452"/>
    </g>'''


def octagon(r, cx=256, cy=256):
    pts = []
    for i in range(8):
        a = math.radians(22.5 + 45 * i)
        pts.append(f"{cx + r * math.cos(a):.1f},{cy + r * math.sin(a):.1f}")
    return " ".join(pts)


def svg(rounded, scale, slashes=True):
    rx = ' rx="112"' if rounded else ''
    # la figura (alta ~356 da y96 a y452) centrata nell'ottagono
    fig_tf = f'translate(256 262) scale({scale}) translate(-256 -274)'
    shadow_tf = f'translate(256 262) scale({scale}) translate(-246 -264)'
    oct_r = 200 * scale / 0.62
    claw = "".join(
        f'<path d="M{x} -20 L{x + 34} -20 L{x - 166} 532 L{x - 200} 532 Z" fill="{RED}" opacity="{o}"/>'
        for x, o in [(330, .28), (392, .42), (454, .28)]
    ) if slashes else ''
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512" role="img" aria-label="SaniFit">
  <defs>
    <radialGradient id="spot" cx="256" cy="-40" r="560" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#5a0a14"/>
      <stop offset=".55" stop-color="#1a0a0c"/>
      <stop offset="1" stop-color="#050506"/>
    </radialGradient>
    <linearGradient id="ring" x1="0" y1="0" x2="512" y2="512" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#ff6a4d"/>
      <stop offset=".5" stop-color="{RED}"/>
      <stop offset="1" stop-color="#b0001c"/>
    </linearGradient>
    <clipPath id="frame"><rect width="512" height="512"{rx}/></clipPath>
  </defs>
  <g clip-path="url(#frame)">
    <rect width="512" height="512" fill="url(#spot)"/>
    {claw}
    <polygon points="{octagon(oct_r)}" fill="#0b0b0c" fill-opacity=".72" stroke="url(#ring)" stroke-width="{18 * scale / 0.62:.1f}" stroke-linejoin="miter"/>
    <polygon points="{octagon(oct_r - 26 * scale / 0.62)}" fill="none" stroke="{RED}" stroke-opacity=".35" stroke-width="{4 * scale / 0.62:.1f}"/>
    <g transform="{shadow_tf}">{athlete(RED_DEEP)}
    </g>
    <g transform="{fig_tf}">{athlete("#ffffff")}
    </g>
  </g>
</svg>
'''


variants = {
    "icon.svg":     (True,  0.62, True),    # scheda del browser: angoli arrotondati
    "full.svg":     (False, 0.62, True),    # PNG a pieno campo (iOS/Android applicano la loro maschera)
    "maskable.svg": (False, 0.50, True),    # tutto dentro la safe zone maskable
}
for name, (rounded, scale, slashes) in variants.items():
    with open(f"{out}/{name}", "w") as f:
        f.write(svg(rounded, scale, slashes))
print("ok")
