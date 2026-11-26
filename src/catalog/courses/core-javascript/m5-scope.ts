import { moduleLessons } from '../../author.js'

export default moduleLessons('scope-closures', [
  {
    id: 'js-block-function-scope', title: 'Where a name is visible', duration: 8, practice: 'predict-output',
    explanation: 'Scope is the region of code where a name can be used. Variables declared with `let` and `const` are block-scoped: they exist only inside the curly braces where they were declared, such as an `if` body, a loop body, or a plain block. Parameters and variables declared inside a function belong to that function and cannot be seen from outside it.\n\nWhen an inner scope declares a name that already exists outside, the inner one shadows the outer one for as long as you are inside. The outer variable is untouched. If code looks for a name and finds it in no enclosing scope, JavaScript throws a `ReferenceError`. Scope is why two different functions can each have a variable called `total` without interfering.',
    example: '~~~\nconst label = "outer"\n\nif (true) {\n  const label = "inner"\n  console.log(label)   // inner\n}\nconsole.log(label)     // outer\n\n{\n  let hidden = 1\n}\nconsole.log(typeof hidden)   // undefined\nconsole.log(hidden)          // ReferenceError: hidden is not defined\n~~~\nThe inner `label` is a separate variable that disappears when the block ends.',
    question: 'After the block `{ let count = 3 }` has finished, what does `console.log(count)` do?',
    options: ['Prints 3', 'Prints undefined', 'Throws a ReferenceError', 'Prints 0'], correctAnswer: 2,
    answerExplanation: '`let` is block-scoped, so `count` stopped existing at the closing brace. Looking up a name that is not in any enclosing scope throws a ReferenceError. It does not quietly give undefined, which is only what you get for a declared variable with no value.',
    hint: 'Where did the variable live, and has that region ended?',
  },
  {
    id: 'js-closures', title: 'Closures: functions that remember', duration: 10, practice: 'predict-output',
    explanation: 'A function can use variables from the scope where it was created, even after that outer scope has finished running. The function carries a live link to those variables. This combination of a function plus the variables it can still reach is called a closure.\n\nClosures give you private state. In the example, `count` lives inside `makeCounter`. Nothing outside can touch it, yet the returned function can read and update it on every call. Each call to `makeCounter` creates a new scope with its own `count`, so two counters never share a number. This is how you build small tools that remember something without using global variables.',
    example: '~~~\nfunction makeCounter() {\n  let count = 0\n  return function () {\n    count += 1\n    return count\n  }\n}\n\nconst a = makeCounter()\nconst b = makeCounter()\nconsole.log(a(), a(), b())   // 1 2 1\nconsole.log(typeof count)    // undefined\n~~~\n`a` and `b` each close over their own `count`. The name does not exist outside `makeCounter`.',
    question: 'Counter `a` has been called twice. A brand-new counter `b` comes from a second call to `makeCounter()`. What does `b()` return the first time?',
    options: ['3', '1', '0', '2'], correctAnswer: 1,
    answerExplanation: 'Every call to `makeCounter()` runs the function body again and creates a fresh `count` starting at 0. The first call to `b` raises its own count to 1. Counter `a` keeps its own separate count.',
    hint: 'Does each call to makeCounter share a variable with the previous call?',
  },
  {
    id: 'js-closures-in-loops', title: 'Closures in loops and callbacks', duration: 9, practice: 'predict-output',
    explanation: 'Closures are most often used with callbacks, which are functions handed to other code to be run later. When a callback uses a variable from its surroundings, it remembers that variable, not a snapshot of its value at that moment.\n\nThis matters in loops. A `for` loop that declares its counter with `let` creates a new binding for every pass, so each callback created in the loop closes over its own value. A loop that declares the counter with `var` creates one variable for the whole function, shared by every callback, which by the time they run holds the final value. This is the main reason modern code avoids `var`.',
    example: '~~~\nconst withLet = []\nfor (let i = 0; i < 3; i++) {\n  withLet.push(() => i)\n}\nconsole.log(withLet.map(fn => fn()))   // [0, 1, 2]\n\nconst withVar = []\nfor (var j = 0; j < 3; j++) {\n  withVar.push(() => j)\n}\nconsole.log(withVar.map(fn => fn()))   // [3, 3, 3]\n~~~\nThe `var` version has a single `j`. When the callbacks finally run, the loop has already ended with `j` equal to 3.',
    question: 'The first loop is rewritten with `var i` instead of `let i`. When the three stored functions are called afterwards, what do they return?',
    options: ['0, 1, 2', '3, 3, 3', 'undefined three times', '2, 2, 2'], correctAnswer: 1,
    answerExplanation: 'With `var`, there is one `i` shared by all three functions. The loop only stops when `i` reaches 3, and every function reads that same variable later, so each returns 3. With `let`, each pass has its own `i`.',
    hint: 'How many separate i variables exist when the loop uses var?',
  },
  {
    id: 'js-scope-checkpoint', title: 'Checkpoint: scope and closures', kind: 'checkpoint', duration: 6, practice: 'read-then-answer',
    explanation: 'This checkpoint joins objects, functions, conditions and closures in a pattern you will meet constantly: a function that keeps private data between calls. The factory below creates an object of counts inside its own scope and returns a function that updates it. The expression `counts[word] || 0` reads the current count, falling back to 0 for a word seen for the first time, and the bracket form is needed because the key is stored in a variable.\n\nSelf-check rubric. You are ready to move on if you can: (1) point to the variable the inner function remembers; (2) say why two tallies made by separate calls never share counts; (3) say who could change `counts` from outside, and why the answer is "nobody".',
    example: '~~~\nfunction makeTally() {\n  const counts = {}\n  return function (word) {\n    counts[word] = (counts[word] || 0) + 1\n    return counts[word]\n  }\n}\n\nconst tally = makeTally()\nconsole.log(tally("rain"))   // 1\nconsole.log(tally("sun"))    // 1\nconsole.log(tally("rain"))   // 2\n\nconst other = makeTally()\nconsole.log(other("rain"))   // 1\n~~~',
    question: 'After `tally("rain")`, `tally("sun")` and `tally("rain")` have run, what does the third call return, and where does the count live?',
    options: ['2, held in the `counts` object that the returned function closes over', '1, because each call starts with a new `counts` object', '2, held in a global variable named counts', '3, because the tally counts every call whatever the word'], correctAnswer: 0,
    answerExplanation: '`counts` is created once, when `makeTally` runs, and the returned function keeps a link to it. The second "rain" finds 1 already stored and makes it 2. A new `counts` object appears only when `makeTally` is called again, which is why `other` starts from scratch.',
    hint: 'How many times does the line const counts = {} run?',
  },
])
