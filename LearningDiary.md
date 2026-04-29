# Learning Diary — Full-Stack Course

**Student:** Gia Bach Vo  
**Course:** CT70A9140 Software Development Skills: Full-Stack  
**University:** LUT University

---

## Week 1 — Node.js Fundamentals

### Session 1 (approx. 2 hours)

**Date:** (fill in)  
**Topics covered:** Node.js introduction, core modules (path, url, fs)  
**Tutorial:** Node.js Crash Course (updated video) — first half

**What I learned:**  
This session introduced me to Node.js as a runtime environment that allows JavaScript to run outside the browser. I learned how Node.js uses the V8 engine under the hood and why it is popular for building server-side applications.

I worked with several built-in modules. The `path` module was useful for constructing file paths in a cross-platform way — for example, `path.join(__dirname, 'files', 'data.txt')` builds the correct path regardless of the operating system. The `url` module lets you parse and construct URLs programmatically, which I can see being important when handling HTTP requests later.

The `fs` (file system) module was the most hands-on part. I practiced reading and writing files both synchronously and asynchronously. I noticed that `fs.readFile` is non-blocking, meaning the rest of the code continues executing while the file is being read. This was my first real encounter with asynchronous programming in Node.js.

**Challenges:**  
I initially confused `__dirname` with `process.cwd()`. After testing both, I understood that `__dirname` gives the directory of the current file, while `process.cwd()` gives the directory from which the Node process was launched. I also made a mistake by forgetting the callback function in `fs.readFile`, which caused the program to crash. This taught me the importance of error handling in asynchronous code.

**Connection to project:**  
Understanding the `path` and `fs` modules gave me the foundation I need for the backend of my Expense Tracker. The backend server will need to handle file paths and potentially serve static files, so this knowledge is directly applicable.

---

### Session 2 (approx. 2 hours)

**Date:** (fill in)  
**Topics covered:** Events module, creating an HTTP server from scratch  
**Tutorial:** Node.js Crash Course (updated video) — second half

**What I learned:**  
I learned about the EventEmitter class, which is the backbone of many Node.js features. I created custom event emitters and practiced emitting and listening for events. This pattern is used heavily in streams and the HTTP module.

The main highlight was building an HTTP server from scratch without any framework. Using `http.createServer()`, I set up a server that listens on a port and responds to requests. I learned how to read the request URL with `req.url` and the HTTP method with `req.method`, and how to send responses with the appropriate status codes and headers using `res.writeHead()` and `res.end()`.

I built a basic server that could serve different responses depending on the URL path. This involved writing `if/else` chains to route requests manually — for example, returning HTML for `/` and JSON for `/api/users`.

**Challenges:**  
Handling different content types was confusing at first. I forgot to set the `Content-Type` header to `application/json` when returning JSON data, which caused the browser to display raw text instead of formatted JSON. I also struggled with understanding why the server needed `res.end()` to finish the response — without it, the browser just kept loading indefinitely.

**Connection to project:**  
Building a raw HTTP server made me appreciate what Express.js will abstract away for me in the project. Understanding request handling and status codes at this level helps me write better Express route handlers in my Expense Tracker backend, because I now understand what happens behind the scenes when I call `res.status(200).json(data)`.

---

## Week 2 — MongoDB

### Session 3 (approx. 2 hours)

**Date:** (fill in)  
**Topics covered:** MongoDB introduction, installation, basic CRUD operations  
**Tutorial:** MongoDB Crash Course (new video) — first half

**What I learned:**  
MongoDB is a NoSQL document database that stores data in BSON format (similar to JSON). Unlike SQL databases, MongoDB does not require a fixed schema, which means documents in the same collection can have different structures. I installed MongoDB locally and set it up as a service on my machine.

I learned the basic CRUD operations using the MongoDB shell (`mongosh`). Creating documents uses `insertOne()` and `insertMany()`. Reading documents uses `find()` with optional query filters. I practiced writing filter queries like `{ category: "Food" }` and projection queries to return only specific fields.

The concept of collections and documents was intuitive since they map roughly to tables and rows in SQL. However, the flexibility of not having a schema felt both powerful and risky — there is nothing stopping you from inserting inconsistent data.

**Challenges:**  
The MongoDB installation on Windows required some troubleshooting. I had to make sure MongoDB was installed as a service so it would start automatically. I also initially forgot to start the MongoDB service before trying to connect with mongosh, which gave me a connection refused error. Following the troubleshooting link provided in the course materials helped me resolve this.

**Connection to project:**  
My Expense Tracker stores expense documents in MongoDB. Each expense has fields like `description`, `amount`, `category`, and `date`. Understanding how `insertOne()` and `find()` work at the shell level helps me understand what Mongoose does behind the scenes when I call `Expense.create()` or `Expense.find()` in my project code.

---

### Session 4 (approx. 2 hours)

**Date:** (fill in)  
**Topics covered:** Update and delete operations, advanced queries, aggregation basics  
**Tutorial:** MongoDB Crash Course (new video) — second half

**What I learned:**  
I continued with update operations using `updateOne()` and `updateMany()`. The `$set` operator is used to modify specific fields without replacing the entire document. I also learned about `$inc` for incrementing numeric values and `$push` for adding elements to arrays.

Delete operations use `deleteOne()` and `deleteMany()`, which are straightforward but permanent — there is no undo, so it is important to use specific filters to avoid accidentally deleting the wrong documents.

The most interesting part was the aggregation pipeline. Using `$group`, `$match`, and `$sort` stages, I could perform analytics on the data — for example, grouping expenses by category and calculating totals. The pipeline concept (where each stage transforms the data and passes it to the next) was new to me but made a lot of sense.

**Challenges:**  
The aggregation pipeline syntax was confusing at first, especially understanding the difference between `$group` and `$match` and the order in which they should be used. I made an error by putting `$match` after `$group`, which filtered on grouped results rather than the original documents. After re-reading the MongoDB documentation, I understood that the order of stages matters.

**Connection to project:**  
The aggregation pipeline is directly used in my Expense Tracker's summary endpoint (`GET /api/expenses/summary`). I use `$group` to calculate total spending per category and `$sort` to order categories by amount. This was one of the most valuable things I learned in the course, as it allows the dashboard to show a breakdown of spending without doing the calculations in JavaScript.

---

## Week 3 — Express.js

### Session 5 (approx. 2 hours)

**Date:** (fill in)  
**Topics covered:** Express.js fundamentals, routing, middleware  
**Tutorial:** Express JS Crash Course (new video) — first half

**What I learned:**  
Express.js is a minimal web framework for Node.js that simplifies building web servers. Compared to the raw HTTP server I built in Week 1, Express handles routing, request parsing, and middleware in a much cleaner way.

I learned about the Express application structure: creating an app with `express()`, defining routes with `app.get()`, `app.post()`, `app.put()`, and `app.delete()`, and starting the server with `app.listen()`. Route parameters like `/api/expenses/:id` let me capture dynamic values from the URL using `req.params.id`.

Middleware was a key concept. Middleware functions have access to the request and response objects and can modify them before passing control to the next function with `next()`. Built-in middleware like `express.json()` parses JSON request bodies so I can access `req.body`. I also learned about `express.urlencoded()` for form data.

**Challenges:**  
I initially forgot to add `express.json()` middleware, which meant `req.body` was `undefined` when I tried to read POST request data. This took some debugging because the error was not obvious — the server did not crash, it just silently received empty data. I also confused `req.params` (URL parameters like `:id`) with `req.query` (query string parameters like `?category=Food`).

**Connection to project:**  
The Express.js concepts I learned directly map to my Expense Tracker backend. My `server.js` uses `express()` to create the app, applies `cors()` and `express.json()` as middleware, and mounts the expense routes at `/api/expenses`. Understanding middleware was essential for implementing the custom error handler in `middleware/errorMiddleware.js`.

---

### Session 6 (approx. 2 hours)

**Date:** (fill in)  
**Topics covered:** RESTful API design, connecting Express to MongoDB, error handling  
**Tutorial:** Express JS Crash Course (new video) — second half

**What I learned:**  
I learned about RESTful API design principles — using HTTP methods (GET, POST, PUT, DELETE) to perform CRUD operations on resources, and returning appropriate status codes (200 for success, 201 for created, 400 for bad request, 404 for not found, 500 for server error).

I connected Express to MongoDB using Mongoose, which provides a schema-based approach to modeling data. Mongoose schemas define the shape of documents, including validation rules like `required`, `enum`, and `min`. Mongoose models provide methods like `.find()`, `.create()`, `.findByIdAndUpdate()`, and `.deleteOne()`.

I also learned about structuring the backend with separate files for routes, controllers, and models (the MVC pattern without views). This keeps the code organized and each file has a single responsibility.

**Challenges:**  
Writing the `app.use(expressValidator());` line from the old tutorial caused errors because the library API has changed significantly. I had to look up the current documentation and found that validation is now done differently. This taught me that tutorials can become outdated and it is important to check the current documentation.

I also had trouble with async/await error handling. If I forgot to use `try/catch` in an async controller function, unhandled promise rejections crashed the server silently. Adding proper error handling solved this.

**Connection to project:**  
My Expense Tracker backend follows the exact same MVC pattern I learned here. The `controllers/expenseController.js` contains all the logic, `routes/expenseRoutes.js` defines the endpoints, and `models/expenseModel.js` defines the Mongoose schema with validation. The custom error handler middleware catches errors from any route and returns a consistent JSON error response.

---

## Week 4 — React

### Session 7 (approx. 2 hours)

**Date:** (fill in)  
**Topics covered:** React fundamentals, JSX, components, props  
**Tutorial:** React Crash Course + React Docs — first half

**What I learned:**  
React is a JavaScript library for building user interfaces using a component-based architecture. Instead of manipulating the DOM directly, React uses a virtual DOM and re-renders components efficiently when state changes.

JSX is a syntax extension that lets me write HTML-like code inside JavaScript. Components are reusable pieces of UI — function components are now preferred over class components. Props allow data to be passed from parent components to child components. Props are read-only — a child component cannot modify the props it receives.

I practiced creating components like a Header and a list item, and passing data to them through props. I also read the official React documentation, which explained the mental model of "thinking in React" — breaking the UI into a component hierarchy and identifying where state should live.

**Challenges:**  
JSX has some differences from regular HTML that tripped me up. For example, `class` becomes `className`, `for` becomes `htmlFor`, and inline styles use camelCase properties in a JavaScript object. I also initially forgot to add `key` props when rendering lists with `.map()`, which caused React to display a warning about missing keys.

**Connection to project:**  
The component architecture directly shaped my Expense Tracker frontend. I created separate components for `Header`, `ExpenseItem`, and pages for `Dashboard` and `AddExpense`. Props are used to pass expense data from the Dashboard to each ExpenseItem, and to pass the `onDelete` callback function so each item can trigger its own deletion.

---

### Session 8 (approx. 2 hours)

**Date:** (fill in)  
**Topics covered:** State, hooks (useState, useEffect), events, React Router  
**Tutorial:** React Crash Course + React Docs — second half

**What I learned:**  
State is data managed within a component that can change over time. The `useState` hook lets me declare state variables in function components. When state changes, React re-renders the component automatically.

The `useEffect` hook lets me run side effects — such as fetching data from an API — when the component mounts or when certain dependencies change. An empty dependency array `[]` means the effect runs only once on mount.

I learned event handling in React and form handling with controlled components — input values are tied to state and updated on every change using `onChange`. React Router enables client-side navigation without full page reloads. I used `BrowserRouter`, `Routes`, `Route`, `Link`, and `useNavigate`.

**Challenges:**  
Understanding the `useEffect` dependency array was tricky. When I omitted it entirely, the effect ran on every render, causing an infinite loop of API calls. I also struggled with controlled forms initially — forgetting to wire up `onChange` handlers meant the input fields would not accept any typing.

**Connection to project:**  
These concepts are central to my Expense Tracker frontend. The Dashboard uses `useState` for the expense list, summary, loading state, and category filter. It uses `useEffect` to fetch data on mount. The AddExpense page uses controlled form inputs. React Router lets users navigate between pages, and `useNavigate` redirects to the Dashboard after adding an expense.

---

## Week 5 — MERN Stack Integration

### Session 9 (approx. 2 hours)

**Date:** (fill in)  
**Topics covered:** Connecting React frontend to Express backend, MERN architecture  
**Tutorial:** Learn The MERN Stack (videos 1-2)

**What I learned:**  
This session focused on understanding how all four MERN technologies work together. React runs in the browser and makes HTTP requests to the Express API, which reads and writes data to MongoDB through Mongoose.

I set up a development environment where both the frontend (port 3000) and backend (port 5000) run simultaneously. To avoid CORS issues, I added a `"proxy": "http://localhost:5000"` setting in the frontend `package.json`, which forwards API requests from the React dev server to Express.

I used Axios to make HTTP requests from React. `axios.get('/api/expenses')` sends a GET request, and `axios.post('/api/expenses', data)` sends a POST request. Axios automatically parses JSON responses, which is more convenient than the built-in `fetch` API.

**Challenges:**  
The proxy setting initially did not work because I forgot to restart the React development server after modifying `package.json`. I also had a CORS error when I accidentally used the full URL (`http://localhost:5000/api/expenses`) instead of the relative path (`/api/expenses`) — the proxy only works with relative paths.

**Connection to project:**  
My Expense Tracker uses exactly this architecture. The Dashboard fetches expenses with `axios.get('/api/expenses')` and deletes them with `axios.delete()`. The AddExpense form submits new expenses with `axios.post()`. The proxy configuration handles cross-origin communication during development.

---

### Session 10 (approx. 2 hours)

**Date:** (fill in)  
**Topics covered:** Full CRUD implementation in MERN, state management  
**Tutorial:** Learn The MERN Stack (videos 3-4)

**What I learned:**  
I implemented the full CRUD cycle across the stack. Creating an item involves: the user fills a form in React, the data is sent via Axios POST, Express validates and passes it to Mongoose, MongoDB stores the document, and the response flows back to update React state.

I learned the importance of updating frontend state after each operation. Instead of refetching all data after every change, I update the state locally — for example, after deleting an expense, I filter it from the array with `setExpenses(expenses.filter(exp => exp._id !== id))`. This makes the UI feel responsive.

I also learned about using `Promise.all()` to fetch multiple endpoints in parallel, which is faster than fetching them one after another.

**Challenges:**  
I made an error with immutable state updates. Instead of using `setExpenses(expenses.filter(...))`, I initially tried `expenses.splice()`, which did not trigger a re-render because React did not detect a change. Understanding that state must be updated immutably was an important lesson.

**Connection to project:**  
This session tied everything together. The full data flow from React form to Express to MongoDB and back is exactly how my project works. The local state update pattern and `Promise.all()` are both used in my Dashboard component.

---

## Week 6 — Project Development and Finalization

### Session 11 (approx. 2 hours)

**Date:** (fill in)  
**Topics covered:** Building unique project features, styling

**What I learned:**  
I built the features that differentiate my Expense Tracker from the tutorial example. I implemented a category filter system using toggle buttons, which involves conditional rendering with `expenses.filter()`. I also built the spending summary section using the aggregation endpoint from my backend.

For styling, I wrote custom CSS using flexbox and grid layouts. The summary cards use CSS Grid with `repeat(auto-fit, minmax(200px, 1fr))` for a responsive layout. The filter buttons use a CSS class toggle for active/inactive states.

**Challenges:**  
Getting the summary data to update after deleting an expense was tricky. I solved this by refetching the summary after each delete operation. CSS positioning also took some trial and error — switching from absolute positioning to flexbox and grid produced a more maintainable layout.

**Connection to project:**  
The category filter and spending summary make my project distinct from the tutorial example. The tutorial was a simple goal tracker; my project adds categorization, filtering, financial summaries, and date tracking.

---

### Session 12 (approx. 2 hours)

**Date:** (fill in)  
**Topics covered:** Testing, README documentation, video recording

**What I learned:**  
I tested all features manually — adding, filtering, deleting expenses, and verifying the summary updates. I tested edge cases like empty fields and negative amounts. I wrote a README explaining how to install, configure, and run the project. I recorded a demo video with OBS Studio and uploaded it to YouTube.

**Challenges:**  
OBS Studio required configuration to capture only the browser window. The first recording lacked a visible cursor, so I re-recorded after enabling it in OBS settings. I also found and fixed a date formatting bug during testing.

**Connection to project:**  
This session completed the project cycle. Testing uncovered a real bug I fixed, and writing the README forced me to think from a user's perspective — both valuable professional skills.

---

## Summary

Over six weeks, I progressed from basic Node.js fundamentals to building a complete MERN-stack application. The most valuable takeaways were understanding asynchronous programming in Node.js, MongoDB's aggregation pipeline for data analysis, Express.js for building structured REST APIs, React's component and state model for interactive UIs, and connecting all four technologies into a working application. Each week's tutorial content directly contributed to a specific part of the Expense Tracker project, making the learning feel purposeful and connected.
