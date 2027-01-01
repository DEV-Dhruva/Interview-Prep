---
title: 'Ionic, Angular and Mobile Application Development'
---

The examples use an Ionic and Angular mobile application that calls REST APIs for auction listing workflows. Ionic supplies the mobile-friendly interface, Angular organizes the application, and Capacitor provides access to native device features.

## 1. What is Ionic? <span class="study-question-id" data-study-id="mobile-001" aria-hidden="true"></span>

Ionic is a user interface toolkit for building web, Android, and iOS applications with web technologies such as HTML, CSS, and TypeScript. It provides mobile-friendly components for common interface elements, navigation, gestures, and layouts.

For example, an auction app can use Ionic lists and cards to display listings while Angular services load the listing data from an API.

**Interview Answer:** Ionic is a UI toolkit for building mobile-style applications with web technologies. I can use its components with Angular and package the application for Android and iOS.

---

## 2. What is the difference between Ionic and Angular? <span class="study-question-id" data-study-id="mobile-002" aria-hidden="true"></span>

| Ionic | Angular |
| --- | --- |
| Provides UI components, mobile interactions, and app-focused styling. | Provides the application framework, including components, dependency injection, routing, and services. |
| Helps the interface feel and behave like a mobile application. | Organizes application logic and data flow. |
| Can integrate with Angular, React, Vue, or plain web code. | Can build web applications with or without Ionic. |

**Interview Answer:** Angular structures the application and handles its logic. Ionic adds mobile-friendly UI components and interactions that I use within the Angular application.

---

## 3. What is Capacitor? <span class="study-question-id" data-study-id="mobile-003" aria-hidden="true"></span>

Capacitor is a native runtime for web applications. It packages the web application inside Android and iOS projects and provides plugin APIs that let TypeScript code use native features such as the camera, file system, or push notifications.

The web application can also run in a browser. When a feature needs native behavior, the app calls the relevant Capacitor plugin.

**Interview Answer:** Capacitor runs a web application inside native Android and iOS projects and exposes native device features through plugins.

---

## 4. What is the difference between Cordova and Capacitor? <span class="study-question-id" data-study-id="mobile-004" aria-hidden="true"></span>

Both Cordova and Capacitor let a web application run in a WebView and call native device features through plugins. Capacitor is Ionic's newer native runtime and treats the Android and iOS projects as real project folders that can be opened and configured in Android Studio and Xcode. Cordova commonly manages platform projects through its own configuration and plugin workflow.

Capacitor can also use many Cordova plugins, but compatibility should be checked before migrating because some plugins need a replacement or code changes.

**Interview Answer:** Both runtimes connect web code to native mobile features. Capacitor has a more direct native project workflow and is the runtime I use with Ionic for current mobile development; Cordova uses its own platform and plugin workflow.

---

## 5. How does an Ionic application work on Android and iOS? <span class="study-question-id" data-study-id="mobile-005" aria-hidden="true"></span>

The Ionic application is written with web technologies and runs inside a native WebView. Capacitor creates or connects the native Android and iOS projects, and plugins bridge calls from TypeScript to native platform APIs. The same application screens and business logic can be shared, while platform-specific settings and behavior are handled where needed.

For example, both versions can show the same auction listing screen, while each platform uses its own native permission prompt for notifications.

**Interview Answer:** Ionic provides the app UI, and Capacitor packages it in a native WebView for Android and iOS. Capacitor plugins connect the shared web application to native features.

---

## 6. How do you consume REST APIs in Ionic? <span class="study-question-id" data-study-id="mobile-006" aria-hidden="true"></span>

I use Angular's `HttpClient` from an injectable service. The service owns the API endpoint and maps responses to TypeScript models. Components call the service instead of constructing HTTP requests themselves. I also handle loading and error states so a failed request is clear to the user.

```typescript
export interface Listing {
  id: number;
  title: string;
  currentBid: number;
}

@Injectable({ providedIn: 'root' })
export class ListingService {
  private readonly apiUrl = 'https://api.example.com/listings';

  constructor(private readonly http: HttpClient) {}

  getListings(): Observable<Listing[]> {
    return this.http.get<Listing[]>(this.apiUrl);
  }
}
```

An HTTP interceptor can attach an access token or apply common error handling. The mobile client should call the application's backend, which validates access and communicates with protected services.

**Interview Answer:** I put API requests in Angular services that use `HttpClient`. Components subscribe to the service result and show the returned data, a loading state, or a useful error message.

---

## 7. How do you store data locally in Ionic? <span class="study-question-id" data-study-id="mobile-007" aria-hidden="true"></span>

I choose local storage based on the data. Lightweight preferences can use the Capacitor Preferences plugin. Structured data or data that needs queries can use a local database such as SQLite. Sensitive credentials should use secure storage rather than ordinary browser storage.

For example, an app can keep a selected theme in Preferences and store offline listing records in a database. The application should also decide how local changes are synchronized with the backend when the device reconnects.

**Interview Answer:** I use Preferences for small settings and a local database for larger or queryable offline data. For secrets such as access tokens, I use secure storage and avoid plain browser storage.

---

## 8. What is local storage? <span class="study-question-id" data-study-id="mobile-008" aria-hidden="true"></span>

`localStorage` is a browser key-value store that saves string values for an origin across browser sessions. Data remains after a page reload, but it is not a database and it is not encrypted by default. In a mobile WebView, platform behavior can vary, so Capacitor Preferences is a better fit for lightweight app settings.

For example, a web app can save a non-sensitive display preference as a string and read it the next time the same origin opens.

**Interview Answer:** `localStorage` stores string key-value pairs that survive page reloads. I use it only for small, non-sensitive web data and prefer an appropriate Capacitor storage plugin for native mobile apps.

---

## 9. What is the difference between local storage and session storage? <span class="study-question-id" data-study-id="mobile-009" aria-hidden="true"></span>

| `localStorage` | `sessionStorage` |
| --- | --- |
| Keeps values across browser sessions until they are removed. | Keeps values for the current browser tab or WebView session. |
| Can be shared by pages on the same origin. | Is scoped to the current tab or session. |
| Suitable for small, non-sensitive preferences. | Suitable for short-lived page or navigation state. |
| Neither store is encrypted by default. | Neither store is encrypted by default. |

On mobile, native WebView lifecycle and platform storage behavior can affect how long data remains. I use Capacitor storage APIs when their native behavior is needed and never treat either browser store as secure storage.

**Interview Answer:** Local storage is intended to persist across sessions; session storage is limited to the current tab or WebView session. Both are simple browser stores and should not hold sensitive secrets.

---

## 10. How do you handle network failures in mobile applications? <span class="study-question-id" data-study-id="mobile-010" aria-hidden="true"></span>

I show a clear message when a request fails and let the user retry when appropriate. The app can keep a small amount of non-sensitive data for read-only screens, but it should show when that data may be stale. For actions that change server data, I queue work only when the application can safely synchronize it later and prevent duplicate submissions.

I use timeouts, cancellation, and limited retries for temporary failures. I do not repeatedly retry a request that the server may already have completed.

**Interview Answer:** I handle network errors in the UI, provide retry when it is safe, and show cached data with its status when available. I protect write operations from being duplicated during retries.

---

## 11. How do you manage authentication in Ionic? <span class="study-question-id" data-study-id="mobile-011" aria-hidden="true"></span>

The app sends the user to the backend's authentication flow and receives an access token or session according to the system design. An Angular interceptor can attach the access token to API requests. The backend validates the token and enforces authorization; hiding a screen in the mobile app is not sufficient security.

I store credentials using platform-appropriate secure storage, handle expiry and sign-out, and avoid putting secrets in source code or ordinary `localStorage`. If refresh tokens are used, the backend and client follow the provider's rotation and revocation rules.

**Interview Answer:** I authenticate through the backend, attach the access token to protected API requests, and let the backend enforce permissions. Tokens are stored securely and cleared on sign-out.

---

## 12. How do you implement push notifications in Ionic? <span class="study-question-id" data-study-id="mobile-012" aria-hidden="true"></span>

I integrate a push SDK, ask the user for permission at an appropriate point, and register the app installation with the provider. The app sends its current provider identifier to the backend so it can be linked with the signed-in user. The backend sends messages through FCM, OneSignal, or the selected provider; credentials remain server-side.

The app handles notification taps and routes the user to the relevant screen. I test behavior when the app is open, in the background, and closed, because the operating system handles these states differently.

**Interview Answer:** I use a push SDK to request permission and register the device. The app sends the provider identifier to the backend, which sends notifications securely and lets the app open the right screen when a notification is tapped.

---

## 13. How do you debug Ionic applications? <span class="study-question-id" data-study-id="mobile-013" aria-hidden="true"></span>

I first reproduce the issue in a browser when it is related to shared UI or JavaScript. Browser developer tools help inspect console output, network requests, and responsive layouts. I then reproduce it on the Android emulator or device, or the iOS simulator or device, to inspect native plugin behavior and platform-specific permissions.

I check application logs, native IDE logs, API responses, plugin versions, and the exact platform and operating-system version. A feature that works in a browser may still fail in the native WebView or plugin layer.

**Interview Answer:** I use browser developer tools for web code, then test on the relevant simulator or device for native behavior. I inspect console and platform logs, network calls, permissions, and plugin configuration.

---

## 14. What are the differences between web applications and hybrid applications? <span class="study-question-id" data-study-id="mobile-014" aria-hidden="true"></span>

| Web application | Hybrid application |
| --- | --- |
| Runs in a browser and is opened through a web address. | Uses web technologies inside a native application container. |
| Browser APIs are the main way to access device features. | Can use native features through Capacitor plugins. |
| Updates are commonly deployed to the web server. | Web content and native platform projects may need separate build and store-release steps. |
| Has browser-based distribution. | Can be packaged and distributed through mobile app stores. |

An Ionic application can be deployed as a web application or packaged for mobile. Packaging it with Capacitor provides native project integration, but it does not make every web feature behave identically on all devices.

**Interview Answer:** A web app runs in a browser. A hybrid app uses web code inside a native container and can call native features through plugins, so it can be distributed as a mobile application.

---

## 15. How do you build an Ionic application for Android and iOS? <span class="study-question-id" data-study-id="mobile-015" aria-hidden="true"></span>

I build the web application, synchronize its assets and plugin changes with the native projects, and then build and sign each platform using its native toolchain. A typical flow is `ionic build`, followed by `npx cap sync`, then opening Android Studio or Xcode to build and sign the app. iOS builds require macOS and Xcode.

I verify the application ID, app icons, permissions, environment settings, and signing configuration for release builds. I also test the built package on a real device before publishing it.

**Interview Answer:** I build the Ionic web assets, sync them with the Capacitor Android and iOS projects, and use Android Studio or Xcode to create the signed mobile builds. I test each platform before release.

---

## 16. How do you handle different screen sizes? <span class="study-question-id" data-study-id="mobile-016" aria-hidden="true"></span>

I use responsive CSS, flexible layouts, and Ionic's grid and layout components rather than fixed widths. I check safe areas, portrait and landscape layouts, keyboard behavior, and touch target size. I test common phone and tablet sizes using browser responsive tools and real devices.

For example, a listing card can use a single-column layout on a phone and a two-column grid on a tablet while keeping the same data and component logic.

**Interview Answer:** I build fluid layouts with responsive breakpoints and Ionic components, then test them on several viewport sizes and devices. I pay attention to safe areas, keyboards, and touch controls as well as the visual layout.

---

## 17. How do you handle application lifecycle events? <span class="study-question-id" data-study-id="mobile-017" aria-hidden="true"></span>

I use Angular lifecycle hooks for component setup and cleanup, Ionic page events for navigation-related work, and Capacitor's App plugin for native app foreground and background state. These events solve different needs: a page may remain cached when the user navigates away, so `ngOnInit` may not run again when that page is shown.

For example, I can refresh an auction listing in `ionViewWillEnter` when the user returns to the page. I can listen for `appStateChange` to pause or resume app-level work and remove the listener when it is no longer needed.

**Interview Answer:** I use Angular hooks for component initialization and cleanup, Ionic page events when a routed page enters or leaves, and Capacitor app-state events when the whole application becomes active or inactive.

---

## References

- [Ionic with Angular](https://ionicframework.com/angular)
- [Capacitor overview](https://capacitorjs.com/docs)
- [Cordova and Capacitor differences](https://capacitorjs.com/docs/v8/cordova)
- [Capacitor Preferences](https://capacitorjs.com/docs/apis/preferences)
- [Angular HTTP client](https://angular.dev/guide/http)
- [Ionic Angular page lifecycle](https://ionicframework.com/docs/angular/lifecycle)
- [Ionic Capacitor build command](https://ionicframework.com/docs/cli/commands/capacitor-build)
