// Swahili (Kiswahili) — Week 3: Food and the market.
// Sources (read 2026-11-26; an item is 'source-checked' only when its exact spelling appeared in the source):
// - English Wiktionary Swahili entries via the kaikki.org extract (research/bloom-curriculum-2026-11-26/tools/data/sw.json, CC BY-SA),
//   looked up headword by headword: chai, kahawa, maji, maziwa, sukari, mkate, chakula, wali, ugali, nyama, kuku, samaki,
//   maharagwe (plural of haragwe), mboga, matunda (plural of tunda), ndizi, chungwa, machungwa (plural of chungwa), embe,
//   maembe (plural of embe), nazi, nyanya, chumvi, bei + gani (word by word for “Bei gani?”), shilingi, pesa, ghali, rahisi, sana,
//   kidogo, punguza, sawa, soko, duka, tamu, bila.
// - Not found as written in the extract, so 'draft': nataka, sitaki, napenda, sipendi, naomba, nitachukua (the extract lists the full
//   forms such as ninataka; the short forms are the everyday ones named in SCOPE-sw.md Week 3).
// - Grammar facts (-na- present and its shortening; negative si-…-i; N class and JI-MA class plurals): SCOPE-sw.md Week 3, from the
//   University of Kansas Kiswahili lessons and Almasi, Fallon and Wared (see SOURCES.md).
// Respellings, notes and all sentences/dialogues were written for this course and are 'draft' until a speaker reviews them.
import type { Dialogue, LangItem, LangSentence, TrackWeek } from '../types.js'

export const items: LangItem[] = [
  // Day 1 — at Neema's café
  { id: 'sw-chai', text: 'chai', gloss: 'tea', pos: 'noun', sayItLike: 'CHAH-ee', note: 'Chai can also mean breakfast: the morning tea and bread.', review: 'source-checked' },
  { id: 'sw-kahawa', text: 'kahawa', gloss: 'coffee', pos: 'noun', sayItLike: 'kah-HAH-wah', review: 'source-checked' },
  { id: 'sw-maji', text: 'maji', gloss: 'water', pos: 'noun', sayItLike: 'MAH-jee', review: 'source-checked' },
  { id: 'sw-maziwa', text: 'maziwa', gloss: 'milk', pos: 'noun', sayItLike: 'mah-ZEE-wah', review: 'source-checked' },
  { id: 'sw-sukari', text: 'sukari', gloss: 'sugar', pos: 'noun', sayItLike: 'soo-KAH-ree', review: 'source-checked' },
  { id: 'sw-mkate', text: 'mkate', gloss: 'bread', pos: 'noun', sayItLike: 'm-KAH-teh', review: 'source-checked' },
  { id: 'sw-naomba', text: 'naomba', gloss: 'may I have …?', pos: 'verb', literal: 'I request', sayItLike: 'nah-OHM-bah', note: 'The polite way to ask for something in a café or shop, softer than nataka (I want).', register: 'respectful', review: 'draft' },
  { id: 'sw-bila', text: 'bila', gloss: 'without', pos: 'particle', sayItLike: 'BEE-lah', review: 'source-checked' },

  // Day 2 — everyday food, and what you like
  { id: 'sw-chakula', text: 'chakula', gloss: 'food', pos: 'noun', sayItLike: 'chah-KOO-lah', review: 'source-checked' },
  { id: 'sw-wali', text: 'wali', gloss: 'cooked rice', pos: 'noun', sayItLike: 'WAH-lee', note: 'Only for cooked rice; uncooked rice has another name.', review: 'source-checked' },
  { id: 'sw-ugali', text: 'ugali', gloss: 'ugali (stiff maize porridge)', pos: 'noun', sayItLike: 'oo-GAH-lee', note: 'The everyday staple of Kenya and Tanzania, eaten with stew or vegetables.', review: 'source-checked' },
  { id: 'sw-nyama', text: 'nyama', gloss: 'meat', pos: 'noun', sayItLike: 'NYAH-mah', note: 'The ny is one sound, as in “canyon”.', review: 'source-checked' },
  { id: 'sw-kuku', text: 'kuku', gloss: 'chicken', pos: 'noun', sayItLike: 'KOO-koo', review: 'source-checked' },
  { id: 'sw-samaki', text: 'samaki', gloss: 'fish', pos: 'noun', sayItLike: 'sah-MAH-kee', review: 'source-checked' },
  { id: 'sw-maharagwe', text: 'maharagwe', gloss: 'beans', pos: 'noun', sayItLike: 'mah-hah-RAH-gweh', review: 'source-checked' },
  { id: 'sw-napenda', text: 'napenda', gloss: 'I like', pos: 'verb', sayItLike: 'nah-PEHN-dah', note: '-na- marks the present: ni-na-penda, which people shorten to napenda.', review: 'draft' },
  { id: 'sw-sipendi', text: 'sipendi', gloss: 'I don’t like', pos: 'verb', sayItLike: 'see-PEHN-dee', note: 'The no-form drops -na- and ends in -i: napenda becomes sipendi.', review: 'draft' },

  // Day 3 — fruit at the market
  { id: 'sw-matunda', text: 'matunda', gloss: 'fruit, fruits', pos: 'noun', sayItLike: 'mah-TOON-dah', review: 'source-checked' },
  { id: 'sw-ndizi', text: 'ndizi', gloss: 'banana, bananas', pos: 'noun', sayItLike: 'n-DEE-zee', note: 'N class: the same word for one banana or many.', review: 'source-checked' },
  { id: 'sw-chungwa', text: 'chungwa', gloss: 'an orange', pos: 'noun', sayItLike: 'CHOON-gwah', review: 'source-checked' },
  { id: 'sw-machungwa', text: 'machungwa', gloss: 'oranges', pos: 'noun', sayItLike: 'mah-CHOON-gwah', note: 'JI-MA class: add ma- for many, chungwa becomes machungwa.', review: 'source-checked' },
  { id: 'sw-embe', text: 'embe', gloss: 'a mango', pos: 'noun', sayItLike: 'EHM-beh', review: 'source-checked' },
  { id: 'sw-maembe', text: 'maembe', gloss: 'mangoes', pos: 'noun', sayItLike: 'mah-EHM-beh', note: 'JI-MA class again: embe, maembe. Say every vowel: mah-ehm-beh.', review: 'source-checked' },
  { id: 'sw-nazi', text: 'nazi', gloss: 'coconut', pos: 'noun', sayItLike: 'NAH-zee', review: 'source-checked' },
  { id: 'sw-nyanya', text: 'nyanya', gloss: 'tomato, tomatoes', pos: 'noun', sayItLike: 'NYAH-nyah', note: 'Nyanya can also mean grandmother; the situation tells you which.', review: 'source-checked' },

  // Day 4 — how much is it?
  { id: 'sw-bei-gani', text: 'Bei gani?', gloss: 'how much is it?', pos: 'question', literal: 'price which?', sayItLike: 'BEH-ee GAH-nee', note: 'Name the thing first: Embe, bei gani?', review: 'source-checked' },
  { id: 'sw-shilingi', text: 'shilingi', gloss: 'shilling, shillings', pos: 'noun', sayItLike: 'shee-LEEN-gee', note: 'Kenya, Tanzania and Uganda all pay in shillings.', review: 'source-checked' },
  { id: 'sw-pesa', text: 'pesa', gloss: 'money', pos: 'noun', sayItLike: 'PEH-sah', review: 'source-checked' },
  { id: 'sw-ghali', text: 'ghali', gloss: 'expensive', pos: 'adjective', sayItLike: 'GHAH-lee', note: 'The gh is a soft g from the back of the throat, close to a French r.', review: 'source-checked' },
  { id: 'sw-rahisi', text: 'rahisi', gloss: 'cheap; easy', pos: 'adjective', sayItLike: 'rah-HEE-see', review: 'source-checked' },
  { id: 'sw-sana', text: 'sana', gloss: 'very, a lot', pos: 'adverb', sayItLike: 'SAH-nah', note: 'Comes after the word it strengthens: ghali sana, very expensive.', review: 'source-checked' },
  { id: 'sw-soko', text: 'soko', gloss: 'market', pos: 'noun', sayItLike: 'SOH-koh', review: 'source-checked' },
  { id: 'sw-duka', text: 'duka', gloss: 'shop', pos: 'noun', sayItLike: 'DOO-kah', review: 'source-checked' },

  // Day 5 — bargaining and buying
  { id: 'sw-nataka', text: 'nataka', gloss: 'I want', pos: 'verb', sayItLike: 'nah-TAH-kah', note: 'Short for ninataka. When ordering, naomba sounds more polite.', review: 'draft' },
  { id: 'sw-sitaki', text: 'sitaki', gloss: 'I don’t want', pos: 'verb', sayItLike: 'see-TAH-kee', note: 'Built like sipendi: si- at the front, -i at the end.', review: 'draft' },
  { id: 'sw-punguza', text: 'punguza', gloss: 'lower (the price)!', pos: 'verb', literal: 'reduce!', sayItLike: 'poon-GOO-zah', note: 'Bargaining is normal and friendly at the market; ask with a smile.', review: 'source-checked' },
  { id: 'sw-kidogo', text: 'kidogo', gloss: 'a little, a bit', pos: 'adverb', sayItLike: 'kee-DOH-goh', review: 'source-checked' },
  { id: 'sw-sawa', text: 'sawa', gloss: 'okay, all right', pos: 'particle', sayItLike: 'SAH-wah', review: 'source-checked' },
  { id: 'sw-nitachukua', text: 'nitachukua', gloss: 'I’ll take it', pos: 'verb', literal: 'I will take', sayItLike: 'nee-tah-choo-KOO-ah', note: '-ta- marks the future: ni-ta-chukua. You will meet it properly in Week 11.', review: 'draft' },
  { id: 'sw-tamu', text: 'tamu', gloss: 'sweet, tasty', pos: 'adjective', sayItLike: 'TAH-moo', review: 'source-checked' },
  { id: 'sw-mboga', text: 'mboga', gloss: 'vegetables', pos: 'noun', sayItLike: 'm-BOH-gah', note: 'Also the stew or greens you eat with ugali or rice.', review: 'source-checked' },
  { id: 'sw-chumvi', text: 'chumvi', gloss: 'salt', pos: 'noun', sayItLike: 'CHOOM-vee', review: 'source-checked' },
]

export const sentences: LangSentence[] = [
  // Day 1
  { id: 'sw-s-naomba-chai-tafadhali', tokens: ['Naomba', 'chai,', 'tafadhali.'], gloss: 'May I have some tea, please?', glossTokens: ['May', 'I', 'have', 'some', 'tea,', 'please?'], itemIds: ['sw-naomba', 'sw-chai', 'sw-tafadhali'], review: 'draft' },
  { id: 'sw-s-kahawa-bila-sukari', tokens: ['Kahawa', 'bila', 'sukari.'], gloss: 'Coffee without sugar.', glossTokens: ['Coffee', 'without', 'sugar.'], itemIds: ['sw-kahawa', 'sw-bila', 'sw-sukari'], review: 'draft' },
  { id: 'sw-s-chai-na-maziwa-tafadhali', tokens: ['Chai', 'na', 'maziwa,', 'tafadhali.'], gloss: 'Tea with milk, please.', glossTokens: ['Tea', 'with', 'milk,', 'please.'], itemIds: ['sw-chai', 'sw-na', 'sw-maziwa', 'sw-tafadhali'], review: 'draft' },
  { id: 'sw-s-naomba-maji-mama', tokens: ['Naomba', 'maji,', 'mama.'], gloss: 'May I have some water, madam?', glossTokens: ['May', 'I', 'have', 'some', 'water,', 'madam?'], itemIds: ['sw-naomba', 'sw-maji', 'sw-mama'], review: 'draft' },
  { id: 'sw-s-mkate-na-kahawa-asante', tokens: ['Mkate', 'na', 'kahawa,', 'asante.'], gloss: 'Bread and coffee, thank you.', glossTokens: ['Bread', 'and', 'coffee,', 'thank', 'you.'], itemIds: ['sw-mkate', 'sw-na', 'sw-kahawa', 'sw-asante'], review: 'draft' },
  // Day 2
  { id: 'sw-s-napenda-wali-na-samaki', tokens: ['Napenda', 'wali', 'na', 'samaki.'], gloss: 'I like rice and fish.', glossTokens: ['I', 'like', 'rice', 'and', 'fish.'], itemIds: ['sw-napenda', 'sw-wali', 'sw-na', 'sw-samaki'], review: 'draft' },
  { id: 'sw-s-sipendi-nyama', tokens: ['Sipendi', 'nyama.'], gloss: 'I don’t like meat.', glossTokens: ['I', 'don’t', 'like', 'meat.'], itemIds: ['sw-sipendi', 'sw-nyama'], review: 'draft' },
  { id: 'sw-s-napenda-ugali-na-kuku', tokens: ['Napenda', 'ugali', 'na', 'kuku.'], gloss: 'I like ugali and chicken.', glossTokens: ['I', 'like', 'ugali', 'and', 'chicken.'], itemIds: ['sw-napenda', 'sw-ugali', 'sw-na', 'sw-kuku'], review: 'draft' },
  { id: 'sw-s-mimi-sipendi-kahawa', tokens: ['Mimi', 'sipendi', 'kahawa.'], gloss: 'I don’t like coffee.', glossTokens: ['I', 'don’t', 'like', 'coffee.'], itemIds: ['sw-mimi', 'sw-sipendi', 'sw-kahawa'], review: 'draft' },
  { id: 'sw-s-naomba-wali-na-maharagwe', tokens: ['Naomba', 'wali', 'na', 'maharagwe,', 'tafadhali.'], gloss: 'May I have rice and beans, please?', glossTokens: ['May', 'I', 'have', 'rice', 'and', 'beans,', 'please?'], itemIds: ['sw-naomba', 'sw-wali', 'sw-na', 'sw-maharagwe', 'sw-tafadhali'], review: 'draft' },
  // Day 3
  { id: 'sw-s-mimi-napenda-matunda', tokens: ['Mimi', 'napenda', 'matunda.'], gloss: 'I like fruit.', glossTokens: ['I', 'like', 'fruit.'], itemIds: ['sw-mimi', 'sw-napenda', 'sw-matunda'], review: 'draft' },
  { id: 'sw-s-embe-moja-tafadhali', tokens: ['Embe', 'moja,', 'tafadhali.'], gloss: 'One mango, please.', glossTokens: ['One', 'mango,', 'please.'], itemIds: ['sw-embe', 'sw-moja', 'sw-tafadhali'], review: 'draft' },
  { id: 'sw-s-naomba-ndizi-tano', tokens: ['Naomba', 'ndizi', 'tano.'], gloss: 'May I have five bananas?', glossTokens: ['May', 'I', 'have', 'five', 'bananas?'], itemIds: ['sw-naomba', 'sw-ndizi', 'sw-tano'], review: 'draft' },
  { id: 'sw-s-nazi-mbili-na-chungwa-moja', tokens: ['Nazi', 'mbili', 'na', 'chungwa', 'moja.'], gloss: 'Two coconuts and one orange.', glossTokens: ['Two', 'coconuts', 'and', 'one', 'orange.'], itemIds: ['sw-nazi', 'sw-mbili', 'sw-na', 'sw-chungwa', 'sw-moja'], review: 'draft' },
  { id: 'sw-s-napenda-maembe-sipendi-nyanya', tokens: ['Napenda', 'maembe,', 'sipendi', 'nyanya.'], gloss: 'I like mangoes, I don’t like tomatoes.', glossTokens: ['I', 'like', 'mangoes,', 'I', 'don’t', 'like', 'tomatoes.'], itemIds: ['sw-napenda', 'sw-maembe', 'sw-sipendi', 'sw-nyanya'], review: 'draft' },
  // Day 4
  { id: 'sw-s-embe-bei-gani', tokens: ['Embe,', 'bei', 'gani?'], gloss: 'How much is the mango?', glossTokens: ['How', 'much', 'is', 'the', 'mango?'], itemIds: ['sw-embe', 'sw-bei-gani'], review: 'draft' },
  { id: 'sw-s-shilingi-kumi', tokens: ['Shilingi', 'kumi.'], gloss: 'Ten shillings.', glossTokens: ['Ten', 'shillings.'], itemIds: ['sw-shilingi', 'sw-kumi'], review: 'draft' },
  { id: 'sw-s-maembe-ni-ghali-sana', tokens: ['Maembe', 'ni', 'ghali', 'sana.'], gloss: 'Mangoes are very expensive.', glossTokens: ['Mangoes', 'are', 'very', 'expensive.'], itemIds: ['sw-maembe', 'sw-ni', 'sw-ghali', 'sw-sana'], review: 'draft' },
  { id: 'sw-s-samahani-sina-pesa', tokens: ['Samahani,', 'sina', 'pesa.'], gloss: 'Sorry, I don’t have money.', glossTokens: ['Sorry,', 'I', 'don’t', 'have', 'money.'], itemIds: ['sw-samahani', 'sw-sina', 'sw-pesa'], review: 'draft' },
  { id: 'sw-s-soko-rahisi-duka-ghali', tokens: ['Soko', 'ni', 'rahisi,', 'duka', 'ni', 'ghali.'], gloss: 'The market is cheap, the shop is expensive.', glossTokens: ['The', 'market', 'is', 'cheap,', 'the', 'shop', 'is', 'expensive.'], itemIds: ['sw-soko', 'sw-ni', 'sw-rahisi', 'sw-duka', 'sw-ghali'], review: 'draft' },
  // Day 5
  { id: 'sw-s-nataka-ndizi-tatu', tokens: ['Nataka', 'ndizi', 'tatu.'], gloss: 'I want three bananas.', glossTokens: ['I', 'want', 'three', 'bananas.'], itemIds: ['sw-nataka', 'sw-ndizi', 'sw-tatu'], review: 'draft' },
  { id: 'sw-s-punguza-kidogo-tafadhali', tokens: ['Punguza', 'kidogo,', 'tafadhali.'], gloss: 'Lower the price a little, please.', glossTokens: ['Lower', 'the', 'price', 'a', 'little,', 'please.'], itemIds: ['sw-punguza', 'sw-kidogo', 'sw-tafadhali'], review: 'draft' },
  { id: 'sw-s-sawa-nitachukua', tokens: ['Sawa,', 'nitachukua.'], gloss: 'OK, I’ll take it.', glossTokens: ['OK,', 'I’ll', 'take', 'it.'], itemIds: ['sw-sawa', 'sw-nitachukua'], review: 'draft' },
  { id: 'sw-s-mboga-bila-chumvi', tokens: ['Mboga', 'bila', 'chumvi,', 'tafadhali.'], gloss: 'Vegetables without salt, please.', glossTokens: ['Vegetables', 'without', 'salt,', 'please.'], itemIds: ['sw-mboga', 'sw-bila', 'sw-chumvi', 'sw-tafadhali'], review: 'draft' },
  { id: 'sw-s-ndizi-ni-tamu-sana', tokens: ['Ndizi', 'ni', 'tamu', 'sana.'], gloss: 'The bananas are very sweet.', glossTokens: ['The', 'bananas', 'are', 'very', 'sweet.'], itemIds: ['sw-ndizi', 'sw-ni', 'sw-tamu', 'sw-sana'], review: 'draft' },
  // Day 6
  { id: 'sw-s-naomba-machungwa-tafadhali', tokens: ['Naomba', 'machungwa,', 'tafadhali.'], gloss: 'May I have some oranges, please?', glossTokens: ['May', 'I', 'have', 'some', 'oranges,', 'please?'], itemIds: ['sw-naomba', 'sw-machungwa', 'sw-tafadhali'], review: 'draft' },

  // Dialogue lines
  { id: 'sw-s-dl-karibu-chai-na-maziwa', tokens: ['Karibu!', 'Chai', 'na', 'maziwa?'], gloss: 'Welcome! Tea with milk?', glossTokens: ['Welcome!', 'Tea', 'with', 'milk?'], itemIds: ['sw-karibu', 'sw-chai', 'sw-na', 'sw-maziwa'], review: 'draft' },
  { id: 'sw-s-dl-ndiyo-bila-sukari', tokens: ['Ndiyo,', 'bila', 'sukari,', 'tafadhali.'], gloss: 'Yes, without sugar, please.', glossTokens: ['Yes,', 'without', 'sugar,', 'please.'], itemIds: ['sw-ndiyo', 'sw-bila', 'sw-sukari', 'sw-tafadhali'], review: 'draft' },
  { id: 'sw-s-dl-sawa-na-chakula', tokens: ['Sawa.', 'Na', 'chakula?'], gloss: 'OK. And food?', glossTokens: ['OK.', 'And', 'food?'], itemIds: ['sw-sawa', 'sw-na', 'sw-chakula'], review: 'draft' },
  { id: 'sw-s-dl-nataka-wali-na-maharagwe', tokens: ['Nataka', 'wali', 'na', 'maharagwe.'], gloss: 'I want rice and beans.', glossTokens: ['I', 'want', 'rice', 'and', 'beans.'], itemIds: ['sw-nataka', 'sw-wali', 'sw-na', 'sw-maharagwe'], review: 'draft' },
  { id: 'sw-s-dl-na-matunda-ndizi-tamu', tokens: ['Na', 'matunda?', 'Ndizi', 'ni', 'tamu', 'sana.'], gloss: 'And fruit? The bananas are very sweet.', glossTokens: ['And', 'fruit?', 'The', 'bananas', 'are', 'very', 'sweet.'], itemIds: ['sw-na', 'sw-matunda', 'sw-ndizi', 'sw-ni', 'sw-tamu', 'sw-sana'], review: 'draft' },
  { id: 'sw-s-dl-hapana-asante-sitaki', tokens: ['Hapana,', 'asante.', 'Sitaki', 'matunda.'], gloss: 'No, thank you. I don’t want fruit.', glossTokens: ['No,', 'thank', 'you.', 'I', 'don’t', 'want', 'fruit.'], itemIds: ['sw-hapana', 'sw-asante', 'sw-sitaki', 'sw-matunda'], review: 'draft' },
  { id: 'sw-s-dl-salama-napenda-maembe', tokens: ['Salama.', 'Napenda', 'maembe.', 'Na', 'wewe', 'je?'], gloss: 'All is well. I like mangoes. And you?', glossTokens: ['All', 'is', 'well.', 'I', 'like', 'mangoes.', 'And', 'you?'], itemIds: ['sw-salama', 'sw-napenda', 'sw-maembe', 'sw-na-wewe-je'], review: 'draft' },
  { id: 'sw-s-dl-napenda-ndizi-na-nazi', tokens: ['Napenda', 'ndizi', 'na', 'nazi.'], gloss: 'I like bananas and coconuts.', glossTokens: ['I', 'like', 'bananas', 'and', 'coconuts.'], itemIds: ['sw-napenda', 'sw-ndizi', 'sw-na', 'sw-nazi'], review: 'draft' },
  { id: 'sw-s-dl-sawa-una-pesa', tokens: ['Sawa.', 'Una', 'pesa?'], gloss: 'OK. Do you have money?', glossTokens: ['OK.', 'Do', 'you', 'have', 'money?'], itemIds: ['sw-sawa', 'sw-una', 'sw-pesa'], review: 'draft' },
  { id: 'sw-s-dl-ndiyo-nina-pesa', tokens: ['Ndiyo,', 'nina', 'pesa.'], gloss: 'Yes, I have money.', glossTokens: ['Yes,', 'I', 'have', 'money.'], itemIds: ['sw-ndiyo', 'sw-nina', 'sw-pesa'], review: 'draft' },
  { id: 'sw-s-dl-ndizi-rahisi-maembe-ghali', tokens: ['Ndizi', 'ni', 'rahisi,', 'maembe', 'ni', 'ghali.'], gloss: 'Bananas are cheap, mangoes are expensive.', glossTokens: ['Bananas', 'are', 'cheap,', 'mangoes', 'are', 'expensive.'], itemIds: ['sw-ndizi', 'sw-ni', 'sw-rahisi', 'sw-maembe', 'sw-ghali'], review: 'draft' },
  { id: 'sw-s-dl-sawa-asante-baraka', tokens: ['Sawa.', 'Asante,', 'Baraka.'], gloss: 'OK. Thank you, Baraka.', glossTokens: ['OK.', 'Thank', 'you,', 'Baraka.'], itemIds: ['sw-sawa', 'sw-asante'], review: 'draft' },
  { id: 'sw-s-dl-karibu-mama-matunda', tokens: ['Karibu,', 'mama!', 'Ndizi,', 'maembe,', 'nazi!'], gloss: 'Welcome, madam! Bananas, mangoes, coconuts!', glossTokens: ['Welcome,', 'madam!', 'Bananas,', 'mangoes,', 'coconuts!'], itemIds: ['sw-karibu', 'sw-mama', 'sw-ndizi', 'sw-maembe', 'sw-nazi'], review: 'draft' },
  { id: 'sw-s-dl-embe-moja-shilingi-kumi', tokens: ['Embe', 'moja,', 'shilingi', 'kumi.'], gloss: 'One mango, ten shillings.', glossTokens: ['One', 'mango,', 'ten', 'shillings.'], itemIds: ['sw-embe', 'sw-moja', 'sw-shilingi', 'sw-kumi'], review: 'draft' },
  { id: 'sw-s-dl-ghali-sana-punguza', tokens: ['Ni', 'ghali', 'sana!', 'Punguza', 'kidogo,', 'tafadhali.'], gloss: 'That’s very expensive! Lower the price a little, please.', glossTokens: ['That’s', 'very', 'expensive!', 'Lower', 'the', 'price', 'a', 'little,', 'please.'], itemIds: ['sw-ni', 'sw-ghali', 'sw-sana', 'sw-punguza', 'sw-kidogo', 'sw-tafadhali'], review: 'draft' },
  { id: 'sw-s-dl-sawa-shilingi-nane', tokens: ['Sawa.', 'Shilingi', 'nane.'], gloss: 'All right. Eight shillings.', glossTokens: ['All', 'right.', 'Eight', 'shillings.'], itemIds: ['sw-sawa', 'sw-shilingi', 'sw-nane'], review: 'draft' },
  { id: 'sw-s-dl-asante-sana-embe-tamu', tokens: ['Asante', 'sana!', 'Embe', 'ni', 'tamu', 'sana.'], gloss: 'Thank you very much! The mango is very sweet.', glossTokens: ['Thank', 'you', 'very', 'much!', 'The', 'mango', 'is', 'very', 'sweet.'], itemIds: ['sw-asante-sana', 'sw-embe', 'sw-ni', 'sw-tamu', 'sw-sana'], review: 'draft' },
]

export const dialogues: Dialogue[] = [
  {
    id: 'sw-d-neema-order',
    scene: 'You sit down at Neema’s café in Dar es Salaam for breakfast.',
    lines: [
      { speaker: 'neema', textId: 'sw-s-dl-karibu-chai-na-maziwa' },
      { speaker: 'learner', textId: 'sw-s-dl-ndiyo-bila-sukari', distractorIds: ['sw-s-samahani-sina-pesa', 'sw-s-soko-rahisi-duka-ghali'] },
      { speaker: 'neema', textId: 'sw-s-dl-sawa-na-chakula' },
      { speaker: 'learner', textId: 'sw-s-dl-nataka-wali-na-maharagwe', distractorIds: ['sw-s-sipendi-nyama', 'sw-s-maembe-ni-ghali-sana'] },
      { speaker: 'neema', textId: 'sw-s-dl-na-matunda-ndizi-tamu' },
      { speaker: 'learner', textId: 'sw-s-dl-hapana-asante-sitaki', distractorIds: ['sw-s-punguza-kidogo-tafadhali', 'sw-s-embe-bei-gani'] },
    ],
    review: 'draft',
  },
  {
    id: 'sw-d-baraka-market-gate',
    scene: 'Baraka meets you at the gate of the big fruit market in Mombasa and asks what you want to buy.',
    lines: [
      { speaker: 'baraka', textId: 'sw-habari-za-asubuhi' },
      { speaker: 'learner', textId: 'sw-s-nzuri-habari-gani', distractorIds: ['sw-s-sawa-nitachukua', 'sw-marahaba'] },
      { speaker: 'baraka', textId: 'sw-s-dl-salama-napenda-maembe' },
      { speaker: 'learner', textId: 'sw-s-dl-napenda-ndizi-na-nazi', distractorIds: ['sw-s-samahani-sina-pesa', 'sw-s-shilingi-kumi'] },
      { speaker: 'baraka', textId: 'sw-s-dl-sawa-una-pesa' },
      { speaker: 'learner', textId: 'sw-s-dl-ndiyo-nina-pesa', distractorIds: ['sw-s-ndizi-ni-tamu-sana', 'sw-s-dl-hapana-asante-sitaki'] },
      { speaker: 'baraka', textId: 'sw-s-dl-ndizi-rahisi-maembe-ghali' },
      { speaker: 'learner', textId: 'sw-s-dl-sawa-asante-baraka', distractorIds: ['sw-s-sipendi-nyama', 'sw-s-punguza-kidogo-tafadhali'] },
    ],
    review: 'draft',
  },
  {
    id: 'sw-d-baraka-fruit-stall',
    scene: 'Before you go to the stall, Baraka plays the fruit seller so you can practise bargaining.',
    lines: [
      { speaker: 'baraka', textId: 'sw-s-dl-karibu-mama-matunda' },
      { speaker: 'learner', textId: 'sw-s-embe-bei-gani', distractorIds: ['sw-s-sawa-nitachukua', 'sw-s-mboga-bila-chumvi'] },
      { speaker: 'baraka', textId: 'sw-s-dl-embe-moja-shilingi-kumi' },
      { speaker: 'learner', textId: 'sw-s-dl-ghali-sana-punguza', distractorIds: ['sw-s-napenda-wali-na-samaki', 'sw-s-shilingi-kumi'] },
      { speaker: 'baraka', textId: 'sw-s-dl-sawa-shilingi-nane' },
      { speaker: 'learner', textId: 'sw-s-sawa-nitachukua', distractorIds: ['sw-s-mimi-sipendi-kahawa', 'sw-s-naomba-maji-mama'] },
      { speaker: 'baraka', textId: 'sw-s-dl-asante-sana-embe-tamu' },
      { speaker: 'learner', textId: 'sw-s-dl-asante-sana-kwa-heri', distractorIds: ['sw-s-kahawa-bila-sukari', 'sw-s-shilingi-kumi'] },
    ],
    review: 'draft',
  },
]

export const week: TrackWeek = {
  number: 3,
  title: 'Food and the market',
  outcome: 'By the end of this week you can order food and drink, say what you like, ask prices and buy politely at the market.',
  canSay: [
    { text: 'Naomba chai, tafadhali.', gloss: 'may I have some tea, please?' },
    { text: 'Kahawa bila sukari.', gloss: 'coffee without sugar' },
    { text: 'Napenda wali na samaki.', gloss: 'I like rice and fish' },
    { text: 'Sipendi nyama.', gloss: 'I don’t like meat' },
    { text: 'Embe, bei gani?', gloss: 'how much is the mango?' },
    { text: 'Ni ghali sana!', gloss: 'that’s very expensive!' },
    { text: 'Punguza kidogo, tafadhali.', gloss: 'lower the price a little, please' },
    { text: 'Sawa, nitachukua.', gloss: 'OK, I’ll take it' },
  ],
  status: 'ready',
  days: [
    {
      id: 'swahili-w3-d1', day: 1, title: 'At Neema’s café', outcome: 'Order tea, coffee, water and bread politely with naomba', minutes: 12, kind: 'learn',
      newItemIds: ['sw-chai', 'sw-kahawa', 'sw-maji', 'sw-maziwa', 'sw-sukari', 'sw-mkate', 'sw-naomba', 'sw-bila'],
      sentenceIds: ['sw-s-naomba-chai-tafadhali', 'sw-s-kahawa-bila-sukari', 'sw-s-chai-na-maziwa-tafadhali', 'sw-s-naomba-maji-mama', 'sw-s-mkate-na-kahawa-asante'],
      dialogueIds: [],
    },
    {
      id: 'swahili-w3-d2', day: 2, title: 'Rice, ugali and fish', outcome: 'Name everyday dishes and say what you like and don’t like', minutes: 13, kind: 'learn',
      newItemIds: ['sw-chakula', 'sw-wali', 'sw-ugali', 'sw-nyama', 'sw-kuku', 'sw-samaki', 'sw-maharagwe', 'sw-napenda', 'sw-sipendi'],
      sentenceIds: ['sw-s-napenda-wali-na-samaki', 'sw-s-sipendi-nyama', 'sw-s-napenda-ugali-na-kuku', 'sw-s-mimi-sipendi-kahawa', 'sw-s-naomba-wali-na-maharagwe'],
      dialogueIds: [],
    },
    {
      id: 'swahili-w3-d3', day: 3, title: 'Fruit, one and many', outcome: 'Ask for fruit by number and make the plural of embe and chungwa', minutes: 12, kind: 'learn',
      newItemIds: ['sw-matunda', 'sw-ndizi', 'sw-chungwa', 'sw-machungwa', 'sw-embe', 'sw-maembe', 'sw-nazi', 'sw-nyanya'],
      sentenceIds: ['sw-s-mimi-napenda-matunda', 'sw-s-embe-moja-tafadhali', 'sw-s-naomba-ndizi-tano', 'sw-s-nazi-mbili-na-chungwa-moja', 'sw-s-napenda-maembe-sipendi-nyanya'],
      dialogueIds: [],
    },
    {
      id: 'swahili-w3-d4', day: 4, title: 'How much is it?', outcome: 'Ask prices, understand shillings and say whether something is cheap or expensive', minutes: 12, kind: 'learn',
      newItemIds: ['sw-bei-gani', 'sw-shilingi', 'sw-pesa', 'sw-ghali', 'sw-rahisi', 'sw-sana', 'sw-soko', 'sw-duka'],
      sentenceIds: ['sw-s-embe-bei-gani', 'sw-s-shilingi-kumi', 'sw-s-maembe-ni-ghali-sana', 'sw-s-samahani-sina-pesa', 'sw-s-soko-rahisi-duka-ghali'],
      dialogueIds: [],
    },
    {
      id: 'swahili-w3-d5', day: 5, title: 'Bargain kindly, then buy', outcome: 'Say what you want, ask for a better price and close the deal', minutes: 15, kind: 'learn',
      newItemIds: ['sw-nataka', 'sw-sitaki', 'sw-punguza', 'sw-kidogo', 'sw-sawa', 'sw-nitachukua', 'sw-tamu', 'sw-mboga', 'sw-chumvi'],
      sentenceIds: ['sw-s-nataka-ndizi-tatu', 'sw-s-punguza-kidogo-tafadhali', 'sw-s-sawa-nitachukua', 'sw-s-mboga-bila-chumvi', 'sw-s-ndizi-ni-tamu-sana'],
      dialogueIds: ['sw-d-neema-order'],
    },
    {
      id: 'swahili-w3-d6', day: 6, title: 'Review: one mango, many maembe', outcome: 'Spell the week’s food words from sound, including JI-MA plurals like maembe and machungwa, the ch in chai and the gh in ghali', minutes: 12, kind: 'review',
      newItemIds: [],
      sentenceIds: ['sw-s-naomba-chai-tafadhali', 'sw-s-napenda-wali-na-samaki', 'sw-s-embe-moja-tafadhali', 'sw-s-naomba-machungwa-tafadhali', 'sw-s-maembe-ni-ghali-sana', 'sw-s-nazi-mbili-na-chungwa-moja', 'sw-s-punguza-kidogo-tafadhali', 'sw-s-sawa-nitachukua'],
      dialogueIds: [],
    },
    {
      id: 'swahili-w3-d7', day: 7, title: 'Conversation: market day in Mombasa', outcome: 'Buy fruit with Baraka’s help: ask the price, say it is too much, agree and pay', minutes: 14, kind: 'conversation',
      newItemIds: [],
      sentenceIds: ['sw-s-ndizi-ni-tamu-sana', 'sw-s-soko-rahisi-duka-ghali'],
      dialogueIds: ['sw-d-baraka-market-gate', 'sw-d-baraka-fruit-stall'],
    },
  ],
}
