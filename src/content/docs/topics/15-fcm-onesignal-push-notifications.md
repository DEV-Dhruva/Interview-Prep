---
title: 'FCM, OneSignal and Push Notifications'
---

This topic explains push notification delivery and a .NET notification design that supports both Firebase Cloud Messaging (FCM) and OneSignal. FCM's device identifier terminology is changing toward Firebase Installation IDs (FIDs); the exact identifier depends on the client SDK and provider setup.

## 1. What is Firebase Cloud Messaging (FCM)? <span class="study-question-id" data-study-id="push-001" aria-hidden="true"></span>

Firebase Cloud Messaging (FCM) is a service for sending messages from an application server to Android, iOS, and web clients. A message can contain visible notification text, application data, or both. The client application can handle the message or the operating system can display it, depending on the platform and whether the app is open.

For example, an auction application can send a message that a watched listing is about to close.

**Interview Answer:** FCM is Google's messaging service for delivering push messages to app and web installations. A backend sends a message to a registered installation or a topic, and the client or operating system handles it.

---

## 2. What is OneSignal? <span class="study-question-id" data-study-id="push-002" aria-hidden="true"></span>

OneSignal is a customer messaging platform with APIs and SDKs for sending push notifications and other messages. Its SDK registers app installations as subscriptions. An application can associate those subscriptions with a user and target a subscription, user, or configured audience.

For example, one signed-in user can have separate push subscriptions for a phone and a tablet.

**Interview Answer:** OneSignal provides SDKs and APIs to register notification destinations and send messages to them. It can help manage multiple devices and audiences through its user and subscription model.

---

## 3. What is the difference between FCM and OneSignal? <span class="study-question-id" data-study-id="push-003" aria-hidden="true"></span>

| FCM | OneSignal |
| --- | --- |
| Google's messaging transport and platform. | A messaging platform with SDKs, audience tools, and a provider API. |
| The application manages FCM project setup and message requests. | OneSignal manages its user/subscription layer and sends through configured platform services. |
| FCM uses an installation identifier, such as an FID; older integrations may use registration tokens. | OneSignal gives each destination a Subscription ID and may also hold the underlying push token. |
| Useful when an application wants to integrate directly with Firebase messaging. | Useful when an application wants a higher-level messaging and audience-management layer. |

**Interview Answer:** FCM is Google's push messaging service. OneSignal is a messaging platform that provides its own user and subscription management and can send through mobile push services. The choice depends on how much audience and campaign management the application needs.

---

## 4. How does push notification delivery work? <span class="study-question-id" data-study-id="push-004" aria-hidden="true"></span>

First, the mobile application initializes the push SDK and obtains a provider destination identifier. The app sends that identifier to the backend with the signed-in user's identity and platform. When an event needs a notification, the backend selects the user's active destinations and sends a request to FCM or OneSignal. The provider routes it through the platform push service to the device.

The device may display the message or pass its data to the app. Permission, app state, network availability, and platform rules affect what the user sees, so a successful provider response does not always mean the notification appeared on screen.

**Interview Answer:** The app registers with a push provider and sends its destination identifier to the backend. The backend sends a message through the provider, which routes it to the device. The operating system and app then decide how to handle or display it.

---

## 5. What is a device token? <span class="study-question-id" data-study-id="push-005" aria-hidden="true"></span>

A device token is an identifier that a push service uses to route a message to a particular app installation. It is not a permanent user ID: it can change, become invalid, or be replaced after an app or device lifecycle event.

Provider terminology differs. FCM has used registration tokens and is moving toward Firebase Installation IDs. OneSignal uses a Subscription ID for its destination and separately manages the underlying push token.

**Interview Answer:** A device token is a provider-issued address for one app installation. I treat it as changeable, associate it with the user and platform, and update it when the client sends a new identifier.

---

## 6. How do you register a device token? <span class="study-question-id" data-study-id="push-006" aria-hidden="true"></span>

The app initializes the provider's SDK and waits for its current registration identifier or subscription. After the user grants notification permission where required, the client sends the identifier, platform, app version, and signed-in user ID to a protected backend endpoint. The server validates the request and inserts or updates the corresponding device registration.

The client should send updates when the provider reports a changed identifier and when the user signs in or changes accounts. The backend should not accept a user ID from the request as proof of identity; it should use the authenticated user's identity.

**Interview Answer:** The client gets its current provider identifier from the SDK and sends it to an authenticated API. The backend saves or updates it for the signed-in user and platform, and the client repeats this when the identifier changes.

---

## 7. How do you store device tokens in SQL Server? <span class="study-question-id" data-study-id="push-007" aria-hidden="true"></span>

I store each app installation in its own row instead of putting several tokens in one text field. A table could include `DeviceRegistrationId`, `UserId`, `Provider`, `Platform`, `ProviderDeviceId`, `IsEnabled`, `LastSeenUtc`, and audit timestamps. A uniqueness rule should prevent duplicate active registrations for the same provider destination.

For example, if one user signs in on an Android phone and an iPad, the table has two rows linked to the same user. Access to provider identifiers should be restricted, and they should not appear in routine logs.

**Interview Answer:** I keep one row per user installation with its provider, platform, current destination identifier, enabled state, and last-seen time. That makes it possible to update one device or deactivate it without affecting the user's other devices.

---

## 8. How do you send push notifications from a .NET backend? <span class="study-question-id" data-study-id="push-008" aria-hidden="true"></span>

The backend creates a notification request from a business event, finds the user's active device registrations, and sends through the appropriate provider client. Provider credentials stay in server-side configuration or a secret store. The backend records each provider response and handles failures without exposing credentials to the mobile app.

I use a shared interface so application code does not need to know the provider's request format:

```csharp
public interface IPushNotificationProvider
{
    Task<PushSendResult> SendAsync(
        PushNotification notification,
        CancellationToken cancellationToken);
}
```

An FCM implementation can use the Firebase Admin SDK or HTTP v1 API. A OneSignal implementation can call the OneSignal API. Both map the shared request to their own provider-specific format.

For example, the current Firebase Admin SDK can target a Firebase Installation ID (FID):

```csharp
var message = new Message
{
    Fid = installationId,
    Notification = new FirebaseAdmin.Messaging.Notification
    {
        Title = "Listing update",
        Body = "A listing you follow has changed.",
    },
    Data = new Dictionary<string, string>
    {
        ["listingId"] = listingId,
    },
};

var providerMessageId =
    await FirebaseMessaging.DefaultInstance.SendAsync(message);
```

The FID comes from the client registration flow. Credentials for the Firebase Admin SDK stay on the server.

**Interview Answer:** I handle push sending in a backend service. It loads active destinations, selects the provider client, sends the message with server-held credentials, and records the result for monitoring or retry handling.

---

## 9. How do you send notifications to multiple devices? <span class="study-question-id" data-study-id="push-009" aria-hidden="true"></span>

I look up all active device registrations for the target user or audience and send to each valid destination. For a large audience, I send in controlled batches and follow the provider's current limits. I record a result per destination because one device can succeed while another fails.

For example, if a user has a phone and a tablet, both registrations can receive the same order update. A message for one device should not be treated as successful for every device just because the provider accepted one request.

**Interview Answer:** I load the active destinations for the user or audience, send in batches when needed, and track success or failure for each device separately.

---

## 10. What is a topic-based notification? <span class="study-question-id" data-study-id="push-010" aria-hidden="true"></span>

A topic-based notification is sent to devices that have subscribed to a named topic instead of listing every device in the request. It is useful for broad updates that many users can receive, such as a public event announcement.

Topics are not a replacement for access-controlled, user-specific targeting. I avoid putting private information in a topic message because the topic audience is based on subscription, not on checking each user's authorization at send time.

**Interview Answer:** A topic lets subscribed devices receive the same broadcast message without the backend sending to each device individually. I use it for general information, not private user-specific content.

---

## 11. What is the difference between notification payload and data payload? <span class="study-question-id" data-study-id="push-011" aria-hidden="true"></span>

| Notification payload | Data payload |
| --- | --- |
| Contains display fields such as a title and message body. | Contains application-defined key-value fields. |
| The platform may display it automatically when the app is in the background. | The app generally reads and handles the fields itself. |
| Best for a straightforward user-visible alert. | Useful when the app needs to open a specific screen or perform custom handling. |

A message can contain both types. The exact foreground and background behavior differs by operating system and SDK, so the client should handle both states deliberately. Avoid putting secrets or sensitive user data in either payload.

**Interview Answer:** A notification payload contains text that can be displayed to the user. A data payload contains fields the app processes. I choose the payload based on whether the operating system can show a simple alert or the app needs custom behavior.

---

## 12. How do you handle expired device tokens? <span class="study-question-id" data-study-id="push-012" aria-hidden="true"></span>

When the provider reports that a destination is no longer registered, I mark that registration inactive or remove it so it is not targeted again. When the app later opens and registers a new identifier, the backend updates the row. I also use last-seen timestamps to identify registrations that have not been refreshed for a long time.

I distinguish an invalid destination from a malformed notification request. For example, an invalid-payload response should be fixed in the message rather than used as a reason to delete every device registration.

**Interview Answer:** I remove or deactivate a destination when the provider confirms it is no longer valid. The client can register its current identifier later, and the backend updates that device record.

---

## 13. How do you implement notification retries? <span class="study-question-id" data-study-id="push-013" aria-hidden="true"></span>

I retry temporary failures such as timeouts or provider service errors with a limited number of attempts and increasing delays. I do not retry permanent failures such as an invalid destination or malformed payload. A queue or background worker can keep notification sending out of a user-facing request and retain failed work for controlled retry.

To avoid duplicate notifications, I give each business event a stable identifier and track whether a send has already been accepted. Because a timeout can happen after the provider accepted a request, retry behavior should consider that ambiguity and the provider's idempotency support.

**Interview Answer:** I retry only transient failures, use a retry limit and backoff, and deactivate invalid destinations. I track the event and send result so a retry does not blindly create duplicate notifications.

---

## 14. How do you track notification delivery? <span class="study-question-id" data-study-id="push-014" aria-hidden="true"></span>

I record the business event ID, user or destination reference, provider, request time, provider message ID, and send result. Provider acceptance means the provider accepted the request; it does not necessarily prove that the device displayed the notification. I use provider delivery reports where available and client-side open or interaction events to understand later outcomes.

For example, a dashboard can show accepted, failed, and opened counts separately. Logs should include correlation identifiers but avoid raw tokens and sensitive notification contents.

**Interview Answer:** I track the send request and provider response, then use provider reports and app events where available. I keep accepted, delivered, and opened as separate outcomes because they mean different things.

---

## 15. How do you support both Android and iOS? <span class="study-question-id" data-study-id="push-015" aria-hidden="true"></span>

I keep the business notification request platform-neutral and let the provider adapter apply platform-specific settings. The mobile apps register with the correct push SDK, and the provider project must have the platform credentials configured. For iOS delivery through FCM, the Firebase project must be configured to work with Apple Push Notification service (APNs).

I test notification permissions, foreground behavior, background behavior, and deep links on both platforms. A payload that displays correctly on Android may need different settings or client handling on iOS.

**Interview Answer:** I use one shared notification request in the backend and let the provider layer handle platform-specific details. I configure Android and Apple push credentials and test the app's foreground and background behavior on both.

---

## 16. How do you handle notification permissions? <span class="study-question-id" data-study-id="push-016" aria-hidden="true"></span>

I ask for permission in context, after explaining what notifications the user will receive. I check the current permission state and provide a useful in-app path if the user declines. On recent Android versions, notification permission is a runtime permission; iOS also requires the app to request authorization for alerts, sounds, or badges.

The backend should store the device registration separately from the user's notification preference. A device may have a valid provider identifier while notifications are disabled in the operating system or by the user in the application.

**Interview Answer:** I explain the value first, request permission at an appropriate point, and respect the user's choice. I track app preferences separately from the operating system's permission state.

---

## 17. What happens when a user uninstalls the application? <span class="study-question-id" data-study-id="push-017" aria-hidden="true"></span>

The push provider may later report that the app installation's destination is no longer valid. The backend should then deactivate or remove that registration. This may not happen at the exact moment the app is uninstalled, so an old record can remain until a send fails or a cleanup policy marks it stale.

If the user installs the app again, the new installation may receive a new provider identifier and should register it with the backend.

**Interview Answer:** An uninstall can make the old destination invalid, but the server may learn that only later when the provider reports it. I deactivate that registration and save a new one if the user installs and registers again.

---

## 18. How would you integrate another notification provider? <span class="study-question-id" data-study-id="push-018" aria-hidden="true"></span>

I define a common notification request and provider interface, then add an adapter that translates the common request into the new provider's API format. A factory selects the provider based on configuration or the notification's routing rule. This keeps provider-specific details out of the business service and lets the new provider follow the same result and error-handling contract.

For example, if a new provider calls its destination identifier a “subscription ID” and expects a different payload shape, its adapter maps those fields without requiring the order service to change.

**Interview Answer:** I would add a provider adapter behind the shared notification interface and register it with the provider factory. The adapter would translate requests and responses while the business service continues using the same contract.

---

## References

- [Firebase Cloud Messaging overview and message types](https://firebase.google.com/docs/cloud-messaging)
- [Send messages with Firebase Admin SDK](https://firebase.google.com/docs/cloud-messaging/send/admin-sdk)
- [FCM token and installation management](https://firebase.google.com/docs/cloud-messaging/manage-tokens)
- [FCM error codes](https://firebase.google.com/docs/cloud-messaging/error-codes)
- [OneSignal subscriptions](https://documentation.onesignal.com/docs/en/subscriptions)
- [OneSignal message API](https://documentation.onesignal.com/reference/create-message)
- [Apple notification authorization](https://developer.apple.com/documentation/UserNotifications/asking-permission-to-use-notifications)
- [Android notification permission](https://developer.android.com/develop/ui/views/notifications/notification-permission)
