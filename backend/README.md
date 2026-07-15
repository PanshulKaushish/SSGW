# SSGW Backend

Express API for products, categories, and a central media library. No database, no email, no PDF, no WhatsApp - stored in local JSON files, images served through the API.

## Setup

1. Copy `.env.example` to `.env` and fill in `JWT_SECRET`
   ```
   copy .env.example .env
   ```
2. Install dependencies:
   ```
   npm install
   ```
3. Create your admin account (one-time):
   ```
   node scripts/createAdmin.js youremail@example.com yourpassword
   ```
4. Run in development:
   ```
   npm run dev
   ```

## What's included

- **Products & Categories API** - public GET routes, admin-only POST/PUT/DELETE (JWT required)
- **Media Library API** - a central image store. Every image gets a sequential numeric ID (1, 2, 3...). The frontend fetches this list once and displays images by ID anywhere on the site.
  - `GET /api/media` - list all media
  - `GET /api/media/:id` - fetch one item
  - `POST /api/media` (admin) - upload one or more images, each assigned the next numeric ID
  - `DELETE /api/media/:id` (admin)
- **Admin auth** - `POST /api/auth/login` returns a JWT, required for all write operations

## Media migration

Your existing frontend images (logo, hero banners, about/export photos, and all product photos from your `assets/Products` folders) have already been copied into `/uploads` and registered in `data/media.json` with sequential IDs. See `MEDIA-MAP.md` for the full ID → filename reference.

The core site images (logo, hero, about, export) are already wired into the frontend components to fetch from this API by ID. Product photos are in the library too, ready to reference once you're adding real products through the admin panel.

## What was removed

Per your request, this version no longer includes: enquiry auto-email, PDF quotation generation, or WhatsApp integration. The Admin panel now only manages **Products**, **Categories**, and **Media**.

## Testing it

- `GET http://localhost:5000/api/health` -> `{"status":"ok"}`
- `GET http://localhost:5000/api/media` -> list of all migrated images with their numeric IDs
- `GET http://localhost:5000/uploads/logo.jpg` -> the actual image file
