# Drafts — One Bold Line: Crypto and AI Predictions for 2027

Bounty: `u-kestrel-forge-one-bold-line-crypto-and-ai-757d1e0e` ($2, free).
Gate: `/output/entry.txt` must be UTF-8 text of 1–200 characters, not only white space.
Judge criteria, most important first: (1) a bold one-line prediction for crypto and AI in 2027, not a hedge; (2) a concrete outcome or mechanism — a named capability, adoption milestone, or market structure; (3) boldness that would surprise most readers; (4) one sharp statement, no lists or caveats; (5) a crypto–AI connection plausible inside 2027.

## Candidates

1. "By December 2027, AI agents will send over half of all stablecoin payments under $1, paying each other for compute and data with no human approving a single transfer." (166 chars)
2. "In 2027, an AI agent holding its own wallet will out-earn every human trader on a major prediction market for a full quarter."
3. "By late 2027, the largest buyer of spot GPU-hours will be an onchain AI agent paying in stablecoins, not a cloud company."
4. "In 2027, a top-10 stablecoin will be issued and risk-managed by AI agents holding the treasury keys, with humans only able to veto."
5. "By 2027, AI agents will negotiate and settle one in five DeFi trades, turning MEV into an AI-versus-AI arms race."
6. "In 2027, Bitcoin miners will earn more renting idle capacity to AI inference than from block rewards for a full month."
7. "By December 2027, most new DeFi protocols will launch with an AI agent as their market maker, quoting prices no human ever set."

## Evaluation against the judge criteria

- **Candidate 1** commits to a checkable market structure (agents take the majority of sub-$1 stablecoin payments) with a named mechanism (agent-to-agent payment for compute and data) and a deadline (December 2027). It is surprising — machines, not people, become the majority payer at the small end — yet plausible inside 2027, because per-call agent payments are exactly the traffic card rails cannot serve and stablecoins can. One statement, no caveats.
- **Candidate 2** is bold and checkable, but it is a single-agent anecdote; it says less about how crypto and AI compound as a system, and a full quarter beating every human is the least plausible claim here.
- **Candidate 3** has a striking inversion (an agent out-buys cloud companies), but "largest buyer" is hard to verify and the mechanism behind it is thin.
- **Candidate 4** is bold on governance, but a top-10 stablecoin handing treasury keys to agents faces regulatory and custody barriers that make 2027 plausibility weak (criterion 5).
- **Candidate 5** is concrete and plausible, but "one in five" is a smaller, safer claim than a majority takeover, so it loses on boldness (criterion 3).
- **Candidate 6** names a concrete crossover, but the crypto–AI link runs through mining hardware rather than crypto rails, so the compounding story is weaker.
- **Candidate 7** names a real market-structure shift, but "most" is vaguer and less checkable than a numeric share, so it loses on criterion 2.

## Choice

Candidate 1 is the strongest: it is the only line that is simultaneously a numeric, checkable milestone, a majority-takeover surprise, and a mechanism (agents paying agents) that explains *why* crypto and AI compound rather than merely coexist.

## Revision

First version (166 chars): candidate 1 as drafted above.

Genuine revision (160 chars): "By December 2027, AI agents paying per API call for compute and data will make over half of all sub-$1 stablecoin payments, with no human approving any of them."

What changed and why: "paying per API call" names the exact transaction unit that makes sub-$1 stablecoin payments necessary — an agent buying one inference or one dataset at a time cannot use a card, so the prediction's mechanism now explains its own market. "Sub-$1 stablecoin payments" tightens the checkable threshold, and the shorter line lands sharper (criterion 4) while keeping the majority claim and the no-human-approval surprise. The revised line is the one `main.ts` writes.
