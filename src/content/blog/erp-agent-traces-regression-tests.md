---
title: 'Turn ERP Agent Traces Into Regression Tests'
date: '2026-12-11'
tags: ['AI Agents', 'ERP', 'Production', 'Developer Tools']
excerpt: 'Capture the business failure in a reproducible evaluation case, compare the proposed fix with the current agent, and release only when the behavior improves.'
---

An inventory assistant tells a support engineer that a warehouse has 24 units available. The number is accurate for stock on hand, but reservations leave only six units available to promise. The answer sounds clear, and the lookup succeeded. The workflow still failed.

At Ignite 2026, Microsoft reported general availability for Foundry Insights and multi-turn evaluation, alongside preview capabilities for connecting recurring findings to Agent Optimizer. Microsoft describes a workflow where the team evaluates proposed changes and decides what goes into production. [Microsoft Foundry’s Ignite roundup](https://devblogs.microsoft.com/foundry/whats-new-in-microsoft-foundry-ignite-2026/).

## Preserve the decision that failed

For this fictional case, I would capture the intent, the tool selected, the key fields it returned, the version of the agent, and the result shown to support. Then I would replace production identifiers and values with synthetic fixtures that preserve the distinction between on-hand and available stock.

The test should define observable behavior: given a particular warehouse and item, report available-to-promise, acknowledge reservations when relevant, and decline to give a quantity if the evidence is missing. I would also include a separate case where the operator explicitly asks for on-hand stock, so the fix does not make the assistant answer every inventory question with the same number.

## Fix the layer responsible

If the tool returns both values but names them ambiguously, clarify its contract. If the retrieval layer opens the wrong warehouse, fix the selection and check authorization in the application. If the evidence is correct and the model selects the wrong field, test a targeted instruction change.

I would replay the old and candidate versions against the same fixtures, including a follow-up that changes the requested warehouse. For any workflow capable of writing records, evaluation should run against isolated or simulated tools so a replay cannot affect live stock.

## Review the result before promotion

I would review task completion, correct tool selection, unsupported claims, and how often the system hands work to an operator. Latency and cost matter once the workflow meets the quality bar. A quicker answer that confuses on-hand with available stock saves time only until someone has to correct the order.

Once approved, I would version the change and retain the failing fixture. That fixture gives the next model or tool upgrade a concrete business rule to preserve. The same discipline applies when [evaluating a grounded assistant before a model change](/blog/evaluating-grounded-ai-assistants).
