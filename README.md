<p align="center"><img src="https://avatars.githubusercontent.com/u/372923517?s=64&amp;v=4" width="64" height="64" alt="Axolotl Markets logo"></p>
<h1 align="center">Axolotl Markets</h1>
<p align="center"><em>A fundamental approach to trading uncertainty.</em></p>

Axolotl Markets is an independent research project based in Chicago. We study how company fundamentals can help us estimate the probability of events traded in prediction markets.

**Can an exchange beat revenue expectations even if trading volume falls?** A shift toward contracts that earn higher fees could make the difference. Our first research question is how much the mix of products changes the odds of crossing a quarterly revenue threshold.

## What we're building

| Section | First project | Question |
| --- | --- | --- |
| **Data** | Prediction Markets Monitor | How does each venue's share of trading change when we exclude sports? |
| **Research** | Exchange earnings preview | How much revenue does the exchange earn per contract across product lines? |
| **Trading** | Forecast journal | When we assign a 70% probability, how often does the event happen? |
| **Labs** | Visualizing Uncertainty | How can a logo show both the odds and the uncertainty behind them? |

### Labs preview · The two O's in AXOLOTL

In the proposed wordmark, the first O fills to the probability of **Yes** and the second fills to the probability of **No**. At 70%, the rings split 70/30. At 50%, they match.

A second experiment uses a cloud of pink dots to draw the axolotl. The dots move most at 50/50 and settle as one outcome becomes more likely. The measure behind that motion is *binary entropy*. The first demo will use a slider and simulated probabilities.

## How we'll evaluate forecasts

1. **Define the event.** Record the exact threshold, deadline and source that determines the outcome.
2. **Make a forecast.** Save the estimate, assumptions and timestamp before the result is known. Record the market price separately, including the venue and time.
3. **Check the result.** Compare both estimates with the outcome. Keep misses in the record and explain what changed.

For each public dataset, we'll document the source, units, update time and any gaps in coverage. We'll publish only data we have permission to share. Simulations, paper trades and live results will be labeled separately.

## Website development

**Current stage** · This README is the first public page. The dashboards, research reports and interactive logo are planned. No live trading results have been published.

| Milestone | Files and tools |
| --- | --- |
| Project overview | `README.md`, published through GitHub Pages |
| Homepage and navigation | `index.html` for content, `css/` for styling and `js/` for interactions |
| Section pages | `data/`, `research/`, `trading/` and `labs/` |
| First interactive demo | A probability slider, two rings and a reduced-motion option |

**Local preview** · Open `README.md` in VS Code and press `Ctrl+Shift+V` on Windows to preview the formatted page. No packages or API keys are required.

---

[LinkedIn](https://www.linkedin.com/company/144288477/) · [Report an issue](https://github.com/axolotl-markets/axolotl-markets.github.io/issues) · [Source code](https://github.com/axolotl-markets/axolotl-markets.github.io)

© 2026 Axolotl Markets. For research and education only. Nothing here is investment advice.
