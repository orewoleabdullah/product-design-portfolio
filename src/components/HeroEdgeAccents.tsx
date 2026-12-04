import React from 'react';

interface HeroAccentProps {
  className?: string;
  style?: React.CSSProperties;
}

/**
 * High-gloss extruded 3D burnt-orange translucent acrylic arrow/chevron
 * positioned at the top-right edge of the hero section.
 */
export function HeroTopRight3DAccent({ className = '', style }: HeroAccentProps) {
  return (
    <svg
      viewBox="0 0 320 320"
      className={className}
      style={style}
      aria-hidden="true"
      fill="none"
    >
      <defs>
        {/* Extruded 3D thickness side wall shading */}
        <linearGradient id="trSideWallDark" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFB07A" stopOpacity="0.95" />
          <stop offset="28%" stopColor="#FF5A1F" stopOpacity="0.92" />
          <stop offset="72%" stopColor="#992600" stopOpacity="0.96" />
          <stop offset="100%" stopColor="#4A1100" stopOpacity="0.98" />
        </linearGradient>

        <linearGradient id="trSideWallDeep" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#7A1C00" stopOpacity="0.98" />
          <stop offset="55%" stopColor="#C73808" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#3B0D00" stopOpacity="0.98" />
        </linearGradient>

        {/* Main glossy translucent orange acrylic face */}
        <linearGradient id="trAcrylicFace" x1="15%" y1="8%" x2="88%" y2="92%">
          <stop offset="0%" stopColor="#FF8E47" stopOpacity="0.92" />
          <stop offset="32%" stopColor="#FF5A1F" stopOpacity="0.86" />
          <stop offset="68%" stopColor="#B82E00" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#6E1800" stopOpacity="0.94" />
        </linearGradient>

        {/* Internal glass caustic reflection streak */}
        <linearGradient id="trCausticStreak" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF0E0" stopOpacity="0.85" />
          <stop offset="35%" stopColor="#FF944D" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#FF5A1F" stopOpacity="0" />
        </linearGradient>

        {/* Crisp beveled specular rim light */}
        <linearGradient id="trRimSpecular" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="30%" stopColor="#FFC299" stopOpacity="0.85" />
          <stop offset="70%" stopColor="#FF5A1F" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#992600" stopOpacity="0.25" />
        </linearGradient>

        {/* Inner recessed facet reflection */}
        <linearGradient id="trInnerCore" x1="20%" y1="10%" x2="85%" y2="90%">
          <stop offset="0%" stopColor="#FFD2B0" stopOpacity="0.45" />
          <stop offset="45%" stopColor="#FF5A1F" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#4A1100" stopOpacity="0.65" />
        </linearGradient>

        <clipPath id="trFrontFaceClip">
          <path d="M58 106 C46 102 44 86 55 78 L236 16 C250 11 264 23 261 38 L226 246 C223 261 203 264 195 251 L160 192 L116 254 C109 264 94 263 87 254 L64 226 C57 217 59 203 68 194 L118 134 L58 106 Z" />
        </clipPath>
      </defs>

      {/* Contact shadow separating 3D acrylic object from dark background */}
      <path
        d="M84 128 C72 124 70 108 81 100 L262 38 C276 33 290 45 287 60 L252 268 C249 283 229 286 221 273 L186 214 L142 276 C135 286 120 285 113 276 L90 248 C83 239 85 225 94 216 L144 156 L84 128 Z"
        fill="#000000"
        fillOpacity="0.55"
      />

      {/* Back extruded depth silhouette (shifted +22px X, +20px Y) */}
      <path
        d="M80 126 C68 122 66 106 77 98 L258 36 C272 31 286 43 283 58 L248 266 C245 281 225 284 217 271 L182 212 L138 274 C131 284 116 283 109 274 L86 246 C79 237 81 223 90 214 L140 154 L80 126 Z"
        fill="url(#trSideWallDeep)"
        stroke="#4A1100"
        strokeWidth="1.5"
      />

      {/* Explicit 3D Extruded Side Walls connecting front & back bevels */}
      {/* Lower-left arrowhead wing thickness wall */}
      <path
        d="M55 104 L118 134 L140 154 L77 124 C67 119 64 109 55 104 Z"
        fill="url(#trSideWallDark)"
      />
      {/* Stem underside & right thickness wall */}
      <path
        d="M64 226 L87 254 L109 274 L86 246 C79 237 78 232 64 226 Z"
        fill="url(#trSideWallDeep)"
      />
      <path
        d="M87 254 C94 263 109 264 116 254 L160 192 L182 212 L138 274 C131 284 116 283 109 274 L87 254 Z"
        fill="url(#trSideWallDark)"
      />
      {/* Right wing bottom-right bevel wall */}
      <path
        d="M160 192 L195 251 C203 264 223 261 226 246 L261 38 L283 58 L248 266 C245 281 225 284 217 271 L182 212 L160 192 Z"
        fill="url(#trSideWallDark)"
      />

      {/* Front Glossy Translucent Acrylic Face */}
      <path
        d="M58 106 C46 102 44 86 55 78 L236 16 C250 11 264 23 261 38 L226 246 C223 261 203 264 195 251 L160 192 L116 254 C109 264 94 263 87 254 L64 226 C57 217 59 203 68 194 L118 134 L58 106 Z"
        fill="url(#trAcrylicFace)"
      />

      {/* Internal Glass Refractions & Specular Bands Clipped to Front Face */}
      <g clipPath="url(#trFrontFaceClip)">
        {/* Recessed chamfered core facet */}
        <path
          d="M82 96 L236 42 L208 214 L170 160 L114 236 L82 204 L142 132 L82 96 Z"
          fill="url(#trInnerCore)"
          stroke="#FFB380"
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />

        {/* Diagonal specular glass reflection sweep */}
        <polygon
          points="40,70 190,10 218,32 68,125"
          fill="url(#trCausticStreak)"
        />
        <polygon
          points="182,48 242,24 226,232 194,206"
          fill="url(#trCausticStreak)"
          opacity="0.55"
        />

        {/* Crisp inner ridge highlight */}
        <path
          d="M74 91 L238 34 L212 224"
          stroke="#FFE8D6"
          strokeOpacity="0.72"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Outer Beveled Specular Rim Highlight */}
      <path
        d="M58 106 C46 102 44 86 55 78 L236 16 C250 11 264 23 261 38 L226 246 C223 261 203 264 195 251 L160 192 L116 254 C109 264 94 263 87 254 L64 226 C57 217 59 203 68 194 L118 134 L58 106 Z"
        stroke="url(#trRimSpecular)"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />

      {/* Bright corner rim catchlight on top-left shoulder */}
      <path
        d="M56 79 L235 17"
        stroke="#FFFFFF"
        strokeOpacity="0.82"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * High-gloss extruded 3D burnt-orange translucent acrylic arrow/chevron
 * positioned at the bottom-left edge of the hero section, pointing upward and inward.
 */
export function HeroBottomLeft3DAccent({ className = '', style }: HeroAccentProps) {
  return (
    <svg
      viewBox="0 0 280 280"
      className={className}
      style={style}
      aria-hidden="true"
      fill="none"
    >
      <defs>
        <linearGradient id="blSideWallDark" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFB07A" stopOpacity="0.92" />
          <stop offset="32%" stopColor="#FF5A1F" stopOpacity="0.92" />
          <stop offset="75%" stopColor="#992600" stopOpacity="0.96" />
          <stop offset="100%" stopColor="#4A1100" stopOpacity="0.98" />
        </linearGradient>

        <linearGradient id="blSideWallDeep" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#3B0D00" stopOpacity="0.98" />
          <stop offset="55%" stopColor="#B82E00" stopOpacity="0.94" />
          <stop offset="100%" stopColor="#FF7A38" stopOpacity="0.88" />
        </linearGradient>

        <linearGradient id="blAcrylicFace" x1="12%" y1="12%" x2="88%" y2="88%">
          <stop offset="0%" stopColor="#FF9654" stopOpacity="0.94" />
          <stop offset="35%" stopColor="#FF5A1F" stopOpacity="0.88" />
          <stop offset="72%" stopColor="#AD2900" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#631500" stopOpacity="0.95" />
        </linearGradient>

        <linearGradient id="blCausticStreak" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FF5A1F" stopOpacity="0" />
          <stop offset="52%" stopColor="#FF9F5E" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#FFF2E5" stopOpacity="0.9" />
        </linearGradient>

        <linearGradient id="blRimSpecular" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#992600" stopOpacity="0.35" />
          <stop offset="38%" stopColor="#FF7838" stopOpacity="0.7" />
          <stop offset="78%" stopColor="#FFD2B0" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.95" />
        </linearGradient>

        <clipPath id="blFrontFaceClip">
          <path d="M24 218 L104 128 L56 96 C44 88 47 70 61 65 L218 22 C233 18 246 31 242 46 L198 206 C193 220 175 223 166 211 L136 168 L64 252 C56 261 42 260 34 251 L22 238 C16 231 17 224 24 218 Z" />
        </clipPath>
      </defs>

      {/* Contact shadow */}
      <path
        d="M44 236 L124 146 L76 114 C64 106 67 88 81 83 L238 40 C253 36 266 49 262 64 L218 224 C213 238 195 241 186 229 L156 186 L84 270 C76 279 62 278 54 269 L42 256 C36 249 37 242 44 236 Z"
        fill="#000000"
        fillOpacity="0.5"
      />

      {/* Back extruded depth face (shifted +18px X, +16px Y) */}
      <path
        d="M42 234 L122 144 L74 112 C62 104 65 86 79 81 L236 38 C251 34 264 47 260 62 L216 222 C211 236 193 239 184 227 L154 184 L82 268 C74 277 60 276 52 267 L40 254 C34 247 35 240 42 234 Z"
        fill="url(#blSideWallDeep)"
        stroke="#4A1100"
        strokeWidth="1.5"
      />

      {/* Extruded right/bottom bevel walls */}
      <path
        d="M136 168 L166 211 C175 223 193 220 198 206 L242 46 L260 62 L216 222 C211 236 193 239 184 227 L154 184 L136 168 Z"
        fill="url(#blSideWallDark)"
      />
      <path
        d="M64 252 L136 168 L154 184 L82 268 C74 277 60 276 52 267 L64 252 Z"
        fill="url(#blSideWallDark)"
      />

      {/* Front Glossy Translucent Acrylic Face */}
      <path
        d="M24 218 L104 128 L56 96 C44 88 47 70 61 65 L218 22 C233 18 246 31 242 46 L198 206 C193 220 175 223 166 211 L136 168 L64 252 C56 261 42 260 34 251 L22 238 C16 231 17 224 24 218 Z"
        fill="url(#blAcrylicFace)"
      />

      {/* Internal Glass Reflections & Molded Core Ridge */}
      <g clipPath="url(#blFrontFaceClip)">
        <path
          d="M42 224 L120 134 L76 86 L220 44 L180 186 L138 144 L60 238 Z"
          fill="#FF8533"
          fillOpacity="0.22"
          stroke="#FFC299"
          strokeOpacity="0.5"
          strokeWidth="1.5"
        />

        {/* Diagonal bright core light streak matching reference */}
        <polygon
          points="26,238 198,36 226,56 54,258"
          fill="url(#blCausticStreak)"
          opacity="0.72"
        />
        <path
          d="M72 80 L220 38 L184 190"
          stroke="#FFE6D1"
          strokeOpacity="0.78"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Outer Specular Rim Catchlight */}
      <path
        d="M24 218 L104 128 L56 96 C44 88 47 70 61 65 L218 22 C233 18 246 31 242 46 L198 206 C193 220 175 223 166 211 L136 168 L64 252 C56 261 42 260 34 251 L22 238 C16 231 17 224 24 218 Z"
        stroke="url(#blRimSpecular)"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}
