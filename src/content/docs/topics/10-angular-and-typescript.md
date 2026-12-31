---
title: 'Angular and TypeScript'
---

The examples use current Angular standalone component style and TypeScript. They assume a small order application with an `Order` model and an application programming interface (API) service.

## 1. What is Angular? <span class="study-question-id" data-study-id="ng-001" aria-hidden="true"></span>

Angular is a TypeScript-based framework for building web applications. It provides features such as components, routing, forms, dependency injection, and Hypertext Transfer Protocol (HTTP) communication.

For example, an order application can have an `OrderListComponent` to display orders, an `OrderService` to load them from an API, and Angular routing to move between the list and detail pages.

**Interview Answer:** Angular is a framework for building web applications with reusable components and built-in tools for routing, forms, services, and HTTP calls.

---

## 2. What is the difference between Angular and AngularJS? <span class="study-question-id" data-study-id="ng-002" aria-hidden="true"></span>

| AngularJS | Angular |
| --- | --- |
| The original framework, commonly called AngularJS, uses JavaScript and the 1.x architecture. | Angular is the newer framework, built around TypeScript and components. |
| It commonly uses controllers and `$scope`. | It uses components, services, and dependency injection. |
| It is a separate, older framework. | It is the actively developed Angular framework with modern tooling and features. |

For example, an AngularJS page may connect a controller to a view through `$scope`; an Angular page puts the view and its behavior in a component class and template.

**Interview Answer:** AngularJS is the older 1.x framework based on controllers and `$scope`. Angular is the newer TypeScript-based framework built around components and services.

---

## 3. What is a component? <span class="study-question-id" data-study-id="ng-003" aria-hidden="true"></span>

A component is a building block of an Angular user interface (UI). It contains a TypeScript class for behavior, a template for the view, and optional styles.

```ts
@Component({
  selector: 'app-order-title',
  standalone: true,
  template: `<h2>Orders</h2>`
})
export class OrderTitleComponent {}
```

For example, an order page can use separate components for the title, filter controls, and order rows.

**Interview Answer:** A component controls one part of the screen. Its class contains the behavior, and its template describes what the user sees.

---

## 4. What is a module? <span class="study-question-id" data-study-id="ng-004" aria-hidden="true"></span>

An Angular module (NgModule) is a class decorated with `@NgModule` that groups Angular declarations and configuration, such as imports, providers, and bootstrap components. Older Angular applications commonly organize features this way. Newer Angular applications can use standalone components and do not need an NgModule for every feature.

For example, a legacy `OrdersModule` may declare the order list and detail components and import `CommonModule` and `FormsModule`.

**Interview Answer:** An NgModule groups related Angular components and configuration. It is common in older applications; standalone components are the modern alternative for many cases.

---

## 5. What is a service? <span class="study-question-id" data-study-id="ng-005" aria-hidden="true"></span>

A service is a class used to hold reusable logic or data access that does not belong directly in a component's display code. Angular commonly uses services for API calls and shared application behavior.

```ts
@Injectable({ providedIn: 'root' })
export class OrderService {
  constructor(private http: HttpClient) {}

  getOrders() {
    return this.http.get<Order[]>('/api/orders');
  }
}
```

For example, multiple components can use the same service to load order data instead of each writing its own HTTP call.

**Interview Answer:** A service keeps reusable logic, such as calling an API, outside components so it can be shared and maintained in one place.

---

## 6. What is dependency injection in Angular? <span class="study-question-id" data-study-id="ng-006" aria-hidden="true"></span>

Dependency injection (DI) is a design pattern in which a class receives the objects it depends on instead of creating them itself. Angular's injector provides registered dependencies, such as services.

```ts
constructor(private orderService: OrderService) {}
```

For example, Angular creates or finds the `OrderService` and provides it to the component. This makes the component easier to test and avoids tightly coupling it to service creation.

**Interview Answer:** Dependency injection lets Angular provide a component's required services, instead of the component constructing those services itself.

---

## 7. What is data binding? <span class="study-question-id" data-study-id="ng-007" aria-hidden="true"></span>

Data binding connects a component's TypeScript data or actions with its template. Angular supports interpolation, property binding, event binding, and two-way binding.

```html
<h2>{{ pageTitle }}</h2>
<button [disabled]="isLoading" (click)="reload()">Reload</button>
```

Here Angular displays `pageTitle`, sets the button's disabled property from `isLoading`, and calls `reload()` when the user clicks.

**Interview Answer:** Data binding connects component data and events to the template so the UI can display values and respond to user actions.

---

## 8. Explain one-way and two-way data binding. <span class="study-question-id" data-study-id="ng-008" aria-hidden="true"></span>

One-way binding sends data in one direction: from component to template, or from a template event back to component code. Two-way binding keeps a template control and a component property in sync in both directions.

```html
<!-- Component to template -->
<p>{{ customerName }}</p>

<!-- Template event to component -->
<button (click)="save()">Save</button>

<!-- Two-way binding -->
<input [(ngModel)]="searchText" />
```

If the user types in the last input, `searchText` updates; if code changes `searchText`, the input updates too.

**Interview Answer:** One-way binding moves a value or event in one direction. Two-way binding synchronizes a control and component property in both directions.

---

## 9. What is interpolation? <span class="study-question-id" data-study-id="ng-009" aria-hidden="true"></span>

Interpolation uses `{{ }}` in a template to display a component expression as text.

```html
<p>Order number: {{ order.orderNumber }}</p>
```

If `order.orderNumber` is `A-104`, Angular displays `Order number: A-104`.

**Interview Answer:** Interpolation displays a component value in template text by placing the expression inside double curly braces.

---

## 10. What is property binding? <span class="study-question-id" data-study-id="ng-010" aria-hidden="true"></span>

Property binding sets a Document Object Model (DOM) element or child component property from a component expression. It uses square brackets.

```html
<button [disabled]="isSaving">Save order</button>
```

When `isSaving` is `true`, Angular disables the button.

**Interview Answer:** Property binding sends a value from the component to an element or component property using square brackets.

---

## 11. What is event binding? <span class="study-question-id" data-study-id="ng-011" aria-hidden="true"></span>

Event binding listens for an event in the template and calls component code. It uses parentheses.

```html
<button (click)="openOrder(order.id)">View</button>
```

When clicked, the button calls `openOrder` with the order's ID.

**Interview Answer:** Event binding connects a template event, such as a click, to a method in the component.

---

## 12. What is `[(ngModel)]`? <span class="study-question-id" data-study-id="ng-012" aria-hidden="true"></span>

`[(ngModel)]` provides two-way binding for a form control in a template-driven form. It requires `FormsModule` to be imported.

```html
<input name="search" [(ngModel)]="searchText" />
<p>Searching for: {{ searchText }}</p>
```

Typing in the input changes `searchText`, and changing `searchText` in code updates the input.

**Interview Answer:** `[(ngModel)]` keeps a form control and component property synchronized in both directions. It is provided by `FormsModule`.

---

## 13. What are Angular directives? <span class="study-question-id" data-study-id="ng-013" aria-hidden="true"></span>

Directives are classes that add behavior to elements in an Angular template. Components are also directives with a template. Other directives change the DOM structure or an element's appearance and behavior.

For example, `*ngFor` repeats a row for each order, while `ngClass` can apply a class based on an order's status.

**Interview Answer:** Directives add behavior to template elements. Structural directives affect which elements appear; attribute directives affect an existing element's behavior or appearance.

---

## 14. What is the difference between structural and attribute directives? <span class="study-question-id" data-study-id="ng-014" aria-hidden="true"></span>

| Structural directive | Attribute directive |
| --- | --- |
| Adds, removes, or repeats elements in the DOM. | Changes the appearance or behavior of an existing element. |
| Common examples include `*ngIf` and `*ngFor` in older template syntax. | Examples include `ngClass` and `ngStyle`. |
| The `*` shorthand represents an embedded template. | Usually used as an attribute on an element. |

For example, `*ngIf="hasOrders"` controls whether a message exists in the DOM; `[ngClass]` can color an existing status label.

**Interview Answer:** Structural directives change the DOM structure. Attribute directives change how an existing element looks or behaves.

---

## 15. Explain `*ngIf` and `*ngFor`. <span class="study-question-id" data-study-id="ng-015" aria-hidden="true"></span>

`*ngIf` conditionally includes a template; `*ngFor` repeats a template for items in a collection. In newer Angular versions, the built-in `@if` and `@for` control-flow syntax is also available.

```html
<p *ngIf="orders.length === 0">No orders found.</p>

<ul>
  <li *ngFor="let order of orders">{{ order.orderNumber }}</li>
</ul>
```

The message appears for an empty list, and each order gets one list item.

**Interview Answer:** `*ngIf` conditionally displays content, while `*ngFor` repeats content for each item in a collection.

---

## 16. What are Angular lifecycle hooks? <span class="study-question-id" data-study-id="ng-016" aria-hidden="true"></span>

Lifecycle hooks are methods Angular calls at specific points in a component or directive's lifetime. They let a class respond to initialization, input changes, view setup, and destruction.

For example, a component can load initial data in `ngOnInit` and stop a manually created timer in `ngOnDestroy`.

**Interview Answer:** Lifecycle hooks let a component run code at defined stages, such as initialization, input changes, or cleanup before destruction.

---

## 17. Explain `ngOnInit`, `ngOnChanges`, and `ngOnDestroy`. <span class="study-question-id" data-study-id="ng-017" aria-hidden="true"></span>

| Hook | When it runs | Example use |
| --- | --- | --- |
| `ngOnInit` | Once after Angular initializes the component's inputs. | Load initial data. |
| `ngOnChanges` | When one or more data-bound inputs change; it runs before `ngOnInit` on initial input setup. | Recalculate a view when its selected customer input changes. |
| `ngOnDestroy` | Just before Angular destroys the component. | Clear a timer or clean up a manually managed subscription. |

**Interview Answer:** I use `ngOnInit` for startup work, `ngOnChanges` to respond to input changes, and `ngOnDestroy` to clean up resources before a component is removed.

---

## 18. What is RxJS? <span class="study-question-id" data-study-id="ng-018" aria-hidden="true"></span>

RxJS (Reactive Extensions for JavaScript) is a library for working with asynchronous data streams using Observables and operators. Angular uses it in areas such as `HttpClient` and reactive forms.

For example, an order search can use operators such as `debounceTime` and `switchMap` so it waits briefly after typing and then requests results for the latest search.

**Interview Answer:** RxJS provides Observables and operators for composing asynchronous streams, and Angular uses it for HTTP and other event-based data.

---

## 19. What is an Observable? <span class="study-question-id" data-study-id="ng-019" aria-hidden="true"></span>

An Observable represents a stream of values that can arrive over time. A consumer subscribes to receive values, errors, or completion. An Observable can be lazy: work often starts when someone subscribes.

For example, an HTTP request Observable emits the response and then completes. A click-event stream can emit many values over time.

**Interview Answer:** An Observable is a stream that can emit values over time. A subscriber receives those values and can handle errors or completion.

---

## 20. What is the difference between Promise and Observable? <span class="study-question-id" data-study-id="ng-020" aria-hidden="true"></span>

| Promise | Observable |
| --- | --- |
| Represents one eventual success value or failure. | Can emit zero, one, or many values over time. |
| Starts when created. | Often starts when subscribed to. |
| Does not provide RxJS operators or built-in cancellation in the same way. | Supports operators and can be unsubscribed from; cancellation depends on the source. |
| A Promise cannot be cancelled through the standard Promise API. | Unsubscribing can stop listening and may cancel work when the source supports it. |

For example, a one-time configuration load can be represented by a Promise; a stream of search input changes is naturally represented by an Observable.

**Interview Answer:** A Promise produces one eventual result. An Observable can produce multiple values over time and supports operators and subscription management.

---

## 21. What is the difference between Subject and BehaviorSubject? <span class="study-question-id" data-study-id="ng-021" aria-hidden="true"></span>

Both are RxJS subjects that let code emit values and let subscribers observe them. A `Subject` does not replay an earlier value to a new subscriber. A `BehaviorSubject` requires an initial value and immediately gives new subscribers its latest value.

```ts
const selectedTab$ = new BehaviorSubject('orders');
selectedTab$.next('customers');
```

A subscriber joining after this update receives `'customers'` immediately. A new subscriber to a plain `Subject` receives only future emissions.

**Interview Answer:** A `Subject` sends future values to subscribers. A `BehaviorSubject` also stores the latest value and immediately sends it to each new subscriber.

---

## 22. What is the difference between `subscribe()` and `pipe()`? <span class="study-question-id" data-study-id="ng-022" aria-hidden="true"></span>

`pipe()` applies RxJS operators to create a transformed Observable. `subscribe()` starts listening to an Observable and handles its emitted values, errors, or completion.

```ts
this.orderService.getOrders()
  .pipe(map(orders => orders.filter(order => order.isOpen)))
  .subscribe(orders => this.openOrders = orders);
```

The `pipe` section filters the stream; `subscribe` receives the resulting list. Prefer the `async` pipe in a template when it fits, since it manages subscription cleanup.

**Interview Answer:** I use `pipe()` to transform an Observable with operators and `subscribe()` when code needs to consume the emitted result directly.

---

## 23. What is the purpose of the async pipe? <span class="study-question-id" data-study-id="ng-023" aria-hidden="true"></span>

The `async` pipe subscribes to an Observable or Promise in a template, displays its latest value, and unsubscribes when the view is destroyed. It also updates the view when a new value arrives.

```html
<li *ngFor="let order of orders$ | async">{{ order.orderNumber }}</li>
```

This avoids manually subscribing just to assign the result for display and then managing that subscription's cleanup.

**Interview Answer:** The `async` pipe displays values from an Observable or Promise and handles subscription and cleanup for the template.

---

## 24. What is an HTTP interceptor? <span class="study-question-id" data-study-id="ng-024" aria-hidden="true"></span>

An HTTP interceptor is middleware for Angular `HttpClient` requests and responses. It can apply shared behavior, such as adding headers, logging, or handling common errors.

For example, an interceptor can add a correlation identifier (ID) header to each outgoing API request. Authentication tokens should be attached only to appropriate trusted API requests.

**Interview Answer:** An interceptor lets me apply shared logic to HTTP requests or responses in one place, such as adding a header or handling common errors.

---

## 25. How do you attach JavaScript Object Notation (JSON) Web Tokens (JWTs) to HTTP requests? <span class="study-question-id" data-study-id="ng-025" aria-hidden="true"></span>

An interceptor can clone an outgoing request and add an `Authorization` header when a JavaScript Object Notation (JSON) Web Token (JWT) is available and the request is going to the intended API.

```ts
export const authInterceptor: HttpInterceptorFn = (request, next) => {
  const token = inject(AuthService).getAccessToken();
  const apiRequest = request.url.startsWith('/api/') && token
    ? request.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
    : request;

  return next(apiRequest);
};
```

The request is immutable, so `clone()` creates the version with the header. In a real application, token storage and refresh behavior should follow the application's security design.

**Interview Answer:** I use an HTTP interceptor to clone API requests and add `Authorization: Bearer <token>` when a valid access token is available.

---

## 26. How do you handle API errors in Angular? <span class="study-question-id" data-study-id="ng-026" aria-hidden="true"></span>

Angular `HttpClient` reports failed requests through the Observable error channel, commonly as `HttpErrorResponse`. I handle errors where I can give useful context, and use an interceptor for genuinely shared behavior.

```ts
this.orderService.getOrders().subscribe({
  next: orders => this.orders = orders,
  error: () => this.errorMessage = 'Orders could not be loaded. Please try again.'
});
```

For example, the page can show a retry message for a temporary failure, while validation errors can be shown next to the relevant form fields.

**Interview Answer:** I handle errors at the appropriate level, show a clear message or recovery action to the user, and log useful details without exposing sensitive information.

---

## 27. What is lazy loading in Angular? <span class="study-question-id" data-study-id="ng-027" aria-hidden="true"></span>

Lazy loading loads a feature's code when it is needed instead of including all feature code in the initial application load. Angular commonly lazy-loads route components or route configurations.

```ts
{
  path: 'orders',
  loadComponent: () => import('./orders/orders.component')
    .then(module => module.OrdersComponent)
}
```

For example, users opening the dashboard first do not need to download the order screen's code until they navigate to `/orders`.

**Interview Answer:** Lazy loading defers loading a feature until a user needs it, which can reduce the initial amount of application code to load.

---

## 28. What is routing in Angular? <span class="study-question-id" data-study-id="ng-028" aria-hidden="true"></span>

Routing maps Uniform Resource Locator (URL) paths to components or route configurations, allowing an Angular application to show different views without a full page reload.

```ts
const routes: Routes = [
  { path: 'orders', component: OrdersComponent },
  { path: 'orders/:id', component: OrderDetailsComponent }
];
```

For example, `/orders/42` can display the details component with `42` as the order ID route parameter.

**Interview Answer:** Angular routing connects URL paths to views, so users can navigate through an application and use browser navigation without loading a separate page for every route.

---

## 29. What is route guarding? <span class="study-question-id" data-study-id="ng-029" aria-hidden="true"></span>

A route guard is logic that helps Angular decide whether navigation to or from a route is allowed. It can check conditions such as whether a user is signed in or has a required role.

For example, an order administration route can redirect a user without the required access to a sign-in or access-denied page. The API must still enforce authorization; a client-side guard alone is not a security boundary.

**Interview Answer:** A route guard controls navigation based on application conditions, such as authentication. Authorization still needs to be enforced by the server.

---

## 30. What is a reactive form? <span class="study-question-id" data-study-id="ng-030" aria-hidden="true"></span>

A reactive form is a form whose model and validation rules are defined in TypeScript using classes such as `FormGroup` and `FormControl`. The template connects controls to that model.

```ts
readonly form = new FormGroup({
  email: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email] })
});
```

For example, code can inspect `form.valid` before submitting an order or update validators based on the selected delivery option.

**Interview Answer:** A reactive form defines its controls and validation in TypeScript, which gives code explicit control over form state and behavior.

---

## 31. What is a template-driven form? <span class="study-question-id" data-study-id="ng-031" aria-hidden="true"></span>

A template-driven form defines much of its form structure and validation in the template, often using `ngModel`. Angular creates and tracks the form controls from those template declarations.

```html
<form #orderForm="ngForm" (ngSubmit)="save()">
  <input name="reference" [(ngModel)]="reference" required />
  <button [disabled]="orderForm.invalid">Save</button>
</form>
```

This is convenient for a small form with straightforward behavior. `FormsModule` is required.

**Interview Answer:** A template-driven form uses directives in the template to create and validate controls. It is useful for simpler forms.

---

## 32. What is the difference between FormGroup and FormControl? <span class="study-question-id" data-study-id="ng-032" aria-hidden="true"></span>

| `FormControl` | `FormGroup` |
| --- | --- |
| Tracks the value and validation state of one control. | Groups related controls and tracks the group's combined value and validity. |
| Example: the `email` field. | Example: a form containing `email` and `phone` controls. |

```ts
const email = new FormControl('');
const contact = new FormGroup({ email, phone: new FormControl('') });
```

**Interview Answer:** A `FormControl` represents one input. A `FormGroup` combines controls and provides their overall value and validation state.

---

## 33. How do you share data between components? <span class="study-question-id" data-study-id="ng-033" aria-hidden="true"></span>

The best approach depends on the components' relationship. A parent can pass data down with an input and receive child events with an output. Unrelated components can use a shared service, often with an Observable or signal.

For example, a parent passes the selected order to an order-summary child. A toolbar and order page that are far apart in the component tree can share selection state through a service.

**Interview Answer:** For parent and child components, I use inputs and outputs. For unrelated components, I use a shared service or suitable application state.

---

## 34. What is the difference between `@Input` and `@Output`? <span class="study-question-id" data-study-id="ng-034" aria-hidden="true"></span>

`@Input` passes a value from a parent component to a child. `@Output` lets a child notify its parent by emitting an event. Signal inputs and the `output()` function are also available in newer Angular versions.

```ts
@Input() orderId = '';
@Output() selected = new EventEmitter<string>();
```

The parent can provide `orderId` and handle `selected` when the child emits an ID.

**Interview Answer:** An input carries data from parent to child. An output sends an event from child to parent.

---

## 35. What is change detection in Angular? <span class="study-question-id" data-study-id="ng-035" aria-hidden="true"></span>

Change detection is how Angular checks whether component state has changed and updates the rendered view to match it. Angular runs checks in response to events and other application activity, with signals and change-detection strategies influencing when views are checked.

For example, when an order status changes from `Pending` to `Complete`, change detection updates the status shown in the template.

**Interview Answer:** Change detection checks component state and refreshes the rendered view when the data shown to the user changes.

---

## 36. What is the difference between Default and OnPush change detection? <span class="study-question-id" data-study-id="ng-036" aria-hidden="true"></span>

| Default | `OnPush` |
| --- | --- |
| Angular checks the component as part of normal change-detection runs. | Angular can skip checking the component subtree until a relevant trigger occurs. |
| It is straightforward but can do more checking in a large component tree. | It can reduce unnecessary checks when components use clear input and state updates. |
| Mutating an object may be noticed during a check. | New input references, events in the component, signals, or explicit marking can trigger checks; mutating an existing input object alone may not. |

For example, replacing an order object with a new object is easier for an `OnPush` component to detect than changing a property on the same object reference.

**Interview Answer:** Default checks components during normal change-detection runs. `OnPush` narrows when a component is checked, so immutable input updates and clear state changes matter.

---

## 37. What are standalone components? <span class="study-question-id" data-study-id="ng-037" aria-hidden="true"></span>

Standalone components can be used without being declared in an NgModule. They declare their own template dependencies through the component's `imports` and can be used directly in routes or other components.

```ts
@Component({
  selector: 'app-order-page',
  standalone: true,
  imports: [CommonModule],
  template: `<p>Order page</p>`
})
export class OrderPageComponent {}
```

Standalone components are the recommended default for new Angular development, while NgModules remain supported for existing applications and some library setups.

**Interview Answer:** A standalone component manages its template dependencies directly and does not need to be declared in an NgModule.

---

## 38. What is TypeScript? <span class="study-question-id" data-study-id="ng-038" aria-hidden="true"></span>

TypeScript is a programming language built on JavaScript that adds static types and other tooling features. TypeScript code is compiled to JavaScript, which runs in the browser or other JavaScript environments.

```ts
function formatOrderNumber(id: number): string {
  return `ORD-${id}`;
}
```

The parameter and return types help tools catch mismatches while developing. They do not add runtime type checking by themselves.

**Interview Answer:** TypeScript adds static typing and development-time tooling to JavaScript, then compiles to JavaScript for execution.

---

## 39. What is the difference between interface and type in TypeScript? <span class="study-question-id" data-study-id="ng-039" aria-hidden="true"></span>

Both can describe the shape of values, including objects. Interfaces are commonly used for object contracts and can be extended or declaration-merged. Type aliases can describe unions, intersections, primitives, tuples, and other types; they cannot be reopened through interface-style declaration merging.

```ts
interface Order {
  id: number;
  status: string;
}

type OrderResult = Order | { error: string };
```

Here an interface describes an order object, while a type alias describes a value that can be either an order or an error object.

**Interview Answer:** I use interfaces for object contracts and type aliases when I need unions, intersections, or other type combinations. Both can describe object shapes.

---

## 40. What is the difference between `let`, `const`, and `var`? <span class="study-question-id" data-study-id="ng-040" aria-hidden="true"></span>

| Keyword | Scope | Reassignment |
| --- | --- | --- |
| `var` | Function-scoped and hoisted; older behavior can cause surprises. | Allowed. |
| `let` | Block-scoped. | Allowed. |
| `const` | Block-scoped. | Not allowed after initialization. |

```ts
const pageSize = 20;
let currentPage = 1;
currentPage = 2;
```

Use `const` by default when the variable binding does not need reassignment, and `let` when it does. A `const` object can still have its properties changed; `const` prevents rebinding the variable, not deep mutation.

**Interview Answer:** `var` is function-scoped, while `let` and `const` are block-scoped. I use `const` for bindings I do not reassign and `let` when reassignment is needed.
