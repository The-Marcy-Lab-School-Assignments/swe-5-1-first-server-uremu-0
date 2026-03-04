# Short Response Questions

Answer each question below in your own words. Aim for 3–5 sentences per answer. Be specific — use the exact terms and concepts from the lesson.

Your responses will be evaluated out of 6 points. You can earn 3 points for writing quality and 3 points for the accuracy and precision of the technical content.

---

## Question 1: Server Basics

What does it mean for a server to be "listening"? In your answer, explain the roles of **host**, **port**, and **localhost**.

```
A server is "listening" when it is actively waiting for incoming network requests on a specific host and port. The host identifies the machine that is running the server, while the port is the numbered communication endpoint that the server uses to receive requests. In development, we often use localhost, which refers to the local computer (the loopback address 127.0.0.1). When a server listens on something like `http://localhost:8080`, it means the server is waiting for requests sent to port 8080 on the local machine. Once a request arrives, the server processes it and sends a response back to the client.
```

---

## Question 2: req and res

In the callback passed to `http.createServer((req, res) => { ... })`, what are `req` and `res`? Give at least one example of a property or method from each, and explain what it does.

```
In the callback passed to `http.createServer((req, res) => { ... })`, `req` represents the incoming request object, and `res` represents the outgoing response object. The `req` object contains information about the request sent by the client, such as `req.method` (the HTTP method like GET or POST) and `req.url` (the path being requested). The `res` object is used to send data back to the client. For example, `res.writeHead(statusCode, headers)` sets the HTTP status and headers, and `res.end(body)` sends the response body and closes the connection.
```

---

## Question 3: Routing

What is **routing** in the context of a server, and how do you implement it using `node:http`? Why is it important to use `return` after calling `res.end()`?

```
Routing is the process of determining how a server should respond to different requests based on the request’s URL and HTTP method. When using `node:http`, routing is usually implemented by checking `req.method` and `req.url` (or the parsed pathname) with conditional statements like `if` or `else`. Each route sends a specific response depending on the endpoint that was requested. It is important to use `return` after calling `res.end()` so that the function stops executing immediately. Without `return`, the server might continue running additional code and attempt to send multiple responses, which would cause an error.
```
