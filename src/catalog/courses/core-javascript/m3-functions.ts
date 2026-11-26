import { moduleLessons } from '../../author.js'

export default moduleLessons('functions', [
  {
    id: 'js-function-basics', title: 'Defining and calling functions', duration: 8, practice: 'spot-the-bug',
    explanation: 'A function is a named block of code you can run whenever you like. Names in the parentheses of the definition are parameters: placeholders for the inputs. The values you pass when you call the function are arguments. A function hands a result back with `return`, and the call expression then becomes that result.\n\nTwo points trip up beginners. First, `return` also ends the function, so statements after it never run. Second, a function that never reaches a `return` gives back `undefined`. Doing the right calculation on the last line is not enough: if you forget `return`, the caller receives nothing useful.',
    example: '~~~\nfunction areaOfRectangle(width, height) {\n  return width * height\n}\nconsole.log(areaOfRectangle(3, 4))   // 12\n\nfunction shout(text) {\n  text.toUpperCase()\n}\nconsole.log(shout("hi"))   // undefined\n~~~\n`shout` calculates the uppercase text and then throws it away, because nothing returns it.',
    question: 'A function computes `price * 2` on its last line but has no `return` statement. What does a call to it give back?',
    options: ['The doubled price', 'undefined', 'An error is thrown', 'The original price'], correctAnswer: 1,
    answerExplanation: 'Without a `return`, a function finishes and hands back `undefined`. The multiplication happens, but its result is not passed on. Add `return price * 2` to make the doubled price available to the caller.',
    hint: 'What does the caller receive when the function never uses return?',
  },
  {
    id: 'js-arrow-functions', title: 'Function expressions and arrow functions', duration: 8, practice: 'choose-the-fix',
    explanation: 'Functions are values, so you can store one in a variable. A function expression writes the function on the right of an equals sign. Arrow functions are a shorter form of the same idea: parameters, an arrow `=>`, then the body.\n\nIf the body is a single expression with no braces, the arrow function returns that expression automatically. The moment you add curly braces, the body becomes a normal block and you must write `return` yourself. Forgetting this is one of the most common arrow-function bugs, and it silently produces `undefined`.',
    example: '~~~\nconst double = function (n) { return n * 2 }\nconst triple = n => n * 3\nconst add = (a, b) => a + b\nconst makeLabel = (name, score) => {\n  const rounded = Math.round(score)\n  return name + ": " + rounded\n}\n\nconsole.log(triple(4))              // 12\nconsole.log(makeLabel("Ada", 9.6))  // Ada: 10\n~~~\n`triple` and `add` return implicitly. `makeLabel` has braces, so it needs its own `return`.',
    question: 'Which arrow function returns its argument plus one?',
    options: ['`n => { n + 1 }`', '`n => n + 1`', '`=> n + 1`', '`n -> n + 1`'], correctAnswer: 1,
    answerExplanation: '`n => n + 1` has no braces, so the expression is returned. `n => { n + 1 }` has braces but no `return`, so it gives back undefined. `=> n + 1` and `n -> n + 1` are not valid arrow syntax.',
    hint: 'Check which version both parses and actually returns a value.',
  },
  {
    id: 'js-default-parameters', title: 'Default parameters and predictable functions', duration: 8, practice: 'predict-output',
    explanation: 'A default parameter supplies a value when the caller leaves an argument out: `function greet(name = "friend")`. The default applies only when the argument is `undefined`, which is what you get when an argument is missing. Passing `null` or an empty string counts as passing a value, so the default is not used.\n\nDefaults are one tool for writing predictable functions. A predictable function mostly depends on its inputs and returns a result, rather than reaching out to change variables outside itself. Such functions are easier to test: the same input gives the same output, so you can check a few cases by hand and trust them.',
    example: '~~~\nfunction greet(name = "friend") {\n  return "Hello, " + name\n}\n\nconsole.log(greet())            // Hello, friend\nconsole.log(greet("Ada"))       // Hello, Ada\nconsole.log(greet(undefined))   // Hello, friend\nconsole.log(greet(null))        // Hello, null\n~~~\nOnly a missing or `undefined` argument triggers the default.',
    question: 'With `function greet(name = "friend")`, what does `greet(null)` return?',
    options: ['"Hello, friend"', '"Hello, null"', '"Hello, "', 'It throws an error'], correctAnswer: 1,
    answerExplanation: 'Defaults replace only `undefined`. `null` is a deliberate value, so it is used as given and joins into the text as the word null. If you want null treated as missing too, handle it inside the function.',
    hint: 'Defaults step in for one specific kind of "nothing". Which one?',
  },
  {
    id: 'js-functions-checkpoint', title: 'Checkpoint: functions', kind: 'checkpoint', duration: 6, practice: 'predict-output',
    explanation: 'This checkpoint draws on values, conditions, loops and functions together. The function below is meant to add the numbers from 1 up to a limit, with a default limit when none is given. It looks reasonable, but a `return` placed inside a loop body ends the whole function on the first pass. The loop never gets a second turn, and no error is raised: the function simply returns a wrong number.\n\nSelf-check rubric. You are ready to move on if you can: (1) trace a loop by writing the counter and the running total on each pass; (2) say exactly which statements run after a `return`; (3) choose where a `return` belongs, usually after the loop when you are accumulating a result.',
    example: '~~~\nfunction sumTo(limit = 3) {\n  let total = 0\n  for (let n = 1; n <= limit; n++) {\n    total += n\n    return total\n  }\n}\n\nconsole.log(sumTo(4))   // 1\nconsole.log(sumTo())    // 1\n~~~\nWith `limit` 4 the loop should add 1 + 2 + 3 + 4. Instead it adds 1 and returns at once.',
    question: 'What does `sumTo(4)` return in the code above, and what is the fix?',
    options: ['1, because `return` ends the function on the first pass; move it after the loop', '10, because the loop adds 1 through 4', 'undefined, because the loop never runs', '4, because `limit` is returned'], correctAnswer: 0,
    answerExplanation: 'On the first pass `total` becomes 1 and the `return` statement leaves the function immediately. Moving `return total` below the closing brace of the loop lets all passes run, giving 10 for a limit of 4 and 6 for the default of 3.',
    hint: 'Count how many times the loop body can run when it contains a return.',
  },
])
