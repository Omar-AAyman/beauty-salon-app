# Beauty Salon Booking App

A booking system for a beauty salon with separate dashboards for customers, employees and admins.

## Features

- Register and login, with the session kept in a React context
- **Customer:** pick a service and an employee, book a slot, and see the next appointment
- **Employee:** see assigned bookings and update their status
- **Admin:** see all bookings, the employee list and daily statistics
- REST API with Express and SQLite (`auth`, `bookings`, `services`, `users`, `stats` routes)

## Project layout

```
BeautySaloonBackend/   Express API (server.js, database.js, routes/)
BeautySaloonFrontend/  React 18 + Vite app (pages/, components/, context/)
```

## Run locally

```bash
# API
cd BeautySaloonBackend && npm install && npm run dev

# Frontend (new terminal)
cd BeautySaloonFrontend && npm install && npm run dev
```

## Stack

React 18 · Vite · Node.js · Express · SQLite
