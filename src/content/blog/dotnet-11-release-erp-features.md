---
title: '.NET 11 Is Here: C# 15, ASP.NET Core, and EF Core Changes Worth Testing'
date: '2026-12-11'
tags: ['.NET', 'C#', 'ASP.NET Core', 'EF Core', 'ERP']
excerpt: 'A practical look at .NET 11 for enterprise teams, from C# 15 unions and asynchronous validation to EF Core 11 reconciliation queries and a measured upgrade plan.'
---

Microsoft released .NET 11 on 10 November 2026. It brings C# 15, improvements to ASP.NET Core and EF Core, and changes to the runtime and SDK. For an ERP team, I would start with two questions: which changes simplify a real workflow, and which can we verify against the behavior customers depend on? [Microsoft’s .NET 11 release announcement](https://devblogs.microsoft.com/dotnet/announcing-dotnet-11/).

## C# 15 makes workflow outcomes easier to express

C# 15 adds union types and closed hierarchies, giving the compiler more information about the possible states of a value. Consider an invoice posting operation with three outcomes: posted, rejected by a business rule, or awaiting approval. Modeling those outcomes explicitly makes it easier to see which cases a caller handles and what data belongs to each case. [Microsoft’s .NET 11 release announcement](https://devblogs.microsoft.com/dotnet/announcing-dotnet-11/).

I would start inside an application boundary such as a command handler. If the outcome later becomes part of an API response, I would verify the JSON representation and how existing clients handle each case before changing the public contract.

## ASP.NET Core 11 improves validation and API descriptions

ASP.NET Core 11 supports asynchronous validation through new validation APIs and adds OpenAPI 3.2 support. It also supports C# unions in JSON request and response bodies that use `System.Text.Json`. [ASP.NET Core 11 release notes](https://learn.microsoft.com/en-us/aspnet/core/release-notes/aspnetcore-11?view=aspnetcore-11.0).

A supplier import is a useful example. An asynchronous check can look up a referenced supplier before accepting the request. The service still needs to enforce tenant access and database constraints when it writes the import. If another request changes the supplier between validation and the write, the application must handle the resulting conflict.

I would also regenerate an existing client against the new OpenAPI document and check how it handles errors and union response types. A valid document is only useful if the consuming toolchain can use it.

## EF Core 11 makes some reconciliation queries easier to read

EF Core 11 requires .NET 11. It improves query translation in areas such as grouping and join removal, and it translates LINQ’s new `FullJoin` operator on relational providers that support it. It also extends complex-type and JSON-column support to entities mapped with table-per-type or table-per-concrete-type inheritance. [EF Core 11 feature guide](https://learn.microsoft.com/en-us/ef/core/what-is-new/ef-core-11.0/whatsnew).

For reconciliation, compare the ERP inventory snapshot with a warehouse count. You need matching items alongside items missing from either side. A full join expresses that directly. I would test duplicate keys, unmatched rows, and tenant filters against representative data, then inspect the generated SQL and its execution plan. A shorter LINQ expression still needs to produce the right rows at realistic volumes.

## Measure runtime and build changes separately

The .NET 11 SDK uses a Native AOT CLI host and a warm MSBuild server to reduce tooling overhead. The runtime adds improvements to asynchronous execution and updates minimum processor requirements on x86, x64, and Arm64. [What’s new in .NET 11](https://learn.microsoft.com/dotnet/core/whats-new).

I would check build times on CI and measure request latency and memory on a representative service. For self-hosted installations, I would also confirm that the oldest supported machine and every deployment image can run the new runtime. A successful developer build says little about the hardware at a branch office.

## Which version would I deploy?

.NET 11 is a Standard Term Support release. As of 11 December 2026, Microsoft lists 11.0.1 as the current .NET 11 patch and 10.0.16 as the current .NET 10 patch. The policy lists **14 November 2028** as the end-of-support date for both .NET 11 and .NET 10. Teams still on .NET 8 or 9 should prioritize moving to a supported release. [Microsoft’s .NET support policy](https://dotnet.microsoft.com/en-us/platform/support/policy/dotnet-core).

For a stable system already on .NET 10, I would keep it patched and trial .NET 11 on one bounded service. A clear use case, such as simpler reconciliation or stronger workflow result types, gives the team something concrete to evaluate. Before rollout, I would compare business results, database behavior, client compatibility, and deployment readiness. See the [earlier .NET 10 and EF Core 10 ERP notes](/blog/dotnet-10-lts-erp-modernization-notes) for a companion discussion of upgrade criteria.
