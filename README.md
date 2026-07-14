# Gatherly — Community Event Management Platform

A responsive MERN application where organizers publish and manage events while participants discover, register, receive updates, track participation and leave feedback.

## Included features

- Secure registration, login, logout and HTTP-only JWT sessions
- Organizer and participant role permissions
- User profile management
- Event create, edit, cancel and delete workflows
- Capacity-aware registration, cancellation and waitlist
- Attendee and attendance data APIs
- Search, category filters, sorting and monthly calendar
- In-app registration, update and cancellation notifications
- Local JPG/PNG/WebP profile photo and event banner uploads (5MB maximum)
- Free and paid event setup with a safe demo checkout flow
- Registration detail review before confirmation
- Smooth page transitions, interaction effects and accessible reduced-motion support
- Google Identity Services sign-in with server-side ID token verification
- Bottom-right FAQ assistant and account-linked query/report center
- Desktop cursor particles, mobile touch feedback and animated responsive backgrounds
- Branded startup, route, login, signup and logout loading states
- Password visibility controls and confirm-password matching
- Optional individual/team registration with member-level attendee records
- Organizer attendee export as an Excel-compatible UTF-8 CSV file
- Welcome and registration email templates with configurable SMTP delivery
- Post-event ratings and participant feedback
- Role-specific dashboards and responsive mobile UI
- Centralized validation, errors, security headers and rate limits

## Requirements

- Node.js 20 or newer
- MongoDB Community Server running locally, or a MongoDB Atlas connection
- VS Code (recommended)

MongoDB Compass is a database viewer; it does not always include the MongoDB database server.

## First-time setup

1. Install MongoDB Community Server and keep the default local address, or replace `MONGODB_URI` in `server/.env` with your Atlas URI.
2. Open this folder in VS Code.
3. The dependencies are already installed. On another computer run `npm.cmd run install:all`.
4. Optional demo data: run `npm.cmd run seed` after MongoDB is running.
5. Start both applications with `npm.cmd run dev`.
6. Open `http://localhost:5173`.

API health endpoint: `http://localhost:5000/api/v1/health`

## View data in MongoDB Compass

1. Open MongoDB Compass.
2. Use connection string `mongodb://127.0.0.1:27017` and click Connect.
3. Open the `community_events` database.
4. Inspect `users`, `events`, `registrations`, `feedbacks` and `notifications` collections.
5. Click Refresh after making a change in the web application.

Uploaded images are stored in `server/uploads/events` and `server/uploads/profiles`; MongoDB stores their public URL.

Paid checkout is intentionally a local demonstration. It creates a demo payment reference but does not charge a real card. Connect Razorpay or Stripe and verify payments server-side before production use.

## Enable Google Sign-In

1. In Google Cloud, create an OAuth client of type **Web application**.
2. Add `http://localhost` and `http://localhost:5173` as Authorized JavaScript origins.
3. Copy the generated client ID into `GOOGLE_CLIENT_ID` in `server/.env`.
4. Copy the same value into `VITE_GOOGLE_CLIENT_ID` in `client/.env`.
5. Restart `npm.cmd run dev`.

The server verifies Google's ID token and audience using `google-auth-library`; it does not trust profile information sent without a valid Google token.

## Enable email delivery

Add SMTP settings to `server/.env`. For Gmail, turn on 2-Step Verification and create a separate App Password; do not place your normal Google password in this file.

```text
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-16-character-app-password
EMAIL_FROM=Gatherly <your-email@gmail.com>
```

Restart the development server after changing environment variables. Without SMTP credentials, account creation and event registration continue normally while the server records that email delivery is pending configuration.

## Demo accounts (after seed)

- Organizer: `organizer@gatherly.local`
- Participant: `participant@gatherly.local`
- Password for both: `Password123!`

## Useful commands

```text
npm.cmd run dev       Start frontend and backend
npm.cmd run build     Create the production frontend build
npm.cmd run seed      Reset and add demo data (destructive to this app database)
```

## Project layout

```text
client/     React + Vite responsive web application
server/     Express REST API and Mongoose data models
docs/       API documentation
```

Copy `.env.example` files when configuring another machine. Never commit real deployment secrets.

## Production recommendations

Use MongoDB Atlas, Cloudinary for uploaded photos/banners, an SMTP provider for email reminders, Vercel for the client and Render for the API. Replace the development JWT secret and enable HTTPS before deployment.

Deployment order: GitHub repository, MongoDB Atlas database, Render API, Vercel frontend, then update Render CORS and Google OAuth origins with the final Vercel URL. The included `client/vercel.json` preserves React routes on browser refresh, and production authentication cookies are configured for secure cross-site requests.
