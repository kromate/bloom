import { moduleLessons } from '../../author.js'

export default moduleLessons('errors-debugging', [
  {
    id: 'js-reading-errors', title: 'Reading error messages', duration: 8, practice: 'read-then-answer',
    explanation: 'An error message is the program telling you what it was doing when it stopped. Read the first line first: it names the kind of error and says what went wrong. Below it, the stack trace lists the calls that led there; the first line that points into your own file is usually where to start looking.\n\nThree kinds appear constantly. A `SyntaxError` means the code could not even be parsed, for example a missing bracket. A `ReferenceError` means a name does not exist in scope, often a typo. A `TypeError` means a value was the wrong kind for what you tried, such as reading a property of `undefined`. The wording of the message tells you which value was the problem.',
    example: '~~~\nconst user = { name: "Ola" }\n\nconsole.log(user.address.city)\n// TypeError: Cannot read properties of undefined (reading "city")\n\nconsole.log(usr.name)\n// ReferenceError: usr is not defined\n~~~\nIn the first error, `user.address` is undefined, so asking it for `city` fails. In the second, `usr` is a typo for `user`. A missing closing bracket would instead stop the whole file with a SyntaxError before any line ran.',
    question: 'The message says "Cannot read properties of undefined (reading city)". What is true at that moment?',
    options: ['The value just before `.city` was undefined', 'The name city was never declared anywhere', 'A bracket is missing somewhere in the file', 'The object has a city property whose value is null'], correctAnswer: 0,
    answerExplanation: 'The phrase "of undefined" names the value that was being read from. So whatever came before `.city` evaluated to undefined. An undeclared name would be a ReferenceError, a missing bracket a SyntaxError, and a null value would say "of null".',
    hint: 'The message names the value it could not read from. What does it say that value is?',
  },
  {
    id: 'js-debugging-trace', title: 'Tracing values to find a bug', duration: 10, practice: 'spot-the-bug',
    explanation: 'When output is wrong and there is no error message, stop guessing and look at the actual values. Reproduce the bug with the smallest input that still fails. Then add labelled `console.log` calls at the points where the program makes decisions, and compare what you see with what you expected. The first place the two disagree is where the bug is, or very close to it.\n\nA useful habit is to log the loop counter along with the thing you read using it. Many array bugs come from stepping one position too far or not far enough, and printing both values on every pass makes that obvious. Change one thing at a time, then rerun the original failing case.',
    example: '~~~\nfunction average(list) {\n  let total = 0\n  for (let i = 0; i <= list.length; i++) {\n    console.log("i =", i, "item =", list[i])\n    total += list[i]\n  }\n  return total / list.length\n}\n\nconsole.log(average([2, 4, 6]))\n// i = 0 item = 2\n// i = 1 item = 4\n// i = 2 item = 6\n// i = 3 item = undefined\n// NaN\n~~~\nThe trace shows a fourth pass that should not exist.',
    question: 'In `average`, why does the result come out as NaN?',
    options: ['The loop runs once too often and adds undefined to the total', 'total starts at 0, so it can never change', '`list.length` is always 0 inside a function', 'A function cannot divide by a length'], correctAnswer: 0,
    answerExplanation: 'The condition `i <= list.length` lets `i` reach 3, but the last valid index is 2. `list[3]` is undefined, and adding undefined turns the total into NaN. Changing `<=` to `<` fixes it.',
    hint: 'Look at the last line of the trace. Is there an item at that index?',
  },
  {
    id: 'js-try-catch-throw', title: 'Handling problems on purpose', duration: 9, practice: 'predict-output',
    explanation: 'Sometimes failure is expected: text that should be JSON might not be, a value might be out of range. `try` and `catch` let your code respond instead of stopping. Statements inside `try` run in order. If one throws, JavaScript skips the rest of the `try` block and jumps to `catch`, handing it the error.\n\nYour own functions can raise errors with `throw new Error("message")`. Do this when a caller has given you something you cannot sensibly work with, and say what was wrong in the message. Catch an error only when you can do something useful about it. An empty `catch` that hides the problem just moves the bug somewhere harder to find.',
    example: '~~~\nfunction parsePort(text) {\n  const port = Number(text)\n  if (!Number.isInteger(port) || port < 1 || port > 65535) {\n    throw new Error("Port must be a whole number from 1 to 65535")\n  }\n  return port\n}\n\ntry {\n  console.log(parsePort("8080"))   // 8080\n  console.log(parsePort("80x"))    // never reached\n} catch (error) {\n  console.log(error.message)\n}\n~~~\nThe first call succeeds. The second throws, so the `catch` block runs and prints the message.',
    question: 'In `try { step1(); throw new Error("x"); step2() } catch (e) { handle(e) }`, which functions run?',
    options: ['`step1` and `handle`', '`step1`, `step2` and `handle`', 'Only `handle`', 'None; the program stops'], correctAnswer: 0,
    answerExplanation: '`step1` runs before the throw. The throw jumps straight to `catch`, so `step2` is skipped and `handle` receives the error. Because the error is caught, the program carries on afterwards.',
    hint: 'Find the throw, and ask what happens to the lines that come after it inside try.',
  },
  {
    id: 'js-errors-checkpoint', title: 'Checkpoint: errors and debugging', kind: 'checkpoint', duration: 8, practice: 'order-the-steps',
    explanation: 'This checkpoint is a debugging review that spans the whole course. The function below parses saved JSON text and keeps the non-negative scores. It has two different kinds of failure, and the `catch` treats them identically. Damaged text is an expected, recoverable situation. Valid JSON that has no `scores` field is a mistake in the data or the code, and swallowing it returns an empty list that looks like success.\n\nSelf-check rubric. You are ready to move on if you can: (1) reproduce a bug with the smallest failing input; (2) name the first line where a value stops matching your expectation; (3) separate errors you can recover from from errors that should be reported with a clear message; (4) rerun the original failing case after every fix.',
    example: '~~~\nfunction loadScores(text) {\n  try {\n    const data = JSON.parse(text)\n    return data.scores.filter(s => s >= 0)\n  } catch (error) {\n    return []\n  }\n}\n\nconsole.log(loadScores(\'{"scores":[4,-1,9]}\'))   // [4, 9]\nconsole.log(loadScores("{oops"))                 // []\nconsole.log(loadScores(\'{"score":[4,9]}\'))       // [] (field name typo hidden)\n~~~\nThe last call should be reported: the field is misspelled in the data, and nothing tells you.',
    question: '`loadScores` returns `[]` both for damaged text and for valid JSON that lacks `scores`. Which change handles each case properly?',
    options: ['Add a second empty `catch` block below the first', 'Remove the `try/catch` entirely so every problem crashes', 'Return `null` from the `catch` instead of `[]`', 'Keep `catch` for the `JSON.parse` call only, then check `data.scores` with an `if` and throw an `Error` naming the missing field'], correctAnswer: 3,
    answerExplanation: 'Narrowing the `try` to `JSON.parse` keeps the recovery for damaged text. A separate check with a thrown, descriptive Error makes the missing-field problem visible instead of silently returning an empty list. An empty extra catch hides more, removing all handling loses the useful recovery, and returning null still hides the cause.',
    hint: 'Which of the two failures can you recover from, and which should be reported?',
  },
])
