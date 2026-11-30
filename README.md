# Experiment Metrics Comparator

![Screenshot of the example running in the browser](docs/preview.png)

Compare paired baseline and candidate scores by observation ID before writing an experiment summary.

[Live demo](https://skdas20.github.io/experiment-metrics-comparator/) · [Usage guide](docs/usage.md)

## How do I try the example?

Open the demo, select **Load example**, then **Compare observations**. The sample pairs by ID even though row order changes and reports a mean paired change of +0.5000.

## Features

- Matches by ID and flags duplicate or mismatched observations.
- Reports paired differences, both mean scores, and increase/decrease counts.
- Local processing and Markdown export with no sign-in.

## How do I run my own copy?

Use this GitHub template and clone your copy. Run `npm run build` using Node.js 24 and serve `out/` with any static server. There are no runtime packages.

## FAQ

**What are the limits?** Descriptive only. It does not infer statistical significance, fix biased samples, or decide whether a higher value is better.

**Where is my data sent?** Text stays in this browser tab and clears when you reload. Download a copy before leaving.

**How do I hide the credit?** Clear **Show template credit**. It also removes the credit line from future exports. Please keep it if you can.

## Built with this template

- [Official example](https://skdas20.github.io/experiment-metrics-comparator/)

Have an adaptation to share? Open a PR with a public link and a sentence describing it.

[MIT](LICENSE)
