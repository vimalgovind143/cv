---
title: 'Context Engineering for Legacy ERP: Giving Coding Agents the Right Information'
date: '2026-11-14'
tags: ['AI', 'Agentic Development', 'ERP', 'Developer Tools']
excerpt: 'A coding agent needs the relevant domain rules, implementation paths, and verification steps. Build focused task context for legacy ERP work instead of feeding the model an entire repository.'
---

# Context Engineering for Legacy ERP: Giving Coding Agents the Right Information

A request to “fix payroll rounding” sounds small. In a mature ERP application, the answer may depend on currency precision, calculation order, posting rules, historical compatibility, and the export expected by another system.

An agent can produce convincing code while missing one of those constraints. My starting point would be to improve the task context before asking for a different implementation.

## Context Is More Than the Prompt

Anthropic describes context engineering as curating the information available during inference, including instructions, tools, retrieved material, and conversation history. Its guidance treats context as a limited resource and discusses selective retrieval, compaction, and persistent notes for longer tasks. [Read the engineering guidance](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents).

That guidance predates this month's product news. I see it as an established engineering practice worth applying to current coding-agent workflows, rather than a newly announced feature.

For ERP work, my interpretation is simple: the agent needs the applicable rule and the path to verify it, not every document mentioning payroll.

## Start With a Repository Map

I would keep repository-level instructions short enough to remain useful. They should explain the build commands, module boundaries, authoritative data sources, and where to find domain-specific guidance.

For a hypothetical payroll fix, a task brief could then narrow the scope:

```text
Goal: Correct rounding in the draft payslip calculation.
Read: Calculation service, currency policy, relevant regression tests.
Confirm: Approved rounding rule and the stage where it applies.
Constraints: Preserve posted payslips and the existing export format.
Verify: Boundary examples, totals, and draft-to-posted transition.
Report: Changed behavior, checks run, and unresolved assumptions.
```

This is an illustrative brief, not a description of a delivered project. If the approved rule cannot be found, I would resolve that question before allowing the agent to infer a payroll policy from nearby code.

## Distinguish Authority From Historical Evidence

Legacy repositories often contain contradictory examples. An old migration, a support workaround, and the current domain service can all describe different behavior.

For this task, I would identify the approved business rule, its effective period, and the executable tests that express it. A historical support ticket might explain why a workaround exists, but should not silently become the current requirement.

If the implementation disagrees with the approved rule, that disagreement belongs in the change report. Asking the agent to “follow existing patterns” without identifying which pattern is authoritative only hides the decision.

## Retrieve in Steps and Keep Data Boundaries

After locating the calculation service, I would let the agent inspect its direct callers and related tests. Database changes would require reading the relevant schema and migration conventions before editing them.

I would use synthetic examples that preserve the rounding edge case. Production payslips, credentials, and unrestricted database access are unnecessary context for reproducing a precision bug. Permission controls must be enforced by the execution environment; writing a restriction in the prompt is not an access-control mechanism.

Repository comments and imported documents can also contain instructions unrelated to the task. Treating them as evidence rather than automatically obeying them is part of reviewing what enters the agent's context.

## Preserve Decisions Across Sessions

For a longer change, my handoff note would contain the current objective, confirmed rule, affected files, checks already run, and remaining uncertainty. I would record decisions and evidence rather than a transcript of every attempted command.

The next session should still verify that the branch and relevant files match the handoff. Notes can become stale just like documentation.

The useful outcome is a reviewable patch with a clear reason for each behavior change. Giving an agent more information helps only when that information makes the engineering decision clearer.
