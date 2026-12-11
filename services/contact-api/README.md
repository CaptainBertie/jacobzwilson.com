# contact-api

Gives the site's "Text me" button the phone number, only after a Cloudflare Turnstile check passes.
The number never sits in the site's code or in git.

Railway setup: new service from this repo, root directory `services/contact-api`, then set:

- `PHONE`: e.g. `+61412345678`
- `TURNSTILE_SECRET`: Turnstile secret key
- `ALLOWED_ORIGINS`: `https://jacobzwilson.com,https://dev.jacobzwilson.com`

Then put the service's public URL in `contactApi`, and the Turnstile site key in `turnstileSiteKey`, in `site/js/data.js`.
