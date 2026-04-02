# (Latest) PRODUCT.md v0.2 — Elevator Pitch Generator 

## 1. Overview
A minimal web tool that transforms a raw idea into a clear, structured, listener-friendly short spoken elevator pitch.

## 2. Target User
Early-stage idea holders (0→1), who have a rough idea but haven’t clearly articulated it yet.

## 3. Use Case
User is about to explain their idea to someone (friend, collaborator, investor) and realizes they don’t know how to structure it clearly.

## 4. Problem
Users struggle to:
- organize their idea into a clear structure
- prioritize what to say
- communicate concisely and effectively

## 5. User Need
Transform a raw idea into a clear, structured, listener-friendly short spoken elevator pitch.

## 6. MVP Scope
Single-page app with one core action:
- Input idea → Generate output

Output includes:
- Idea Summary (structured)
- Elevator Pitch (Professional + Casual)

## 7. Input Design
Fields:
1. What are you building?  (e.g. An AI tool that helps students prepare for interviews)
2. Who is it for?  (e.g. College students applying for internships)
3. What problem do they have?  (e.g. They don’t know how to structure their answers)

Notes for implementation:
- All fields are text inputs
- Use placeholder examples for guidance
- For this MVP, No presets, no autofill

## 8. Output Design
### Idea Summary
Keep each line 1 short phrase, stay close to the user input while improving clarity and conciseness
- What: ...
- Who: ...
- Problem: ...

### Elevator Pitch
Two versions:
- Professional
- Casual

Requirements:
- 60–90 words each
- Natural spoken tone, should sound natural when spoken aloud
- Clear and concise
- No buzzwords or repetition

Structure (implicit):
- What you’re building
- Who it helps
- What problem it solves

## 9. UX Flow
1. User fills 3 input fields
2. Click “Generate”
3. System returns:
   a) Idea Summary  
   b) Elevator Pitch (Professional + Casual)

Display order:
Idea Summary → Pitch

## 10. Out of Scope
- No login / accounts
- No history / persistence
- No editing / iteration
- No tips or guidance content
- No keyboard shortcuts (e.g. Tab autofill)
- No streaming responses

## 11. System Behavior
- All 3 input fields are required
- Show loading state during generation
- Show simple error message if generation fails

## 12. UI Constraints
- Use Tailwind for styling. Minimal UI only.
- No extra sections, no marketing copy
- No feature expansion beyond defined scope

## 13. Generation Intent
- The system should transform user input into a clear, structured, and natural-sounding pitch.
- It should prioritize clarity, simplicity, and speakability over creativity or verbosity.