# Why these lessons start with a few keys

The bumps on F and J give learners a way to find their place by feel. After that, the value of a key depends partly on what it lets someone type. For example, Russian Е and Н turn the first five letters into words like дело, одна and волна. Waiting for the entire home row would delay those words.

The first drills introduce a small group at a time. Generated drills prefer pairs found in that language’s practice vocabulary. Familiar words return among new ones. Russian has hand-written drills. Someone who can already find most keys can start at Real text and use the results to select practice.

## What changed in early coverage

Each version teaches 11 distinct letters by the end of lesson three. The table shows the share of Cyrillic letter occurrences those keys cover. For example, a word containing only one unfamiliar letter still contributes all of its familiar letters to the count.

| Language and sample | Cyrillic letters counted | Previous | Revised |
| --- | ---: | ---: | ---: |
| [Russian](https://github.com/UniversalDependencies/UD_Russian-SynTagRus/tree/r2.16) | 735,090 | 41.9% | 70.1% |
| [Ukrainian](https://github.com/UniversalDependencies/UD_Ukrainian-IU/tree/r2.16) | 80,816 | 45.6% | 65.5% |
| [Belarusian](https://github.com/UniversalDependencies/UD_Belarusian-HSE/tree/r2.16) | 78,512 | 45.8% | 59.8% |
| [Bulgarian](https://github.com/UniversalDependencies/UD_Bulgarian-BTB/tree/r2.16) | 69,621 | 48.5% | 75.6% |
| [Macedonian](https://github.com/UniversalDependencies/UD_Macedonian-MTB/tree/r2.16) | 5,069 | 35.6% | 71.2% |
| [Kazakh](https://github.com/UniversalDependencies/UD_Kazakh-KTB/tree/r2.16) | 48,658 | 42.1% | 68.3% |
| [Kyrgyz](https://github.com/UniversalDependencies/UD_Kyrgyz-KTMU/tree/r2.16) | 65,880 | 41.7% | 67.7% |

To reproduce, take the sentence text from the lines starting with `# text = ` in each linked Universal Dependencies release’s `*-ud-test.conllu` file, lowercase it and count characters matching JavaScript’s `\p{Script=Cyrillic}`. Divide the occurrences of characters in the first three lesson focus lists by that total. Compare against commit `e1f83de`.

These samples informed the ordering, so this is a descriptive comparison. Genre and spelling conventions affect the numbers. The Macedonian sample is especially small. The Serbian and Uzbek samples used Latin script, and equivalent Mongolian and Tajik samples were unavailable. Those four courses use the app’s Cyrillic vocabulary and physical keyboard positions.

## What still needs learner testing

[Keybr’s guided lessons](https://github.com/aradzie/keybr.com/blob/master/packages/keybr-lesson/lib/guided.ts) offer a useful implementation comparison for letter frequency and individual key performance. Here, learners can choose any lesson. The trainer suggests repeating below 95% accuracy and revisits missed letters in familiar words after one and three completed runs when possible. These are adjustable teaching choices.

For background on distributing practice across sessions, see Baddeley and Longman, [The Influence of Length and Frequency of Training Session on the Rate of Learning to Type](https://doi.org/10.1080/00140137808931764). Short sessions on separate days and the in-app review intervals are distinct decisions.

To measure learning, compare equal practice time across lesson orders, then test accuracy and speed on unseen passages the next day. Compare physical keyboards and phones separately. The coverage figures alone cannot establish a gain in typing speed or retention.
