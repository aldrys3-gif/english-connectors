# English practice apps

Small web apps to practise English. Nothing to install: open the links in any browser (desktop or mobile). Hosted with GitHub Pages from the `main` branch, so every change pushed to `main` goes live in a minute or two.

## ▶ Try them online

| App | Link |
|---|---|
| 50 English connectors | **https://aldrys3-gif.github.io/english-connectors/** |
| Grammar practice | **https://aldrys3-gif.github.io/english-connectors/grammar/** |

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

Each topic has rules with examples, common mistakes (✗ / ✓), and practice exercises (fill in the blank and multiple choice). Includes a mixed quiz across all topics.

## Common features

- Optional **Spanish help** switch (floating button) with translations and explanations.
- Progress saved in the browser (localStorage).

## Run locally

No build step. From the repository folder:

```bash
python3 -m http.server 8080
```

Then open http://localhost:8080/ and http://localhost:8080/grammar/
