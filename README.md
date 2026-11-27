# Pohybová Pohoda

Build a modern, mobile-first static web application for physiotherapy exercise routines. The app acts as a guide for people with sedentary jobs to relieve neck and back pain. The app language is Czech.

### Core Architecture & UX Flow
1. **Landing View:** Display 3 main distinct cards for the routines: "Kancelářská sestava", "5 minutovka", and "15 minutovka". Use engaging, modern typography and distinct icons for each.
2. **Routine View:** When a user clicks a routine, open a dedicated view (or a smooth transition).
   - At the top, allow switching between "Varianta 1" and "Varianta 2" (use a Segmented Control or Tabs).
   - **Default State:** Show the "Summary" (Stručná verze) content list. This should be a clean checklist or numbered list.
   - **Detail Toggle:** Provide a clear "Zobrazit detaily" (Show Details) button/toggle. When active, expand the content to show the "Detailní popis" for each exercise with full instructions.
   - Make sure the UI is optimized for mobile scrolling.

### Design Requirements
- **Style:** Clean, minimalist, "medical/health tech" aesthetic (whites, soft greys, calming accent colors like sage green or soft blue).
- **Mobile First:** Ensure buttons are thumb-friendly, text is legible on small screens, and padding is sufficient.
- **Icons:** Use Lucide-react icons.
  - Office routine: `Briefcase` or `Armchair`
  - 5 min: `Zap` or `Timer`
  - 15 min: `Activity` or `Dumbbell`
- **Typography:** Sans-serif, high readability (e.g., Inter or SF Pro).

### Footer
Add a collapsible footer (Accordion style) at the very bottom labeled "O aplikaci / Autor".
- Content inside:
  - "Autor: romanzdk@gmail.com"
  - "Tato aplikace obsahuje cviky specificky zaměřené na sedavé zaměstnání a úlevu krční a bederní páteře."
  - "Zdroje a metodika: Cviky byly sestaveny za pomoci ChatGPT a Gemini."

### Content Data
Attaching actual content texts.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://zada.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/21105883-f3bd-4a85-8714-f03d04f473f4).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
