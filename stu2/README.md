# Accessible ATM Prototype (stu2)

This project demonstrates an accessible ATM interface optimized for visually impaired users.\n\n**Distinctive features:** green theme with light background and default Spanish voice. It includes:

- **Full screen reader support:** semantic HTML, ARIA roles/labels, ria-live announcements.
- **Voice guidance:** integrated via the Web Speech API, with multi-lingual support and language selection.
- **Keyboard navigation:** tab-order, focus styles, and single-key shortcuts on the menu.
- **High-contrast and text size settings:** toggles available in the header.
- **Core ATM functions:** secure PIN entry, balance inquiry, withdrawal, deposit, and transaction history.
- **Responsive design:** works on desktop and touch-enabled devices.

## Getting started

`ash
cd stu2
npm install
npm run dev
`

Navigate to http://localhost:5173 (or the port shown by Vite). Use the hard-coded PIN 1234 to log in.

## Accessibility choices

1. **ARIA and semantics** – every form control has an ria-label, headings are linked, live regions announce dynamic feedback, and layout elements use appropriate roles.
2. **Text-to-speech** – the SpeechContext wraps a simple speak() helper; components call say() on mount and on key actions.
3. **Keyboard support** – all interactive elements are focusable with clear visible outlines; menu accepts numeric key presses (1-5) to speed navigation.
4. **Themes and sizing** – CSS custom properties drive theming; the App component toggles data-contrast and data-textsize attributes on the root.
5. **Language selection** – changing the language dropdown updates the TTS voice via Web Speech API.

## Demo flow

1. Start application and focus lands on the PIN entry field.
2. Enter 1234 (digits are masked) and submit. Voice says  PIN accepted welcome..
3. At the menu, press 2 or use the button for withdrawal. Enter amount, submit, voice guides each step.

The live demo can be followed both visually and via audio output; errors (e.g. wrong PIN) are spoken.

## Notes

- The logic is simplified for demonstration (mock account data, no backend).  
- Braille and haptic support are left to underlying OS/device APIs; ARIA exposes semantic roles to assistive technologies.

Feel free to explore src/components to review implementation details.
