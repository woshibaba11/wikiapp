# BIT235 Assessment 2 – Part A: Wiki Administrator Login and User Authentication

A Spring Boot web application that implements the login flow described in the assessment guide:
browser front-end (Thymeleaf + HTML/CSS/JS), Java back-end (Spring MVC controller + service + model),
and a session-based authentication check before the user reaches the Wiki home page.

## 1. Technology

| Layer | Choice |
| --- | --- |
| Language | Java 21 |
| Framework | Spring Boot 4.0.9 (Spring MVC, Thymeleaf) |
| Build | Maven |
| Front-end | HTML5, CSS3, vanilla JavaScript (Fetch API) |
| Session | `HttpSession` (`jakarta.servlet.http`) |

## 2. Project structure

```
wikiapp
├── pom.xml
├── src/main/java/com/bit235/wikiapp
│   ├── WikiappApplication.java          # Spring Boot entry point
│   ├── controller
│   │   ├── HomeController.java          # GET /home  – session guard + welcome page
│   │   └── LoginController.java         # GET /, /login-error, /logout, POST /api/login
│   ├── model
│   │   └── User.java                    # username / password JavaBean
│   └── service
│       └── AuthService.java             # in-memory user store + authenticate()
├── src/main/resources
│   ├── application.properties           # port 8080, Thymeleaf cache off
│   ├── static/css/style.css             # login / home / error page styling
│   ├── static/js/login.js               # form submit -> POST /api/login -> redirect
│   └── templates
│       ├── login.html                   # login page
│       ├── login-error.html             # "Unable to sign in" page
│       └── home.html                    # "Welcome, <username>!" page
└── docs/wiki-app-flowchart.drawio       # editable flowchart (open with app.diagrams.net)
```

## 3. Request flow

1. `GET /` → `login.html` rendered by `LoginController.loginPage()`.
2. The Sign In button runs `login.js`, which sends `POST /api/login` with JSON
   `{ "username": ..., "password": ... }`.
3. `LoginController.login()` asks `AuthService.authenticate()`:
   - valid → stores the username in the session and returns `200 {"success": true}`;
     the browser then redirects to `/home`.
   - invalid → returns `401 {"success": false, "message": "Invalid username or password"}`;
     the browser redirects to `/login-error`.
4. `GET /home` is protected: if the session has no `user` attribute it redirects back to `/`.
5. `GET /logout` invalidates the session and redirects to `/`.

## 4. Test accounts

| Username | Password |
| --- | --- |
| admin | admin123 |
| wiki | wiki2024 |
| john | password1 |

Any other combination must show the error page.

## 5. How to run

### In VS Code

1. `File → Open Folder…` → this `wikiapp` folder.
2. Open the **Spring Boot Dashboard** (or run `WikiappApplication.java` with the Java
   "Run" button).
3. Wait for `Started WikiappApplication` in the terminal, then open
   <http://127.0.0.1:8080>.

### From a terminal

```powershell
# inside the wikiapp folder
mvn spring-boot:run
# or
mvn -DskipTests package
java -jar target\wikiapp-0.0.1-SNAPSHOT.jar
```

The server listens on port 8080 (`server.port=8080`).

## 6. Verification performed

| Check | Result |
| --- | --- |
| `GET /` renders the login page (CSS + JS loaded, 200) | pass |
| `POST /api/login` admin / admin123 → 200, `/home` shows “Welcome, admin!” | pass |
| `POST /api/login` wiki / wiki2024 → 200, `/home` shows “Welcome, wiki!” | pass |
| `POST /api/login` john / password1 → 200 | pass |
| `POST /api/login` wrong credentials → 401 → `/login-error` page | pass |
| `GET /home` without a session → redirect to `/` | pass |

Screenshots of each state are stored in `D:\Desktop\wikiapp-screenshots`.

## 7. Notes

- The guide's `login.html` links the Google Fonts “Inter” stylesheet. That host is
  unreachable from this network and the render-blocking request left the page blank,
  so the two font `<link>` tags were removed; `style.css` falls back to the system
  UI font stack. Everything else follows the guide.
- User credentials live in an in-memory `HashMap` (as in the guide). For Part B the
  store can be replaced with a `UserRepository` / MySQL table without touching the
  controller.
