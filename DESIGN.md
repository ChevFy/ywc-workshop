# DESIGN.md — 1300k 다꾸페 Style Guide

> Reference: 1300k Korean kawaii e-commerce event page (다꾸페 OPEN SEASON2)
> Style: Korean kawaii / pastel / cute character illustration

---

## 1. Color Palette

| Token | Hex | Usage |
|---|---|---|
| `color-peach` | `#FDE8D5` | Hero background |
| `color-pink` | `#F5799A` | Benefits section bg, accents |
| `color-pink-dark` | `#E8607F` | Pink hover states |
| `color-purple` | `#9E7EC8` | Sale section bg |
| `color-purple-light` | `#C4A8E8` | Purple accents, clouds |
| `color-teal` | `#5BBFBF` | Contest section bg |
| `color-teal-dark` | `#48AAAA` | Teal hover |
| `color-yellow` | `#FFD04F` | Stars, floating accents |
| `color-orange` | `#F5956A` | "단독" exclusive badge |
| `color-white` | `#FFFFFF` | Cards, text on dark bg |
| `color-charcoal` | `#3D3D3D` | Top nav bar bg |
| `color-text` | `#333333` | Body text |
| `color-text-light` | `#666666` | Subtext, captions |
| `color-gray-bg` | `#F5F5F5` | Comment section, product section bg |
| `color-nav-border` | `#E0E0E0` | Category nav dividers |

---

## 2. Typography

### Font Family
- **Korean body**: `"Noto Sans KR"`, fallback `"Apple SD Gothic Neo"`, `sans-serif`
- **Logo**: Custom bold rounded — render as `font-weight: 900`, letterform: lowercase `k`
- **Display headings**: `NanumRoundEB` or `"Noto Sans KR"` weight 800

### Scale

| Role | Size | Weight | Line Height |
|---|---|---|---|
| Logo | 32px | 900 | 1 |
| Section heading | 32–40px | 800 | 1.2 |
| Sub-heading | 20–24px | 700 | 1.3 |
| Body | 14–16px | 400 | 1.6 |
| Badge/label | 11–13px | 700 | 1 |
| Price | 16px | 700 | 1 |

### Heading Decoration Pattern
Wrap section titles with star glyphs:
```
✦ 섹션 타이틀 ✦
```
Use `✦` (U+2726) or `✶` (U+2736). Color: white on colored sections.

---

## 3. Layout

### Grid System
- Full-width colored sections (`width: 100%`, `overflow: hidden`)
- Content max-width: **1000px**, centered with `margin: 0 auto`
- Section vertical padding: `60px 24px` desktop / `40px 16px` mobile
- Product grid: **2 columns**, `gap: 16px`
- Prize/feature cards: **2–3 columns**, `gap: 24px`

### Breakpoints
| Name | Width |
|---|---|
| mobile | < 640px |
| tablet | 640px – 1024px |
| desktop | > 1024px |

---

## 4. Sections (top → bottom)

### 4.1 Top Navigation Bar
- **Height**: 40px top bar (dark) + 60px logo bar + 44px category nav
- **Top bar bg**: `#3D3D3D`, white text links, font-size 12px
- **Logo bar**: white bg, logo centered, search bar centered below logo, icons (search, user, cart) top-right
- **Category nav**: light gray bg `#F5F5F5`, horizontal scrollable links, font-size 13px, `color-text`
- **Border bottom**: 1px `color-nav-border`

---

### 4.2 Hero Section
- **Background**: `color-peach` `#FDE8D5`, soft warm gradient bottom-to-pink
- **Layout**: centered column, full-width

**Elements (layered):**
1. **"SEASON2" pill badge** — purple bg `#9E7EC8`, white text, `border-radius: 999px`, px-16 py-4, font-size 13px bold — positioned center-top
2. **"1300k" text** — large bold black, font-size 36px
3. **"다꾸페 OPEN" display text** — font-size 56–64px, font-weight 900, black, centered
4. **Character illustrations** — absolute-positioned kawaii animals across bottom of section:
   - Brown teddy bear (left)
   - Gray cat with flower crown (center-left)
   - Blue bear in overalls (center)
   - Cow character (center-right)
   - Yellow rubber duck (right edge)
   - Various small floating items (smiley, squiggle lines, tiny stars)
5. **Body text** — 3 lines Korean, font-size 14px, `color-text`, centered, below characters
6. **Floating deco**: squiggly lines `#9E7EC8` and yellow, small star icons, cloud puffs

**Character layout hint:**
```
[bear]  [cat♛]  [blue-bear]  [cow]  [duck]
     scattered with ±20px y-offset each
```

---

### 4.3 Benefits Section (Pink)
- **Background**: `color-pink` `#F5799A`
- **Top edge**: wavy SVG divider from peach (see §6 Dividers)
- **Heading**: `✦ 1300K만의 다꾸페 즐기는 법 ✦` — white, 32px, weight 800, centered

**3 Cloud Cards** — horizontal flex, justify-center, gap 24px:

```
┌──────────┐  ┌──────────┐  ┌──────────┐
│  Cloud   │  │  Cloud   │  │  Cloud   │
│  하나    │  │  둘      │  │  셋      │
│          │  │          │  │          │
│ 10% 쿠폰 │  │ 무료배송 │  │ 단독상품 │
└──────────┘  └──────────┘  └──────────┘
```

**Cloud Card Shape:**
- White/cream bg `#FFFDF5`
- `border-radius`: use SVG clip-path or CSS to create fluffy cloud bumps at top
- Min-width: 180px, padding: 24px 20px
- Label pill top (numbered): `하나` `둘` `셋` — colored pill, font-size 12px bold
- Icon: small emoji/illustration
- Body text: 14px, `color-text`, centered

**Floating characters**: small illustrated characters (smiley face, bear) float between/around cards using `position: absolute`.

---

### 4.4 Purple Sale Section
- **Background**: `color-purple` `#9E7EC8`
- **Top edge**: wavy SVG divider from pink (inverted wave)
- **Heading**: `✦ 단 7일간 ✦` — white, 36px, weight 800, centered
- **Subtext**: white, 14px, weight 400, centered, 2 lines

**Product Image Grid** — 2×2, gap 8px, max-width 700px centered:
```
┌─────────────┬──────────┐
│ DANCE DANCE │  [cat]   │
│    DAY      │          │
│  (blue bg)  │ (beige)  │
├─────────────┴──────────┤  ← merged bottom right
│   [heart patches]  [bear pattern] │
└───────────────────────┘
```
- Each image: `border-radius: 12px`, `overflow: hidden`
- Aspect ratio: approximately square / 4:3
- Images have illustrated artwork content (no product shots in this grid)

**Floating deco**: white cloud puffs (bottom-left corner), yellow rubber duck characters (right side), star sparkles.

---

### 4.5 Teal Contest Section
- **Background**: `color-teal` `#5BBFBF`
- **Top edge**: wavy SVG divider from purple (white wave)
- **Heading**: `✦ 나만의 최애 작가님을 소개해 주세요!! ✦` — white, 28px, weight 800, centered
- **Subtext**: white, 14px, centered — prize description

**2 Prize Cards** — flex row, justify-center, gap 24px:

```
┌──────────────────┐  ┌──────────────────┐
│  [product photo] │  │  [product photo] │
│                  │  │                  │
│  "7321 다이어리" │  │  "아젠다 다이어리"│
│  ┌────────────┐  │  │  ┌────────────┐  │
│  │20명 당첨!  │  │  │  │20명 당첨!  │  │
│  └────────────┘  │  │  └────────────┘  │
│  1300k 단독 ⬛   │  │  1300k 단독 ⬛   │
└──────────────────┘  └──────────────────┘
```

**Prize Card Styles:**
- Background: white `#FFFFFF`
- `border-radius: 20px`
- `box-shadow: 0 4px 20px rgba(0,0,0,0.12)`
- Width: ~260px, padding: 20px
- **"20명" badge**: circular, `color-purple` bg, white text, font-size 13px bold — positioned top-left absolute
- **"1300k 단독" badge**: orange `color-orange` bg, white text, font-size 11px bold, `border-radius: 4px`
- Product name: 16px, weight 700, dark
- Date rows (참여기간 / 당첨자 발표): small label + date, 12px

**Floating deco**: yellow 4-point stars, mushroom character illustration, bear characters.

---

### 4.6 Comment Section
- **Background**: white `#FFFFFF`
- **"COMMENT" badge**: outlined pill, `border: 1.5px solid #333`, font-size 12px bold, inline-block
- **Textarea**: full-width, border `1px solid #E0E0E0`, `border-radius: 8px`, min-height 120px, font-size 14px, padding 12px
- **Submit dropdown button**: right-aligned, `border: 1px solid #CCCCCC`, `border-radius: 6px`, px-16 py-8, font-size 13px

---

### 4.7 Product Grid Section (단독)
- **Header bar**: `#EEEEEE` bg, `#333333` text, "1300k 단독" label, font-size 14px bold, padding 12px 24px
- **Grid**: 2 columns, gap 16px, padding 16px 24px
- **Product Card:**
  - Image top: `border-radius: 8px`, aspect-ratio 1:1, `object-fit: cover`
  - Title: 13px, weight 400, `color-text`, 2-line clamp
  - Price: 14px, weight 700, `color-text`
  - Original price (strikethrough): 12px, `color-text-light`, `text-decoration: line-through`

---

## 5. Components

### 5.1 Section Divider (Wavy)
Smooth organic wave separating colored sections. Use SVG or CSS clip-path.

```svg
<!-- Example wavy bottom edge -->
<svg viewBox="0 0 1200 80" preserveAspectRatio="none">
  <path d="M0,40 C200,80 400,0 600,40 C800,80 1000,0 1200,40 L1200,80 L0,80 Z"
        fill="#next-section-color"/>
</svg>
```
- Height: ~60–80px
- Placed at **bottom** of each section, colored to match **next** section
- Slight S-curve (2 arcs across full width)

### 5.2 Cloud Shape Card
```css
.cloud-card {
  position: relative;
  background: #FFFDF5;
  border-radius: 50px;
  padding: 28px 20px 24px;
  /* Additional bumps via pseudo-elements or SVG clip */
}
.cloud-card::before,
.cloud-card::after {
  content: '';
  position: absolute;
  background: #FFFDF5;
  border-radius: 50%;
  top: -20px;
}
.cloud-card::before { width: 60px; height: 60px; left: 20%; }
.cloud-card::after  { width: 44px; height: 44px; right: 25%; }
```

### 5.3 Exclusive Badge ("단독")
```css
.badge-exclusive {
  background: #F5956A;
  color: white;
  font-size: 11px;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 4px;
  letter-spacing: 0.5px;
}
```

### 5.4 Winner Count Badge
```css
.badge-winner {
  background: #9E7EC8;
  color: white;
  font-size: 12px;
  font-weight: 700;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
}
```

### 5.5 Section Number Pill (하나/둘/셋)
```css
.step-pill {
  background: #F5799A;    /* or purple variant */
  color: white;
  font-size: 12px;
  font-weight: 700;
  padding: 4px 14px;
  border-radius: 999px;
  display: inline-block;
  margin-bottom: 10px;
}
```

### 5.6 Prize Card
```css
.prize-card {
  background: #FFFFFF;
  border-radius: 20px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.12);
  padding: 20px;
  width: 260px;
  position: relative;
  text-align: center;
}
```

---

## 6. Illustration & Decoration System

### Floating Characters
Absolute-positioned PNG/SVG illustrations, lightly animated:
- **Brown teddy bear** — hero left
- **Gray cat** (flower crown) — hero center-left
- **Blue bear** (overalls) — hero center
- **Cow character** — hero center-right
- **Yellow rubber duck** — hero right, purple section right
- **Cloud puffs** (white fluffy) — purple section corners
- **Mushroom** (small) — teal section
- **Small bear** (teal section floating) — teal section

### Floating Decorations
- **Stars**: `✦` `✶` `★` in yellow `#FFD04F`, various sizes 12–24px, rotated ±15°
- **Squiggly lines**: SVG, `color-purple-light` and yellow
- **Small circles**: pastel colors, 8–16px diameter
- **Sparkle icon**: 4-point star SVG

### Animation
```css
@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50%       { transform: translateY(-8px); }
}

@keyframes twinkle {
  0%, 100% { opacity: 1; transform: scale(1) rotate(0deg); }
  50%       { opacity: 0.6; transform: scale(0.85) rotate(15deg); }
}

.character-float { animation: float 3s ease-in-out infinite; }
.star-twinkle    { animation: twinkle 2s ease-in-out infinite; }
```
Stagger characters with `animation-delay: 0s, 0.4s, 0.8s, 1.2s, ...`

---

## 7. Motion & Interactions

### Scroll Entrance
```css
/* Each section fades + slides up on entering viewport */
.section-animate {
  opacity: 0;
  transform: translateY(32px);
  transition: opacity 0.6s ease, transform 0.6s ease;
}
.section-animate.visible {
  opacity: 1;
  transform: translateY(0);
}
```
Use `IntersectionObserver` with `threshold: 0.15`.

### Product Card Hover
```css
.product-card {
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.product-card:hover {
  transform: translateY(-4px) scale(1.01);
  box-shadow: 0 8px 24px rgba(0,0,0,0.14);
}
```

### Prize Card Hover
```css
.prize-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 12px 32px rgba(0,0,0,0.18);
  transition: all 0.25s ease;
}
```

### Cloud Card Hover
```css
.cloud-card:hover {
  transform: scale(1.03);
  transition: transform 0.2s ease;
}
```

---

## 8. Spacing Tokens

| Token | Value |
|---|---|
| `space-xs` | 4px |
| `space-sm` | 8px |
| `space-md` | 16px |
| `space-lg` | 24px |
| `space-xl` | 40px |
| `space-2xl` | 60px |
| `space-3xl` | 80px |
| `radius-sm` | 8px |
| `radius-md` | 16px |
| `radius-lg` | 20px |
| `radius-xl` | 50px |
| `radius-pill` | 999px |

---

## 9. Page Structure (HTML Outline)

```
<nav>          — top bar + logo + category links
<section#hero>       — peach, characters, headline
<section#benefits>   — pink, cloud cards
<section#sale>       — purple, 7-day product grid
<section#contest>    — teal, prize cards
<section#comment>    — white, comment form
<section#products>   — white, 2-col product grid
<footer>
```

---

## 10. Tailwind CSS Color Config

```js
// tailwind.config.js  extend.colors
{
  peach:   '#FDE8D5',
  pink: {
    DEFAULT: '#F5799A',
    dark:    '#E8607F',
  },
  purple: {
    DEFAULT: '#9E7EC8',
    light:   '#C4A8E8',
  },
  teal: {
    DEFAULT: '#5BBFBF',
    dark:    '#48AAAA',
  },
  yellow:  '#FFD04F',
  orange:  '#F5956A',
  charcoal:'#3D3D3D',
}
```

---

## 11. Key UX Patterns

1. **Wavy section dividers** — eliminate hard edges, create organic flow between sections
2. **Floating characters** — give page life, reinforce kawaii brand identity
3. **Cloud-shaped cards** — reinforce soft aesthetic, avoid standard rectangle cards
4. **Winner count badges** — circular purple, creates urgency + social proof
5. **"단독" orange stamps** — exclusivity signal, draws eye to premium items
6. **Star decorators in headings** — consistent ✦ pattern makes headings feel festive
7. **Full-width colored sections** — each section has its own world, creates scroll journey
8. **2-column product grid** — mobile-first, adequate image size on small screens
