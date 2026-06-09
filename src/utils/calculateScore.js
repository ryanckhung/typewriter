export function calculateWPM(charsTyped, timeElapsedMs) {
  if (timeElapsedMs <= 0) return 0
  const minutes = timeElapsedMs / 60000
  const words = charsTyped / 5
  return Math.round(words / minutes)
}

export function calculateAccuracy(correct, total) {
  if (total === 0) return 100
  return Math.round((correct / total) * 100)
}

export function getStarRating(step, wpm, accuracy) {
  const thresholds = {
    1: { wpm: 20, accuracy: 90, mult: 1.25, multAcc: 95 },
    2: { wpm: 25, accuracy: 90, mult: 1.25, multAcc: 95 },
    3: { wpm: 30, accuracy: 92, mult: 1.25, multAcc: 95 },
    4: { wpm: 35, accuracy: 95, mult: 1.25, multAcc: 97 },
  }

  const t = thresholds[step]
  if (!t) return 1

  if (wpm >= t.wpm * 1.5 && accuracy >= 97) return 3
  if (wpm >= t.wpm * 1.25 || accuracy >= 95) return 2
  if (wpm >= t.wpm && accuracy >= t.accuracy) return 1
  return 0
}

export function canUnlockStep(currentStep, wpm, accuracy) {
  if (currentStep === 1) return wpm >= 20 && accuracy >= 90
  if (currentStep === 2) return wpm >= 25 && accuracy >= 90
  if (currentStep === 3) return wpm >= 30 && accuracy >= 92
  if (currentStep === 4) return wpm >= 35 && accuracy >= 95
  return false
}
