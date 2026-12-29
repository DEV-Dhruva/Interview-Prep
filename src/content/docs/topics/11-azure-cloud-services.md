---
title: 'Azure Cloud Services'
---

The examples use a small order application built with ASP.NET Core. Names such as storage accounts and resource groups are examples; real values come from the Azure environment.

## 1. What is Microsoft Azure? <span class="study-question-id" data-study-id="az-001" aria-hidden="true"></span>

Microsoft Azure is Microsoft's cloud computing platform. It provides services for hosting applications, storing data, networking, messaging, identity, and monitoring. Instead of buying and maintaining all the hardware yourself, you can provision these services in Azure and manage them through the portal, command-line tools, or code.

For example, an order application could run in Azure App Service, store uploaded invoices in Blob Storage, and use Application Insights to monitor requests and failures.

**Interview Answer:** Microsoft Azure is a cloud platform that provides managed services for building, deploying, and operating applications and infrastructure.

---

## 2. What is the difference between IaaS, PaaS, and SaaS? <span class="study-question-id" data-study-id="az-002" aria-hidden="true"></span>

| Model | Full form | What you manage | Example |
| --- | --- | --- | --- |
| IaaS | Infrastructure as a Service | You manage the operating system and application; the provider manages the physical infrastructure. | An Azure virtual machine running your web application. |
| PaaS | Platform as a Service | You manage the application and its configuration; Azure manages the hosting platform and underlying infrastructure. | Azure App Service hosting an ASP.NET Core API. |
| SaaS | Software as a Service | You use the finished application; the provider operates the software and infrastructure. | Microsoft 365. |

**Interview Answer:** IaaS gives me infrastructure to manage, PaaS gives me a managed platform to deploy my application, and SaaS gives me a complete application to use.

---

## 3. What is Azure App Service? <span class="study-question-id" data-study-id="az-003" aria-hidden="true"></span>

Azure App Service is a managed platform for hosting web applications, application programming interfaces (APIs), and mobile back ends. Azure manages much of the underlying hosting infrastructure, while I configure and deploy the application. App Service supports .NET and other common stacks, and it can also host custom containers.

For example, I can publish an ASP.NET Core order API to an App Service web app and configure its environment settings without managing a virtual machine.

**Interview Answer:** Azure App Service is a managed hosting platform for web applications and APIs. I deploy my application and configure it while Azure manages the hosting platform.

---

## 4. How do you deploy an ASP.NET Core application to Azure App Service? <span class="study-question-id" data-study-id="az-004" aria-hidden="true"></span>

I create an App Service and an App Service plan, choose the supported .NET runtime or container setup, configure application settings, then publish the application. I can deploy from Visual Studio, the Azure portal, Azure command-line tools, or an automated pipeline. After deployment, I check the application URL, logs, health, and configuration.

For example, an Azure DevOps pipeline can restore packages, build and publish the API, save the publish output as an artifact, then deploy that artifact to the App Service. Production settings such as database credentials should be supplied through secure configuration, not committed in source code.

**Interview Answer:** I create and configure the App Service, build and publish the ASP.NET Core app, deploy the published output, then verify the endpoint and review logs for startup or configuration issues.

---

## 5. What is Azure Functions? <span class="study-question-id" data-study-id="az-005" aria-hidden="true"></span>

Azure Functions is a serverless compute service for running code in response to events. A function can be started by a timer, a Hypertext Transfer Protocol (HTTP) request, a queue message, or another supported trigger. Azure manages the function hosting environment, and the available scaling behavior depends on the hosting plan.

For example, an order API can put an email notification message on a queue, and a queue-triggered function can send the email separately from the API request.

**Interview Answer:** Azure Functions runs event-driven code without requiring me to manage the underlying servers. I use it for work that starts from events such as requests, timers, or messages.

---

## 6. What is the difference between Azure Functions and Web API? <span class="study-question-id" data-study-id="az-006" aria-hidden="true"></span>

| Azure Functions | Web API |
| --- | --- |
| A function is commonly a small unit of code invoked by a configured trigger. | An API is an application that exposes endpoints for clients to call. |
| It can be triggered by HTTP, a timer, or messages, among other events. | It commonly handles HTTP requests and routes them to application operations. |
| Azure manages hosting and scaling according to the selected Functions plan. | A Web API can run on App Service, containers, virtual machines, or other hosts. |
| Good for event-driven or background tasks, as well as smaller HTTP endpoints. | Good for a set of related HTTP endpoints and application behavior. |

For example, a Web API can accept an order, while a function processes a queue message to create a Portable Document Format (PDF) receipt. Azure Functions can also expose HTTP endpoints, so the choice depends on the application's shape and hosting needs.

**Interview Answer:** I use a Web API for a cohesive set of HTTP endpoints and Azure Functions for event-driven work such as scheduled or queue-based processing. Both can handle HTTP, so I decide based on the application's responsibilities and hosting requirements.

---

## 7. What are triggers in Azure Functions? <span class="study-question-id" data-study-id="az-007" aria-hidden="true"></span>

A trigger defines the event that starts a function and supplies data related to that event. A function has one trigger. Bindings can optionally connect the function to other services for input or output.

For example, a Queue Storage trigger starts a function when an order message becomes available. The trigger provides the message body to the function.

**Interview Answer:** A trigger starts an Azure Function when a specific event occurs and provides the event data, such as an HTTP request or queue message.

---

## 8. Explain HTTP Trigger. <span class="study-question-id" data-study-id="az-008" aria-hidden="true"></span>

An HTTP trigger runs a function when it receives an HTTP request. It can be used for a webhook or a small HTTP endpoint. The function reads request data and returns an HTTP response. Access can be controlled by the function's authorization configuration and other security measures.

For example, a payment provider can call an HTTP-triggered function when a payment status changes. The function validates the request and records the event for processing.

**Interview Answer:** An HTTP trigger starts a function when an HTTP request arrives. I use it for endpoints or webhooks where an external system needs to call code in Azure.

---

## 9. Explain Timer Trigger. <span class="study-question-id" data-study-id="az-009" aria-hidden="true"></span>

A Timer trigger runs a function on a schedule expressed as a timer schedule. It is useful for recurring background work that does not need a user request to start it.

For example, a timer-triggered function can run every night to find orders that have remained in a pending state too long and create a report. The schedule and the application's time-zone requirements should be configured deliberately.

**Interview Answer:** A Timer trigger runs a function according to a schedule. I use it for recurring work such as nightly checks or scheduled cleanup.

---

## 10. Explain Queue Trigger. <span class="study-question-id" data-study-id="az-010" aria-hidden="true"></span>

A Queue trigger starts a function when a message appears in an Azure Storage queue. The function receives the message and processes it. Queue-triggered processing is generally at least once, so the handler should be designed to tolerate a message being delivered again.

For example, an order API can add an `OrderCreated` message to a queue. A function reads it and creates a receipt without making the API wait for that work to finish.

**Interview Answer:** A Queue trigger starts a function for a storage queue message. I use it to process work in the background and make the handler safe to run again if a message is retried.

---

## 11. What is Azure Blob Storage? <span class="study-question-id" data-study-id="az-011" aria-hidden="true"></span>

Azure Blob Storage is Microsoft's object storage service for unstructured data, such as files, images, backups, and logs. Data is organized in a storage account and containers, with each object stored as a blob.

For example, an order application can store invoice PDFs in a container and keep each blob's name or URL reference in its database. Access should be granted using an appropriate identity or limited access token.

**Interview Answer:** Azure Blob Storage stores unstructured objects such as documents and images in containers within a storage account.

---

## 12. What are the different types of Blob Storage? <span class="study-question-id" data-study-id="az-012" aria-hidden="true"></span>

Azure Blob Storage has three blob types:

| Blob type | Intended use | Example |
| --- | --- | --- |
| Block blob | General object and file storage; supports efficient uploads of large files as blocks. | An invoice PDF or product image. |
| Append blob | Data that is added to the end, such as append-oriented logs. | A simple application log file that grows by appending records. |
| Page blob | Random read and write operations over fixed-size pages. | Virtual machine disk storage. |

Choose a type based on how the data is written and read. A blob's type is set when it is created and is not switched later as if it were a format option.

**Interview Answer:** Block blobs are for general files, append blobs are optimized for appending data, and page blobs support random page reads and writes, including virtual machine disk scenarios.

---

## 13. What is the difference between Blob Storage and File Storage? <span class="study-question-id" data-study-id="az-013" aria-hidden="true"></span>

| Blob Storage | Azure Files |
| --- | --- |
| Stores objects in containers and accesses them through Azure Storage APIs or HTTP-based endpoints. | Provides managed file shares that applications can access through protocols such as Server Message Block (SMB) and Network File System (NFS). |
| Suited to objects such as images, backups, and documents. | Suited to shared folders and applications that expect a file-share structure. |
| An application usually addresses a blob by its container and blob name. | Clients work with directories and files in a share. |

For example, a website serving product images can keep them as blobs. A legacy application that expects a shared folder for reports may fit Azure Files better.

**Interview Answer:** Blob Storage is object storage for application data and files. Azure Files provides managed file shares for workloads that need shared-folder access.

---

## 14. How do you upload a file to Azure Blob Storage using .NET? <span class="study-question-id" data-study-id="az-014" aria-hidden="true"></span>

I use the Azure Storage Blob client library. I create a `BlobServiceClient`, get the target container and blob client, then upload a stream or file. In Azure, I prefer Microsoft Entra ID authentication with a managed identity and grant the application only the required storage role.

```csharp
using Azure.Identity;
using Azure.Storage.Blobs;

var serviceClient = new BlobServiceClient(
    new Uri("https://<storage-account>.blob.core.windows.net"),
    new DefaultAzureCredential());

var container = serviceClient.GetBlobContainerClient("invoices");
var blob = container.GetBlobClient("order-104.pdf");

await using var file = File.OpenRead("order-104.pdf");
await blob.UploadAsync(file, overwrite: true);
```

The account name and file name above are examples. The application's identity needs permission to upload blobs, and the container must exist or be created as part of the application's setup.

**Interview Answer:** In .NET, I use the Azure Blob Storage client library to get a container and blob client, then upload a stream. In Azure, I authenticate with a managed identity and grant it the required blob data role.

---

## 15. What is Azure Queue Storage? <span class="study-question-id" data-study-id="az-015" aria-hidden="true"></span>

Azure Queue Storage is a service for storing messages that applications can process asynchronously. A producer adds messages to a queue, and one or more consumers retrieve and process them.

For example, the order API can add a message containing an order identifier after saving an order. A background worker can later generate the receipt, keeping that work out of the user's request path.

**Interview Answer:** Azure Queue Storage holds messages so one part of an application can hand work to another part for later processing.

---

## 16. How does Azure Queue Storage work? <span class="study-question-id" data-study-id="az-016" aria-hidden="true"></span>

A producer writes a message to a queue. A consumer retrieves it, and the message becomes temporarily invisible to other consumers while it is being processed. If processing succeeds, the consumer deletes it. If the consumer fails or the visibility period expires, the message can become available again, so processing must account for retries and duplicate delivery.

For example, a worker receives an `OrderId` message and generates a receipt. It deletes the message only after the receipt is successfully stored. If the worker stops halfway through, the message can be processed again.

**Interview Answer:** A producer enqueues work and a consumer retrieves it under a visibility timeout. The consumer deletes it after successful processing; failed work can reappear, so handlers should be retry-safe.

---

## 17. What is the difference between Queue Storage and Service Bus? <span class="study-question-id" data-study-id="az-017" aria-hidden="true"></span>

| Azure Queue Storage | Azure Service Bus |
| --- | --- |
| Provides basic, scalable queueing as part of Azure Storage. | Provides richer messaging features for enterprise integration. |
| A good fit for straightforward background work and large queue workloads. | A good fit when features such as sessions, transactions, duplicate detection, dead-lettering, or topics and subscriptions are required. |
| Does not provide a general FIFO ordering guarantee. | Supports ordered processing with sessions when configured and used by the application. |

For example, a background job that processes independent invoice requests may fit Queue Storage. An order event that must be routed to several interested services, or processed in a session-specific order, may fit Service Bus topics and sessions.

**Interview Answer:** I choose Queue Storage for straightforward work queues. I choose Service Bus when the solution needs richer messaging features such as topics, sessions, transactions, or duplicate detection.

---

## 18. What is a connection string in Azure? <span class="study-question-id" data-study-id="az-018" aria-hidden="true"></span>

A connection string is a text value containing settings a client library uses to connect to a service. Depending on the service, it may contain an endpoint, account name, and secret key. A connection string is configuration; if it contains credentials, it must be treated as a secret.

For example, a local development setting might provide a database connection string through user secrets. The production application should receive its configuration through a secure Azure configuration mechanism.

**Interview Answer:** A connection string contains the settings needed to connect to a service. If it includes a password or key, I protect it as a secret and never commit it to source control.

---

## 19. How do you securely store connection strings? <span class="study-question-id" data-study-id="az-019" aria-hidden="true"></span>

I avoid placing production secrets in source code or checked-in configuration files. Depending on the scenario, I can use App Service application settings or Azure Key Vault, and use a managed identity so the application can access the secret without storing a separate credential in the code. I also limit access, rotate secrets when needed, and keep development secrets out of the repository.

For example, an App Service can use its managed identity to read a database secret from Key Vault, then expose it to the app through a Key Vault reference in an application setting.

**Interview Answer:** I keep production connection strings in protected Azure configuration or Key Vault, restrict access, and use managed identity where possible so credentials are not embedded in code.

---

## 20. What is Azure Key Vault? <span class="study-question-id" data-study-id="az-020" aria-hidden="true"></span>

Azure Key Vault is a cloud service for securely storing and controlling access to secrets, cryptographic keys, and certificates. Applications and authorized users can access those items through configured identity and permissions.

For example, an application can retrieve a third-party API key from Key Vault at runtime instead of storing the key in its source repository.

**Interview Answer:** Azure Key Vault stores secrets, keys, and certificates and lets me control and audit who can access them.

---

## 21. What is a shared access signature (SAS) token? <span class="study-question-id" data-study-id="az-021" aria-hidden="true"></span>

A shared access signature (SAS) is a token that grants limited access to an Azure Storage resource. It can specify which resource can be accessed, permitted operations, and a validity period. A SAS should be scoped narrowly and kept private because anyone who has a valid token may use its granted permissions.

For example, an application can issue a short-lived, read-only SAS for one invoice so a user can download it without receiving the storage account key.

**Interview Answer:** A SAS grants time-limited, scoped permissions to a storage resource. I grant only the operations needed and keep the token protected.

---

## 22. What is Managed Identity? <span class="study-question-id" data-study-id="az-022" aria-hidden="true"></span>

A managed identity is an identity provided and managed by Azure for a supported resource, such as an App Service. The application can use it to authenticate to other Azure services without keeping a password or client secret in its configuration.

For example, I can enable a managed identity on an App Service and grant that identity permission to read a particular Key Vault secret or upload blobs to a storage container.

**Interview Answer:** Managed Identity gives an Azure resource an identity it can use to access other Azure services without storing credentials in application code.

---

## 23. What is Application Insights? <span class="study-question-id" data-study-id="az-023" aria-hidden="true"></span>

Application Insights is an application monitoring service in Azure Monitor. It collects telemetry such as requests, dependencies, exceptions, and traces so developers can investigate application behavior and failures.

For example, if an order endpoint becomes slow, I can inspect request duration and related dependency calls to see whether the delay is in the API or a downstream database call.

**Interview Answer:** Application Insights collects application telemetry and helps me investigate performance, failures, and dependencies.

---

## 24. How do you monitor an application hosted on Azure? <span class="study-question-id" data-study-id="az-024" aria-hidden="true"></span>

I combine application telemetry with platform health information. I use Application Insights for request duration, exceptions, dependency calls, and traces; Azure Monitor metrics and alerts for resource behavior; and App Service logs or log stream for startup and runtime details. I define useful alerts and correlate them with a time range and operation when investigating an issue.

For example, if users report that order submission is slow, I check request duration, failed requests, and database dependency duration around the reported time, then compare those with App Service resource metrics.

**Interview Answer:** I use Application Insights and Azure Monitor to track requests, dependencies, errors, and resource metrics. I set alerts for important conditions and use correlated telemetry to investigate issues.

---

## 25. What is Azure DevOps? <span class="study-question-id" data-study-id="az-025" aria-hidden="true"></span>

Azure DevOps is a set of development services that can support source control, work tracking, builds, releases, and package management. Teams can use Azure Repos for Git repositories and Azure Pipelines to automate builds and deployments.

For example, a team can keep an ASP.NET Core API in an Azure Repos Git repository, track work items, and use a pipeline to build and deploy approved changes.

**Interview Answer:** Azure DevOps provides tools for managing code, work, and delivery pipelines across a development project.

---

## 26. What is a build pipeline? <span class="study-question-id" data-study-id="az-026" aria-hidden="true"></span>

A build pipeline automates steps that turn source code into a validated build artifact. It commonly restores dependencies, builds the application, runs configured checks, and publishes the output for a later deployment stage.

For example, an ASP.NET Core build pipeline can run `dotnet restore`, `dotnet build`, and `dotnet publish`, then publish the deployment files as a pipeline artifact.

**Interview Answer:** A build pipeline automates compiling and validating code and creates an artifact that can be deployed.

---

## 27. What is a release pipeline? <span class="study-question-id" data-study-id="az-027" aria-hidden="true"></span>

A release pipeline takes a build artifact and deploys it to one or more environments. It can apply environment-specific configuration, require approvals, and run checks after deployment. Azure Pipelines can express this through deployment stages and jobs; teams may also use the term release pipeline for the deployment workflow.

For example, the same API artifact can be deployed to a test App Service first, checked, then promoted to production after an approval.

**Interview Answer:** A release pipeline deploys a previously built artifact to target environments, with the appropriate configuration and checks for each environment.

---

## 28. What is CI/CD? <span class="study-question-id" data-study-id="az-028" aria-hidden="true"></span>

Continuous integration and continuous delivery/deployment (CI/CD) is a set of practices that automates integrating code changes and delivering them through build, validation, and deployment steps. With continuous delivery, a change is kept ready for release, often with a manual approval. With continuous deployment, validated changes can be deployed automatically.

For example, a pull request can trigger a build and checks. After the change is merged, a pipeline can publish and deploy the API to a test environment and then promote it according to the team's release process.

**Interview Answer:** CI/CD automates integrating, validating, and delivering code changes. Continuous delivery keeps a release ready; continuous deployment releases validated changes automatically.

---

## 29. How do you deploy an application from Azure DevOps to Azure App Service? <span class="study-question-id" data-study-id="az-029" aria-hidden="true"></span>

I create a pipeline connected to the repository and configure an Azure service connection with the required deployment permissions. The pipeline restores, builds, and publishes the ASP.NET Core application, stores the output as an artifact, and uses an App Service deployment task to deploy it to the chosen web app. I then verify the deployment and check logs and health.

For example, a YAML (a recursive acronym for "YAML Ain't Markup Language") pipeline can run on changes to the main branch, publish a ZIP artifact, and deploy that package to a staging App Service. After a smoke check or approval, a later stage can deploy the same artifact to production.

**Interview Answer:** I use an Azure Pipelines service connection, build and publish the app, then deploy the artifact with an App Service deployment task. I verify the running app and review deployment logs.

---

## 30. What happens if an Azure Function fails while processing a queue message? <span class="study-question-id" data-study-id="az-030" aria-hidden="true"></span>

For an Azure Queue Storage trigger, a failed invocation does not normally delete the message. The message becomes visible again after the configured visibility timeout and the function can retry it. After repeated failures, the Functions runtime moves the message to a poison queue named `<queue-name>-poison`, where it can be investigated or handled separately. The retry count and behavior are configurable, so I check the function's host configuration rather than assuming a universal number.

For example, if receipt generation fails because a temporary storage request times out, a retry may succeed. If the message is invalid and keeps failing, it should reach the poison queue and trigger logging or an alert. The function should be safe to retry so it does not create duplicate receipts.

**Interview Answer:** A failed Queue Storage-triggered function can retry because the message remains available after its visibility timeout. Repeatedly failing messages are moved to a poison queue for investigation, and the handler should tolerate duplicate processing.
