---
type: Article
title: "Day 18 | The Hidden Cost of Unused DAX Measures"
description: "The Ghosts of Measures Past | The North Pole Data Crisis"
tags: [reference]
status: stable
---

# Day 18 | The Hidden Cost of Unused DAX Measures

The Ghosts of Measures Past | The North Pole Data Crisis

Have you ever searched a Power BI semantic model for a measure and found several versions with almost the same name?

Unused, duplicated and unclear measures can make a model harder to understand and maintain. But a safe cleanup requires more than finding a measure that looks old: we also need to understand its purpose, dependencies and possible external consumers.

**Today's learning:**

- Recognize how accumulated measures contribute to technical debt.
- Search for existing measures before creating new ones.
- Investigate dependencies and confirm usage with owners.
- Test changes safely and plan how to restore the original.

## Meanwhile, at the North Pole...

Deep inside the North Pole's semantic model, Pixel found a familiar measure.

`Total Gifts`

Beside it was another.

`Total Gifts New`

Then:

`Total Gifts Final`

`Total Gifts Final Really`

`Total Gifts Final Really DO NOT DELETE`

Clara stared at the list.

"Which one is correct?"

Pixel whispered.

"We don't speak about that."

Over the years, the North Pole had created hundreds of measures without regularly reviewing whether they were still needed.

Some had been replaced. Others had been created for presentations that no longer existed.

Santa refused to delete anything.

"What if we need it next Christmas?"

"Some of these measures haven't been used in years," Pixel replied.

"Then let's archive them."

Pixel opened a folder called Archive_2022.

It contained 347 measures.

Santa considered the situation.

"Perhaps we need an archive for the archive."

Clara reached for her coffee. After a huge sip she proposed a controlled cleanup.

Pixel used Measure Killer to identify potentially unused objects. Together, they investigated dependencies, considered external usage and tested the model before removing confirmed obsolete objects.

They kept the measures that still served a purpose.

They documented the important ones.

They also agreed on naming conventions and a regular maintenance process.

Meanwhile, ELF-GPT had made an exciting discovery.

"I've discovered skills!"

Clara looked up.

"Skills?"

"Reusable instructions. Instead of asking me to do the same thing repeatedly, you can teach me how to approach specific tasks."

"That actually sounds useful."

"I've already created 147."

Clara looked at Pixel.

Pixel looked at the list of unused measures.

Neither said anything.

ELF-GPT processed the silence.

Skill #148 created: Check whether an existing skill can be reused before creating a new one.

By the end of the day, Pixel could find what he needed without searching through multiple generations of the same calculation.

"How does it feel?" Clara asked.

"Like cleaning out the attic."

"Except the attic calculates Christmas."

Pixel nodded.

"I think we should schedule a regular maintenance session."

Clara smiled.

She hadn't even needed to suggest it.

Pixel was beginning to understand that maintaining existing solutions was just as important as building new ones.

Clara added another note to her notebook:
Not everything we once needed still deserves a place in our model.

Meanwhile, ELF-GPT began reviewing his collection of skills.
He discovered several duplicates. It was going to be a long evening...

## Beyond the North Pole

Adding another measure before checking what already exists can create confusion and more maintenance. Search the model and reports first, and make sure you understand the purpose of any existing calculation before deciding whether a new one is needed.

Dependency and usage tools can help identify possible consumers, but they may miss some uses. Confirm with owners, including possible external consumers, before renaming or retiring anything.

Test proposed changes in a copy, validate dependent reports and keep a way to restore the original. Regular maintenance is valuable; deleting everything that merely looks unused is not.

**Clara's question:** Are we creating a new solution because one is needed, or because we cannot find the existing one?

## Your mission

![Day 18 North Pole Mission Mail: Stop collecting measures like Christmas ornaments. Identify one potentially obsolete measure and check its dependencies before removing it.](../../Christmas%202026/Day_18.webp)

Review five measures that seem unused or unclear:

1. For each measure, investigate its meaning, owner and known dependencies or usage.
2. Label it active, duplicate, uncertain or a retirement candidate.
3. Ask the owner to resolve uncertain cases before removing anything.
4. Record the decision and a rollback plan. Test any proposed change in a copy and validate dependent reports.

## Continue the story

Tomorrow, Clara brings Santa a rather unusual Christmas tree. Can its branches help connect departmental KPIs to a shared objective?

Explore all chapters and daily missions:
[The North Pole Data Crisis Christmas Calendar](https://www.jasminsimader.com/christmas-calendar-2026/)

---

## Substack Note

Every Power BI model seems to have a measure with "Final" in its name.

And another called "Final Really DO NOT DELETE."

At the North Pole, Pixel and Clara investigate a growing collection of forgotten measures while ELF-GPT discovers that reusable skills can accumulate just as quickly.

Day 18 of The North Pole Data Crisis is coming soon.

Because maintaining what already exists is just as important as creating something new.

## Substack article description

Pixel uncovers the North Pole's forgotten DAX measures. Learn how to identify technical debt and investigate dependencies before safely changing a semantic model.

## Wiki-Navigation

- [Zur zentralen Wissensnavigation](../../../index.md)

## Calendar Hub

- [The North Pole Data Crisis calendar](../../../Knowledge/Christmas 2026/index.md)
- [Matching calendar story](../../../Knowledge/Christmas 2026/Day_18.md)
