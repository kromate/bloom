import { moduleLessons } from '../../author.js'

// Authoring notes: prose uses ’ for apostrophes; code samples sit between ~~~ lines and avoid backticks; inline code uses single backticks.
export default moduleLessons('values-expressions', [
  {
    id: 'js-values-and-types', title: 'Values and their types', duration: 7, practice: 'read-then-answer',
    explanation: 'Every piece of data in a JavaScript program is a value, and every value has a type. The ones you will use constantly are numbers, strings (text), booleans (`true` or `false`), `undefined` (nothing has been assigned yet) and `null` (an empty value placed there on purpose). The `typeof` operator reports which type a value has.\n\nWhat decides the type is how the value is written, not what it looks like. `42` is a number. `"42"` is a string, because the quotes make it text. They print almost identically, but they behave differently: `42 + 1` is `43`, while `"42" + 1` joins text and gives `"421"`.',
    example: '~~~\ntypeof 42          // "number"\ntypeof "42"        // "string"\ntypeof true        // "boolean"\ntypeof undefined   // "undefined"\n\nconsole.log(42 + 1)     // 43\nconsole.log("42" + 1)   // 421\n~~~\nThe two 42s differ only by their quotes, yet one adds and the other joins.',
    question: 'A form hands your code the characters 19.99 wrapped in quotes: `"19.99"`. What type is that value?',
    options: ['number, because it looks like one', 'string, because the quotes make it text', 'boolean, because it is a valid value', 'undefined, because nothing has computed it yet'], correctAnswer: 1,
    answerExplanation: 'Quotes decide the type. Anything written between quotes is a string, whatever characters it holds. That is why values read from forms or files usually need converting before you do arithmetic with them.',
    hint: 'Look at what surrounds the characters, not at the characters themselves.',
  },
  {
    id: 'js-variables-let-const', title: 'Naming values with let and const', duration: 7, practice: 'choose-the-fix',
    explanation: 'A variable is a name attached to a value so you can use it again. `const` creates a name that cannot be pointed at a different value later. `let` creates a name you are allowed to reassign. A good habit is to start with `const` and switch to `let` only when the value really has to change; that way a reader knows which names stay fixed.\n\nTrying to reassign a `const` stops the program with a `TypeError`. Note that `const` protects the name, not the inside of whatever it holds; you will see that difference when you meet arrays and objects. You may also see `var` in older code. It behaves differently from `let` in ways covered later in the scope module, so prefer `let` and `const` in new code.',
    example: '~~~\nconst taxRate = 0.2\nlet total = 50\ntotal = total + 50 * taxRate\nconsole.log(total)   // 60\n\ntaxRate = 0.3\n// TypeError: Assignment to constant variable.\n~~~\n`total` changes, so it is a `let`. `taxRate` should not, so it is a `const`, and the last line is rejected.',
    question: 'Which declaration fits a running score that goes up after every round of a game?',
    options: ['`const score = 0`, because numbers are constants', '`let score = 0`, because the name will be reassigned', 'Either works, because `const` lets you add to the number', 'Neither: numbers cannot be stored in a named variable'], correctAnswer: 1,
    answerExplanation: '`let` is the right choice because `score = score + 1` assigns a new value to the name. With `const`, that line would throw a TypeError. Numbers themselves are not constants; it is the `const` name that cannot be reassigned.',
    hint: 'Ask whether the name will be pointed at a new value later in the program.',
  },
  {
    id: 'js-operators-and-coercion', title: 'Operators, comparison and the two faces of +', duration: 9, practice: 'predict-output',
    explanation: 'Arithmetic uses `+`, `-`, `*`, `/` and `%` (remainder). Multiplication and division happen before addition and subtraction; brackets override that. The plus sign has a second job: if either side is a string, `+` joins text instead of adding. The other arithmetic operators always try to turn their operands into numbers, so `"10" - 5` is `5`.\n\nFor comparisons, prefer `===` and `!==`. They compare value and type, so `5 === "5"` is `false`. The looser `==` converts types first and `5 == "5"` is `true`, which surprises people. Writing `===` by default means you only get a match when you meant one.',
    example: '~~~\nconsole.log(10 + 5)       // 15\nconsole.log("10" + 5)     // 105\nconsole.log("10" - 5)     // 5\nconsole.log(5 === "5")    // false\nconsole.log(5 == "5")     // true\nconsole.log(2 + 3 * 4)    // 14\nconsole.log((2 + 3) * 4)  // 20\n~~~\nRead each line by asking: is there a string here, and which operator comes first?',
    question: 'What does `console.log("3" + 4 * 2)` print?',
    options: ['38 (the text 38)', '11', '14', 'NaN'], correctAnswer: 0,
    answerExplanation: 'Multiplication goes first, giving `8`. Then `"3" + 8` has a string on the left, so `+` joins text and the result is `"38"`. If it had added numbers you would see 11, and 14 would need brackets around `3 + 4`.',
    hint: 'Work out the multiplication first, then ask what + does when one side is text.',
  },
  {
    id: 'js-values-checkpoint', title: 'Checkpoint: values and expressions', kind: 'checkpoint', duration: 6, practice: 'mixed-recall',
    explanation: 'This checkpoint pulls the module together with one realistic task: reading a quantity typed into a form and using it in a calculation. Form fields hand back strings, so the value is text even when the learner typed digits. If you join it with `+` you get text; if you want arithmetic you convert on purpose with `Number(...)`.\n\nSelf-check rubric. You are ready to move on if you can: (1) name the type of every value in a short snippet; (2) predict whether `+` will add or join; (3) convert at the edge of your program, with `Number(...)`, instead of hoping the language guesses what you meant.',
    example: '~~~\nconst quantityText = "3"\nconst unitPrice = 4\n\nconsole.log(quantityText + unitPrice)          // 34\nconsole.log(Number(quantityText) * unitPrice)  // 12\nconsole.log(typeof Number(quantityText))       // "number"\n~~~\nThe first line joins text. The second converts first, so the multiplication is real arithmetic.',
    question: 'A cart reads the quantity `"3"` from an input and has a unit price of `4`. Which expression gives the total as the number 12?',
    options: ['`quantityText + unitPrice`', '`Number(quantityText) * unitPrice`', '`typeof quantityText * unitPrice`', '`String(unitPrice) + quantityText`'], correctAnswer: 1,
    answerExplanation: '`Number("3")` becomes `3`, and `3 * 4` is `12`. `quantityText + unitPrice` joins text and gives `"34"`. `typeof` returns the word "string", which cannot be multiplied, so you would get NaN. `String(unitPrice) + quantityText` joins `"4"` and `"3"` into `"43"`.',
    hint: 'Convert the text to a number deliberately, then multiply.',
  },
])
