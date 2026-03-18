# Balbadem Waffle & Kumpir – Backend for Netlify

## Deploy
1. Fork/clone this repo to GitHub.
2. Connect repo to Netlify (build command: empty, publish dir: `/`).
3. Add environment variables in Netlify:
   - `RESEND_API_KEY` (for contact emails)
   - `FAUNADB_SECRET` (optional, for products DB)
4. Deploy!

## Structure
- `netlify.toml` – redirects, headers, functions config
- `functions/` – serverless functions
- `assets/` – static images (optional)

## API
- `POST /.netlify/functions/contact` – contact form
- `GET /.netlify/functions/products` – list products (from JSON file or FaunaDB)
- `POST /.netlify/functions/products` – admin create (auth required)
- `PUT /.netlify/functions/products/:id` – admin update
- `DELETE /.netlify/functions/products/:id` – admin delete
