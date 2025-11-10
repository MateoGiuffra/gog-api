# GOG-like API - Architectural Refactor

## 1. Introduction

This project is a complete architectural refactor of an API originally developed for the "User Interface Construction" (Construcción de Interfaces de Usuario) course at the National University of Quilmes (UNQ).

The initial version of the API was a monolithic controller containing all business logic, data access, and request handling. The main goal of this refactor was to implement a scalable, maintainable, and robust backend architecture, applying modern software design principles and best practices.

### Data Source

The data for this application is provided by `gog-api`, a custom library created by the course professors. This library simulates the data from GOG.com, a digital distribution platform for video games. It provides a mix of scraped and mock data, including games, users, tags, reviews, and more.

---

## 2. Architectural Improvements

The refactor transitioned the project from a single-file logic into a clean, modular, and layered architecture.

### Before the Refactor

- A single controller file mixed with business logic, validations, and data transformations.
- Middleware, like authentication, was applied manually to each required route, leading to code duplication.
- No centralized error handling, making the application prone to crashes and inconsistent error responses.
- Lack of a service layer, tightly coupling the application to the data source and the Express framework.

### After the Refactor

The new architecture is designed for scalability and separation of concerns.

#### **Modular and Layered Structure**

The codebase is now organized into distinct layers, each with a clear responsibility:

-   **`controllers`**: The web layer. Responsible for handling HTTP requests and responses. It extracts data from the request (`params`, `query`, `body`, `user`), calls the appropriate service, and uses **DTOs (Data Transfer Objects)** to format the response.
-   **`services`**: This is the core of the application, containing all the business logic. A key design choice is that **services are framework-agnostic**. They have no dependency on Express, which means the application could be migrated to another framework (like Koa or Fastify) with minimal changes to the core logic.
-   **`middlewares`**: Contains middleware functions. This includes a global `accessControl` middleware that protects private routes by validating a token from cookies, and a `globalErrorHandler` for centralized error management.
-   **`routes`**: Defines the API endpoints and maps them to controller methods. A clear distinction is made between public and private routes.
-   **`errors`**: Home to custom exception classes (e.g., `BadRequestException`, `Unathorized`, `InvalidParams`) that allow for more descriptive and consistent error handling.
-   **`core`**: Contains the initialization logic (`init.js`), where dependencies like services and controllers are instantiated and injected. This follows a manual Dependency Injection pattern, promoting loose coupling.

#### **Key Features of the New Architecture**

1.  **Centralized Error Handling**:
    -   The `express-async-errors` library is used to automatically catch errors in async route handlers.
    -   A `globalErrorHandler` middleware catches all thrown exceptions, logs them, and sends a standardized JSON error response to the client, preventing the server from crashing.

2.  **Clean Routing and Authentication**:
    -   Instead of manually adding authentication middleware to each route, routes are now grouped. Private routes are placed under a router that uses the `accessControl` middleware globally, making the system cleaner and less error-prone.

3.  **Decoupled Services**:
    -   Services operate on pure data (e.g., `userId`, `gameId`, data objects) and are not tied to the Express `req` or `res` objects. This makes them highly reusable and easy to unit-test in isolation.

4.  **Data Validation and Transformation**:
    -   **Validations (`validations.js`)**: Uses the `yup` library to define schemas for validating the body of incoming requests, ensuring data integrity before it hits the service layer.
    -   **DTOs (`dtos.js`)**: A set of functions that transform internal data models into clean, client-facing objects. This prevents leaking implementation details and allows the API's public shape to evolve independently of its internal structure.

---

## 3. How to Run the Project

1.  **Install dependencies:**
    ```bash
    npm install
    ```

2.  **Create a `.env` file** in the root of the `Api` directory with the necessary environment variables (e.g., `PORT`, `SECRET_KEY`).

3.  **Start the server:**
    ```bash
    npm start
    ```

---

## 4. Future Work

-   **Testing**: The current architecture was designed to be highly testable. The next step is to implement a comprehensive testing suite, including:
    -   Unit tests for the service layer to validate business logic.
    -   Integration tests for the API endpoints to ensure all layers work correctly together.

---