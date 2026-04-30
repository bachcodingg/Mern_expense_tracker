Learning Diary — Full-Stack Course

Student: Gia Bach Vo
Course: CT70A9140 Software Development Skills: Full-Stack
University: LUT University

---

Week 1 — Node.js Fundamentals

Session 1 (approx. 2 hours)

Date: March 16, 2026
Topics covered: Node.js introduction, core modules (path, url, fs)
Tutorial: Node.js Crash Course (updated video) — first half

What I learned:
Today I started learning Node.js. Node.js lets you run JavaScript outside the browser, which is needed for building backend servers. I followed the crash course video and learned about three built-in modules.

The path module helps you work with file paths. For example, path.join(\_\_dirname, 'files', 'data.txt') creates a proper file path that works on any operating system. The url module is for parsing web addresses into parts like hostname and query strings.

The fs module is for reading and writing files. I tried both the synchronous version (fs.readFileSync) and the asynchronous version (fs.readFile). The async version doesn't block the rest of the code from running, which is better for performance.

Challenges:
I got confused between **dirname and process.cwd(). After testing, I learned that **dirname is the folder where the current file lives, while process.cwd() is where you ran the node command from. I also forgot to add a callback to fs.readFile once, which crashed the program.

Connection to project:
My Expense Tracker backend needs to handle file paths and serve files, so learning path and fs was useful groundwork.

---

Session 2 (approx. 2 hours)

Date: March 19, 2026
Topics covered: Events module, creating an HTTP server without Express
Tutorial: Node.js Crash Course (updated video) — second half

What I learned:
I learned about the EventEmitter class, which lets you create custom events and react to them. It's a core pattern used throughout Node.js.

The big thing today was building an HTTP server from scratch using http.createServer(). I made a server that listens on a port, reads the URL from the request, and sends back different responses. For the / path I returned HTML, and for /api/users I returned JSON. All the routing was done with if/else statements, which was messy but helped me understand what's happening under the hood.

Challenges:
I forgot to set the Content-Type header to application/json when sending JSON, so the browser showed raw text. I also didn't call res.end() at first, which made the browser hang forever waiting for a response.

Connection to project:
Building a server from scratch made me understand what Express does behind the scenes. When I later write res.status(200).json(data) in Express, I now know it's just a shortcut for setting headers and sending data.

---

Week 2 — MongoDB

Session 3 (approx. 2 hours)

Date: March 23, 2026
Topics covered: MongoDB introduction, installation, basic CRUD
Tutorial: MongoDB Crash Course (new video) — first half

What I learned:
MongoDB is a NoSQL database that stores data as documents (basically JSON objects) instead of rows in tables. I set up MongoDB and learned the basic operations in the MongoDB shell.

For creating data: insertOne() adds one document, insertMany() adds several at once. For reading: find() gets documents, and you can pass a filter like { category: "Food" } to narrow the results. Collections in MongoDB are like tables in SQL, and documents are like rows.

Challenges:
Setting up MongoDB took some time. I had to make sure it was installed as a service so it starts automatically. At first I got a "connection refused" error because the service wasn't running. The troubleshooting link from the course helped me fix it.

Connection to project:
My Expense Tracker stores each expense as a MongoDB document with fields like description, amount, category, and date. The insertOne() and find() commands I learned here are what Mongoose uses internally when I call Expense.create() or Expense.find().

---

Session 4 (approx. 2 hours)

Date: March 26, 2026
Topics covered: Update/delete operations, aggregation pipeline
Tutorial: MongoDB Crash Course (new video) — second half

What I learned:
I learned how to update documents with updateOne() using the $set operator, which changes specific fields without overwriting the whole document. Deleting uses deleteOne() and deleteMany().

The best part was the aggregation pipeline. You can chain stages like $group and $sort to analyze data. For example, I grouped expenses by category and calculated the total for each one. The pipeline processes data step by step — each stage transforms the data and passes it to the next.

Challenges:
I put $match after $group by mistake, which gave wrong results. The order matters — $match before $group filters the raw data, while $match after $group filters the grouped results. Once I understood this, the pipeline made much more sense.

Connection to project:
I used the aggregation pipeline directly in my project's /api/expenses/summary endpoint. It groups expenses by category and calculates totals, which powers the dashboard's spending breakdown. This saved me from doing the math in JavaScript.

---

Week 3 — Express.js

Session 5 (approx. 2 hours)

Date: March 30, 2026
Topics covered: Express.js basics, routing, middleware
Tutorial: Express JS Crash Course (new video) — first half

What I learned:
Express.js makes building web servers much easier compared to raw Node.js. Instead of if/else chains for routing, you use clean methods like app.get('/path', handler) and app.post('/path', handler).

Route parameters are very handy. Writing /api/expenses/:id means Express captures the id from the URL and puts it in req.params.id. This is how you get, update, or delete a specific item.

Middleware runs between receiving a request and sending a response. express.json() is middleware that automatically parses JSON from the request body into req.body. You can also write your own middleware for things like error handling.

Challenges:
I forgot to add express.json() middleware at first, so req.body was always undefined. The tricky part was that the server didn't crash — it just silently received empty data. I also mixed up req.params (URL parameters) with req.query (query string parameters).

Connection to project:
My project's server.js uses Express exactly like this — express() creates the app, express.json() parses request bodies, and routes are mounted with app.use('/api/expenses', routes). The custom error handler is also middleware.

---

Session 6 (approx. 2 hours)

Date: April 2, 2026
Topics covered: REST API design, Mongoose, error handling
Tutorial: Express JS Crash Course (new video) — second half

What I learned:
REST APIs use HTTP methods to match operations: GET for reading, POST for creating, PUT for updating, DELETE for removing. Each response should include the right status code — 200 for OK, 201 for created, 400 for bad input, 404 for not found.

Mongoose connects Express to MongoDB and adds structure. You define a schema that says what fields a document should have and what rules they follow (like required: true or enum: ["Food", "Transport"]). Then Mongoose gives you methods like .find(), .create(), and .findByIdAndUpdate().

I also learned to split the code into separate files: models (data structure), controllers (logic), and routes (URL mapping). This keeps things organized.

Challenges:
The expressValidator() line from the older tutorial didn't work because the library changed its API. I had to check the current docs to figure out the new way. This taught me that tutorials can get outdated, so always verify with official documentation.

Async error handling was also tricky — forgetting try/catch in an async function caused the server to crash silently.

Connection to project:
My backend follows this exact pattern. expenseModel.js defines the schema, expenseController.js has the CRUD logic, and expenseRoutes.js maps URLs to controller functions. The error middleware catches any errors and returns JSON.

---

Week 4 — React

Session 7 (approx. 2 hours)

Date: April 6, 2026
Topics covered: React basics, JSX, components, props
Tutorial: React Crash Course + React Docs — first half

What I learned:
React builds UIs using components — small, reusable pieces that you combine together. Instead of writing HTML in separate files, React uses JSX, which lets you write HTML-like syntax directly in JavaScript.

Components can receive data through props. A parent component passes props down, and the child uses them to render content. Props are read-only — the child can't change them.

I built simple components like a Header and a list item, passing data through props. The React docs explained the idea of "thinking in React" — break the UI into a tree of components, figure out what data each one needs, and pass it down.

Challenges:
JSX has some quirks compared to HTML. You write className instead of class, and htmlFor instead of for. I also forgot to add key props when rendering a list with .map(), which gave a console warning. Each item in a list needs a unique key so React can track them efficiently.

Connection to project:
I used this component pattern in my project. Header is a navigation component, ExpenseItem displays one expense, and the pages Dashboard and AddExpense compose everything together. Props pass expense data from Dashboard down to each ExpenseItem.

---

Session 8 (approx. 2 hours)

Date: April 9, 2026
Topics covered: useState, useEffect, events, React Router
Tutorial: React Crash Course + React Docs — second half

What I learned:
useState lets you store data that can change over time inside a component. When you update state with the setter function, React automatically re-renders the component to show the new data.

useEffect runs code when the component first appears on screen (or when dependencies change). I used it to fetch data from the API when the page loads. Passing an empty array [] means it only runs once.

React Router adds page navigation to the app. You define routes and use Link for navigation links. The useNavigate hook lets you redirect programmatically, like sending the user back to the dashboard after submitting a form.

Challenges:
I accidentally left out the dependency array in useEffect, which caused an infinite loop — the component kept re-rendering and re-fetching data forever. Adding [] fixed it. I also forgot onChange handlers on form inputs, which made them uneditable.

Connection to project:
The Dashboard uses useState for the expense list, summary, filters, and loading state. useEffect fetches data on page load. The AddExpense form uses controlled inputs tied to state. React Router handles navigation between the two pages.

---

Week 5 — MERN Stack Integration

Session 9 (approx. 2 hours)

Date: April 13, 2026
Topics covered: Connecting React to Express, full-stack architecture
Tutorial: Learn The MERN Stack (videos 1-2)

What I learned:
This week I put all four technologies together. The MERN architecture works like this: React runs in the browser and sends HTTP requests to Express, which talks to MongoDB through Mongoose, then sends data back to React.

During development, React runs on port 3000 and Express on port 5000. To avoid cross-origin errors, I added a proxy setting to the frontend's package.json. This forwards API calls from React to Express automatically.

I used Axios to make HTTP requests. It's simpler than the built-in fetch because it automatically converts responses to JSON. axios.get('/api/expenses') fetches data, axios.post('/api/expenses', data) sends data.

Challenges:
The proxy didn't work at first because I forgot to restart the React dev server after editing package.json. I also got CORS errors when I used the full URL instead of a relative path — the proxy only works with relative paths.

Connection to project:
My project uses this exact setup. The Dashboard calls axios.get('/api/expenses') to load expenses and axios.delete() to remove them. The AddExpense form uses axios.post() to create new expenses.

---

Session 10 (approx. 2 hours)

Date: April 16, 2026
Topics covered: Full CRUD in MERN, managing state
Tutorial: Learn The MERN Stack (videos 3-4)

What I learned:
I built the complete data flow: user fills a React form, Axios sends POST to Express, Express validates and saves to MongoDB via Mongoose, response comes back, React updates its state to show the new item.

An important trick is updating state locally instead of refetching everything. After deleting an expense, I filter it out with setExpenses(expenses.filter(exp => exp.\_id !== id)). This makes the UI update instantly instead of waiting for another API call.

I also used Promise.all() to fetch the expense list and summary data at the same time, which is faster than fetching them one after another.

Challenges:
I tried to modify state directly with expenses.splice() instead of creating a new array. React didn't re-render because it only detects changes when you set a completely new value. Using filter() creates a new array, which triggers the re-render.

Connection to project:
This is exactly how my Expense Tracker works. The full cycle from form to database and back is implemented in Dashboard.js and AddExpense.js. Promise.all() loads both data sets in parallel on the dashboard.

---

Week 6 — Project Development

Session 11 (approx. 2 hours)

Date: April 20, 2026
Topics covered: Building project features, CSS styling

What I learned:
I added the features that make my project different from the tutorial example. The category filter lets users click buttons to show only expenses from one category. This works by filtering the array before rendering.

The spending summary uses the aggregation endpoint to show total spending and a breakdown by category. I used CSS Grid for the summary cards, which makes them responsive on different screen sizes.

Challenges:
After deleting an expense, the summary showed old totals because I only updated the expense list, not the summary. I fixed this by refetching the summary after each delete. I also switched from absolute positioning to flexbox and grid for the layout, which worked much better.

Connection to project:
The filters and summary are what make my project unique. The tutorial example was a basic goal tracker — my app has categories, filters, spending analytics, and date tracking.

---

Session 12 (approx. 2 hours)

Date: April 23, 2026
Topics covered: Testing, documentation, video recording

What I learned:
I tested everything: adding expenses, filtering by category, deleting, and checking that the summary updates. I also tested edge cases like submitting empty fields (shows an error) and entering zero or negative amounts (rejected by the backend validation).

I wrote a clear README with setup instructions so someone else could run the project. I also recorded a demo video with OBS Studio showing the app working.

Challenges:
OBS needed some setup — I had to use "Window Capture" to record just the browser, and I had to enable cursor visibility in the settings. I also found a small date formatting bug during testing and fixed it.

Connection to project:
Testing found a real bug, which reminded me to always test before submitting. Writing the README made me think about the project from another person's point of view.

---

Summary

Over six weeks I went from learning basic Node.js to building a complete MERN-stack application. The key things I took away: how async programming works in Node.js, how MongoDB stores and aggregates data, how Express structures a REST API, how React manages UI with components and state, and how all four work together. Each tutorial directly helped me build a part of the Expense Tracker, so the learning always had a clear purpose.
