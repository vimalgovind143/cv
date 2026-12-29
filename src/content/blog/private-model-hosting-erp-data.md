---
title: 'Private AI for ERP: How to Host a Model Without Sending Business Data Outside'
date: '2026-12-11'
tags: ['AI', 'ERP', 'Infrastructure', 'Enterprise', 'Production']
excerpt: 'A practical design for running model inference, document retrieval, and ERP tools inside an approved network, with a read-only pilot and checks for hidden outbound data flows.'
---

A payroll team wants an internal assistant that can explain how an allowance is calculated. The company is comfortable running AI on its own infrastructure, but payroll records, employee questions, and retrieved documents must stay inside its approved boundary. Where should the model run, and what else needs to stay local?

I would start with a smaller problem: answer questions from approved ERP support documentation. A user who asks about their own payslip goes through the existing authenticated application. This makes the first pilot useful without giving a model direct access to payroll data.

## Decide where processing is allowed

- **Inference must run on company premises.** Self-host model weights on an internal server. Place retrieval, storage, tools, and logs inside the same approved boundary.
- **A company-controlled cloud environment is permitted.** Run the model on private compute in the approved cloud account and region. Use private networking and review where backups, telemetry, and supporting services run.
- **The requirement is private network access and managed processing is approved.** Consider a managed endpoint with private connectivity. Review the provider's processing locations, retention, and service terms before sending company data.

A private endpoint governs how traffic reaches a service. It does not move the service's inference into your data center. I would rule out managed inference for an on-premises-only policy, even if traffic never traverses a public endpoint. [Microsoft’s private endpoint networking guide](https://learn.microsoft.com/en-us/azure/foundry-classic/openai/how-to/network?view=foundry-classic).

## Put the application in charge of what the model sees

For a .NET ERP system, I would put an authenticated ASP.NET Core service between employees and the model server. A request would follow this path:

```text
Employee → Internal ASP.NET Core API → Permission-filtered retrieval
                                   → Internal model server
                                   → Answer with document references
```

The API would obtain the user's company and role from verified identity. Retrieval would filter by those permissions before sending excerpts to the model. The API would limit the amount of context supplied, return links to the source documents, and ask the user to contact support when evidence is missing.

Keep the ERP database behind existing services. If the pilot eventually needs to explain one payroll exception, add a narrow read operation that checks permission for that employee and returns only the relevant fields. The payroll engine remains responsible for calculating amounts. Retrieved documents and tool results can contain misleading instructions, so permissions and tool restrictions must be enforced in application code.

## Pick a model and serving runtime for the workload

I would use **Ollama** for a workstation pilot with synthetic data. Ollama documents a local-only mode using `OLLAMA_NO_CLOUD=1`, which disables its cloud models and web search. Provision the model before restricting outbound access, and verify that the actual model selected is local. The local-only setting covers Ollama, so surrounding services still need their own network controls. [Ollama local FAQ](https://docs.ollama.com/faq).

For a shared internal GPU service, **vLLM** is another option when the chosen weights and serving hardware are supported. IBM publishes a model card for Granite 4.0 H Small with an Apache 2.0 license and a vLLM serving example. I would treat it as a candidate, verify the exact artifact and license, and compare it with a smaller option using the same internal evaluation set. An API that follows OpenAI's request format can still run entirely on a private server. Point the application at that server and verify the destination in deployment. [IBM Granite model card and serving example](https://huggingface.co/ibm-granite/granite-4.0-h-small).

Size the service from representative requests. Test peak concurrent users, realistic document lengths, time to first token, total response time, and the GPU memory used under load. Context length and concurrency can make a model that fits on one workstation unsuitable for a shared service. Include hardware, electricity, monitoring, maintenance, and recovery in the cost comparison.

## Trace every path by which data could leave

- **Retrieval and indexing.** Document parsing, embedding generation, reranking, and the vector index run inside the approved environment. Indexes and backups have the same access restrictions as the inputs.
- **Model and networking.** The serving host accepts traffic only from authorized internal clients. Runtime outbound access is restricted. Packages and weights are imported separately from an approved source and pinned to a known version.
- **Tools and connectors.** Web search, hosted OCR, and remote MCP tools are disabled unless explicitly approved. The ERP service enforces record and tenant permissions on every tool request.
- **Logs and evaluation.** Prompts, retrieved documents, tool arguments, and responses are excluded from routine telemetry. Error reporting, trace exports, backups, and evaluation datasets use approved destinations.
- **Failure handling.** If local inference is unavailable, the app shows an unavailable state or routes the question to internal support. It has no automatic fallback to an external model.

OpenTelemetry treats the capture of GenAI inputs and outputs as opt-in and discusses the sensitive information those fields can contain. I would log operational metadata such as duration, model version, and outcome, while reviewing what each exporter actually emits. [OpenTelemetry GenAI span conventions](https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/gen-ai-spans.md).

## Verify the boundary before connecting real ERP data

I would use synthetic documents and test users from two companies. First, verify that each user only receives their authorized documents. Then run the same prompt, retrieval, and tool workflows with internet egress blocked. Inspect the outbound traffic from the app, inference host, and indexing services during normal operation, startup, and errors. Stop the local model and confirm the application fails without calling a cloud endpoint.

Once the boundary is proven for that pilot, add a small approved document set and evaluate correct answers, unsupported claims, and cases that should go to support. Expansion to live ERP records needs a separate review of the access policy, retained data, and the business actions the assistant can take. See [agent identity and permissions](/blog/ai-agent-identity-permissions) and [turning ERP agent traces into regression tests](/blog/erp-agent-traces-regression-tests) for the next design decisions.
