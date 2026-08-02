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

export function generateExercise(step) {
  switch (step) {
    case 1: {
      const exercises = []
      const pairs = [
        ['f', 'j'], ['d', 'k'], ['s', 'l'], ['a', ';'],
        ['f', 'd'], ['j', 'k'], ['a', 's'], ['l', ';'],
        ['f', 'k'], ['d', 'j'], ['s', 'l'], ['a', ';'],
      ]
      const singles = shuffle(HOME_ROW)
      singles.forEach(char => exercises.push([char]))
      shuffle(pairs).slice(0, 6).forEach(pair => exercises.push(pair))
      shuffle(pairs).slice(0, 4).forEach(pair => {
        exercises.push([...pair, randomChoice(HOME_ROW)])
      })
      return shuffle(exercises)
    }

    case 2: {
      const exercises = []
      TOP_ROW.forEach(char => exercises.push([char]))
      HOME_ROW.forEach(char => exercises.push([char]))
      const topPairs = shuffle([
        ['q', 'w'], ['w', 'e'], ['e', 'r'], ['r', 't'],
        ['t', 'y'], ['y', 'u'], ['u', 'i'], ['i', 'o'], ['o', 'p'],
      ]).slice(0, 6)
      topPairs.forEach(pair => exercises.push(pair))
      const combos = ['the', 'for', 'top', 'wet', 'pep', 'you', 'are', 'out', 'old', 'how']
      shuffle(combos).slice(0, 8).forEach(word => {
        exercises.push(word.split(''))
      })
      return shuffle(exercises)
    }

    case 3: {
      const exercises = []
      BOTTOM_ROW.forEach(char => exercises.push([char]))
      const bottomPairs = shuffle([
        ['z', 'x'], ['x', 'c'], ['c', 'v'], ['v', 'b'],
        ['b', 'n'], ['n', 'm'], ['m', 'n'], ['z', 'c'],
      ]).slice(0, 4)
      bottomPairs.forEach(pair => exercises.push(pair))
      const threeChar = [
        'cat', 'dog', 'sun', 'run', 'fun', 'big', 'red', 'top',
        'map', 'cup', 'bed', 'box', 'bus', 'car', 'egg', 'hat',
        'the', 'and', 'for', 'not', 'you', 'all', 'can', 'her',
      ]
      shuffle(threeChar).slice(0, 12).forEach(word => {
        exercises.push(word.split(''))
      })
      const words = ['quiet', 'jumps', 'boxer', 'frozen', 'climb', 'brown', 'dream']
      shuffle(words).slice(0, 6).forEach(word => {
        exercises.push(word.split(''))
      })
      return shuffle(exercises)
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
