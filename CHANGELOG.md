# Changelog

All notable product-definition changes for this project are recorded here.

## v0.3.0

### Added
- Product branding: "Elebechi"
- Hero line:
  "Not everyone gets your idea — Elebechi helps you say it better."
- Logo integration across input and result views
- Favicon and app icons support (icon.svg, icon-192.png, icon-512.png)
- Footer credit:
  "Made by Rui — fueled by matcha 🍵 & city pop 🌃"

### Improved
- Input clarity:
  - Added helper text ("Describe your idea below:")
  - Updated CTA to "Generate Elevator Pitch"
- Result feedback:
  - Added generation time indicator ("Generated in X seconds")
- Overall UI polish for better product identity and shareability

### Notes
- Focused on transitioning from a functional demo to a shareable product
- No changes to core API logic or generation behavior
- Dev note: A hydration warning appeared in Chrome due to browser extension-injected attributes on <body>. Not treated as an app bug.

---

## v0.2.1

- Replaced all 3 input fields from single-line inputs to compact textareas
- Introduced explicit UI modes:
  - Input Mode
  - Loading State
  - Result Mode
- Updated Result Mode to be the primary consumption state
- Added result actions:
  - Regenerate
  - Edit Idea
  - Start Over
  - Copy (per pitch)
- Strengthened output hierarchy:
  - Idea Summary becomes lighter supporting content
  - Professional and Casual pitches become primary content
- Added loading spinner requirement during generation
- Improved copy feedback (button shows "Copied")
- Adjusted button layout in Result Mode
- Added confirmation for Start Over action

---

## v0.2.0

- Updated wording from “1-minute pitch” to “short spoken elevator pitch”
- Updated pitch structure to idea-focused format
- Clarified summary behavior
- Added validation, loading, and error states
- Added UI constraints
- Added generation intent

---

## v0.1

- First draft of the product definition