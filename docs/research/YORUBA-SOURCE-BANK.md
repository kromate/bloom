# Yoruba source bank: conservative extraction

## Provenance

Primary scan: Foreign Service Institute, *Yoruba Basic Course: Student Text* (1963), 381 pages: [PDF](https://fsi-languages.yojik.eu/languages/FSI/Yoruba/Basic/FSI%20-%20Yoruba%20Basic%20Course%20-%20Student%20Text.pdf). Local extraction: `/private/tmp/yoruba_extract/yoruba.pdf`; page images read: `/private/tmp/yoruba_extract/pages/u-121.jpg`–`u-128.jpg`, `s-222.jpg`–`s-228.jpg`, `t-308.jpg`–`t-314.jpg` (PDF indices). Printed page numbers are included below.

The scan is useful for scope and grammar sequencing, but its typewritten FSI transcription uses marks and conventions that are not a safe modern Unicode source. Several strings in the earlier draft were normalized by eye. This corrected bank separates current Unicode phrases from FSI page cues.

## Safe modern learner subset

These forms come from the [Language Profiles Project Yoruba page](https://languageprofiles.ca/home/yoruba/), basic-phrase lines 323–342. That page provides a linked recording for each phrase. Preserve the displayed Unicode and source ID; do not substitute an FSI spelling.

| ID | Form | Gloss | Audio |
|---|---|---|---|
| LP-YOR-01 | `ẹ ǹlẹ́` | ‘hello’ | [WAV](https://languageprofiles.ca/wp-content/uploads/2023/05/Hello_yoruba.wav) |
| LP-YOR-02 | `Ó dábọ̀` | ‘goodbye’ | [WAV](https://languageprofiles.ca/wp-content/uploads/2023/05/good_bye_yoruba.wav) |
| LP-YOR-03 | `Ó dàárọ̀` | ‘till tomorrow (good night)’ | [WAV](https://languageprofiles.ca/wp-content/uploads/2023/05/good_night__till_tomorrow_yoruba.wav) |
| LP-YOR-04 | `Mó dúpẹ́` | ‘I thank you’ | [WAV](https://languageprofiles.ca/wp-content/uploads/2023/05/I_thank_you__I_am_grateful_yoruba.wav) |
| LP-YOR-05 | `A dúpẹ́` | ‘we thank you’ | [WAV](https://languageprofiles.ca/wp-content/uploads/2023/05/We_thank_you__w_are_grateful_yoruba.wav) |
| LP-YOR-06 | `Bẹ́ẹ̀ni` | ‘yes’ | [WAV](https://languageprofiles.ca/wp-content/uploads/2023/05/Yes_yoruba.wav) |
| LP-YOR-07 | `Bẹ́ẹ̀kọ́` | ‘no’ | [WAV](https://languageprofiles.ca/wp-content/uploads/2023/05/no_yoruba.wav) |
| LP-YOR-08 | `Kílorúkọ̀ o rẹ` | ‘What’s your name?’ | [WAV](https://languageprofiles.ca/wp-content/uploads/2023/05/what_is_your_name_yoruba.wav) |
| LP-YOR-09 | `Orúkọ̀ o mi ní Mọ́remí` | ‘My name is Mọ́remí’ | [WAV](https://languageprofiles.ca/wp-content/uploads/2023/05/My_name_is_Moremi_yoruba.wav) |
| LP-YOR-10 | `báwó ni` | ‘How are you?’ | [WAV](https://languageprofiles.ca/wp-content/uploads/2023/05/How_are_you_yoruba.wav) |
| LP-YOR-11 | `Dáadáa ni` | ‘it is good’(common response to ‘How are you?’) | [WAV](https://languageprofiles.ca/wp-content/uploads/2023/05/I_we_are_good_yoruba.wav) |
| LP-YOR-12 | `Ẹ káàbọ̀ (ẹ kú àbọ̀)` | ‘welcome’ | [WAV](https://languageprofiles.ca/wp-content/uploads/2023/05/welcome_yoruba.wav) |
| LP-YOR-13 | `E kúulé (ẹ kú ilé)` | ‘hope you had a great time at home’ (only said by something arriving from home) | [WAV](https://languageprofiles.ca/wp-content/uploads/2023/05/Had_a_great_time_at_home_yoruba.wav) |
| LP-YOR-14 | `Ẹ káàrọ́ọ̀ (ẹ kú àárọ̀)` | ‘good morning’ | [WAV](https://languageprofiles.ca/wp-content/uploads/2023/05/Good_morning_yoruba.wav) |
| LP-YOR-15 | `Ẹ káàsán (ẹ kú ọ̀sán)` | ‘good afternoon’ | [WAV](https://languageprofiles.ca/wp-content/uploads/2023/05/Good_afternoon_yoruba.wav) |
| LP-YOR-16 | `Ẹ káàlẹ́ (ẹ kú alẹ́)` | ‘good evening (lit: good night)’ | [WAV](https://languageprofiles.ca/wp-content/uploads/2023/05/Good_evening_yoruba.wav) |

The same page says high and low tones are marked with accents while mid tone is unmarked, and describes Yoruba as a three-tone language. It also links a native-speaker recording of the language name: [Yoruba_lg-name-recording.wav](https://languageprofiles.ca/wp-content/uploads/2023/05/Yoruba_lg-name-recording.wav).

## Raw-versus-editorial mismatch audit

The machine-readable raw extraction is `/private/tmp/bloom-yoruba-primary-phrases.json`. It preserves the HTML phrase cell, gloss cell, source URL and audio URL; no Unicode normalization was applied.

The earlier editorial table changed every phrase in at least one way: it NFC-like normalized combining marks (`ẹ ǹlẹ́` → `ẹ̀ ǹlẹ́`, `Mó dúpẹ́` → `Mo dúpẹ́`, `Kílorúkọ̀ o rẹ` → `Kí lórúkọ rẹ̀`), changed spacing/case (`báwó ni` → `Báwo ni`), and collapsed source alternatives into different forms. Those earlier forms are not literal current-page strings and are excluded from the raw bank. The raw page uses `Orúkọ̀ o mi ní Mọ́remí`; the earlier table changed this to `Orúkọ mi ni Mọ́remi`. The raw page’s `E kúulé (ẹ kú ilé)` gloss says “hope you had a great time at home” and adds “only said by something arriving from home”; the earlier table inverted this into an address to someone arriving from home. Keep the source gloss verbatim because the direction/subject wording is ambiguous without further editorial interpretation.

The source’s parenthetical forms are retained literally, including `Ẹ káàbọ̀ (ẹ kú àbọ̀)`, `Ẹ káàrọ́ọ̀ (ẹ kú àárọ̀)`, and the whitespace-collapsed `E kúulé (ẹ kú ilé)`. Do not select, rewrite, or modernize either side in Bloom without a separate editorial decision.

## What the FSI scan safely contributes

The FSI table of contents (PDF pp. 23–38) supports this foundation shape: tone drills first; Units 1–20 with short dialogues and tone/length morphophonemics; Units 21–49 with longer dialogues; then a phrase-book supplement. The following are page cues for original Bloom activities; the scan strings themselves require transcription/normalization review before display:

* PDF p. 122 / printed p. 84: time-of-day greetings and component words.
* PDF p. 123 / printed p. 85: leave-taking, `Àgò` “excuse me,” and “what is this?” dialogue.
* PDF pp. 223–225 / printed pp. 185–187: arrival, Lagos/Ibadan origin, name/identity and negative naming.
* PDF pp. 226–228 / printed pp. 188–190: student identity, calling/answering and object pronouns.
* PDF pp. 308–310 / printed pp. 270–272: repeat/speak-slowly repair, language-study statements and study difficulty.
* PDF pp. 311–314 / printed pp. 273–276: duration/number vocabulary, school/classroom instructions and a blackboard request.

## Explicit exclusions from the earlier bank

* Exclude the duplicate/conflicting FSI “work” greeting (old entry 8); use LP-YOR-12–16 for current greetings.
* Exclude the earlier blackboard request (old entry 31); its slash/alternative and FSI marks were not reliable enough for a learner-facing string.
* Do not label earlier candidates such as `Kí ni èyí?`, `Ọmọ Èkó ni mi`, `Àìná lórúkọ mi`, or `Ẹ pa ìwé yín` as literal scan text. They may be normalization candidates, but need a current editor/source check.

## Original Bloom pedagogy

Use LP-YOR-01–16 for audio discrimination, context matching, response selection and short substitutions. Use FSI page cues to design original lessons around tone awareness, greetings, identity/origin, repair, classroom requests and numbers without copying its dialogue order, prose or recordings. The modern source supports a 20-lesson foundation; it does not validate every additional phrase needed for a complete course.

No blanket native-review gate is attached to these source-labelled literal drills. Preserve each source’s exact Unicode/audio pair and source ID; do not turn an FSI transcription or unverified normalization into a current learner form.
