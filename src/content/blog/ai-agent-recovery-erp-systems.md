---
title: 'When an AI Agent Makes the Wrong Change: Designing Recovery for ERP Systems'
date: '2026-11-14'
tags: ['AI Agents', 'ERP', 'Architecture', 'Production']
excerpt: 'Permissions reduce risk, but recovery handles what happens after an authorized action goes wrong. Design audit trails, compensating actions, and recovery drills around the business operation.'
---

# When an AI Agent Makes the Wrong Change: Designing Recovery for ERP Systems

Imagine an assistant updates the wrong customer's credit limit. The user had permission, the tool accepted a valid request, and the database committed successfully. Nothing crashed. The business result is still wrong.

For an ERP workflow, I would design recovery alongside the action itself. Preventing unauthorized writes and recovering from mistaken authorized writes solve different problems.

## Why Recovery Is Becoming an Agent Requirement

On 10 November 2026, Commvault announced AgentRecover capabilities intended to audit agent actions and recover affected resources across Microsoft Foundry and Amazon Bedrock AgentCore. Its announcement targets Foundry early access for November and AgentCore for December; it does not establish that those integrations are already generally available. [Read the announcement](https://ir.commvault.com/node/24731/pdf).

My engineering takeaway is broader than a particular product: restoring an agent's configuration is insufficient if it has already changed customer records, dispatched messages, or triggered another service.

## Record the Business Operation

For the hypothetical credit-limit workflow, I would record:

- A stable operation ID linking the request, approval, and tool execution.
- The authenticated user, tenant, and agent configuration version.
- The selected customer and proposed change.
- The relevant before-state, record version, and committed result.
- Downstream events and their delivery state.

The authoritative record should describe what the application actually committed. A model's explanation of what it intended to do is useful context, but cannot substitute for that record. Sensitive values would need restricted access and an explicit retention policy.

## Decide What Can Be Reversed

Consider three possible outcomes:

| Action                       | Recovery approach I would consider                                            |
| ---------------------------- | ----------------------------------------------------------------------------- |
| Unsubmitted approval draft   | Cancel the draft and retain its history.                                      |
| Incorrect customer setting   | Apply an authorized corrective change after checking for intervening updates. |
| Posted financial transaction | Use the system's approved reversal or adjustment workflow.                    |

These are proposed design choices, not universal accounting rules. Finance and operations owners must define the valid correction for their system.

A blanket database restore could erase unrelated legitimate work. Even restoring one old field value can overwrite a later human correction. Recovery therefore needs concurrency checks and a fresh authorization decision.

## Contain the Incident Before Replaying Work

My incident sequence would be to stop new actions from the affected workflow, identify operations already in flight, and reconcile their actual outcomes. Only then would I decide which corrections are safe.

An interrupted request might have succeeded downstream. Replaying it immediately could duplicate the effect. Stable operation IDs and status lookups help separate “not completed” from “completed but not acknowledged.” See the related article on [retries and idempotency](/blog/retries-idempotency-business-operations).

An email already delivered cannot be unsent through a database rollback. A payment accepted by an external provider needs that provider's supported reconciliation and correction process. A recovery screen should make those limits visible.

## Rehearse Recovery With a Concrete Scenario

Before enabling this assistant to write, I would run a drill: change a test customer's limit, interrupt the response, then make a legitimate human update before attempting recovery.

The drill should establish whether support can identify the original operation, avoid duplicate execution, preserve the human update, and document the correction. I would measure time to containment and reconciliation, not just whether a backup exists.

For business software, recovery is complete when the resulting state is understood and accepted by the responsible people. Restarting the agent is only one step.
