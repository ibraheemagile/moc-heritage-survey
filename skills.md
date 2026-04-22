# Saudi Government Website — Design Theme Guide
**المملكة العربية السعودية | Kingdom of Saudi Arabia**

---

## 1. Overview

This document defines the visual design system and theme guidelines for a Saudi Arabian government website. The design reflects national identity, cultural values, and the modern digital vision outlined in **Vision 2030** — combining heritage with innovation, trust, and accessibility.

---

## 2. Brand Identity

### Core Principles

- **Trustworthiness** — Clean, structured layouts that convey authority and reliability.
- **Cultural Identity** — Subtle use of Islamic geometric patterns, Arabic calligraphy accents, and national symbols.
- **Accessibility** — Full bilingual support (Arabic RTL + English LTR), high contrast, and WCAG 2.1 AA compliance.
- **Modernity** — Aligned with Vision 2030's digital transformation agenda.

### National Symbols

- The Saudi Green as the primary brand color.
- The palm tree and crossed swords emblem as visual motifs (used in headers and official seals).
- Arabic typography given equal prominence alongside Latin text.

---

## 3. Color Palette

### Primary Colors

| Name              | Hex       | Usage                                      |
|-------------------|-----------|--------------------------------------------|
| Saudi Green       | `#006C35` | Primary buttons, headers, key UI elements  |
| Dark Green        | `#004D26` | Navigation bar, footer backgrounds         |
| Gold Accent       | `#C9A84C` | Decorative borders, highlights, icons      |

### Secondary Colors

| Name              | Hex       | Usage                                      |
|-------------------|-----------|--------------------------------------------|
| Light Green       | `#E8F5EE` | Section backgrounds, card tints            |
| Warm White        | `#FAFAF8` | Page background                            |
| Charcoal          | `#1A1A2E` | Body text                                  |
| Mid Gray          | `#6B7280` | Captions, secondary text                   |
| Border Gray       | `#E5E7EB` | Dividers, card borders                     |

### Status / Feedback Colors

| Name    | Hex       | Usage              |
|---------|-----------|--------------------|
| Success | `#16A34A` | Confirmations      |
| Warning | `#D97706` | Alerts             |
| Error   | `#DC2626` | Errors, warnings   |
| Info    | `#2563EB` | Informational tips |

---

## 4. Typography

### Arabic Typefaces

| Role          | Font Family         | Weight       |
|---------------|---------------------|--------------|
| Headings      | Noto Naskh Arabic   | 700 (Bold)   |
| Body          | Noto Naskh Arabic   | 400 (Regular)|
| UI Labels     | Tajawal             | 500 (Medium) |

### Latin Typefaces

| Role          | Font Family         | Weight       |
|---------------|---------------------|--------------|
| Headings      | Inter               | 700 (Bold)   |
| Body          | Inter               | 400 (Regular)|
| Captions      | Inter               | 300 (Light)  |

### Type Scale

| Level       | Size (desktop) | Size (mobile) | Line Height |
|-------------|----------------|---------------|-------------|
| H1          | 40px           | 28px          | 1.2         |
| H2          | 32px           | 24px          | 1.25        |
| H3          | 24px           | 20px          | 1.3         |
| Body        | 16px           | 15px          | 1.6         |
| Caption     | 13px           | 12px          | 1.5         |

### Directionality

- Default layout direction: **RTL (Arabic)**.
- Provide a language toggle in the header to switch between Arabic (RTL) and English (LTR).
- All spacing, alignment, and icon directions must mirror correctly between modes.

---

## 5. Layout & Grid

### Grid System

- **Desktop:** 12-column grid, 1280px max-width container, 24px gutters.
- **Tablet:** 8-column grid, 768px breakpoint, 16px gutters.
- **Mobile:** 4-column grid, 375px base, 12px gutters.

### Spacing Scale (8pt base)

| Token   | Value  |
|---------|--------|
| xs      | 4px    |
| sm      | 8px    |
| md      | 16px   |
| lg      | 24px   |
| xl      | 32px   |
| 2xl     | 48px   |
| 3xl     | 64px   |
| 4xl     | 96px   |

---

## 6. Header

### Structure

```
┌──────────────────────────────────────────────────────────────────┐
│  [National Emblem]   Ministry Name (AR)   Ministry Name (EN)     │
│                              [Search]  [Language Toggle]  [Login] │
├──────────────────────────────────────────────────────────────────┤
│  Home | About | Services | News | Media | Contact               │
└──────────────────────────────────────────────────────────────────┘
```

### Specifications

- **Top bar:** Dark Green (`#004D26`), height 48px. Contains emblem, ministry name, search, language toggle (AR | EN), and login link.
- **Navigation bar:** Saudi Green (`#006C35`), height 56px. Primary navigation links in white. Active state uses Gold underline (`#C9A84C`).
- **Sticky behavior:** Header sticks on scroll; top bar collapses on mobile.
- **Mobile:** Hamburger menu (☰) reveals a full-width slide-in drawer.

---

## 7. Footer

### Structure

```
┌──────────────────────────────────────────────────────────────────┐
│  [Emblem]  Ministry Name               Quick Links               │
│            Vision 2030 Logo            Contact Info              │
│            Social Media Icons          E-services Links          │
├──────────────────────────────────────────────────────────────────┤
│  © 2026 Government of Saudi Arabia  |  Privacy  |  Disclaimer   │
└──────────────────────────────────────────────────────────────────┘
```

- Background: Dark Green (`#004D26`), white text.
- Four-column layout on desktop, stacked on mobile.
- Must include Vision 2030 branding badge.
- Social media icons: X (Twitter), YouTube, Instagram, Snapchat — in gold on hover.

---

## 8. UI Components

### 8.1 Buttons

| Variant     | Background    | Text    | Border        | Hover              |
|-------------|---------------|---------|---------------|--------------------|
| Primary     | `#006C35`     | White   | None          | `#004D26`          |
| Secondary   | Transparent   | `#006C35` | `#006C35`   | Light Green fill   |
| Gold Accent | `#C9A84C`     | Dark    | None          | `#A8872F`          |
| Danger      | `#DC2626`     | White   | None          | `#B91C1C`          |

- Border radius: 6px
- Padding: 10px 24px (default), 8px 18px (small)
- Min width: 120px

### 8.2 Cards

- Background: White
- Border: 1px solid `#E5E7EB`
- Border radius: 10px
- Box shadow: `0 2px 8px rgba(0,0,0,0.06)`
- Padding: 24px
- On hover: shadow deepens, subtle lift (`translateY(-2px)`)

### 8.3 Forms & Inputs

- Input height: 44px
- Border: 1px solid `#D1D5DB`
- Border radius: 6px
- Focus border: `#006C35` with green glow ring
- Required fields marked with `*` in red
- Inline error messages below the field in red (`#DC2626`)
- Labels in Charcoal above each field

### 8.4 Navigation Breadcrumb

```
Home > Services > Citizen Services > Birth Certificate
```
- Separator: `/` in Mid Gray
- Last item: Charcoal, non-clickable
- Previous items: Saudi Green, underlined on hover

### 8.5 Search Bar

- Prominent placement in the header and a hero search bar on the homepage.
- Placeholder in Arabic: `ابحث هنا...` / English: `Search here...`
- Autocomplete dropdown with category tags (Services, News, Documents).

### 8.6 Alerts & Notifications

- Full-width banner for urgent announcements below the header.
- Gold background with dark text for general notices.
- Red background for emergency/critical alerts.
- Dismissible via an × icon.

---

## 9. Page Templates

### 9.1 Homepage

1. **Hero Section** — Full-width banner with ministry tagline, a search bar, and a featured call-to-action button. Background uses a subtle Saudi geometric pattern overlay on Saudi Green.
2. **Quick Services Grid** — 6–8 icon cards linking to top e-services (e.g., Apply, Track, Renew, Request).
3. **Latest News** — Horizontal card row with thumbnail, date, and headline.
4. **Statistics Strip** — Key ministry statistics displayed in Gold accent on Dark Green background.
5. **Vision 2030 Banner** — Dedicated section aligning ministry goals with national vision.
6. **Media Gallery** — Photo/video thumbnails in a responsive grid.
7. **Footer**

### 9.2 Services Directory

- Filterable grid of service cards.
- Filters by category, target audience (Citizen, Resident, Business, Visitor).
- Each card shows: icon, service name, short description, and "Apply" button.

### 9.3 News & Media

- Listing page with featured article at the top (large card), followed by a 3-column grid.
- Filter by: date range, category, keyword.
- Article detail page uses a two-column layout (content + sidebar with related articles).

### 9.4 Contact Us

- Ministry address, phone, and email prominently displayed.
- Embedded Google Map or government mapping service.
- Contact form with fields: Name, Email, Subject (dropdown), Message.
- Estimated response time disclosed (e.g., "Within 3 business days").

---

## 10. Iconography

- **Style:** Outlined icons, 24×24px default, 2px stroke.
- **Library:** Consistent government icon set; supplement with Heroicons or Phosphor Icons.
- **Color:** Saudi Green for functional icons; Gold for decorative/highlight icons.
- **Meaning:** Each icon must be paired with a text label for accessibility.

---

## 11. Imagery Guidelines

- Use authentic, high-quality photography depicting Saudi landscapes, Vision 2030 projects, and diverse citizens being served.
- Avoid stock-photo clichés; prefer imagery that reflects local culture and identity.
- All images must have descriptive `alt` text in both Arabic and English.
- Sensitive imagery (e.g., government officials) must be used only with official approval.

---

## 12. Islamic Geometric Patterns

- Use as subtle background textures or decorative borders — never overwhelming content.
- Recommended placements: hero section overlay (5–10% opacity), section dividers, footer top border.
- Color: Saudi Green or Gold, always at low opacity on white backgrounds.
- Pattern types: Moroccan star, hexagonal lattice, muqarnas-inspired motifs.

---

## 13. Accessibility Standards

- **Contrast ratio:** Minimum 4.5:1 for normal text; 3:1 for large text (WCAG 2.1 AA).
- **Keyboard navigation:** All interactive elements reachable and operable via keyboard.
- **Screen reader support:** ARIA labels in Arabic and English on all interactive elements.
- **Focus indicators:** Visible green focus ring on all focusable elements.
- **Font sizing:** Minimum 14px body text; user must be able to scale up to 200% without loss of content.
- **RTL/LTR integrity:** No mirrored icons (e.g., play buttons) in Arabic mode unless semantically appropriate.

---

## 14. Motion & Animation

- Prefer subtle, purposeful animations only.
- Page transitions: 200ms fade.
- Card hover lift: `transition: transform 200ms ease, box-shadow 200ms ease`.
- Loading skeletons instead of spinners for content-heavy pages.
- Respect `prefers-reduced-motion` — disable all non-essential animations for affected users.

---

## 15. Responsive Breakpoints

| Breakpoint | Width        | Notes                            |
|------------|--------------|----------------------------------|
| Mobile     | < 640px      | Single column, collapsible nav   |
| Tablet     | 640–1024px   | Two-column layouts, partial nav  |
| Desktop    | 1024–1280px  | Full layout                      |
| Wide       | > 1280px     | Max-width container, centered    |

---

## 16. Technical Notes

- **Framework:** Compatible with React, Vue, or plain HTML/CSS.
- **CSS methodology:** BEM naming convention or CSS Modules.
- **RTL support:** Use CSS logical properties (`margin-inline-start`, `padding-inline-end`) throughout.
- **Fonts:** Load via Google Fonts or self-host for performance. Subset Arabic fonts to reduce file size.
- **Performance targets:** Lighthouse score ≥ 90 for Performance, Accessibility, and Best Practices.

---

*Document version: 1.0 | Prepared: April 2026 | For official use*