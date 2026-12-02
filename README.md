# Portfolio backend

Express server: JSON API for the portfolio plus a contact form, and it can also serve the built frontend from `docs/`.

## Run locally
    npm install
    cp -r ../terminal/dist docs     # or ../navy/public
    npm start                       # http://localhost:3000

## API
- GET /api/health
- GET /api/profile
- GET /api/projects, GET /api/projects/:name (e.g. qr-scanner)
- GET /api/resume (all resume data as JSON), GET /api/resume.pdf
- POST /api/contact  {name, email, message}  -> saved to messages.jsonl (5 per 10 min per IP, 2000 char max)

Edit `data.json` to change content.

## Deploy (one free host serves frontend + backend)
Render (free web service): connect the GitHub repo, it reads `render.yaml`. The built frontend is in `docs/` (Terminal at /, Navy at /navy/).
Railway or any Docker host works with the included Dockerfile.
Note: free hosts have ephemeral disk, so messages.jsonl can be wiped on redeploy and the service sleeps when idle. For durable messages, swap appendFileSync for an email or database call.

Optional split: frontend on GitHub Pages (princ09.github.io), backend on Render, set ALLOWED_ORIGINS to the Pages origin.
