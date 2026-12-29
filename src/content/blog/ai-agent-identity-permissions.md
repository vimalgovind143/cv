---
title: 'AI Agents Need Their Own Identity: Permissions Beyond API Keys'
date: '2026-11-14'
tags: ['AI Agents', 'Security', 'ERP', 'Architecture']
excerpt: 'Give each agent a traceable owner and bounded authority. A practical ERP design for delegated access, tenant isolation, short-lived credentials, and revocation.'
---

# AI Agents Need Their Own Identity: Permissions Beyond API Keys

Imagine a support assistant retrieving invoices for an operator. It uses a shared service account that can read every company in the ERP database. The prompt says to respect tenant boundaries, but the credential does not enforce them.

The identity problem starts before the model chooses a tool. Who is acting, on whose behalf, and with what authority?

## Identity Is Becoming Part of Agent Infrastructure

IBM's 27 October 2026 announcement connects agent identities with ownership records, least-privilege access, and credential controls. It lists Agent Identity and Vault 2.2 as generally available, while some discovery and containment capabilities remain in preview. [IBM's announcement](https://newsroom.ibm.com/2026-10-27-ibm-introduces-identity-and-control-for-ai-agents%2C-securing-frontier-intelligence-for-the-enterprise).

My takeaway is an application design requirement rather than a recommendation to buy a particular platform: an agent needs an accountable identity, and every action still needs authorization.

## Separate the Agent From the Delegating User

For an illustrative invoice assistant, I would record the agent identity, authenticated operator, tenant, workflow, and execution ID separately. A background service may act under an explicitly assigned service role; an interactive assistant may act under delegated user authority. Those are different contracts.

For delegated work, the effective permission should be constrained by both what the user may do and what the agent workflow is allowed to do. A finance manager's broad permissions should not automatically grant a document-summary assistant payment authority.

The model would not supply trusted identity fields. The server would derive them from verified authentication and the active workflow.

## Enforce Tenant Boundaries at the Tool

My proposed invoice lookup would take an invoice reference as business input. Its execution context would carry the verified tenant and user identity independently.

```text
Request: look up invoice INV-1042
Trusted context: operator, tenant, agent, execution ID
Server: authorize access, apply tenant filter, retrieve permitted fields
Result: bounded invoice summary
```

A tenant name typed into a conversation cannot switch that trusted context. A result returned by another agent cannot grant a new permission either.

I would expose only fields necessary for the task. Identifying the caller correctly does not justify returning an entire customer record.

## Match Credentials to the Task Lifetime

Where the downstream system supports it, I would prefer credentials scoped to a specific workload with short validity. Renewal should require the workflow to remain authorized, rather than extending access indefinitely because the agent is still running.

Short-lived credentials reduce exposure, but expiry is not instant revocation. Depending on the token and service, cancellation may require disabling credential renewal, enforcing policy at a gateway, or checking authorization again before executing sensitive actions.

For older ERP integrations that only support a shared account, I would document that limitation, narrow the account's permissions, and enforce per-operation authorization in the integration layer. A modern identity label cannot repair an unrestricted backend credential.

## Approval Is Specific to an Operation

If the assistant proposes changing a credit limit, approval should bind the customer, tenant, proposed value, and record version. Reusing the approval after changing the target would violate its purpose.

The execution service should recheck permissions when committing the change. A user may lose access between proposing an action and approving it. Identity, approval, and current authorization each answer a separate question.

## Test the Withdrawal of Trust

Before release, I would disable the test agent during a paused workflow, remove the operator's role, and attempt a cross-tenant lookup. Each should stop at an enforced boundary and produce a useful audit event without exposing credentials.

For an action already committed, revocation prevents future access; it does not undo the change. That requires a separate [recovery design](/blog/ai-agent-recovery-erp-systems).

The goal is to make agent access understandable to the people who already own business permissions: a named owner, a defined purpose, limited authority, and a reliable way to stop it.
