import React from 'react';
import Svg, { Circle, Defs, Ellipse, LinearGradient, Path, Polygon, Rect, Stop } from 'react-native-svg';
import type { PosterKind } from '../data/events';

type Props = { kind: PosterKind; height?: number };

export function EventArtwork({ kind, height = 170 }: Props) {
  const common = { width: '100%', height, viewBox: '0 0 320 220' };
  if (kind === 'concert') {
    return (
      <Svg {...common}>
        <Defs>
          <LinearGradient id="concertBg" x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0" stopColor="#D66B50" />
            <Stop offset="0.48" stopColor="#7A302D" />
            <Stop offset="1" stopColor="#111727" />
          </LinearGradient>
        </Defs>
        <Rect width="320" height="220" fill="url(#concertBg)" />
        <Circle cx="72" cy="45" r="36" fill="#F8B09A" opacity=".45" />
        <Circle cx="245" cy="34" r="30" fill="#FFB28B" opacity=".4" />
        <Path d="M0 154 Q40 130 74 160 T150 150 T235 152 T320 145 V220 H0Z" fill="#111522" />
        <Path d="M0 180 Q24 150 48 180 L55 220 H0Z M64 220 L70 164 L82 164 L91 220Z M115 220 L122 174 L136 174 L144 220Z M180 220 L185 156 L201 156 L211 220Z M245 220 L250 175 L263 175 L272 220Z" fill="#070C18" />
        <Path d="M75 180 L73 104 L86 91 L99 105 L96 180Z M80 110 L68 83 L75 77 L91 99 L105 74 L112 81 L99 116Z" fill="#080D18" />
        <Path d="M216 174 L212 54 L229 42 L245 55 L244 174Z M219 68 L201 35 L210 27 L231 51 L251 18 L260 25 L243 75Z" fill="#080D18" />
        <Path d="M30 220 L34 185 L45 185 L51 220 M286 220 L292 166 L304 166 L313 220" fill="#050A14" />
      </Svg>
    );
  }
  if (kind === 'hands') {
    return (
      <Svg {...common}>
        <Rect width="320" height="220" fill="#FFE2D6" />
        <Circle cx="160" cy="108" r="91" fill="#FFD1C6" />
        <Path d="M141 209 C126 183 126 158 133 136 L145 89 Q150 77 158 84 Q164 87 160 100 L155 127 L169 77 Q174 66 182 72 Q188 77 182 91 L171 132 L190 93 Q198 84 205 91 Q210 97 202 111 L185 147 L208 121 Q217 115 222 123 Q227 130 218 140 L187 184 L177 220Z" fill="#F49A91" />
        <Path d="M136 220 C115 199 105 181 105 158 Q106 147 116 149 Q124 151 126 163 L137 184 L128 125 Q127 112 137 111 Q147 111 149 126 L157 169 L153 105 Q153 91 163 91 Q174 92 173 107 L177 166 L185 127 Q188 115 198 119 Q208 123 203 137 L191 194 L179 220Z" fill="#F6A69B" />
        <Path d="M30 214 Q60 178 85 190 Q102 199 108 220 M235 220 Q248 184 272 184 Q294 186 310 220" stroke="#739D8C" strokeWidth="8" fill="none" />
        <Path d="M45 198 Q50 174 67 167 M67 207 Q75 184 93 181 M258 202 Q267 177 286 171" stroke="#6D9D89" strokeWidth="5" fill="none" />
        <Circle cx="64" cy="190" r="8" fill="#E86E75" /><Circle cx="83" cy="184" r="7" fill="#F28B83" /><Circle cx="276" cy="185" r="8" fill="#E86E75" />
      </Svg>
    );
  }
  if (kind === 'guitar') {
    return (
      <Svg {...common}>
        <Rect width="320" height="220" fill="#321078" />
        <Path d="M0 24 L30 0 L40 24 L70 10 L58 45 L83 56 L45 65 L30 96 L20 61 L0 54Z" fill="#7E37C7" />
        <Path d="M178 20 L188 0 L202 26 L227 17 L215 46 L239 63 L205 65 L194 94 L179 68 L151 75 L164 49 L145 30Z" fill="#4B20A1" />
        <Path d="M114 166 L178 70 L197 83 L136 183Z" fill="#F7B900" />
        <Path d="M119 170 C91 152 82 172 95 195 C106 215 142 216 151 192 C159 172 140 157 119 170Z" fill="#FFC928" stroke="#F4A800" strokeWidth="4" />
        <Path d="M120 174 L183 76" stroke="#FFE76A" strokeWidth="5" />
        <Path d="M160 108 L198 116 L205 135 L184 143 L166 132Z" fill="#FFCF21" stroke="#F4A800" strokeWidth="4" />
        <Circle cx="119" cy="186" r="7" fill="#321078" />
        <Path d="M189 76 L210 45 M178 92 L199 61 M167 107 L188 76" stroke="#F5D7FF" strokeWidth="3" />
        <Path d="M24 150 L36 137 L48 150 L36 164Z M268 40 L278 24 L288 40 L278 55Z" fill="#F04E87" />
      </Svg>
    );
  }
  if (kind === 'woman') {
    return (
      <Svg {...common}>
        <Rect width="320" height="220" fill="#CDECF1" />
        <Path d="M0 0 H95 Q60 40 90 78 Q110 115 55 160 L0 185Z" fill="#A7DCE2" />
        <Path d="M120 220 Q85 178 93 128 Q96 69 150 50 Q211 35 240 91 Q258 145 218 220Z" fill="#4A235E" />
        <Path d="M138 94 Q163 61 199 82 Q220 100 205 139 Q195 164 169 164 Q139 153 132 128Z" fill="#F6C5B8" />
        <Path d="M119 115 Q111 53 165 36 Q226 22 241 83 Q220 64 201 65 Q169 68 145 99 L132 148Z" fill="#3D1C55" />
        <Path d="M154 130 Q166 137 179 131" stroke="#8E5360" strokeWidth="3" fill="none" />
        <Path d="M18 215 Q28 155 67 130 M42 218 Q48 172 89 154 M252 216 Q265 168 299 146" stroke="#254E63" strokeWidth="7" fill="none" />
        <Ellipse cx="64" cy="180" rx="17" ry="7" fill="#315C68" transform="rotate(-35 64 180)" />
      </Svg>
    );
  }
  if (kind === 'kids') {
    return (
      <Svg {...common}>
        <Rect width="320" height="220" fill="#69A7E8" />
        <Path d="M0 0 H70 L20 70 L0 64Z M250 0 H320 V54 L285 70Z" fill="#91C6F1" />
        <Circle cx="166" cy="95" r="47" fill="#F5C3A7" />
        <Path d="M119 92 Q112 32 166 34 Q222 35 216 95 Q195 71 179 72 Q151 79 132 106Z" fill="#262A42" />
        <Circle cx="149" cy="98" r="4" fill="#24243A" /><Circle cx="181" cy="98" r="4" fill="#24243A" />
        <Path d="M153 120 Q166 130 180 119" stroke="#B85F68" strokeWidth="3" fill="none" />
        <Path d="M106 220 Q108 147 166 145 Q225 147 229 220Z" fill="#FFD52F" />
        <Circle cx="90" cy="162" r="14" fill="#F5C3A7" /><Circle cx="241" cy="162" r="14" fill="#F5C3A7" />
        <Path d="M40 190 L74 166 L84 179 L53 205 M270 190 L242 166 L232 179 L261 205" fill="none" stroke="#F5C3A7" strokeWidth="12" strokeLinecap="round" />
        <Path d="M20 218 Q48 198 72 220 M260 220 Q280 195 310 218" fill="none" stroke="#C7E6FF" strokeWidth="5" />
      </Svg>
    );
  }
  if (kind === 'shoes') {
    return (
      <Svg {...common}>
        <Rect width="320" height="220" fill="#BDE8FA" />
        <Path d="M74 0 H126 L132 117 L108 135 L76 118Z" fill="#4C8BCB" />
        <Path d="M188 0 H240 L239 113 L215 132 L187 116Z" fill="#4C8BCB" />
        <Path d="M78 106 Q105 125 138 135 L154 171 Q157 190 134 194 L61 194 Q42 186 53 169Z" fill="#F8FCFF" stroke="#1F5D91" strokeWidth="6" />
        <Path d="M192 104 Q218 125 252 135 L270 169 Q275 190 249 194 L179 194 Q162 187 170 166Z" fill="#F8FCFF" stroke="#1F5D91" strokeWidth="6" />
        <Path d="M90 145 L132 159 M98 132 L139 150 M202 143 L246 159 M211 130 L254 149" stroke="#1F5D91" strokeWidth="5" />
        <Path d="M50 195 H150 M170 195 H273" stroke="#1F5D91" strokeWidth="7" />
        <Path d="M75 0 L75 36 M126 0 L126 36 M188 0 L188 34 M240 0 L240 34" stroke="#173B70" strokeWidth="3" />
      </Svg>
    );
  }
  return (
    <Svg {...common}>
      <Rect width="320" height="220" fill="#24BFA4" />
      <Path d="M0 0 H320 V58 Q242 110 160 50 Q80 0 0 72Z" fill="#00A88C" />
      <Path d="M0 170 Q70 100 145 165 T320 145 V220 H0Z" fill="#F6D43E" />
      <Path d="M105 180 L155 62 L176 69 L133 190Z" fill="#F7A51B" />
      <Ellipse cx="112" cy="177" rx="34" ry="22" fill="#F5A51D" transform="rotate(-25 112 177)" />
      <Path d="M180 78 L212 30 L220 38 L192 90 M194 96 L225 48 L233 55 L207 108" stroke="#24366A" strokeWidth="7" />
      <Circle cx="229" cy="116" r="12" fill="#FFB48F" /><Path d="M218 112 Q225 89 245 101 L245 119Z" fill="#28285A" />
      <Path d="M224 127 L246 148 L237 186 L212 169Z" fill="#F26A57" />
      <Path d="M245 150 L280 175" stroke="#F7B33A" strokeWidth="8" />
    </Svg>
  );
}
