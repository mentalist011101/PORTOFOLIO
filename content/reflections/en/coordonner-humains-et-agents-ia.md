---
title: Coordinating humans and AI agents
short: Humans and AI agents
summary: On VidP-Edge, I coordinated a team of four students and four AI agents. The code was never the problem. The coordination was.
---

In December, on our cloud computing project, four AI agents were writing code in parallel while our team of four students reviewed it. I reviewed and merged every pull request myself. After a few days, I realised I was spending almost no time programming. I was spending my time deciding.

This post is about what worked, what broke, and why I don't think it is a quirk of our project.

## What broke

The first problem was not the quality of the code. The agents wrote tests, made them pass and opened clean PRs. The problem was consistency between them.

Two agents reading the same interface can understand it in two ways. Each one produces a correct PR, and the two together do not work. Worse, several PRs touched the same files (the README, the project log). Merged in the wrong order, they conflicted, and one agent had to be sent back to fix what another had just changed.

The second problem was sillier. One evening, the agents all stopped at once: the account's usage limit had been reached, and part of their work had not been pushed to GitHub. Work that isn't pushed doesn't exist. Since then, the first instruction when they resume is always the same: push first, then carry on.

The third problem was me. Four agents each asking their own questions is too much to follow for one person who also has classes. I moved to three active agents, with a simple rule: decide alone, and only ask me about three things — the interface contract, a deletion, or a change of scope.

## What worked

Three tools, all very low-tech.

**An interface contract written before the code.** The format of the messages between the Edge and the Cloud is described in a shared code file and in a document. When an agent asked how to describe the pieces of the original video, I made the call, the contract was updated, and only then did the agents write code. A question settled once in the contract saves four interpretations.

**A decision log.** Every decision goes in it, with the options set aside and the reason. We held a dozen architecture debates before writing the first line. For an agent that starts from scratch at every session, this log is the project's memory. For us too, as it happens.

**An explicit merge order.** At every checkpoint, the list of PRs to merge and their order. It sounds bureaucratic. It is what made most of the conflicts disappear.

One night, I even handed merging over to an agent, with written rules: green checks, no conflicts, no PR touching the contract without a decision recorded in the log. Thirteen PRs were merged that night. It was only possible because the rules already existed on paper.

## Value is shifting

What I went through on a small scale looks a lot like what recent studies describe.

In July 2025, the [Stack Overflow survey of more than 49,000 developers](https://stackoverflow.blog/2025/07/29/developers-remain-willing-but-reluctant-to-use-ai-the-2025-developer-survey-results-are-here/) found that 80% of them used AI tools, but only 29% trusted their accuracy. The top frustration, cited by 45% of respondents: solutions that are "almost right, but not quite". Almost right is exactly what costs verification time.

The same month, the organisation METR published [a controlled trial](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/) with 16 experienced developers: with AI, they took 19% longer, while believing they had been 20% faster. METR itself points out that this result is dated. In [its February 2026 update](https://metr.org/blog/2026-02-24-uplift-update/), it explains that it has to revise its protocol, in particular because more and more developers refuse to take part if they have to work without AI. What I take from it is the gap between the feeling of speed and the measurement: we are not good at judging for ourselves what the tool saves us.

In September 2026, [the report by Qodo](https://www.qodo.ai/blog/state-of-ai-code-quality-report-2026/), a company that sells code review tools (which is a reason to read its figures with caution), surveyed 500 developers and 300 managers in the United States. For 26% of each group, reviewing and validating AI-generated code is the main constraint on delivery. Only 35% of developers say that agents always follow their organisation's standards.

Finally, the [August 2026 update of the Stanford study](https://digitaleconomy.stanford.edu/news/canariesaug26/) by Erik Brynjolfsson, Bharat Chandar and Ruyu Chen, based on ADP payroll data, shows that in June 2026 employment of 22-to-25-year-olds in the occupations most exposed to AI was about 19% below that of their peers in less exposed occupations. Experienced workers show no comparable gap. The authors insist that these are descriptive trends, not proof of cause.

Put together, these figures tell the same story as my December. Producing code costs less and less. What keeps its value is knowing what to build, checking that it is right, and deciding when two correct solutions don't fit together.

## What I take from it

For a student like me, this is both worrying and clarifying. Worrying, because the tasks that used to go to beginners are the ones agents do best. Clarifying, because what there is to learn becomes sharper: writing a specification nobody can misread, keeping a record of your decisions, and being able to say no to a PR that passes the tests but breaks everything else.

Agents speed up execution. They don't replace someone who decides, and they make that person much more visible when they are missing.
