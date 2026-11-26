import { moduleLessons } from '../../author.js'

export default moduleLessons('arrays-objects', [
  {
    id: 'js-arrays-basics', title: 'Arrays: ordered lists', duration: 7, practice: 'predict-output',
    explanation: 'An array holds an ordered list of values in square brackets. Each item has an index, and indexes start at 0, so the first item is at `[0]` and the last is at `[length - 1]`. The `length` property tells you how many items there are. Reading an index that does not exist gives `undefined` rather than an error.\n\n`push` adds an item to the end and `pop` removes the last one; both change the array they are called on. A `const` array can still be changed this way, because `const` only stops you from pointing the name at a different array. Newer code can also use `.at(-1)` to read the last item.',
    example: '~~~\nconst queue = ["Ada", "Ben", "Chi"]\nconsole.log(queue[0])                  // Ada\nconsole.log(queue.length)              // 3\n\nqueue.push("Dayo")\nconsole.log(queue[queue.length - 1])   // Dayo\nconsole.log(queue.at(-1))              // Dayo\nconsole.log(queue[9])                  // undefined\n~~~\nAfter the push, the array has four items and the last index is 3.',
    question: 'An array holds 5 items. Which index reads the last one?',
    options: ['5', '4', '`length`', '-1'], correctAnswer: 1,
    answerExplanation: 'Indexes run from 0 to 4 for five items, so the last is at index 4, written `items[items.length - 1]`. Index 5 is past the end and gives undefined. `items[-1]` is also undefined; the `.at(-1)` method is what accepts negative positions.',
    hint: 'If the first index is 0, where does a list of five end?',
  },
  {
    id: 'js-array-methods', title: 'Transforming lists with map, filter and reduce', duration: 10, practice: 'choose-the-fix',
    explanation: 'Three array methods cover a large share of everyday list work, and none of them changes the original array. `map` builds a new array by applying a function to every item, so the result has the same length. `filter` builds a new array containing only the items for which the function returns true. `reduce` folds the whole list into a single value, carrying an accumulator from one item to the next; its second argument is the starting value.\n\nThe skill is choosing the right one. If you want the same number of items, transformed, reach for `map`. If you want fewer items, reach for `filter`. If you want one answer from many items, such as a total, reach for `reduce`. They also chain: the output of one is an array you can hand to the next.',
    example: '~~~\nconst prices = [4, 12, 7, 20]\n\nconst withTax = prices.map(p => p * 1.5)\nconsole.log(withTax)      // [6, 18, 10.5, 30]\n\nconst affordable = prices.filter(p => p <= 10)\nconsole.log(affordable)   // [4, 7]\n\nconst total = prices.reduce((sum, p) => sum + p, 0)\nconsole.log(total)        // 43\nconsole.log(prices)       // [4, 12, 7, 20] (unchanged)\n~~~',
    question: 'You have an array of orders and want only those whose total is above 100. Which method fits?',
    options: ['`map`, because it visits every order', '`filter`, because it keeps the items that pass a test', '`reduce`, because it returns one number', '`push`, because it adds items'], correctAnswer: 1,
    answerExplanation: '`filter` returns a new array with only the matching orders. `map` would give you one transformed item per order, including the small ones. `reduce` collapses everything into a single value. `push` changes an array by adding to it, which is not selecting.',
    hint: 'You want fewer items than you started with, and the same items, not changed ones.',
  },
  {
    id: 'js-objects', title: 'Objects: labelled values', duration: 8, practice: 'choose-the-fix',
    explanation: 'An object groups related values under names, called properties. Where an array answers "which position?", an object answers "which label?". You read a property with dot notation, `book.title`, or with square brackets and a string, `book["title"]`.\n\nThe bracket form is the one to use when the property name is not known until the code runs, for example when it is stored in a variable. `book.field` always looks for a property literally called field; `book[field]` first looks up what the variable `field` holds. Reading a property that does not exist gives `undefined`, and values inside objects can be arrays or other objects, so you can chain reads such as `book.tags[0]`.',
    example: '~~~\nconst book = { title: "Atlas", pages: 320, tags: ["maps", "history"] }\n\nconsole.log(book.title)      // Atlas\nconsole.log(book["pages"])   // 320\n\nbook.available = true\nconst field = "tags"\nconsole.log(book[field][0])  // maps\nconsole.log(book.field)      // undefined\nconsole.log(book.author)     // undefined\n~~~\n`book.field` fails here because the object has no property named field.',
    question: 'Which expression reads a property whose name is stored in a variable called `field`?',
    options: ['`book.field`', '`book[field]`', '`book(field)`', '`book->field`'], correctAnswer: 1,
    answerExplanation: 'Square brackets evaluate what is inside them, so `book[field]` uses the value held in `field` as the property name. Dot notation takes the name literally. Round brackets would try to call `book` as a function, and `->` is not JavaScript.',
    hint: 'You need the name to be looked up from a variable, not typed literally.',
  },
  {
    id: 'js-collections-checkpoint', title: 'Checkpoint: arrays and objects', kind: 'checkpoint', duration: 7, practice: 'predict-output',
    explanation: 'Real data usually arrives as an array of objects, and fields that look like numbers are often text. This checkpoint combines conversion, functions, `reduce` and property access. In the order list below, `qty` is text and `price` is a number. The `+` operator therefore joins text as soon as it meets `o.qty`, and the "total" turns into a long string such as "02511234".\n\nSelf-check rubric. You are ready to move on if you can: (1) write the array or value after each step of a chain; (2) predict which operator is joining text and which is adding; (3) convert at the point you read the field, then use the result in arithmetic.',
    example: '~~~\nconst orders = [\n  { id: "a1", qty: "2", price: 5 },\n  { id: "b2", qty: "1", price: 12 },\n  { id: "c3", qty: "3", price: 4 },\n]\n\nconst broken = orders.reduce((sum, o) => sum + o.qty + o.price, 0)\nconsole.log(broken)   // "02511234" (text, not a total)\n\nconst total = orders.reduce((sum, o) => sum + Number(o.qty) * o.price, 0)\nconsole.log(total)    // 34\n~~~\nThe correct total is 2 × 5 + 1 × 12 + 3 × 4 = 34.',
    question: 'Orders store `qty` as text and `price` as a number. `orders.reduce((sum, o) => sum + o.qty + o.price, 0)` returns a long string. Which callback returns the numeric total?',
    options: ['`(sum, o) => sum + o.qty + o.price * 1`', '`(sum, o) => sum * o.qty + o.price`', '`(sum, o) => sum + Number(o.qty) * o.price`', '`(sum, o) => Number(sum + o.qty) + o.price`'], correctAnswer: 2,
    answerExplanation: 'Multiplication happens first, so `Number(o.qty) * o.price` is the cost of one order line, and adding it to a numeric `sum` keeps everything numeric. `sum + o.qty + o.price * 1` still joins `sum` with the text `qty`. `sum * o.qty + o.price` multiplies the running total, and `Number(sum + o.qty) + o.price` converts too late and drops the earlier lines.',
    hint: 'Find the step where text meets +, and convert before that step.',
  },
])
