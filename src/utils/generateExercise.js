export const HOME_ROW = ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', ';']
export const TOP_ROW = ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p']
export const BOTTOM_ROW = ['z', 'x', 'c', 'v', 'b', 'n', 'm']

export const STEP_CONFIG = {
  1: {
    name: 'Home Row',
    description: 'Master the ASDF JKL; keys',
    unlockMessage: 'Complete Level 1 with 20+ WPM and 90%+ accuracy',
  },
  2: {
    name: 'Top Row',
    description: 'Reach up to QWERTYUIOP',
    unlockMessage: 'Complete Level 2 with 25+ WPM and 90%+ accuracy',
  },
  3: {
    name: 'Bottom Row',
    description: 'Reach down to ZXCVBNM',
    unlockMessage: 'Complete Level 3 with 30+ WPM and 92%+ accuracy',
  },
  4: {
    name: 'Real Words',
    description: 'Type common words',
    unlockMessage: 'Complete Level 4 with 35+ WPM and 95%+ accuracy',
  },
}

const COMMON_WORDS = [
  'the', 'and', 'for', 'are', 'but', 'not', 'you', 'all', 'can', 'had',
  'her', 'was', 'one', 'our', 'out', 'day', 'get', 'has', 'him', 'his',
  'how', 'its', 'let', 'may', 'new', 'now', 'old', 'see', 'way', 'who',
  'boy', 'did', 'own', 'say', 'she', 'too', 'use', 'cat', 'dog', 'mom',
  'dad', 'run', 'big', 'red', 'sun', 'top', 'pen', 'hat', 'map', 'cup',
  'bed', 'box', 'bus', 'car', 'dog', 'egg', 'fish', 'goat', 'home', 'jump',
  'king', 'lion', 'milk', 'nest', 'open', 'park', 'quit', 'rain', 'star', 'tree',
  'unicorn', 'vivid', 'water', 'yellow', 'zebra', 'apple', 'banana', 'cherry',
  'dance', 'eagle', 'flute', 'grape', 'horse', 'igloo', 'jelly', 'kite', 'lemon',
]

function shuffle(array) {
  const arr = [...array]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

function randomChoice(array) {
  return array[Math.floor(Math.random() * array.length)]
}

export function generateExercise(step, keepMax = false) {
  switch (step) {
    case 1: {
      const exercises = []
      // Stage 1: two-key pairs
      const pairs = shuffle([
        ['a', 's'], ['s', 'd'], ['d', 'f'], ['f', 'g'], ['g', 'h'],
        ['h', 'j'], ['j', 'k'], ['k', 'l'], ['l', ';'],
      ]).slice(0, 4)
      pairs.forEach(pair => exercises.push(pair))
      const crossPairs = shuffle([
        ['f', 'j'], ['d', 'k'], ['s', 'l'], ['a', ';'],
        ['g', 'h'], ['f', 'k'], ['d', 'j'], ['a', 'l'],
      ]).slice(0, 4)
      crossPairs.forEach(pair => exercises.push(pair))
      // Stage 2: three-letter words (home row only)
      const threeChar = [
        'ask', 'sad', 'dad', 'add', 'all', 'gas',
        'had', 'has', 'lad', 'ash', 'ads', 'gag',
        'hag', 'jag', 'lag', 'sag', 'gal', 'fad',
      ]
      shuffle(threeChar).slice(0, 10).forEach(word => {
        exercises.push(word.split(''))
      })
      // Loop mode: keep practicing the hardest stage (3-key words) — never drop back to 2-key
      if (keepMax) {
        return shuffle(threeChar).slice(0, 10).map(word => word.split(''))
      }
      return exercises
    }

    case 2: {
      const exercises = []
      // Stage 1: two-key pairs
      const topPairs = shuffle([
        ['q', 'w'], ['w', 'e'], ['e', 'r'], ['r', 't'],
        ['t', 'y'], ['y', 'u'], ['u', 'i'], ['i', 'o'], ['o', 'p'],
      ]).slice(0, 4)
      topPairs.forEach(pair => exercises.push(pair))
      const crossPairs = shuffle([
        ['a', 'q'], ['s', 'w'], ['d', 'e'], ['f', 'r'], ['f', 't'],
        ['g', 't'], ['h', 'y'], ['h', 'u'], ['j', 'i'], ['k', 'o'], ['l', 'p'],
      ]).slice(0, 4)
      crossPairs.forEach(pair => exercises.push(pair))
      // Stage 2: three-letter words (home + top rows only)
      const threeChar = [
        'the', 'for', 'top', 'wet', 'pep', 'you', 'are', 'out',
        'old', 'how', 'art', 'ask', 'day', 'eat', 'see', 'red',
      ]
      shuffle(threeChar).slice(0, 10).forEach(word => {
        exercises.push(word.split(''))
      })
      // Stage 3: four-letter words (home + top rows only)
      const fourChar = [
        'away', 'date', 'door', 'draw', 'drop', 'fast',
        'fire', 'flag', 'food', 'free', 'gold', 'good',
      ]
      shuffle(fourChar).slice(0, 6).forEach(word => {
        exercises.push(word.split(''))
      })
      // Stage 4: five-letter words (home + top rows only)
      const fiveChar = [
        'after', 'apple', 'arrow', 'happy', 'house', 'light',
        'great', 'paper', 'hello', 'floor', 'first',
      ]
      shuffle(fiveChar).slice(0, 4).forEach(word => {
        exercises.push(word.split(''))
      })
      // Loop mode: keep practicing the hardest stage (5-key words) — never drop back to 2-key
      if (keepMax) {
        return shuffle(fiveChar).slice(0, 4).map(word => word.split(''))
      }
      return exercises
    }

    case 3: {
      const exercises = []
      // Stage 1: two-key pairs
      const bottomPairs = shuffle([
        ['z', 'x'], ['x', 'c'], ['c', 'v'], ['v', 'b'],
        ['b', 'n'], ['n', 'm'], ['m', 'n'], ['z', 'c'],
      ]).slice(0, 4)
      bottomPairs.forEach(pair => exercises.push(pair))
      const crossPairs = shuffle([
        ['a', 'z'], ['s', 'x'], ['d', 'c'], ['f', 'v'], ['f', 'b'],
        ['g', 'b'], ['h', 'n'], ['h', 'm'], ['j', 'm'],
      ]).slice(0, 4)
      crossPairs.forEach(pair => exercises.push(pair))
      // Stage 2: three-letter words
      const threeChar = [
        'and', 'can', 'all', 'bad', 'bag', 'cab', 'fan', 'gas',
        'had', 'has', 'jam', 'lab', 'mad', 'man', 'sad', 'van',
      ]
      shuffle(threeChar).slice(0, 10).forEach(word => {
        exercises.push(word.split(''))
      })
      // Stage 3: four-letter words
      const fourChar = [
        'band', 'hand', 'land', 'sand', 'back', 'cash',
        'dash', 'mash', 'clan', 'clam', 'glad',
      ]
      shuffle(fourChar).slice(0, 6).forEach(word => {
        exercises.push(word.split(''))
      })
      // Stage 4: five-letter words
      const fiveChar = ['flash', 'smash', 'snack', 'slack', 'shall', 'small', 'glass']
      shuffle(fiveChar).slice(0, 4).forEach(word => {
        exercises.push(word.split(''))
      })
      // Loop mode: keep practicing the hardest stage (5-key words) — never drop back to 2-key
      if (keepMax) {
        return shuffle(fiveChar).slice(0, 4).map(word => word.split(''))
      }
      return exercises
    }

    case 4: {
      const exercises = []
      const words = shuffle([...COMMON_WORDS])
      words.slice(0, 30).forEach(word => {
        exercises.push(word.split(''))
      })
      return exercises
    }

    default:
      return []
  }
}
