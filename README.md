# English practice apps

Small web apps to practise English. Nothing to install: open the links in any browser (desktop or mobile). Hosted with GitHub Pages from the `main` branch, so every change pushed to `main` goes live in a minute or two.

## ▶ Try them online

| App | Link |
|---|---|
| 50 English connectors | **https://aldrys3-gif.github.io/english-connectors/** |
| Grammar practice | **https://aldrys3-gif.github.io/english-connectors/grammar/** |
| Job interview English (STAR) | **https://aldrys3-gif.github.io/english-connectors/interview/** |

## 50 English connectors (`/`)

- Each connector: short English tip, 2 examples, 2 fill-in-the-blank exercises.
- Mixed practice: 10-question multiple-choice quiz.

## Grammar practice (`/grammar/`)

Topics so far:

1. Past Simple: regular verbs (-ed), spelling, -ed pronunciation, irregular verbs, negatives and questions.
2. Articles: a / an / the / no article.
3. Verb patterns: to + verb, verb + -ing, after prepositions and modal verbs.
4. Singular, plural & uncountable: people/someone, strengths, advice/information/software, many/much, a few/a little.
5. Present Perfect vs Past Simple: have + participle, for/since, experience vs finished time.
6. Questions: word order, do/does/did, subject questions, polite questions, asking to repeat.
7. Data centre & IT vocabulary: hardware, RAID and reliability, work processes, with pronunciation.
8. Phrasal verbs: set up, back up, look into, figure out, run out of… and where «it» goes.
9. Prepositions: in / on / at for time and place, for/since/during/ago, by bus, arrive in/at, fixed combinations.
10. Confusing words: make/do, say/tell, watch/wash, borrow/lend, remember/remind, hear/listen, false friends.

Each topic has rules with examples, common mistakes (✗ / ✓), and practice exercises (fill in the blank and multiple choice). Includes a mixed quiz across all topics.

## Job interview English (`/interview/`)

- The STAR method (Situation, Task, Action, Result): rules, useful phrases, exercises.
- Model answers for common questions (about me, why this company, strengths, why I left, questions to ask).
- Five model STAR stories to adapt (fixing a server, improving a process, working under pressure, teamwork, a mistake).
- **Your answers**: write your own answer to 10 common questions. Saved in the browser, with word count, speaking time, and an automatic check for common mistakes.

## Common features

- **Main drop-down menu** at the top of every page (`menu.js`) to jump to any app, topic or quiz.

- Optional **Spanish help** switch (floating button) with translations and explanations.
- Progress saved in the browser (localStorage).

## Run locally

No build step. From the repository folder:

```bash
python3 -m http.server 8080
```

Then open http://localhost:8080/ and http://localhost:8080/grammar/
