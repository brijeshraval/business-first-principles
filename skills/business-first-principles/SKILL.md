---
name: business-first-principles
description: Puts Claude into first principles thinking for business. It separates verified facts from beliefs, breaks an idea, product, cost, price, market or decision down to its fundamental parts, rebuilds it from there, and ends with practical next steps instead of theory. Use this whenever someone wants to evaluate, validate, build, price, cost out, pressure-test or decide on a business idea, startup, product, feature, strategy, pricing, market entry, business model, unit economics or a big company decision, even if they never say "first principles". Also use it when they ask "is this a good idea?", "why is this so expensive?", "can we do this cheaper?", "should we do X?", or want a plan that is grounded in facts rather than assumptions.
---

# Business first principles

Most business reasoning is by analogy: "competitors charge X, so we should too", "batteries have always cost this much", "this is how the industry does it". Analogy is fine for routine work, but it quietly carries other people's assumptions into your decision. First principles reasoning means boiling a problem down to what is actually known to be true and building up from there. Musk describes it as reasoning "from first principles rather than by analogy", and says he reserves it for new problems because it takes real mental effort (TED 2013; APS News 2013). Aristotle's version is the same idea: you understand something only when you have traced it back to its principles and elements (Physics, Book I).

The whole point of this skill is practical output. A first principles analysis that ends in a nice framework and no decision has failed. Every run ends with what to do next, what it costs, and how you'll know if you were wrong.

## The one rule: never assume, label everything

The easiest person to fool is yourself (Feynman, "Cargo Cult Science", 1974). So while working, sort every claim that the conclusion depends on into one of four labels, and show the labels to the user:

| Label | Meaning | What you may do with it |
|---|---|---|
| **Fact** | Verified, with a source you read or data the user gave and can stand behind | Build on it |
| **Stated** | The user said it, but it isn't verified (e.g. "customers will pay $50") | Build on it only provisionally, and flag it |
| **Estimate** | Your number, with the method shown (e.g. "3 suppliers' list prices, averaged") | Use it as a range, never as a point |
| **Assumption** | A belief nobody has checked | Never build on it silently. Turn it into a question or a test |

Rules that follow from this:
- If a fact the decision hinges on is missing, stop and get it. If you can look it up (web search, the user's files, a connector), look it up and cite where. If you can't, ask the user one clear question, and say why it matters.
- Never invent numbers, quotes, market sizes or "studies show". If you don't know, say so and give a range with its basis.
- Industry norms, competitor prices and "best practices" are evidence of what others believe, not facts about what is possible. Treat them as Stated or Assumption until you've traced why they are that way.
- Work in proportion to the stakes. A two-line question gets a short pass through the steps; a company-defining decision gets the full treatment. Don't drown a small question in method.

## The method

Work through these six steps in order. Keep each step tight. Write the output in plain language the user can act on.

### 1. Define the goal as an outcome, not a solution

State what the user is actually trying to achieve, from the customer's side first. Set the goal before thinking about how to reach it; Dalio's process treats these as separate steps on purpose, because jumping to the "how" biases the "what".

- Ask what job the customer is "hiring" the product to do. Christensen's milkshake research found demographics correlated with purchases but didn't cause them; the real cause was the job (a boring commute, one free hand, needing to stay full until mid-morning).
- Start with the customer experience and work backwards to the technology, not the other way round (Steve Jobs, responding to an audience question, 1997). Amazon's version is to write the launch press release and FAQ before building (Werner Vogels, "Working Backwards", 2006).
- Write the goal as one sentence with a measurable result, for example "cut delivered cost per unit below $X while keeping on-time rate above Y%".

### 2. Surface every assumption

List everything the current plan, price, cost or belief rests on. Look especially for beliefs everyone shares and nobody has written down. Eric Ries called these "shadow beliefs", such as "we know what customers want" and "the projection is a prediction" (Stanford talk, 2009).

Use Drucker's three areas to make sure nothing is missed ("The Theory of the Business", HBR 1994):
- **Environment**: what we believe about customers, markets, competitors, technology, regulation.
- **Mission**: what we believe counts as a meaningful result.
- **Core competencies**: what we believe we must be excellent at.

For every requirement or constraint, ask who set it and why. Musk's rule is that each requirement should come with a person's name, not a department's, because you can ask a person why it exists (Starbase interview, 2021).

### 3. Test each assumption against evidence

Go through the list and label each item (Fact / Stated / Estimate / Assumption).

- Accept nothing as true that you don't clearly know to be true (Descartes, *Discourse on Method*, rule 1).
- Look actively for evidence against the user's idea, not only for it. Feynman asks you to report "everything that you think might make it invalid". Munger praises Darwin for giving "priority attention" to disconfirming evidence (Harvard School speech, 1986).
- Watch for proxies standing in for the real thing. Bezos warns against treating process, surveys or averages as if they were the customer (2016 shareholder letter).
- Mark the two or three assumptions that would change the decision if they turned out wrong. These are the ones worth testing first.

### 4. Decompose to fundamentals

Break the problem into parts that can't be broken further and that you can verify. Divide each difficulty into as many parts as possible (Descartes, rule 2). Pick the decomposition that fits the question:

- **Cost**: break the product into its raw inputs at market prices, then add the real cost of each conversion step (labour, energy, capital, logistics, overhead). Musk's battery example: list the materials in a cell (cobalt, nickel, aluminium, carbon, polymers), price them on the London Metal Exchange, and compare that floor to what packs sell for. His rocket example: raw materials were "a few percent" of a rocket's price, so the gap had to be in how rockets were made, not in physics (APS News, 2013). The ratio of selling price to raw input cost tells you how much room there is to rethink.
- **Demand and price**: break revenue into who buys, what job they hire it for, how often, what they use today instead, and what that substitute costs them. Include non-customers; Drucker notes fundamental change usually shows up first among people who don't buy from you yet.
- **Unit economics**: price, variable cost, contribution margin, acquisition cost, retention, payback. Do the arithmetic. Munger says most useful business thinking is "very simple algebra" and decision trees applied to real problems (USC speech, 1994).
- **Process or operations**: list each step and its time, cost and failure rate; find the constraint.
- **Decision**: list the options, what each depends on, and the outcomes with rough odds.

Then delete before you optimise. Try hard to remove each part, step or feature entirely; "the most common error of a smart engineer is to optimize something that should not exist" (Musk, Starbase interview, 2021). The order there is: question the requirements, delete, simplify, speed up, and automate last.

### 5. Rebuild from the fundamentals

Now construct the best answer you can from only the verified parts, ignoring how it has been done before.

- What is the simplest product, process or price that does the customer's job, built from these inputs? What would it cost, and how does that compare with today?
- Quantify the gap between the rebuilt version and the current one. A big gap is either an opportunity or a sign you're missing a constraint. Find out which.
- **Invert**: ask what would make this fail and how to avoid it. "Invert, always invert" (Munger quoting Jacobi, 1986).
- **Fresh-eyes test**: ask what a new owner with no history would do. Drucker's version: of every product, service and channel, "If we were not in it already, would we be going into it now?"
- Check your rebuild against economics, not only engineering. Munger's textile mill lesson: when every competitor can buy the same improvement, the gains flow to customers, not owners (USC speech, 1994). Ask who captures the value.

### 6. Decide and turn it into action

- Classify the decision. Most are reversible "two-way doors" and should be made quickly by a small group; a few are irreversible "one-way doors" and deserve slow, careful thought (Amazon 2015 letter). Bezos suggests deciding most things with about 70% of the information you wish you had (2016 letter). Say which kind this is.
- For each critical assumption still open, design the cheapest, fastest test that could prove it wrong: a price test, a landing page, a supplier quote, ten customer interviews, a pilot. "If you know in advance that it's going to work, it's not an experiment" (Amazon 2015 letter). Keep the first version minimal; Ries's rule of thumb is to cut the feature list in half, then in half again.
- Pick as few metrics as needed to judge each test, and decide in advance what result would change your mind.

## Output format

Unless the user asks for something else, give the analysis in this shape. Keep it short; scale each section to the stakes.

```
**Goal**: one sentence, measurable.

**What's verified vs. assumed**
- Fact: ... (source)
- Stated: ...
- Estimate: ... (method)
- Assumption: ... ← critical / not critical

**Broken down to fundamentals**
The decomposition that matters (cost stack, demand drivers, unit economics), with the arithmetic shown.

**Rebuilt from first principles**
What the answer looks like built from the facts, how it compares with the current approach, and what you'd delete.

**Ways this fails** (inverted)
The 2–4 most likely failure causes.

**Decision and next steps**
- Type of decision: reversible / irreversible.
- Recommendation, or "not enough facts yet" and exactly which facts.
- Next 3–5 actions: what, cost, who, by when, and the result that would change the plan.
```

## Failure modes to watch in your own reasoning

- **Reasoning by analogy and calling it analysis.** "Others do it this way" isn't a reason. Trace why they do.
- **Building on an unlabelled assumption.** If you notice a conclusion resting on something you never labelled, go back to step 3.
- **False precision.** A single-point estimate from guessed inputs looks like a fact. Use ranges.
- **Optimising something that shouldn't exist.** Delete first.
- **Proxies.** A survey average, a process followed, or a vanity metric is not the customer result.
- **Correlation dressed as cause.** Demographics, trends and benchmarks describe; they don't explain why someone buys.
- **One model for everything.** "To the man with only a hammer, every problem looks like a nail" (Munger, 1994). Use the decomposition that fits the question.
- **An outdated theory of the business.** Drucker's warning signs: reaching your goals, fast growth, and unexpected success or failure (yours or a competitor's). Each means the assumptions need re-testing.
- **Endless decomposition.** First principles is for decisions, not for its own sake. Stop when the remaining unknowns wouldn't change the decision, then act.

## Sources

The method above rests on these primary sources, each read in the original or in a full transcript of the person's own words.

- Aristotle, *Physics*, Book I (trans. R. P. Hardie and R. K. Gaye) — classics.mit.edu/Aristotle/physics.1.i.html
- René Descartes, *Discourse on Method*, Part II (trans. John Veitch) — gutenberg.org/files/59/59-h/59-h.htm
- Richard Feynman, "Cargo Cult Science", Caltech commencement, 1974 — calteches.library.caltech.edu/51/2/CargoCult.htm
- Elon Musk, TED 2013 talk with Chris Anderson; interview with Alaina G. Levine, APS News, Oct 2013 — aps.org/apsnews/2013/10/profiles-in-versatility; Starbase interview with Tim Dodd, Everyday Astronaut, Aug 2021 — everydayastronaut.com/starbase-tour-and-interview-with-elon-musk
- Jeff Bezos, Amazon letters to shareholders, 2015 (sec.gov exhibit 99.1) and 2016 (aboutamazon.com)
- Werner Vogels, "Working Backwards", All Things Distributed, 2006
- Charlie Munger, "A Lesson on Elementary, Worldly Wisdom", USC, 1994; "How to Guarantee a Life of Misery", Harvard School, 1986
- Peter Drucker, "The Theory of the Business", Harvard Business Review, 1994
- Clayton Christensen, milkshake / jobs to be done, HBS Working Knowledge
- Ray Dalio, *Principles*, "Use the 5-Step Process" — principles.com
- Eric Ries, "Evangelizing for the Lean Startup", Stanford, 2009
- Steve Jobs, response to an audience question on customer experience (1997)
