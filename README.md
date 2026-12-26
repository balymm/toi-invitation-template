# Toi Invitation Template

A ready-to-customize digital invitation site for a celebration (a toi): a wedding, a jubilee, a child's circumcision, or any family event. Guests open the page, see a countdown and the event details, and reply with their attendance. You can see the guest list in a private admin page.

**What's included**

- Welcome screen with a background slideshow and optional background music
- Countdown to the event, plus an "add to calendar" option
- Venue details with a map link
- RSVP form (coming, coming with a spouse, not coming)
- Three interface languages: Kazakh, Russian, Turkish (switchable on the page)
- Password-protected admin page with the guest list

**Stack:** React (Vite, Tailwind, Framer Motion) on the frontend, Express and Prisma on the backend, PostgreSQL on Neon. The frontend deploys to Vercel and the backend to Render.

## Project structure

```
frontend/   React single-page app (deploy to Vercel)
  src/eventConfig.js   <- all event content: names, date, venue, texts
  public/              <- your photos and music (see PUT_YOUR_MEDIA_HERE.txt)
backend/    Express API + Prisma (deploy to Render)
  prisma/schema.prisma <- guest table
```

## 1. Customize the content

Edit one file: `frontend/src/eventConfig.js`.

- `personName`: the name of the person being celebrated, in all three languages. Put the Latin spelling in `tr`.
- `eventDateISO`: date and time with the time zone, for example `"2030-06-15T16:00:00+05:00"`. The countdown, calendar and date labels use this value.
- `venueName`, `venueCity`, `venueAddress`, `mapUrl`: where the event takes place.
- `invitationText` and `hostsText`: the invitation message and the signature.
- `secondaryEvent`: an optional second celebration on the same day. Keep the placeholders or fill them in.
- `heroImages` and `musicSrc`: photos and music, see step 2.

Every text field has three languages (`kk`, `ru`, `tr`). Fill in all three, or copy the text from another language so that no language is left empty.

Interface labels (buttons, form text, countdown units) are in `frontend/src/i18n/translations.js`. You normally do not need to change them.

## 2. Add your media

Put your files in `frontend/public/`:

- `hero-1.jpg`, `hero-2.jpg`, ...: photos for the welcome slideshow. Their names must match `heroImages` in `eventConfig.js`.
- `music.mp3`: optional background music. Only use music you have the right to use.

Add or remove entries in `heroImages`. The `position` value sets the crop focus, for example `"50% 40%"`.

## 3. Set up the database (Neon)

1. Create a free project at [neon.tech](https://neon.tech). Neon databases do not expire.
2. Copy the **direct** connection string (without `-pooler` in the host name). It looks like `postgresql://user:password@ep-xxx.region.aws.neon.tech/neondb?sslmode=require`.
3. Keep it for the next steps. Do not commit it to Git.

Do not use Render's free Postgres for this project: Render deletes free databases after 30 days.

## 4. Run locally

Backend:

```bash
cd backend
cp .env.example .env          # set DATABASE_URL to your Neon string and change ADMIN_KEY
npm install
npx prisma db push            # creates the guest table
npm run dev                   # http://localhost:4000
```

Check that `GET http://localhost:4000/` returns `{"ok":true}`.

Frontend, in a second terminal:

```bash
cd frontend
cp .env.example .env          # VITE_API_BASE_URL can stay http://localhost:4000 for now
npm install
npm run dev                   # http://localhost:5173
```

## 5. Deploy the backend (Render)

1. Push this repository to GitHub.
2. In Render, choose **New > Blueprint** (or **New > Web Service**) and select the repository. `backend/render.yaml` describes the service.
3. Set these environment variables in Render:
   - `DATABASE_URL`: your Neon connection string
   - `CORS_ORIGIN`: your frontend URL from Vercel, for example `https://your-invitation.vercel.app`. Fill it in after step 6.
   - `ADMIN_KEY`: a long random string. You need it to open the admin page.
4. Deploy. Write down the backend URL, for example `https://your-backend.onrender.com`.

Free Render services sleep when idle. The first request after a pause can take up to a minute. Warn your guests or open the site once before the event.

## 6. Deploy the frontend (Vercel)

1. In Vercel, import the same repository and set the **Root Directory** to `frontend`.
2. Add the environment variable `VITE_API_BASE_URL` = your backend URL from step 5.
3. Deploy. Copy the frontend URL and put it into `CORS_ORIGIN` on Render, then redeploy the backend.

## 7. Guest list (admin page)

The admin page is at `/admin.html` on your frontend URL. Enter the `ADMIN_KEY` value to see the guest list. Keep this key private. Anyone with the key can read all RSVP responses.

## API

| Method | Path | Purpose |
|---|---|---|
| `GET` | `/` | Health check, returns `{"ok":true}` |
| `POST` | `/api/rsvp` | Submit an RSVP (`fullName`, `status`) |
| `GET` | `/api/rsvp` | List RSVPs. Requires the `x-admin-key` header |

## Privacy

Guest names and RSVP answers are stored in your Neon database. Only share the admin key with people who should see the list. Do not publish your `.env` files or your real database URL.

## Troubleshooting

- **The frontend cannot reach the backend:** check `VITE_API_BASE_URL` in Vercel and `CORS_ORIGIN` in Render. They must match your URLs exactly.
- **The first request is slow:** that is the free Render service waking up.
- **`prisma db push` fails:** check that `DATABASE_URL` is the direct Neon string and that it ends with `sslmode=require`.
