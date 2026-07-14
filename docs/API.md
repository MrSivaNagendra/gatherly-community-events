# API overview

Base URL: `http://localhost:5000/api/v1`

- `POST /auth/register`, `POST /auth/login`, `POST /auth/logout`, `GET /auth/me`
- `POST /auth/google`
- `PUT /users/profile`, `PUT /users/password`
- `POST /uploads/event-banner`, `POST /uploads/profile-photo`
- `GET /events`, `GET /events/:id`, `POST /events`, `PUT /events/:id`
- `PATCH /events/:id/cancel`, `DELETE /events/:id`
- `POST /events/:eventId/register`, `DELETE /events/:eventId/register`
- `GET /events/:eventId/attendees`, `PATCH /registrations/:id/attendance`
- `GET /registrations/:eventId/export` (Excel-compatible CSV)
- `POST /events/:eventId/feedback`, `GET /events/:eventId/feedback`
- `GET /notifications`, `PATCH /notifications/read-all`
- `GET /dashboard/organizer`, `GET /dashboard/participant`
- `POST /reports`, `GET /reports/mine`

Authentication uses an HTTP-only JWT cookie. Organizer-only and participant-only routes are enforced by middleware.
