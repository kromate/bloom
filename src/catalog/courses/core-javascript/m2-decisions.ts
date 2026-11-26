import { moduleLessons } from '../../author.js'

export default moduleLessons('decisions-repetition', [
  {
    id: 'js-if-else', title: 'Choosing a path with if and else', duration: 8, practice: 'predict-output',
    explanation: 'An `if` statement runs a block only when its condition is true. Add `else if` branches to test further conditions, and a final `else` for everything that remains. JavaScript checks the branches from top to bottom and runs the first one that matches, then skips the rest. That means the order of your conditions matters.\n\nConditions are usually comparisons: `>`, `>=`, `<`, `<=`, `===`. Pay attention to the boundaries. `temperature > 25` is false when the temperature is exactly 25, whereas `temperature >= 25` is true. Many off-by-one mistakes are just a wrong choice between these two.',
    example: '~~~\nconst temperature = 31\n\nif (temperature > 35) {\n  console.log("Stay inside")\n} else if (temperature > 25) {\n  console.log("Light clothes")\n} else {\n  console.log("Bring a jacket")\n}\n// prints: Light clothes\n~~~\nWith 31, the first test fails and the second passes, so the third branch never runs.',
    question: 'Using the same code, what prints when `temperature` is exactly `25`?',
    options: ['Stay inside', 'Light clothes', 'Bring a jacket', 'Nothing prints'], correctAnswer: 2,
    answerExplanation: '`25 > 35` is false and `25 > 25` is also false, because 25 is not greater than itself. So control falls through to `else` and "Bring a jacket" prints. Using `>= 25` would have changed the answer.',
    hint: 'Is 25 strictly greater than 25?',
  },
  {
    id: 'js-logical-truthy', title: 'Combining conditions: &&, || and truthiness', duration: 8, practice: 'choose-the-fix',
    explanation: 'Use `&&` when both conditions must hold, `||` when either is enough, and `!` to flip a condition. These operators also work on values that are not booleans. JavaScript treats a small set of values as falsy: `false`, `0`, `""` (empty string), `null`, `undefined` and `NaN`. Everything else is truthy.\n\nBecause `||` returns its first truthy operand, `name || "Guest"` is a common way to supply a fallback. The catch is that `0` and `""` are falsy too, so a legitimate zero gets replaced. When only a missing value (`null` or `undefined`) should trigger the fallback, use `??`, which leaves `0` and `""` alone.',
    example: '~~~\nconst nickname = ""\nconsole.log(nickname || "Guest")   // Guest\n\nconst count = 0\nconsole.log(count || 10)    // 10\nconsole.log(count ?? 10)    // 0\n\nconst loggedIn = true\nconst isAdmin = false\nconsole.log(loggedIn && isAdmin)   // false\nconsole.log(loggedIn || isAdmin)   // true\n~~~\nThe `count` lines show the difference: `||` discarded a real zero, `??` kept it.',
    question: 'A player sets their volume to `0`. Which expression keeps that 0 and uses 50 only when `volume` is missing (`null` or `undefined`)?',
    options: ['`volume || 50`', '`volume ?? 50`', '`volume && 50`', '`!volume`'], correctAnswer: 1,
    answerExplanation: '`??` falls back only for `null` and `undefined`, so 0 stays 0. `volume || 50` would replace the 0 with 50 because 0 is falsy. `volume && 50` returns 0 here but would turn every real volume into 50.',
    hint: 'One of these operators treats 0 as a real value instead of as "missing".',
  },
  {
    id: 'js-loops', title: 'Repeating work with for and while', duration: 8, practice: 'predict-output',
    explanation: 'A loop runs a block again and again while a condition stays true. A `for` loop packs three parts into its header: where to start, when to keep going, and how to step. `for (let n = 1; n <= 4; n++)` starts n at 1, keeps going while n is at most 4, and adds 1 after each pass.\n\nUse `while` when you do not know in advance how many passes you need, only when to stop. In either kind of loop, make sure something inside changes the condition. A loop whose condition can never become false runs forever and freezes the page. Reading a loop is a matter of writing out the counter value on each pass.',
    example: '~~~\nlet sum = 0\nfor (let n = 1; n <= 4; n++) {\n  sum += n\n}\nconsole.log(sum)   // 10\n\nlet size = 100\nlet halvings = 0\nwhile (size >= 1) {\n  size = size / 2\n  halvings++\n}\nconsole.log(halvings)   // 7\n~~~\nThe first loop adds 1, 2, 3 and 4. The second keeps halving 100 until it drops below 1.',
    question: 'How many times does the body of `for (let i = 2; i < 10; i += 3)` run?',
    options: ['2', '3', '4', '8'], correctAnswer: 1,
    answerExplanation: 'The counter takes the values 2, 5 and 8. The next value, 11, is not less than 10, so the loop stops. That is three passes.',
    hint: 'Write out i each time: start at 2, add 3, and stop once i is no longer less than 10.',
  },
  {
    id: 'js-decisions-checkpoint', title: 'Checkpoint: decisions and repetition', kind: 'checkpoint', duration: 7, practice: 'spot-the-bug',
    explanation: 'This checkpoint combines the first two modules in a realistic job: a loop visits raw form entries (always text), converts each to a number, and a condition decides whether it counts. Truthiness is the trap. After `Number(...)`, the value `NaN` is falsy, so `if (n)` skips bad entries, but `0` is falsy too, so it also skips a perfectly valid zero.\n\nSelf-check rubric. You are ready to move on if you can: (1) say what type each value has at every line; (2) explain why `if (n)` is not the same as "n is a usable number"; (3) choose a test that names the real condition instead of relying on truthiness.',
    example: '~~~\nconst entries = ["12", "7", "x", "0", "5"]\nlet count = 0\nlet total = 0\nfor (let i = 0; i < entries.length; i++) {\n  const n = Number(entries[i])\n  if (n) {\n    count++\n    total += n\n  }\n}\nconsole.log(count, total)   // 3 24\n~~~\nThe entry "x" is rightly skipped, but the valid entry "0" is skipped as well, so the count is 3 instead of 4.',
    question: 'The loop must count every valid number, including the entry `"0"`, and still skip `"x"`. Which test should replace `if (n)`?',
    options: ['`if (!Number.isNaN(n))`', '`if (n !== 0)`', '`if (typeof n === "string")`', '`if (n > 0)`'], correctAnswer: 0,
    answerExplanation: '`Number("x")` is NaN and `Number.isNaN(n)` detects exactly that, so the test keeps 0 and drops bad entries. `n !== 0` would keep NaN. `typeof n` is always "number" after conversion. `n > 0` rejects zero and negative numbers, which can be valid.',
    hint: 'Ask what you actually want to exclude: any falsy value, or only the entries that are not numbers?',
  },
])
