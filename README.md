# Hotel Booking — Room Discovery and Booking App

> Browse rooms, view room details, and manage bookings through a React web interface.

## Technology

- **Client:** React, Vite, React Router, Tailwind CSS, Clerk React SDK
- **Server:** Node.js, Express, MongoDB/Mongoose, Clerk Express SDK
- **Media and webhooks:** Cloudinary, Multer, Clerk webhooks

## Features and architecture

The client includes room browsing, room-detail, and booking-history pages, along with hotel-owner pages. The Express service connects to MongoDB and handles Clerk webhook events. Client and server are separate projects in this repository.

## Run locally

Install dependencies in both directories:

```bash
cd client
npm install
npm run dev
```

In another terminal:

```bash
cd server
npm install
npm run server
```

Configure the external Clerk, MongoDB, and Cloudinary services using local environment variables before testing integrations. Do not commit credentials. No benchmark or production booking-volume claims are included.