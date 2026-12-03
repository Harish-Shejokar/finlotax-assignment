# Client & Service Request Management System

A full-stack web app where an administrator can create, view, update and delete client service requests.

## Features

- **Dashboard** with live counts: total, pending, in progress, completed (plus high priority)
- **Create** a request with form validation (in the browser and again on the server)
- **List** all requests in a table
- **Search** by client or company name, **filter** by status and service type
- **Edit** a request, **update its status** straight from the table
- **Delete** with a confirmation box
- **Details page** for one request (`/requests/[id]`)
- Loading spinners, error messages and success notifications

## Tech Stack

| Part     | Technology                                |
| -------- | ----------------------------------------- |
| Frontend | Next.js (App Router), React, Tailwind CSS |
| Backend  | Node.js, Express.js                       |
| Database | MySQL (using the `mysql2` driver, plain SQL) |
| Language | JavaScript                                |

## Setup

**You need:** Node.js 18+ and MySQL 8 running on the default port 3306.

### 1. Database

```bash
mysql -u root -p < backend/database/schema.sql
```

This creates the database `finlotax` and the table `service_requests`.
Optional sample data: `mysql -u root -p < backend/database/seed.sql`

### 2. Backend

```bash
cd backend
npm install
```

Copy `backend/.env.example` to `backend/.env` (`cp .env.example .env`) and put your MySQL login in it:

```
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=finlotax
```

```bash
npm start
```

Runs on http://localhost:5000. Check http://localhost:5000/api/health, it should say `"database":"connected"`.

### 3. Frontend

In a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Copy `frontend/.env.example` to `frontend/.env.local` first (`cp .env.example .env.local`); it holds the backend address (`NEXT_PUBLIC_API_URL`). Then open http://localhost:3000.

Both servers must be running. For a production check run `npm run build` in `frontend/`.

## API

| Method | Endpoint            | Purpose                  | Success | Errors        |
| ------ | ------------------- | ------------------------ | ------- | ------------- |
| POST   | /api/requests       | Create a request         | 201     | 400           |
| GET    | /api/requests       | List requests (see below)| 200     | 400           |
| GET    | /api/requests/:id   | Get one request          | 200     | 400, 404      |
| PUT    | /api/requests/:id   | Update a request         | 200     | 400, 404      |
| DELETE | /api/requests/:id   | Delete a request         | 200     | 400, 404      |
| GET    | /api/dashboard      | Dashboard counts         | 200     |               |
| GET    | /api/health         | Server + database check  | 200     | 500           |

- `GET /api/requests` accepts optional query parameters: `search` (client or company name contains the text), `status`, `service_type`. Example: `/api/requests?search=acme&status=Pending`
- `400` = invalid input (body: `{ "message": "Validation failed", "errors": [...] }`), `404` = not found, `500` = server error.
- `PUT` needs all fields (it replaces the request).

Request body for POST / PUT:

```json
{
  "client_name": "Asha Menon",
  "email": "asha@example.com",
  "company_name": "Bright Foods",
  "service_type": "Payroll",
  "description": "optional, max 400 characters",
  "priority": "High",
  "status": "Pending",
  "due_date": "2027-01-15"
}
```

`service_type`: Bookkeeping, Payroll, Tax Filing, CFO Advisory, Business Incorporation.
`priority`: Low, Medium, High (default Medium on create). `status`: Pending, In Progress, Completed (default Pending on create).

## How it works

### Backend: four layers

```
request → routes/index.js → controller → service → repository → MySQL
```

| Layer | Folder | Job |
| ----- | ------ | --- |
| Routes | `routes/index.js` | The single entry point. Sends `/api/requests` and `/api/dashboard` to their controllers. |
| Controller | `controllers/` | Defines the URLs (slugs) and handlers. Reads the request, calls the service, sends the response. No SQL, no rules. |
| Service | `services/` | All validation and logic: defaults, checks, "not found" rules. |
| Repository | `repositories/` | The only place with SQL. Every query is parameterized (`?` placeholders). |
| Utils | `utils/` | Reusable functions: `validators.js` (isValidEmail, ...), `AppError.js`, `errorHandler.js`. |

**Error handling:** the service throws `new AppError(message, statusCode)`. The controller passes it on with `next(error)`, and `utils/errorHandler.js` turns every error into a JSON response in one place. Unknown errors become a generic 500 and are logged.

**Security:** every database value goes through `?` placeholders, so SQL injection is not possible (this includes the search text).

### Frontend

```
frontend/
├── app/                      pages. The folder name is the URL.
│   ├── page.js                 /                  dashboard
│   ├── requests/page.js        /requests          table + search + filters
│   ├── requests/new/page.js    /requests/new      create form
│   └── requests/[id]/          /requests/3        details (dynamic route)
│       └── edit/page.js        /requests/3/edit   edit form
├── components/               reusable pieces (Navbar, RequestForm, RequestTable, FilterBar, Toast, ...)
└── lib/
    ├── api.js                  one function, apiRequest(), for every backend call
    ├── constants.js            dropdown values
    └── styles.js               shared button / input styles
```

- **Pages fetch, components display.** `requests/page.js` loads data and holds the state; `RequestTable` only draws what it is given and tells the page about clicks (`onDelete`, `onStatusChange`).
- **One form for create and edit.** `RequestForm` takes `initialData` and `onSubmit`; the create page and the edit page both use it.
- **Filtering:** the filters live in page state. When they change, `useEffect` calls the API again with `?search=...&status=...`.
- **UI updates after changes** without a reload: delete removes the row from the page's list, a status change swaps in the updated row.

## Database

One table, `service_requests`:

| Column       | Type         | Notes                                         |
| ------------ | ------------ | --------------------------------------------- |
| id           | INT          | Primary key, auto increment (Request ID)      |
| client_name  | VARCHAR(100) | Required                                      |
| email        | VARCHAR(150) | Required                                      |
| company_name | VARCHAR(150) | Required                                      |
| service_type | ENUM         | The five service types                        |
| description  | TEXT         | Optional                                      |
| priority     | ENUM         | Low, Medium, High (default Medium)            |
| status       | ENUM         | Pending, In Progress, Completed (default Pending) |
| due_date     | DATE         | Required, returned as `YYYY-MM-DD` text       |
| created_at   | TIMESTAMP    | Set automatically                             |

## Not implemented (bonus items)

JWT login, server-side pagination, sorting by due date, CSV export and role-based access control were not done. The layer structure makes them easy to add: for example pagination would only change the repository query, the service and the table page.

## Notes

- This Next.js version has Cache Components enabled, so pages that read the URL (`useParams`, `usePathname`) must be inside `<Suspense>` (see `app/requests/[id]/loading.js` and `app/layout.js`). Run `npm run build` to catch this early; the dev server does not report it.
