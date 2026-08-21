import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const outputDir = path.resolve('public/images');
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// Helper to create complex SVG scene and convert to crisp JPG
async function saveImage(name, svgContent, width = 1600, height = 900) {
  const svgBuffer = Buffer.from(svgContent);
  const jpgPath = path.join(outputDir, `${name}.jpg`);
  const webpPath = path.join(outputDir, `${name}.webp`);
  const svgPath = path.join(outputDir, `${name}.svg`);

  fs.writeFileSync(svgPath, svgContent);

  await sharp(svgBuffer)
    .resize(width, height)
    .jpeg({ quality: 92, chromaSubsampling: '4:4:4' })
    .toFile(jpgPath);

  await sharp(svgBuffer)
    .resize(width, height)
    .webp({ quality: 92 })
    .toFile(webpPath);

  console.log(`Generated: ${name}.jpg, ${name}.webp, ${name}.svg`);
}

// 1. HERO POSTER WALL (16:9 1920x1080)
const heroPosterWallSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width="1920" height="1080">
  <defs>
    <!-- Gradients -->
    <linearGradient id="corridorCeiling" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#070a14"/>
      <stop offset="50%" stop-color="#0f1626"/>
      <stop offset="100%" stop-color="#05070d"/>
    </linearGradient>
    <linearGradient id="floorGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#0b101d"/>
      <stop offset="30%" stop-color="#141c2e"/>
      <stop offset="100%" stop-color="#080b12"/>
    </linearGradient>
    <linearGradient id="orangeWall" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#FF7A1A"/>
      <stop offset="40%" stop-color="#E05B00"/>
      <stop offset="100%" stop-color="#7A2800"/>
    </linearGradient>
    <linearGradient id="orangeGlowWall" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#FF9E4A" stop-opacity="0.9"/>
      <stop offset="50%" stop-color="#FF5500" stop-opacity="0.4"/>
      <stop offset="100%" stop-color="#121826" stop-opacity="0.1"/>
    </linearGradient>
    <linearGradient id="neonGreenLine" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#39FF6A"/>
      <stop offset="50%" stop-color="#00FFA2"/>
      <stop offset="100%" stop-color="#39FF6A"/>
    </linearGradient>
    <linearGradient id="gtaSky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#FF1493"/>
      <stop offset="45%" stop-color="#FF7A1A"/>
      <stop offset="85%" stop-color="#2D114D"/>
      <stop offset="100%" stop-color="#090514"/>
    </linearGradient>
    <linearGradient id="wweBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#990022"/>
      <stop offset="50%" stop-color="#33000C"/>
      <stop offset="100%" stop-color="#110004"/>
    </linearGradient>
    <linearGradient id="venomBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0a0a0f"/>
      <stop offset="40%" stop-color="#1c122c"/>
      <stop offset="100%" stop-color="#050508"/>
    </linearGradient>
    <linearGradient id="codBg" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#1e2c1a"/>
      <stop offset="60%" stop-color="#10190e"/>
      <stop offset="100%" stop-color="#050804"/>
    </linearGradient>
    <linearGradient id="racingBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0055FF"/>
      <stop offset="50%" stop-color="#FF7A1A"/>
      <stop offset="100%" stop-color="#11052C"/>
    </linearGradient>

    <!-- Filters for Bloom/Glow -->
    <filter id="orangeBloom" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="25" result="blur1"/>
      <feGaussianBlur stdDeviation="60" result="blur2"/>
      <feMerge>
        <feMergeNode in="blur2"/>
        <feMergeNode in="blur1"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
    <filter id="greenBloom" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="15" result="blur1"/>
      <feGaussianBlur stdDeviation="40" result="blur2"/>
      <feMerge>
        <feMergeNode in="blur2"/>
        <feMergeNode in="blur1"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
    <filter id="crtScan" x="0%" y="0%" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.04 0.95" numOctaves="1" result="noise"/>
      <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.12 0" result="scan"/>
      <feComposite in="SourceGraphic" in2="scan" operator="over"/>
    </filter>
  </defs>

  <!-- Background Base -->
  <rect width="1920" height="1080" fill="#0A0E1A"/>

  <!-- PERSPECTIVE CORRIDOR WALLS -->
  <!-- Left Orange Feature Wall -->
  <path d="M 0 0 L 720 320 L 720 840 L 0 1080 Z" fill="url(#orangeWall)" opacity="0.95"/>
  <path d="M 0 0 L 720 320 L 720 840 L 0 1080 Z" fill="url(#orangeGlowWall)"/>

  <!-- Orange Wall Accent Slats / Architectural Stripes -->
  <path d="M 60 40 L 140 80 L 140 1020 L 60 1060 Z" fill="#FFA34D" opacity="0.3"/>
  <path d="M 220 120 L 300 160 L 300 960 L 220 1000 Z" fill="#FF7A1A" opacity="0.4"/>
  <path d="M 380 200 L 460 235 L 460 900 L 380 940 Z" fill="#FF5500" opacity="0.5"/>
  <path d="M 540 265 L 610 290 L 610 860 L 540 885 Z" fill="#FFA34D" opacity="0.4"/>

  <!-- Ceiling -->
  <path d="M 0 0 L 1920 0 L 1260 320 L 720 320 Z" fill="url(#corridorCeiling)"/>
  <!-- Floor with reflections -->
  <path d="M 0 1080 L 720 840 L 1260 840 L 1920 1080 Z" fill="url(#floorGrad)"/>

  <!-- Right Darker Wall -->
  <path d="M 1920 0 L 1260 320 L 1260 840 L 1920 1080 Z" fill="#101726"/>
  <path d="M 1920 0 L 1260 320 L 1260 840 L 1920 1080 Z" fill="radial-gradient(ellipse at 80% 50%, rgba(57,255,106,0.15) 0%, transparent 80%)"/>

  <!-- End of Corridor Focal Portal / Archway -->
  <rect x="720" y="320" width="540" height="520" fill="#0E1422"/>
  <!-- Jaynetic Logo Neon Sign at end of corridor -->
  <g transform="translate(990, 430)">
    <rect x="-180" y="-45" width="360" height="90" rx="14" fill="#0A0E1A" stroke="#FF7A1A" stroke-width="3" filter="url(#orangeBloom)"/>
    <text x="0" y="10" font-family="'Impact', 'Arial Black', sans-serif" font-size="38" font-weight="900" fill="#FF7A1A" text-anchor="middle" letter-spacing="4" filter="url(#orangeBloom)">JAYNETIC</text>
    <text x="0" y="32" font-family="'Courier New', monospace" font-size="14" font-weight="700" fill="#39FF6A" text-anchor="middle" letter-spacing="6">GAME ZONE</text>
  </g>

  <!-- Dual TV Setup at end of corridor with game footage -->
  <rect x="750" y="520" width="220" height="135" rx="6" fill="#000" stroke="#222" stroke-width="4"/>
  <rect x="756" y="526" width="208" height="123" rx="4" fill="url(#gtaSky)"/>
  <text x="860" y="590" font-family="Arial, sans-serif" font-size="16" font-weight="900" fill="#FFF" text-anchor="middle" filter="url(#orangeBloom)">GTA VI</text>

  <rect x="1010" y="520" width="220" height="135" rx="6" fill="#000" stroke="#222" stroke-width="4"/>
  <rect x="1016" y="526" width="208" height="123" rx="4" fill="url(#wweBg)"/>
  <text x="1120" y="590" font-family="Arial, sans-serif" font-size="16" font-weight="900" fill="#FFD700" text-anchor="middle">WWE 2K26</text>

  <!-- PS5 Consoles glowing white/blue on pedestals -->
  <g transform="translate(830, 690)">
    <rect x="0" y="0" width="60" height="20" rx="4" fill="#1e2538"/>
    <path d="M 15 0 L 22 -35 L 38 -35 L 45 0 Z" fill="#F0F4F8"/>
    <line x1="30" y1="-32" x2="30" y2="0" stroke="#0088FF" stroke-width="3"/>
  </g>
  <g transform="translate(1090, 690)">
    <rect x="0" y="0" width="60" height="20" rx="4" fill="#1e2538"/>
    <path d="M 15 0 L 22 -35 L 38 -35 L 45 0 Z" fill="#F0F4F8"/>
    <line x1="30" y1="-32" x2="30" y2="0" stroke="#0088FF" stroke-width="3"/>
  </g>

  <!-- Neon Green Floor Strips (Uplighting) -->
  <line x1="0" y1="1080" x2="720" y2="840" stroke="#39FF6A" stroke-width="8" filter="url(#greenBloom)"/>
  <line x1="1920" y1="1080" x2="1260" y2="840" stroke="#39FF6A" stroke-width="8" filter="url(#greenBloom)"/>
  <line x1="720" y1="840" x2="1260" y2="840" stroke="#39FF6A" stroke-width="5" filter="url(#greenBloom)"/>

  <!-- Orange Ceiling Uplight Strips -->
  <line x1="0" y1="0" x2="720" y2="320" stroke="#FF7A1A" stroke-width="6" filter="url(#orangeBloom)"/>
  <line x1="1920" y1="0" x2="1260" y2="320" stroke="#FF7A1A" stroke-width="6" filter="url(#orangeBloom)"/>

  <!-- POSTER FRAMES ON WALLS (Left & Right in perspective) -->
  <!-- Left Wall Poster 1: VENOM -->
  <g transform="matrix(0.85 0.38 0 0.88 120 180)">
    <rect x="0" y="0" width="160" height="260" rx="6" fill="#000" stroke="#FF7A1A" stroke-width="5"/>
    <rect x="8" y="8" width="144" height="244" rx="4" fill="url(#venomBg)"/>
    <!-- Venom Eyes & Fangs Art -->
    <path d="M 30 70 Q 60 50 75 90 Q 55 110 30 70 Z" fill="#FFF" filter="url(#greenBloom)"/>
    <path d="M 120 70 Q 90 50 75 90 Q 95 110 120 70 Z" fill="#FFF" filter="url(#greenBloom)"/>
    <path d="M 35 130 Q 75 200 115 130 Q 75 160 35 130 Z" fill="#880022"/>
    <text x="75" y="225" font-family="'Impact', Arial Black" font-size="22" fill="#FFF" text-anchor="middle" letter-spacing="2">VENOM</text>
  </g>

  <!-- Left Wall Poster 2: GTA VI -->
  <g transform="matrix(0.88 0.36 0 0.9 360 270)">
    <rect x="0" y="0" width="160" height="250" rx="6" fill="#000" stroke="#FF7A1A" stroke-width="4"/>
    <rect x="6" y="6" width="148" height="238" rx="4" fill="url(#gtaSky)"/>
    <!-- Palm trees & sunset -->
    <circle cx="75" cy="110" r="45" fill="#FFE066" opacity="0.9"/>
    <path d="M 30 200 Q 75 140 120 200 Z" fill="#11052C"/>
    <path d="M 120 200 Q 115 130 90 120 Q 130 110 140 130 Z" fill="#090514"/>
    <text x="75" y="65" font-family="'Arial Black', sans-serif" font-size="28" font-weight="900" fill="#FFF" text-anchor="middle" font-style="italic" filter="url(#orangeBloom)">GTA VI</text>
    <text x="75" y="225" font-family="Arial, sans-serif" font-size="12" font-weight="700" fill="#FF99C8" text-anchor="middle" letter-spacing="3">VICE CITY</text>
  </g>

  <!-- Right Wall Poster 1: THE CREW MOTORFEST -->
  <g transform="matrix(0.85 -0.38 0 0.88 1520 220)">
    <rect x="0" y="0" width="170" height="260" rx="6" fill="#000" stroke="#39FF6A" stroke-width="5"/>
    <rect x="8" y="8" width="154" height="244" rx="4" fill="url(#racingBg)"/>
    <!-- Supercar front graphic -->
    <path d="M 25 140 Q 80 110 135 140 L 145 180 L 15 180 Z" fill="#FF7A1A"/>
    <circle cx="45" cy="155" r="8" fill="#39FF6A" filter="url(#greenBloom)"/>
    <circle cx="115" cy="155" r="8" fill="#39FF6A" filter="url(#greenBloom)"/>
    <text x="80" y="60" font-family="'Impact', Arial" font-size="18" fill="#FFF" text-anchor="middle" letter-spacing="1">THE CREW</text>
    <text x="80" y="85" font-family="'Arial Black', sans-serif" font-size="20" fill="#39FF6A" text-anchor="middle" font-style="italic" filter="url(#greenBloom)">MOTORFEST</text>
  </g>

  <!-- Right Wall Poster 2: CALL OF DUTY -->
  <g transform="matrix(0.88 -0.35 0 0.9 1280 340)">
    <rect x="0" y="0" width="150" height="240" rx="6" fill="#000" stroke="#FF7A1A" stroke-width="4"/>
    <rect x="6" y="6" width="138" height="228" rx="4" fill="url(#codBg)"/>
    <!-- Skull & NVG graphic -->
    <circle cx="70" cy="100" r="30" fill="#39FF6A" opacity="0.3" filter="url(#greenBloom)"/>
    <text x="70" y="60" font-family="'Impact', sans-serif" font-size="22" fill="#FFF" text-anchor="middle" letter-spacing="2">CALL OF DUTY</text>
    <text x="70" y="140" font-family="'Courier New', monospace" font-size="14" fill="#39FF6A" text-anchor="middle" font-weight="700">BLACK OPS</text>
  </g>

  <!-- Bean Bags Foreground in corridor -->
  <g transform="translate(680, 810)">
    <!-- Orange bean bag -->
    <ellipse cx="60" cy="70" rx="90" ry="55" fill="#D95500"/>
    <ellipse cx="60" cy="55" rx="70" ry="40" fill="#FF7A1A"/>
    <path d="M 20 45 Q 60 20 100 45 Q 60 70 20 45 Z" fill="#FFA34D"/>
  </g>
  <g transform="translate(1120, 810)">
    <!-- Black/Green bean bag -->
    <ellipse cx="60" cy="70" rx="90" ry="55" fill="#0F172A"/>
    <ellipse cx="60" cy="55" rx="70" ry="40" fill="#1E293B" stroke="#39FF6A" stroke-width="2"/>
    <path d="M 20 45 Q 60 20 100 45 Q 60 70 20 45 Z" fill="#334155"/>
  </g>

  <!-- Ambient Light Rays & Dust Motes -->
  <circle cx="990" cy="430" r="450" fill="radial-gradient(circle, rgba(255,122,26,0.18) 0%, transparent 70%)" pointer-events="none"/>
  <circle cx="300" cy="600" r="350" fill="radial-gradient(circle, rgba(255,122,26,0.15) 0%, transparent 70%)" pointer-events="none"/>
  <circle cx="1600" cy="600" r="350" fill="radial-gradient(circle, rgba(57,255,106,0.12) 0%, transparent 70%)" pointer-events="none"/>
</svg>
`;

// 2. PS5 ZONE (16:9 1600x900)
const ps5ZoneSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" width="1600" height="900">
  <defs>
    <linearGradient id="ps5Wall" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FF7A1A"/>
      <stop offset="60%" stop-color="#9E3A00"/>
      <stop offset="100%" stop-color="#0A0E1A"/>
    </linearGradient>
    <linearGradient id="tvGlow" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#4A00E0"/>
      <stop offset="100%" stop-color="#8E2DE2"/>
    </linearGradient>
    <filter id="bloom">
      <feGaussianBlur stdDeviation="20" result="b"/>
      <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>

  <!-- Room background with orange feature wall -->
  <rect width="1600" height="900" fill="#0A0E1A"/>
  <rect x="0" y="0" width="1600" height="650" fill="url(#ps5Wall)"/>
  <rect x="0" y="650" width="1600" height="250" fill="#080C16"/>

  <!-- Orange Wall Architectural Panels -->
  <rect x="80" y="40" width="320" height="560" rx="8" fill="#FF8F3D" opacity="0.3"/>
  <rect x="440" y="40" width="720" height="560" rx="8" fill="#FFA34D" opacity="0.15" stroke="#FF7A1A" stroke-width="2"/>
  <rect x="1200" y="40" width="320" height="560" rx="8" fill="#FF8F3D" opacity="0.3"/>

  <!-- LED backlight behind TVs -->
  <ellipse cx="800" cy="300" rx="600" ry="250" fill="#FF7A1A" opacity="0.4" filter="url(#bloom)"/>
  <ellipse cx="800" cy="300" rx="400" ry="180" fill="#39FF6A" opacity="0.25" filter="url(#bloom)"/>

  <!-- DUAL 55" SCREENS -->
  <!-- Left Screen: WWE 2K26 -->
  <g transform="translate(240, 120)">
    <rect x="-10" y="-10" width="520" height="310" rx="14" fill="#000" stroke="#FF7A1A" stroke-width="4"/>
    <rect x="0" y="0" width="500" height="290" rx="10" fill="#800020"/>
    <!-- Championship Ring / Wrestlers art -->
    <path d="M 0 180 L 250 80 L 500 180 L 250 280 Z" fill="#FFE066" opacity="0.3"/>
    <circle cx="250" cy="140" r="60" fill="#FFD700" filter="url(#bloom)"/>
    <text x="250" y="130" font-family="'Impact', Arial Black" font-size="42" fill="#000" text-anchor="middle">WWE</text>
    <text x="250" y="170" font-family="'Impact', Arial Black" font-size="34" fill="#800020" text-anchor="middle">2K26</text>
    <text x="250" y="240" font-family="Arial, sans-serif" font-size="16" font-weight="900" fill="#FFF" text-anchor="middle" letter-spacing="4">DUAL 55" 4K OLED</text>
  </g>

  <!-- Right Screen: GTA VI -->
  <g transform="translate(840, 120)">
    <rect x="-10" y="-10" width="520" height="310" rx="14" fill="#000" stroke="#39FF6A" stroke-width="4"/>
    <rect x="0" y="0" width="500" height="290" rx="10" fill="url(#tvGlow)"/>
    <!-- Vice City skyline & sun -->
    <circle cx="250" cy="130" r="70" fill="#FF7A1A" filter="url(#bloom)"/>
    <path d="M 50 240 L 100 160 L 140 240 L 200 130 L 280 240 L 360 170 L 450 240 Z" fill="#120324"/>
    <text x="250" y="140" font-family="'Arial Black', sans-serif" font-size="52" font-weight="900" fill="#FFF" font-style="italic" text-anchor="middle" filter="url(#bloom)">GTA VI</text>
    <text x="250" y="240" font-family="'Courier New', monospace" font-size="16" font-weight="700" fill="#39FF6A" text-anchor="middle" letter-spacing="4">120 FPS SMOOTH</text>
  </g>

  <!-- Floating Shelf with PS5 Consoles -->
  <rect x="300" y="470" width="1000" height="24" rx="4" fill="#161D2F" stroke="#252E42" stroke-width="2"/>
  <line x1="300" y1="494" x2="1300" y2="494" stroke="#39FF6A" stroke-width="4" filter="url(#bloom)"/>

  <!-- Left PS5 Console -->
  <g transform="translate(460, 360)">
    <path d="M 20 110 L 32 0 L 68 0 L 80 110 Z" fill="#F8FAFC" filter="url(#bloom)"/>
    <path d="M 32 110 L 40 0 L 60 0 L 68 110 Z" fill="#0A0E1A"/>
    <line x1="50" y1="10" x2="50" y2="100" stroke="#0070D1" stroke-width="4" filter="url(#bloom)"/>
  </g>

  <!-- Right PS5 Console -->
  <g transform="translate(1060, 360)">
    <path d="M 20 110 L 32 0 L 68 0 L 80 110 Z" fill="#F8FAFC" filter="url(#bloom)"/>
    <path d="M 32 110 L 40 0 L 60 0 L 68 110 Z" fill="#0A0E1A"/>
    <line x1="50" y1="10" x2="50" y2="100" stroke="#0070D1" stroke-width="4" filter="url(#bloom)"/>
  </g>

  <!-- DualSense Wireless Controllers resting on shelf -->
  <g transform="translate(680, 430)">
    <path d="M 20 30 Q 50 10 80 30 Q 95 60 85 75 Q 75 80 65 60 Q 50 65 35 60 Q 25 80 15 75 Q 5 60 20 30 Z" fill="#F8FAFC"/>
    <circle cx="35" cy="45" r="6" fill="#0A0E1A"/>
    <circle cx="65" cy="45" r="6" fill="#0A0E1A"/>
    <path d="M 40 32 Q 50 35 60 32" stroke="#0070D1" stroke-width="2"/>
  </g>
  <g transform="translate(820, 430)">
    <path d="M 20 30 Q 50 10 80 30 Q 95 60 85 75 Q 75 80 65 60 Q 50 65 35 60 Q 25 80 15 75 Q 5 60 20 30 Z" fill="#FF7A1A"/>
    <circle cx="35" cy="45" r="6" fill="#0A0E1A"/>
    <circle cx="65" cy="45" r="6" fill="#0A0E1A"/>
    <path d="M 40 32 Q 50 35 60 32" stroke="#FFF" stroke-width="2"/>
  </g>

  <!-- Deluxe Bean Bag Chairs in Front -->
  <!-- Left Orange Bean Bag -->
  <g transform="translate(320, 600)">
    <ellipse cx="140" cy="140" rx="160" ry="100" fill="#C44E00"/>
    <ellipse cx="140" cy="120" rx="130" ry="80" fill="#FF7A1A"/>
    <path d="M 60 90 Q 140 50 220 90 Q 140 140 60 90 Z" fill="#FFA34D"/>
  </g>
  <!-- Right Dark Navy / Neon Green Stitched Bean Bag -->
  <g transform="translate(980, 600)">
    <ellipse cx="140" cy="140" rx="160" ry="100" fill="#090D18"/>
    <ellipse cx="140" cy="120" rx="130" ry="80" fill="#161F33" stroke="#39FF6A" stroke-width="3"/>
    <path d="M 60 90 Q 140 50 220 90 Q 140 140 60 90 Z" fill="#243252"/>
  </g>
</svg>
`;

// 3. RACING SIMULATOR RIG (16:9 1600x900)
const racingRigSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" width="1600" height="900">
  <defs>
    <linearGradient id="neonCyanGlow" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#00F0FF"/>
      <stop offset="100%" stop-color="#39FF6A"/>
    </linearGradient>
    <filter id="glow">
      <feGaussianBlur stdDeviation="18" result="g"/>
      <feMerge><feMergeNode in="g"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>

  <!-- Background Dark Cockpit Lounge -->
  <rect width="1600" height="900" fill="#070B14"/>
  <rect x="0" y="0" width="1600" height="900" fill="radial-gradient(ellipse at 50% 40%, rgba(255,122,26,0.15) 0%, transparent 70%)"/>

  <!-- Curved Ultrawide Triple Monitor Array / Panoramic Screen -->
  <path d="M 200 120 Q 800 60 1400 120 L 1380 480 Q 800 440 220 480 Z" fill="#000" stroke="#FF7A1A" stroke-width="6"/>
  <path d="M 220 135 Q 800 80 1380 135 L 1365 465 Q 800 425 235 465 Z" fill="#0A1128"/>

  <!-- In-game cockpit dashboard and race track speed view -->
  <!-- Curving race track with motion lines -->
  <path d="M 400 430 L 780 260 L 820 260 L 1200 430 Z" fill="#1C2638"/>
  <line x1="800" y1="260" x2="800" y2="430" stroke="#FFE600" stroke-width="4" stroke-dasharray="20,15"/>
  <!-- Sunset horizon -->
  <path d="M 235 260 Q 800 220 1365 260 L 1365 135 Q 800 80 220 135 Z" fill="linear-gradient(to bottom, #FF1493, #FF7A1A 60%, #1A0B2E)"/>
  <circle cx="800" cy="220" r="50" fill="#FFF275" filter="url(#glow)"/>

  <!-- HUD Telemetry Gauges on Screen -->
  <g transform="translate(800, 360)">
    <text x="0" y="0" font-family="'Impact', monospace" font-size="64" fill="#39FF6A" text-anchor="middle" filter="url(#glow)">284 KM/H</text>
    <text x="0" y="30" font-family="'Courier New', monospace" font-size="18" fill="#FFF" text-anchor="middle" letter-spacing="4">GEAR 6 · RPM 8,400</text>
  </g>

  <!-- RACING WHEEL RIG & COCKPIT -->
  <!-- Tubing Chassis (Anodized Orange & Black) -->
  <path d="M 480 840 L 620 540 L 980 540 L 1120 840" stroke="#FF7A1A" stroke-width="24" fill="none" stroke-linecap="round"/>
  <path d="M 520 820 L 650 560 L 950 560 L 1080 820" stroke="#161D2F" stroke-width="12" fill="none"/>

  <!-- Force-Feedback Wheel Base -->
  <rect x="700" y="490" width="200" height="90" rx="12" fill="#1E293B" stroke="#334155" stroke-width="4"/>
  <text x="800" y="535" font-family="'Arial Black'" font-size="14" fill="#FF7A1A" text-anchor="middle" letter-spacing="3">DIRECT DRIVE 15Nm</text>

  <!-- Formula 1 / GT3 Style Steering Wheel -->
  <g transform="translate(800, 560)">
    <!-- Wheel body -->
    <path d="M -120 -30 Q 0 -60 120 -30 Q 150 20 120 60 Q 70 80 30 50 L -30 50 Q -70 80 -120 60 Q -150 20 -120 -30 Z" fill="#0F172A" stroke="#39FF6A" stroke-width="4"/>
    <!-- Alcantara grips -->
    <rect x="-140" y="-10" width="30" height="60" rx="8" fill="#334155"/>
    <rect x="110" y="-10" width="30" height="60" rx="8" fill="#334155"/>
    <!-- Center display & rotary dials -->
    <rect x="-45" y="-20" width="90" height="50" rx="6" fill="#000" stroke="#FF7A1A" stroke-width="2"/>
    <text x="0" y="8" font-family="monospace" font-size="18" font-weight="900" fill="#39FF6A" text-anchor="middle">REV 9</text>
    <!-- Shift paddles behind wheel -->
    <path d="M -150 -40 L -120 -10 L -120 30 L -150 10 Z" fill="#FF7A1A"/>
    <path d="M 150 -40 L 120 -10 L 120 30 L 150 10 Z" fill="#FF7A1A"/>
  </g>

  <!-- Racing Bucket Seat (Sparco/Recaro style) -->
  <g transform="translate(800, 680)">
    <path d="M -180 200 L -140 -50 Q -120 -120 0 -120 Q 120 -120 140 -50 L 180 200 Z" fill="#0A0E1A" stroke="#FF7A1A" stroke-width="6"/>
    <path d="M -130 180 L -100 -30 Q -80 -80 0 -80 Q 80 -80 100 -30 L 130 180 Z" fill="#E05300"/>
    <rect x="-60" y="-40" width="120" height="25" rx="6" fill="#0A0E1A"/>
    <text x="0" y="-23" font-family="'Impact'" font-size="14" fill="#39FF6A" text-anchor="middle" letter-spacing="3">JAYNETIC RIG</text>
  </g>

  <!-- Pedals in Base -->
  <g transform="translate(800, 830)">
    <rect x="-120" y="0" width="40" height="55" rx="4" fill="#94A3B8" stroke="#000" stroke-width="3"/>
    <rect x="-30" y="-10" width="45" height="65" rx="4" fill="#FF7A1A" stroke="#000" stroke-width="3"/>
    <rect x="70" y="-15" width="40" height="70" rx="4" fill="#39FF6A" stroke="#000" stroke-width="3"/>
  </g>
</svg>
`;

// 4. GAMING PC BAY (16:9 1600x900)
const pcBaySvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" width="1600" height="900">
  <defs>
    <linearGradient id="pcRgb" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FF2E63"/>
      <stop offset="50%" stop-color="#FF7A1A"/>
      <stop offset="100%" stop-color="#39FF6A"/>
    </linearGradient>
    <filter id="pcGlow">
      <feGaussianBlur stdDeviation="15" result="g"/>
      <feMerge><feMergeNode in="g"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>

  <!-- Dark Room Background -->
  <rect width="1600" height="900" fill="#080C16"/>
  <!-- Wall Slat with Orange Backlight -->
  <rect x="0" y="0" width="1600" height="550" fill="#0F172A"/>
  <line x1="0" y1="548" x2="1600" y2="548" stroke="#FF7A1A" stroke-width="6" filter="url(#pcGlow)"/>

  <!-- DESK SURFACE -->
  <rect x="100" y="550" width="1400" height="240" fill="#131B2E" stroke="#1E293B" stroke-width="4"/>
  <rect x="100" y="550" width="1400" height="12" fill="#FF7A1A" opacity="0.6"/>

  <!-- 240Hz FAST IPS GAMING MONITOR -->
  <g transform="translate(800, 320)">
    <!-- Monitor Stand -->
    <path d="M -40 230 L 40 230 L 20 180 L -20 180 Z" fill="#334155"/>
    <rect x="-15" y="80" width="30" height="120" fill="#1E293B"/>
    <!-- Screen Bezel -->
    <rect x="-380" y="-180" width="760" height="440" rx="10" fill="#000" stroke="#334155" stroke-width="4"/>
    <!-- Display Panel with COD Warzone Gameplay -->
    <rect x="-365" y="-165" width="730" height="410" rx="6" fill="#0F2012"/>
    <!-- In-game night vision & tactical crosshair -->
    <circle cx="0" cy="40" r="140" fill="#39FF6A" opacity="0.15" filter="url(#pcGlow)"/>
    <circle cx="0" cy="40" r="70" stroke="#39FF6A" stroke-width="2" fill="none" stroke-dasharray="10,6"/>
    <line x1="-100" y1="40" x2="100" y2="40" stroke="#39FF6A" stroke-width="2"/>
    <line x1="0" y1="-60" x2="0" y2="140" stroke="#39FF6A" stroke-width="2"/>
    <text x="0" y="-90" font-family="'Impact'" font-size="36" fill="#FFF" text-anchor="middle" letter-spacing="3">CALL OF DUTY</text>
    <text x="0" y="-60" font-family="'Courier New'" font-size="16" fill="#39FF6A" text-anchor="middle" font-weight="700">240 FPS · 0.5ms LATENCY</text>
  </g>

  <!-- CUSTOM RGB TEMPERED GLASS PC TOWER (Right of desk) -->
  <g transform="translate(1220, 240)">
    <rect x="0" y="0" width="220" height="380" rx="12" fill="#0B0F19" stroke="#334155" stroke-width="4"/>
    <!-- Glass panel interior -->
    <rect x="15" y="15" width="190" height="350" rx="8" fill="#000000" opacity="0.7"/>
    <!-- 3x RGB Fans Glowing -->
    <circle cx="110" cy="80" r="45" fill="none" stroke="url(#pcRgb)" stroke-width="8" filter="url(#pcGlow)"/>
    <circle cx="110" cy="180" r="45" fill="none" stroke="url(#pcRgb)" stroke-width="8" filter="url(#pcGlow)"/>
    <circle cx="110" cy="280" r="45" fill="none" stroke="url(#pcRgb)" stroke-width="8" filter="url(#pcGlow)"/>
    <!-- GPU with glowing GeForce RTX logo -->
    <rect x="30" y="210" width="160" height="40" rx="4" fill="#1E293B" stroke="#39FF6A" stroke-width="2"/>
    <text x="110" y="235" font-family="sans-serif" font-size="12" font-weight="900" fill="#39FF6A" text-anchor="middle">RTX 4080 SUPER</text>
    <!-- Liquid Cooler Tube with Neon Fluid -->
    <path d="M 60 80 Q 140 140 100 180" stroke="#FF7A1A" stroke-width="8" fill="none" filter="url(#pcGlow)"/>
  </g>

  <!-- MECHANICAL RGB KEYBOARD & GAMING MOUSE -->
  <g transform="translate(620, 580)">
    <!-- Keyboard -->
    <rect x="0" y="0" width="260" height="90" rx="8" fill="#0A0E1A" stroke="#FF7A1A" stroke-width="2"/>
    <rect x="10" y="10" width="240" height="70" rx="4" fill="url(#pcRgb)" opacity="0.3"/>
    <!-- Key rows -->
    <line x1="20" y1="25" x2="240" y2="25" stroke="#FFF" stroke-width="4" stroke-dasharray="14,6"/>
    <line x1="20" y1="45" x2="240" y2="45" stroke="#FFF" stroke-width="4" stroke-dasharray="14,6"/>
    <line x1="20" y1="65" x2="240" y2="65" stroke="#FFF" stroke-width="4" stroke-dasharray="14,6"/>
  </g>

  <!-- RGB Mouse & Deskmat -->
  <g transform="translate(930, 580)">
    <rect x="-30" y="-10" width="140" height="110" rx="8" fill="#161D2F" stroke="#39FF6A" stroke-width="1"/>
    <!-- Mouse -->
    <ellipse cx="40" cy="45" rx="22" ry="36" fill="#0A0E1A" stroke="#39FF6A" stroke-width="2" filter="url(#pcGlow)"/>
    <line x1="40" y1="15" x2="40" y2="40" stroke="#FF7A1A" stroke-width="2"/>
  </g>

  <!-- PRO GAMING CHAIR (Foreground Silhouette) -->
  <g transform="translate(420, 560)">
    <path d="M 0 0 L 30 -220 Q 50 -280 120 -280 Q 190 -280 210 -220 L 240 0 Z" fill="#0F172A" stroke="#FF7A1A" stroke-width="4"/>
    <path d="M 40 -200 Q 120 -240 200 -200 L 200 -40 Q 120 -60 40 -40 Z" fill="#1E293B"/>
    <rect x="90" y="-240" width="60" height="24" rx="6" fill="#FF7A1A"/>
    <text x="120" y="-224" font-family="'Impact'" font-size="12" fill="#000" text-anchor="middle">JAYNETIC</text>
  </g>
</svg>
`;

// 5. ATMOSPHERE CORRIDOR (4:3 / 1600x1200)
const atmosphereCorridorSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1200" width="1600" height="1200">
  <defs>
    <linearGradient id="atmOrange" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#FF7A1A"/>
      <stop offset="50%" stop-color="#FF4D00"/>
      <stop offset="100%" stop-color="#801800"/>
    </linearGradient>
    <filter id="atmBloom">
      <feGaussianBlur stdDeviation="30" result="b"/>
      <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>

  <!-- Deep Moody Base -->
  <rect width="1600" height="1200" fill="#070A12"/>

  <!-- Left Wall Neon Orange Glow -->
  <path d="M 0 0 L 580 380 L 580 940 L 0 1200 Z" fill="url(#atmOrange)"/>
  <!-- Ambient Orange Glow Pool -->
  <circle cx="280" cy="650" r="380" fill="#FF7A1A" opacity="0.3" filter="url(#atmBloom)"/>

  <!-- Ceiling with Recessed Black Light Strips -->
  <path d="M 0 0 L 1600 0 L 1020 380 L 580 380 Z" fill="#0B0F1D"/>
  <line x1="0" y1="0" x2="580" y2="380" stroke="#FF7A1A" stroke-width="6" filter="url(#atmBloom)"/>
  <line x1="1600" y1="0" x2="1020" y2="380" stroke="#FF2E63" stroke-width="6" filter="url(#atmBloom)"/>

  <!-- Floor with Wet Neon Reflections -->
  <path d="M 0 1200 L 580 940 L 1020 940 L 1600 1200 Z" fill="#090D18"/>
  <line x1="0" y1="1200" x2="580" y2="940" stroke="#39FF6A" stroke-width="10" filter="url(#atmBloom)"/>
  <line x1="1600" y1="1200" x2="1020" y2="940" stroke="#39FF6A" stroke-width="10" filter="url(#atmBloom)"/>

  <!-- Back Corridor Wall with Glowing Portal & Jaynetic Emblem -->
  <rect x="580" y="380" width="440" height="560" fill="#121828" stroke="#FF7A1A" stroke-width="4"/>
  <g transform="translate(800, 560)">
    <circle cx="0" cy="0" r="110" fill="#0A0E1A" stroke="#39FF6A" stroke-width="4" filter="url(#atmBloom)"/>
    <text x="0" y="25" font-family="'Impact', Arial Black" font-size="72" font-weight="900" fill="#FF7A1A" text-anchor="middle" filter="url(#atmBloom)">J</text>
    <text x="0" y="65" font-family="'Courier New', monospace" font-size="14" font-weight="700" fill="#39FF6A" text-anchor="middle" letter-spacing="4">VADODARA</text>
  </g>

  <!-- Large Game Posters on Corridor Walls -->
  <!-- Venom poster left -->
  <g transform="matrix(0.8 0.4 0 0.85 100 240)">
    <rect x="0" y="0" width="180" height="280" rx="8" fill="#000" stroke="#FF7A1A" stroke-width="6"/>
    <rect x="10" y="10" width="160" height="260" rx="6" fill="#12051E"/>
    <text x="90" y="140" font-family="'Impact'" font-size="32" fill="#FFF" text-anchor="middle">VENOM</text>
    <text x="90" y="180" font-family="sans-serif" font-size="14" fill="#39FF6A" text-anchor="middle" letter-spacing="3">PS5 EXCLUSIVE</text>
  </g>

  <!-- GTA VI poster right -->
  <g transform="matrix(0.8 -0.4 0 0.85 1250 320)">
    <rect x="0" y="0" width="180" height="280" rx="8" fill="#000" stroke="#FF2E63" stroke-width="6"/>
    <rect x="10" y="10" width="160" height="260" rx="6" fill="#200A18"/>
    <text x="90" y="140" font-family="'Arial Black'" font-size="34" fill="#FF7A1A" text-anchor="middle" font-style="italic">GTA VI</text>
    <text x="90" y="180" font-family="sans-serif" font-size="14" fill="#FF2E63" text-anchor="middle" letter-spacing="3">VICE CITY</text>
  </g>

  <!-- Neon Corridor Overhead Lights -->
  <rect x="700" y="380" width="200" height="8" fill="#FF7A1A" filter="url(#atmBloom)"/>
  <rect x="700" y="440" width="200" height="6" fill="#39FF6A" filter="url(#atmBloom)"/>
</svg>
`;

// 6. BALLOON PARTY SETUP (1:1 1000x1000)
const balloonPartySvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" width="1000" height="1000">
  <defs>
    <radialGradient id="balloonOrange" cx="35%" cy="35%" r="65%">
      <stop offset="0%" stop-color="#FFA866"/>
      <stop offset="50%" stop-color="#FF7A1A"/>
      <stop offset="100%" stop-color="#993800"/>
    </radialGradient>
    <radialGradient id="balloonGreen" cx="35%" cy="35%" r="65%">
      <stop offset="0%" stop-color="#A6FFBE"/>
      <stop offset="50%" stop-color="#39FF6A"/>
      <stop offset="100%" stop-color="#00802B"/>
    </radialGradient>
    <radialGradient id="balloonBlack" cx="35%" cy="35%" r="65%">
      <stop offset="0%" stop-color="#475569"/>
      <stop offset="50%" stop-color="#1E293B"/>
      <stop offset="100%" stop-color="#050811"/>
    </radialGradient>
    <radialGradient id="balloonMagenta" cx="35%" cy="35%" r="65%">
      <stop offset="0%" stop-color="#FFA3BA"/>
      <stop offset="50%" stop-color="#FF2E63"/>
      <stop offset="100%" stop-color="#800021"/>
    </radialGradient>
    <filter id="partyGlow">
      <feGaussianBlur stdDeviation="25" result="g"/>
      <feMerge><feMergeNode in="g"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>

  <!-- Dark Lounge Background -->
  <rect width="1000" height="1000" fill="#0A0E1A"/>
  <circle cx="500" cy="500" r="450" fill="radial-gradient(circle, rgba(255,122,26,0.2) 0%, transparent 70%)"/>

  <!-- Neon "HAPPY BIRTHDAY / VIP GAMER" Sign -->
  <g transform="translate(500, 240)">
    <rect x="-240" y="-50" width="480" height="100" rx="20" fill="#121826" stroke="#FF7A1A" stroke-width="4" filter="url(#partyGlow)"/>
    <text x="0" y="2" font-family="'Impact', Arial Black" font-size="38" fill="#FF7A1A" text-anchor="middle" letter-spacing="3">PARTY &amp; CELEBRATE</text>
    <text x="0" y="32" font-family="'Courier New', monospace" font-size="14" font-weight="700" fill="#39FF6A" text-anchor="middle" letter-spacing="4">JAYNETIC VIP LOUNGE</text>
  </g>

  <!-- ORGANIC BALLOON ARCH / CLUSTERS -->
  <!-- Layer 1: Background balloons -->
  <circle cx="280" cy="420" r="85" fill="url(#balloonBlack)"/>
  <circle cx="720" cy="420" r="85" fill="url(#balloonBlack)"/>
  <circle cx="200" cy="560" r="95" fill="url(#balloonOrange)"/>
  <circle cx="800" cy="560" r="95" fill="url(#balloonGreen)"/>

  <!-- Layer 2: Main vibrant balloons -->
  <circle cx="340" cy="520" r="110" fill="url(#balloonOrange)"/>
  <circle cx="660" cy="520" r="110" fill="url(#balloonMagenta)"/>
  <circle cx="500" cy="420" r="100" fill="url(#balloonGreen)"/>

  <circle cx="260" cy="700" r="105" fill="url(#balloonGreen)"/>
  <circle cx="740" cy="700" r="105" fill="url(#balloonOrange)"/>
  <circle cx="400" cy="650" r="115" fill="url(#balloonBlack)"/>
  <circle cx="600" cy="650" r="115" fill="url(#balloonOrange)"/>
  <circle cx="500" cy="750" r="120" fill="url(#balloonMagenta)"/>

  <!-- Balloon Highlights & Strings -->
  <path d="M 310 490 Q 320 470 340 480" stroke="#FFF" stroke-width="4" stroke-linecap="round" fill="none" opacity="0.6"/>
  <path d="M 630 490 Q 640 470 660 480" stroke="#FFF" stroke-width="4" stroke-linecap="round" fill="none" opacity="0.6"/>
  <path d="M 470 390 Q 480 370 500 380" stroke="#FFF" stroke-width="4" stroke-linecap="round" fill="none" opacity="0.6"/>
  <path d="M 470 720 Q 480 700 500 710" stroke="#FFF" stroke-width="5" stroke-linecap="round" fill="none" opacity="0.6"/>

  <!-- Confetti / Sparkles -->
  <polygon points="200,300 210,310 200,320 190,310" fill="#FFD700"/>
  <polygon points="820,320 830,330 820,340 810,330" fill="#FF7A1A"/>
  <polygon points="500,120 510,130 500,140 490,130" fill="#39FF6A"/>
  <polygon points="350,860 360,870 350,880 340,870" fill="#FF2E63"/>
  <polygon points="680,860 690,870 680,880 670,870" fill="#FFD700"/>
</svg>
`;

// 7. BEAN BAG CHILL LOUNGE (1:1 1000x1000)
const beanBagLoungeSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" width="1000" height="1000">
  <defs>
    <linearGradient id="loungeWall" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#FF7A1A"/>
      <stop offset="50%" stop-color="#803000"/>
      <stop offset="100%" stop-color="#0A0E1A"/>
    </linearGradient>
    <filter id="loungeGlow">
      <feGaussianBlur stdDeviation="20" result="g"/>
      <feMerge><feMergeNode in="g"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>

  <!-- Wall & Ambient Lighting -->
  <rect width="1000" height="1000" fill="#090D18"/>
  <rect x="0" y="0" width="1000" height="600" fill="url(#loungeWall)"/>
  <line x1="0" y1="595" x2="1000" y2="595" stroke="#39FF6A" stroke-width="6" filter="url(#loungeGlow)"/>

  <!-- Wall Poster Frame -->
  <g transform="translate(300, 100)">
    <rect x="0" y="0" width="400" height="260" rx="10" fill="#000" stroke="#FF7A1A" stroke-width="4"/>
    <rect x="10" y="10" width="380" height="240" rx="8" fill="#130826"/>
    <text x="200" y="110" font-family="'Impact', Arial Black" font-size="44" fill="#FF7A1A" text-anchor="middle">CHILL ZONE</text>
    <text x="200" y="160" font-family="'Courier New', monospace" font-size="18" font-weight="700" fill="#39FF6A" text-anchor="middle" letter-spacing="4">SIT BACK &amp; PLAY</text>
  </g>

  <!-- Plush Bean Bags Grouping -->
  <!-- Left Giant Orange Bean Bag -->
  <g transform="translate(150, 480)">
    <ellipse cx="200" cy="220" rx="220" ry="140" fill="#993800"/>
    <ellipse cx="200" cy="190" rx="190" ry="115" fill="#FF7A1A"/>
    <path d="M 80 140 Q 200 80 320 140 Q 200 210 80 140 Z" fill="#FFA34D"/>
    <!-- PS5 DualSense controller on beanbag -->
    <ellipse cx="200" cy="150" rx="35" ry="22" fill="#FFF"/>
    <circle cx="185" cy="150" r="5" fill="#000"/>
    <circle cx="215" cy="150" r="5" fill="#000"/>
  </g>

  <!-- Right Dark Navy Bean Bag -->
  <g transform="translate(520, 520)">
    <ellipse cx="180" cy="200" rx="200" ry="130" fill="#060A14"/>
    <ellipse cx="180" cy="170" rx="170" ry="105" fill="#162238" stroke="#39FF6A" stroke-width="3"/>
    <path d="M 80 130 Q 180 80 280 130 Q 180 190 80 130 Z" fill="#24375A"/>
  </g>

  <!-- Center Floor Rug with Neon Edge -->
  <ellipse cx="500" cy="850" rx="420" ry="100" fill="#0D1424" stroke="#FF7A1A" stroke-width="2"/>
</svg>
`;

// 8. PROP SHELF (MJOLNIR & FANTASY AXE) (1:1 1000x1000)
const propShelfSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" width="1000" height="1000">
  <defs>
    <linearGradient id="metalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#E2E8F0"/>
      <stop offset="40%" stop-color="#94A3B8"/>
      <stop offset="80%" stop-color="#475569"/>
      <stop offset="100%" stop-color="#1E293B"/>
    </linearGradient>
    <linearGradient id="nordicRuneGlow" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#00F0FF"/>
      <stop offset="100%" stop-color="#39FF6A"/>
    </linearGradient>
    <filter id="propGlow">
      <feGaussianBlur stdDeviation="15" result="g"/>
      <feMerge><feMergeNode in="g"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>

  <!-- Dark Atmospheric Lounge Background with Orange Uplight -->
  <rect width="1000" height="1000" fill="#090D18"/>
  <rect x="0" y="0" width="1000" height="1000" fill="radial-gradient(circle at 50% 40%, rgba(255,122,26,0.25) 0%, transparent 70%)"/>

  <!-- Back Wall Neon Sign: "WEAPONS CACHE" -->
  <text x="500" y="140" font-family="'Impact', Arial Black" font-size="44" fill="#FF7A1A" text-anchor="middle" letter-spacing="4" filter="url(#propGlow)">LEGENDARY PROPS</text>
  <text x="500" y="180" font-family="'Courier New', monospace" font-size="16" font-weight="700" fill="#39FF6A" text-anchor="middle" letter-spacing="6">MJOLNIR · LEVIATHAN AXE</text>

  <!-- Heavy Illuminated Display Shelf 1 (Mjolnir) -->
  <rect x="150" y="520" width="700" height="28" rx="6" fill="#161D2F" stroke="#2B374E" stroke-width="3"/>
  <line x1="150" y1="548" x2="850" y2="548" stroke="#39FF6A" stroke-width="4" filter="url(#propGlow)"/>

  <!-- THOR'S MJOLNIR HAMMER (Left on shelf) -->
  <g transform="translate(320, 360)">
    <!-- Lightning Arcs -->
    <path d="M -60 -40 L -20 10 L -40 30 L 10 70" stroke="#00F0FF" stroke-width="3" fill="none" filter="url(#propGlow)"/>
    <path d="M 60 -40 L 20 10 L 40 30 L -10 70" stroke="#00F0FF" stroke-width="3" fill="none" filter="url(#propGlow)"/>

    <!-- Hammer Head (Heavy Solid Block with Inscribed Celtic Knots) -->
    <rect x="-80" y="-50" width="160" height="100" rx="10" fill="url(#metalGrad)" stroke="#64748B" stroke-width="3"/>
    <rect x="-70" y="-40" width="140" height="80" rx="6" fill="#1E293B" stroke="#00F0FF" stroke-width="2" filter="url(#propGlow)"/>
    <!-- Triquetra / Nordic Emblem on Hammer Head -->
    <circle cx="0" cy="0" r="22" stroke="#00F0FF" stroke-width="3" fill="none" filter="url(#propGlow)"/>
    <path d="M 0 -22 L 18 12 L -18 12 Z" stroke="#39FF6A" stroke-width="3" fill="none" filter="url(#propGlow)"/>

    <!-- Handle & Leather Strap -->
    <rect x="-10" y="50" width="20" height="110" rx="4" fill="#78350F" stroke="#451A03" stroke-width="2"/>
    <line x1="-10" y1="70" x2="10" y2="70" stroke="#D97706" stroke-width="2"/>
    <line x1="-10" y1="90" x2="10" y2="90" stroke="#D97706" stroke-width="2"/>
    <line x1="-10" y1="110" x2="10" y2="110" stroke="#D97706" stroke-width="2"/>
    <line x1="-10" y1="130" x2="10" y2="130" stroke="#D97706" stroke-width="2"/>
    <circle cx="0" cy="165" r="12" fill="url(#metalGrad)"/>
  </g>

  <!-- GOD OF WAR LEVIATHAN AXE (Right on shelf) -->
  <g transform="translate(650, 340)">
    <!-- Axe Shaft with Wood Grain & Runes -->
    <path d="M 0 -80 L 12 180 L -12 180 Z" fill="#5C2E0B" stroke="#361703" stroke-width="2"/>
    <line x1="0" y1="-40" x2="0" y2="140" stroke="#39FF6A" stroke-width="2" stroke-dasharray="10,8" filter="url(#propGlow)"/>

    <!-- Curved Double Axe Blade with Frost Glow -->
    <path d="M 6 -40 Q 90 -110 110 -20 Q 80 30 6 20 Z" fill="url(#metalGrad)" stroke="#39FF6A" stroke-width="3" filter="url(#propGlow)"/>
    <path d="M -6 -40 Q -60 -90 -70 -30 Q -50 15 -6 15 Z" fill="url(#metalGrad)" stroke="#64748B" stroke-width="2"/>
    <!-- Frost Runes on Blade -->
    <path d="M 30 -40 Q 60 -50 70 -20 Q 50 0 30 -10" stroke="#00F0FF" stroke-width="2.5" fill="none" filter="url(#propGlow)"/>
  </g>

  <!-- Pedestal / Shelf 2 -->
  <rect x="250" y="800" width="500" height="24" rx="4" fill="#161D2F" stroke="#2B374E" stroke-width="2"/>
  <line x1="250" y1="824" x2="750" y2="824" stroke="#FF7A1A" stroke-width="4" filter="url(#propGlow)"/>
  <text x="500" y="780" font-family="'Courier New', monospace" font-size="14" font-weight="700" fill="#FF7A1A" text-anchor="middle" letter-spacing="3">AUTHENTIC SHOP SHELF REPLICA</text>
</svg>
`;

async function main() {
  console.log('Generating high-res graphics for Jaynetic Game Zone...');
  await saveImage('hero_poster_wall', heroPosterWallSvg, 1920, 1080);
  await saveImage('ps5_zone', ps5ZoneSvg, 1600, 900);
  await saveImage('racing_rig', racingRigSvg, 1600, 900);
  await saveImage('pc_bay', pcBaySvg, 1600, 900);
  await saveImage('atmosphere_corridor', atmosphereCorridorSvg, 1600, 1200);
  await saveImage('balloon_party', balloonPartySvg, 1000, 1000);
  await saveImage('bean_bag_lounge', beanBagLoungeSvg, 1000, 1000);
  await saveImage('prop_shelf', propShelfSvg, 1000, 1000);
  console.log('All 8 image sets generated successfully!');
}

main().catch(err => {
  console.error('Error generating images:', err);
  process.exit(1);
});
