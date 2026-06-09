# TypeWriter - G3 Typing Tutor

## Concept & Vision

A playful, encouraging typing tutor designed for Grade 3 students. The app feels like a friendly video game — colorful, immediate, and rewarding. Every correct keystroke produces satisfying feedback, and progress is celebrated with cheerful animations. The interface is simple enough that a third-grader can navigate it independently, but smart enough to adapt to their skill level.

## Design Language

**Aesthetic Direction:** Soft, rounded, and friendly — like a modern educational app. Think Duolingo meets a cozy picture book.

**Color Palette:**
- Primary: `#6366F1` (Indigo — main actions, highlights)
- Secondary: `#22D3EE` (Cyan — accents, progress)
- Success: `#4ADE80` (Green — correct answers)
- Error: `#F87171` (Soft red — mistakes)
- Background: `#F8FAFC` (Off-white)
- Surface: `#FFFFFF` (White cards)
- Text Primary: `#1E293B` (Dark slate)
- Text Secondary: `#64748B` (Medium slate)
- Key Default: `#E2E8F0` (Light gray)
- Key Highlight: `#C7D2FE` (Light indigo)

**Typography:**
- Headings: `Nunito` (rounded, friendly sans-serif)
- Body/Keys: `Space Grotesk` (geometric, readable)
- Fallback: system-ui, sans-serif

**Spatial System:**
- Base unit: 8px
- Border radius: 12px (cards), 8px (keys), 9999px (buttons)
- Shadows: soft, layered (`0 4px 6px -1px rgba(0,0,0,0.1)`)

**Motion Philosophy:**
- Key presses: immediate scale feedback (0.95 → 1.0, 100ms)
- Correct answer: quick green pulse + subtle bounce
- Wrong answer: gentle shake + red flash
- Level complete: confetti burst + star rating
- Transitions: 200ms ease-out for UI state changes

## Layout & Structure

**Single Page Application with 5 views:**

1. **Home/Landing** — Welcome message, current level indicator, big "Start Practice" button
2. **Step Selection** — Grid of steps (0-4), locked steps shown grayed out with lock icon
3. **Practice/Game** — The main typing interface with:
   - Top: Timer (60s countdown), current step indicator, WPM counter
   - Center: Target text to type (large, clear letters)
   - Below target: Visual keyboard showing all keys
   - Bottom: Progress bar for current exercise
4. **Results Modal** — Appears after 60s timer ends
   - Stars earned (1-3 based on performance)
   - WPM score
   - Accuracy percentage
   - "Try Again" and "Continue" buttons
5. **Progress Page** — Historical stats, step unlock status, practice streak

**Responsive Strategy:**
- Desktop-first (typing requires physical keyboard)
- Minimum width: 768px
- Centered layout, max-width 900px

## Features & Interactions

### Step System

| Step | Name | Content | Unlock Criteria |
|------|------|---------|-----------------|
| 0 | Posture | Instructional only, no typing test | Always unlocked |
| 1 | Home Row | ASDF JKL; — single keys, pairs, short sequences | Always available to start |
| 2 | Top Row | QWERTYUIOP + home row combinations | Step 1: ≥20 WPM AND ≥90% accuracy |
| 3 | Bottom Row | ZXCVBNM + all rows combined | Step 2: ≥25 WPM AND ≥90% accuracy |
| 4 | Real Words | Common 3-4 letter words | Step 3: ≥30 WPM AND ≥92% accuracy |

### Core Game Loop

1. User selects a step from the menu
2. System generates appropriate exercises (letters/words for that step)
3. 60-second countdown begins immediately
4. Target character(s) displayed prominently
5. User types — each keystroke is evaluated:
   - Correct: key flashes green, advance to next char, +1 score
   - Incorrect: key flashes red, shake animation, error counted, must retype
6. Timer hits 0 → game ends
7. Results calculated and displayed
8. Results saved to localStorage
9. If unlock criteria met, next step becomes available

### Visual Keyboard

- Full QWERTY layout displayed at all times
- Keys show physical keyboard layout (not ABC顺序)
- Home row keys (F and J) have subtle bump indicators
- Pressed key highlights immediately on keydown
- Correct key flashes green, wrong key flashes red
- Keys return to default state after 200ms

### Scoring & Progress

**Per-game stats:**
- Gross WPM: (total characters typed / 5) / minutes elapsed
- Accuracy: (correct keystrokes / total keystrokes) × 100
- Characters typed, errors made

**Unlock thresholds (must meet BOTH WPM and accuracy):**
- Step 1 → Step 2: 20 WPM, 90% accuracy
- Step 2 → Step 3: 25 WPM, 90% accuracy
- Step 3 → Step 4: 30 WPM, 92% accuracy

**Star rating per game:**
- 1 star: Met unlock threshold for current step
- 2 stars: 1.25× threshold WPM OR 95%+ accuracy
- 3 stars: 1.5× threshold WPM AND 97%+ accuracy

### Data Persistence

Stored in localStorage as JSON:
```json
{
  "userProgress": {
    "unlockedSteps": [0, 1],
    "completedSteps": [],
    "bestScores": {
      "1": { "wpm": 25, "accuracy": 94 },
      "2": { "wpm": 0, "accuracy": 0 }
    },
    "history": [
      { "step": 1, "wpm": 25, "accuracy": 94, "date": "2024-01-15T10:30:00Z" }
    ]
  }
}
```

### Edge Cases

- **No prior data:** Start with Steps 0 and 1 unlocked, empty history
- **All steps completed:** Show "Master Typist" celebration, allow free practice
- **Browser closed mid-game:** No partial results saved
- **Keyboard focus lost:** Pause timer, show "Click to focus" overlay
- **Mobile/tablet:** Show friendly message that physical keyboard is required

## Component Inventory

### `<App />`
- Root component, manages routing via React state
- Loads/saves progress from localStorage
- Provides game state context to children

### `<HomeScreen />`
- Welcome message with student's current level
- "Start Practice" CTA button
- Quick stats summary (games played, best WPM)

### `<StepSelect />`
- Grid of 5 step cards
- Each card shows: step number, name, lock/unlock status, best score
- Locked steps have grayscale + lock icon overlay
- Hover: subtle lift shadow

### `<Keyboard />`
- Renders all 26 letters + spacebar in QWERTY layout
- Props: `highlightedKey`, `correctKey`, `wrongKey`
- Uses CSS Grid: 3 rows (top, home, bottom) + spacebar row

### `<Key />`
- Single key visual
- States: default, highlighted (currently pressed), correct (flash green), wrong (flash red)
- Shows finger assignment hint on hover (optional tooltip)
- F and J keys have bump marker

### `<GameArea />`
- Timer display (circular progress or digital countdown)
- Target text display (large, letter-spaced characters)
- Current position indicator (underline/cursor)
- WPM live counter
- Progress bar for current exercise set

### `<ResultsModal />`
- Star rating with animation
- WPM, Accuracy, Characters, Errors stats
- Comparison to best score
- "Try Again" and "Continue" buttons
- Auto-unlock celebration if threshold met

### `<PostureGuide />` (Step 0)
- Illustrated guide to sitting posture
- Animated finger placement diagram
- "I'm Ready!" button to proceed to Step 1

## Technical Approach

**Framework:** React 18 with Vite

**State Management:** React Context + useReducer for game state

**Styling:** CSS Modules or vanilla CSS with CSS custom properties

**Key Libraries:**
- None required — vanilla React is sufficient
- Optional: `framer-motion` for animations (or stick to CSS transitions)

**File Structure:**
```
/src
  /components
    HomeScreen.jsx
    StepSelect.jsx
    Keyboard.jsx
    Key.jsx
    GameArea.jsx
    ResultsModal.jsx
    PostureGuide.jsx
  /context
    GameContext.jsx
  /hooks
    useTypingGame.js
    useLocalStorage.js
  /utils
    generateExercise.js
    calculateScore.js
  /data
    words.js (word lists for step 4)
  App.jsx
  App.css
  index.jsx
  index.css
```

**Exercise Generation:**
- Step 1: Random selection from home row keys, weighted toward pairs after first 10 seconds
- Step 2: Mix of top row + home row, building to 3-letter combos
- Step 3: All rows, 3-5 character sequences
- Step 4: Word list from predefined common words

**Performance Considerations:**
- Memoize keyboard component to prevent unnecessary re-renders
- Use CSS transforms for animations (GPU accelerated)
- Debounce localStorage writes (save on game end, not every keystroke)
