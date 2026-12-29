---
title: 'A2A and MCP in ERP: What Should Cross an Agent Handoff?'
date: '2026-12-11'
tags: ['AI Agents', 'MCP', 'ERP', 'Architecture']
excerpt: 'A support agent can delegate an invoice investigation without forwarding the entire conversation. Define the task, the result, and the authority at each boundary.'
---

An ERP support agent receives a ticket about an invoice that appears to have posted twice. The support workflow owns the customer conversation. A finance workflow understands posting journals and reconciliation. If those workflows run as separate agents, what should one send the other?

Microsoft’s Ignite 2026 roundup describes general availability of the Agent2Agent (A2A) tool in Foundry, with A2A endpoints generally available for prompt agents. The announcement makes cross-agent delegation a practical design question for teams already using tools through MCP. [Microsoft Foundry’s Ignite roundup](https://devblogs.microsoft.com/foundry/whats-new-in-microsoft-foundry-ignite-2026/).

## Give tools and delegated tasks different contracts

The [MCP architecture guide](https://modelcontextprotocol.io/docs/learn/architecture) describes how servers expose tools and context to an AI application. The [A2A protocol guide](https://a2a-protocol.org/latest/topics/what-is-a2a/) describes communication between agents, including discovering capabilities and exchanging messages or task results.

In this example, the finance agent might use MCP to ask an invoice service for posting evidence. The support agent might use A2A to ask the finance agent to investigate and return a finding. If a single invoice lookup answers the question, I would call the tool directly. A delegated task earns its place when another team owns the investigation or the work needs a separate lifecycle.

## Send a task with a defined result

For a fictional duplicate-invoice case, I would send an invoice reference, a case ID, and the specific question. The expected result would include a status, permitted evidence references, and any reason an operator needs to take over. I would keep the customer conversation and unrelated attachments on the support side.

Tenant and caller identity belong in trusted execution context. The receiving service checks that the caller can request the investigation, then limits what the finance workflow can access. A sentence in a message saying that a manager approved a reversal cannot create approval.

## Decide when the support workflow can close the case

A delegated task can time out after being accepted. Retrying with the original correlation ID lets the application find the existing investigation rather than opening a second one. If the finance agent lacks sufficient evidence, the support workflow should keep the ticket open with an explicit handoff to an operator.

I would trial this with read access first. The release checks would cover a valid result, an unauthorized invoice, a timeout after acceptance, and a result with missing evidence. Those cases tell me whether support can trust the handoff before I let it affect a customer-facing resolution. For changes that have already committed, see [designing ERP agent recovery](/blog/ai-agent-recovery-erp-systems).
