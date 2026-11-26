import m1 from './m1-source-tone-codes.js'
import m2 from './m2-numbers.js'
import m3 from './m3-people-address.js'
import m4 from './m4-place-time-food.js'
import m5 from './m5-actions.js'
import m6 from './m6-market-review.js'
import { referenceSources } from '../../references.js'

// Words come from 26 page-checked basic-Latin headword prints in the Uyo–Bielefeld Ibibio Dictionary; eka and dep each have a second reading, giving 28 entries. Tone audio is linked from LMU. No greetings, sentences or dialogue are taught. Page-level provenance lives in source-metadata.js.
export default {
  catalogId: 'ibibio-foundations',
  title: 'Ibibio: Sounds & First Words',
  subject: 'Ibibio language',
  goal: 'Learn 28 first Ibibio words across numbers, family, place, time, food, actions and the market, read their H, L and F tone codes, and train your ear on high, low and falling tone.',
  pathName: 'Ibibio',
  color: 'coral',
  modules: [
    { id: 'ibibio-source-tone', title: 'Words, spelling and tone', summary: 'Meet your first words, learn how to read a word card and its H, L and F tone code, and listen to high, low and falling tone.' },
    { id: 'ibibio-numbers', title: 'Numbers', summary: 'Learn the words for one, two, three, five, six, seven, eight and ten, and tell the look-alike ones apart.' },
    { id: 'ibibio-people-address', title: 'Family and people', summary: 'Learn the words for mother, father, man and woman, and the respectful use listed for two of them.' },
    { id: 'ibibio-place-time-food', title: 'Place, time and food', summary: 'Learn town, market, day, night, time, rice and stew or soup, and sort them into groups.' },
    { id: 'ibibio-actions', title: 'Action words', summary: 'Learn speak, hear, sit, stand and sleep as single words, and tell the close pair da and daa apart.' },
    { id: 'ibibio-market-review', title: 'Market words and review', summary: 'Learn market, buy and sell, separate the two words spelled dep, build a word map of everything, and plan what to study next.' },
  ],
  lessons: [...m1, ...m2, ...m3, ...m4, ...m5, ...m6],
  sources: referenceSources(['uyo-bielefeld-ibibio-dictionary', 'lmu-ibibio-tone-demo', 'ucla-ibibio-archive']),
}
