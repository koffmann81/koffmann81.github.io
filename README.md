# Daily Learning

A small, phone-friendly daily quiz hosted on GitHub Pages. Each round has one rotating question from each topic. Progress and missed questions are saved in the visitor's browser; the site has no account or server.

## Add or edit quiz content

Open [questions.js](questions.js). The first four topic groups are ready to edit. To add a topic, copy one topic object and give it a unique `id`, a full `title`, a short `shortTitle`, a one-character `symbol`, and a `questions` list.

Each question needs a unique `id`, a `prompt`, four `options`, an `answer` number, and an `explanation`. Answer numbers start at zero: first option is `0`, second is `1`, third is `2`, fourth is `3`. A `source` link is optional. Keep factual sources trustworthy, especially for fixed-income material.

The app automatically adds every topic to the daily rotation. It does not need a build step. After editing, commit the change and GitHub Pages will publish it.

## Where progress lives

Quiz answers, streaks, and missed questions are stored in local browser storage on that device. They are not synced between browsers or phones. Clearing that browser's site data will reset progress.
