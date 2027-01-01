---
title: 'Third-Party API Integrations'
---

This topic covers YouTube Data API v3, Barcode Lookup API, and reliable ways to call external services from .NET. The YouTube upload examples use a .NET Framework upload service and resumable server-side uploads.

## 1. What is YouTube Data API v3? <span class="study-question-id" data-study-id="api-001" aria-hidden="true"></span>

YouTube Data API v3 is an application programming interface (API) that lets an application work with YouTube resources such as videos, channels, and playlists. It exposes methods for reading data and, with the required authorization, creating or changing resources.

For example, an application can upload a video, set its title and description, and save the returned YouTube video ID so the website can show a link to it.

**Interview Answer:** YouTube Data API v3 lets an application access YouTube features through API requests. I used it from a .NET Framework upload service to upload videos and connect them with the website.

---

## 2. How did you integrate YouTube API with your .NET application? <span class="study-question-id" data-study-id="api-002" aria-hidden="true"></span>

I integrated YouTube Data API v3 with a .NET Framework upload service. The service handled server-side video uploads using the resumable upload flow, so a large upload could continue after a connection problem. After a successful upload, the service could use the returned video ID to connect the YouTube video with the related item in the website.

The upload service should keep the file, upload-session state, and API credentials on the server. The website can show progress and the final video link without receiving the YouTube credentials.

**Interview Answer:** I connected the .NET Framework upload service to YouTube Data API v3. It uploaded videos from the server using resumable uploads and let the website use the resulting YouTube video ID.

---

## 3. How does authentication work with YouTube API? <span class="study-question-id" data-study-id="api-003" aria-hidden="true"></span>

The credential depends on what the application needs to do. An API key can identify the project for requests that read public data. Actions tied to a YouTube user's account, such as uploading a video, require OAuth 2.0 authorization and a suitable scope, such as the upload scope.

The application receives an access token after the user authorizes it and sends that token with the protected request. The application should keep client secrets and refresh tokens on the server and protect them like credentials.

**Interview Answer:** Public YouTube data can be read with an API key. Uploading or changing data requires OAuth 2.0 because the request must be authorized for a user's YouTube account.

---

## 4. What is OAuth 2.0? <span class="study-question-id" data-study-id="api-004" aria-hidden="true"></span>

OAuth 2.0 is an authorization framework that lets a user grant an application limited access to a protected resource without giving the application the user's password. The user signs in with the provider and approves the requested permissions. The application then uses an access token for allowed API calls.

For example, a video upload service can request permission to upload videos to a user's YouTube channel. The service uses the resulting token for upload requests rather than collecting the user's Google password.

**Interview Answer:** OAuth 2.0 lets a user grant an application specific access. The application receives a token and uses it for authorized API calls instead of handling the user's password.

---

## 5. What is the difference between OAuth and API key authentication? <span class="study-question-id" data-study-id="api-005" aria-hidden="true"></span>

| API key | OAuth 2.0 |
| --- | --- |
| Identifies the application or project. | Grants delegated access to a user's protected data. |
| Commonly used for public read-only data. | Needed for actions such as uploading or changing a user's data. |
| Does not prove that a user approved a protected action. | Provides an access token with approved permissions. |
| Must still be stored and restricted carefully. | Tokens and client credentials must also be stored and protected carefully. |

**Interview Answer:** An API key identifies my application and is suitable for public data. OAuth 2.0 provides user-approved permission for protected actions, such as uploading a video to a channel.

---

## 6. What is resumable upload? <span class="study-question-id" data-study-id="api-006" aria-hidden="true"></span>

A resumable upload sends a file through an upload session that can continue after a network interruption. The client first creates a session and receives an upload URI. It then sends the file, often in chunks, to that URI and can ask the server which bytes have already arrived.

For example, if a connection drops after part of a large video has uploaded, the service can continue from the confirmed byte position instead of sending the whole file again.

**Interview Answer:** Resumable upload keeps an upload session and its progress so a large file can continue from the last confirmed byte after an interruption.

---

## 7. Why did you use resumable upload? <span class="study-question-id" data-study-id="api-007" aria-hidden="true"></span>

Video files can be large, and a server-to-YouTube upload can be interrupted by a temporary network problem. Resumable upload avoids restarting from byte zero, which saves time and bandwidth and makes the upload flow more reliable.

**Interview Answer:** I used resumable upload because videos can be large and the connection can fail during transfer. It lets the service continue from the saved upload position instead of restarting the complete upload.

---

## 8. What happens if a video upload gets interrupted? <span class="study-question-id" data-study-id="api-008" aria-hidden="true"></span>

The upload may be incomplete, but the resumable session can retain the bytes YouTube has already received. The service needs to keep the session URI and enough information to identify the original file. After reconnecting, it checks the upload status and continues from the next byte YouTube requests.

If the session is no longer valid, the service may need to start a new upload session. It should report the upload state clearly so the user does not mistake a partial upload for a completed video.

**Interview Answer:** I keep the upload session information and check the confirmed upload position after a failure. If the session is still valid, I continue from that position; otherwise, I start a new session and report the new status.

---

## 9. How do you resume an interrupted video upload? <span class="study-question-id" data-study-id="api-009" aria-hidden="true"></span>

I save the resumable upload URI and the file information needed to continue. After a connection failure, the service sends a status request to that URI with the total file size in the `Content-Range` header. YouTube responds with the range it has received. The service then sends the remaining bytes starting immediately after that range.

For example, if the response confirms bytes `0-1048575`, the next chunk starts at byte `1048576`. The service keeps using the same authorized upload session until YouTube confirms completion.

**Interview Answer:** I query the saved upload URI to find the last byte YouTube received, then continue the upload from the next byte. This avoids sending the confirmed portion again.

---

## 10. How do you handle YouTube API quota limits? <span class="study-question-id" data-study-id="api-010" aria-hidden="true"></span>

I monitor the project's current quota usage and the quota information for each API method. I avoid unnecessary requests, request only the fields I need, and cache public data when it is appropriate. Upload and search methods can have their own quota treatment, so I check the current Google Cloud project details rather than assuming every method costs the same amount.

If a request fails because quota is exhausted, retrying immediately will not fix it. I record the failure, stop or defer affected work until quota is available, and request an increase through the supported process if the application's expected usage requires it.

**Interview Answer:** I monitor quota, avoid duplicate or unnecessary calls, and check the current quota rules for the method being used. If quota is exhausted, I defer the request instead of retrying it continuously.

---

## 11. How do you handle upload errors? <span class="study-question-id" data-study-id="api-011" aria-hidden="true"></span>

I classify the failure before deciding what to do. A temporary network error or server error may be retried with a limited delay and exponential backoff. An invalid request, missing permission, or invalid video metadata needs correction instead of repeated retries. A quota error should wait for quota availability.

For a resumable upload, I keep the upload URI and check the confirmed byte range after a recoverable interruption. I log the request ID, upload state, status code, and a safe error message, but not access tokens or other secrets.

**Interview Answer:** I separate temporary failures from permanent request or authorization errors. I retry only suitable transient failures, preserve resumable-upload state, and log enough information to investigate without logging credentials.

---

## 12. How do you store uploaded video IDs and metadata? <span class="study-question-id" data-study-id="api-012" aria-hidden="true"></span>

After YouTube confirms the upload, I store the returned video ID with the related record in the application database. I can also store the title, upload status, timestamps, and any metadata the application needs to display or manage the video. The YouTube ID is useful for building the watch URL and checking the upload later.

For a resumable upload that has not finished, I store its session state separately from the completed video record. Session URIs and tokens should be protected, and the application should not mark a video as complete until the API confirms success.

**Interview Answer:** I save the YouTube video ID against the relevant application record after the upload succeeds. I track upload status and useful metadata, and keep incomplete session state separate until the video is confirmed.

---

## 13. What is Barcode Lookup API? <span class="study-question-id" data-study-id="api-013" aria-hidden="true"></span>

Barcode Lookup API is a REST service for finding product information using a barcode or search fields such as a product title, brand, or manufacturer. It returns product data as JSON, which an application can parse and map to its own model.

For example, an application can send a barcode value and use the returned product title and image to help fill in a product form. The API key is required for requests and should be kept in server-side configuration.

**Interview Answer:** Barcode Lookup API is an external REST API that can return product information for a barcode or product search. My .NET application can call it, parse its JSON response, and use the fields it needs.

---

## 14. How do you consume third-party APIs in .NET? <span class="study-question-id" data-study-id="api-014" aria-hidden="true"></span>

I define a client for the external service, configure its base address and credentials outside the source code, send requests with `HttpClient`, and map successful JSON responses to .NET data transfer objects (DTOs). I also set a timeout, pass cancellation tokens, check the HTTP status, and handle errors in one place.

For example, a product lookup client can send a barcode request and return a `ProductLookupResult` to the application service. The rest of the application then depends on that client interface instead of building provider-specific URLs itself.

```csharp
var requestUri = $"products?barcode={Uri.EscapeDataString(barcode)}" +
                 $"&key={Uri.EscapeDataString(apiKey)}";

using var response = await httpClient.GetAsync(requestUri, cancellationToken);
response.EnsureSuccessStatusCode();

var json = await response.Content.ReadAsStringAsync();
var product = JsonConvert.DeserializeObject<BarcodeLookupResponse>(json);
```

Here, `httpClient` has the Barcode Lookup base address configured, `apiKey` comes from secure configuration, and `BarcodeLookupResponse` is a DTO matching the fields the application needs. For a modern .NET project, the response can also be deserialized with `System.Text.Json`.

**Interview Answer:** I keep third-party API calls in a dedicated .NET client. It handles configuration, HTTP requests, response parsing, timeouts, and errors, while the application service uses the result through a clear interface.

---

## 15. What is `HttpClient`? <span class="study-question-id" data-study-id="api-015" aria-hidden="true"></span>

`HttpClient` is a .NET class used to send Hypertext Transfer Protocol (HTTP) requests and receive responses. It supports common operations such as `GET`, `POST`, `PUT`, and `DELETE`, and can send headers, request content, and cancellation signals.

For example, a service can use `HttpClient` to send a `GET` request to a product API and deserialize the JSON response into a C# DTO.

**Interview Answer:** `HttpClient` is the .NET client for making HTTP requests to web APIs. I use it to send a request, inspect the response status, and read or deserialize the response body.

---

## 16. Why should `HttpClient` not be instantiated repeatedly? <span class="study-question-id" data-study-id="api-016" aria-hidden="true"></span>

Creating and disposing a new `HttpClient` for every request can cause unnecessary connection churn and, under load, socket exhaustion. It can also make connection behavior harder to manage. Reusing clients or using `IHttpClientFactory` lets the application manage underlying handlers and connections more effectively.

**Interview Answer:** I avoid creating a new `HttpClient` for every API call because it can create too many short-lived connections. I reuse a client or use `IHttpClientFactory` to manage client and handler lifetimes.

---

## 17. What is `IHttpClientFactory`? <span class="study-question-id" data-study-id="api-017" aria-hidden="true"></span>

`IHttpClientFactory` is a .NET factory for creating configured `HttpClient` instances. It supports named and typed clients, central configuration, logging, and managed handler lifetimes. This makes it easier to keep settings for different services separate and avoid repeatedly constructing unmanaged connections.

For example, a typed `BarcodeLookupClient` can receive an `HttpClient` configured with the service's base address and timeout through dependency injection.

**Interview Answer:** `IHttpClientFactory` creates configured HTTP clients through dependency injection and manages their underlying handlers. I can use a named or typed client to keep each external service's settings organized.

---

## 18. How do you handle API timeouts? <span class="study-question-id" data-study-id="api-018" aria-hidden="true"></span>

I set a timeout that fits the operation and pass a cancellation token so a caller can stop work it no longer needs. When a timeout occurs, I stop waiting, record the failure, and retry only if the operation is safe to retry and the failure may be temporary. For a request that creates or changes data, I use an idempotency mechanism or check the operation state before retrying to avoid duplicates.

**Interview Answer:** I use a reasonable timeout and cancellation token, then handle a timeout as a transient failure only when retrying is safe. I avoid blindly repeating a request that may already have completed at the provider.

---

## 19. How do you handle invalid API responses? <span class="study-question-id" data-study-id="api-019" aria-hidden="true"></span>

I check the HTTP status before treating a response as successful, then validate that the response body contains the fields and values the application requires. A success status does not guarantee that every optional field is present. If JSON is malformed or required data is missing, I return a controlled error instead of letting invalid data continue through the application.

I log the provider, status code, correlation information, and a safe summary of the failure. I avoid logging API keys, access tokens, or unnecessary personal data.

**Interview Answer:** I check the status code and validate the response before using it. If the response is malformed or missing required values, I handle it as an integration error and log safe diagnostic details.

---

## 20. What happens if a third-party API is unavailable? <span class="study-question-id" data-study-id="api-020" aria-hidden="true"></span>

The application should fail in a controlled way. I use a short timeout, limited retries with backoff for transient failures, and a circuit breaker when repeated calls are failing. If the feature allows it, the application can return cached data, queue the work for later, or show that the operation is temporarily unavailable. It should not block unrelated application features.

For example, if product lookup is unavailable, the application can let the user continue with manual product details and retry the lookup later. For an upload, it can preserve the upload state and show a clear status instead of claiming success.

**Interview Answer:** I keep the failure contained, retry only transient errors within a limit, and use a fallback or queued retry when the feature supports it. I also show a clear status so the user knows the operation has not completed.

---

## References

- [YouTube Data API authorization](https://developers.google.com/youtube/data/guides/authentication)
- [YouTube video uploads](https://developers.google.com/youtube/data/guides/uploading_a_video)
- [YouTube resumable upload protocol](https://developers.google.com/youtube/data/guides/using_resumable_upload_protocol)
- [YouTube videos.insert method](https://developers.google.com/youtube/data/reference/rest/v3/videos/insert)
- [YouTube Data API quota overview](https://developers.google.com/youtube/data/getting-started)
- [Barcode Lookup API documentation](https://www.barcodelookup.com/api-documentation)
