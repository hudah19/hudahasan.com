# Publishing, domain and hosting

## How the site is published now

The site is on **GitHub Pages**, free, at https://hudahasan.com.

- The repository, `hudah19/hudahasan.com`, has to stay public.
- The domain is registered at Porkbun, whose DNS records point to GitHub. It's connected in the repository under **Settings > Pages > Custom domain**.
- In the repository, **Settings > Pages > Source** is set to **GitHub Actions**.
- `.github/workflows/deploy.yml` builds and publishes the site every time `main` is pushed. The **Actions** tab shows whether it worked.

If the domain ever changes, follow GitHub's guide to [custom domains](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site), then change `site` in `astro.config.mjs`.

The rest of this page is the earlier research on domains and hosts. It recommended Cloudflare, but the site doesn't use it.

Prices were checked on 21 December 2026 on each registrar's or host's own pricing page, using Firecrawl. All prices are in US dollars, per year, before tax. Registrars change prices, so check again before you buy.

## Earlier recommendation

| | Choice | Cost |
|---|---|---|
| Domain | **Cloudflare Registrar**, `.com` | $11.17 a year, renews at $11.17 |
| Hosting | **Cloudflare Pages**, free plan | $0 a month |
| **Total** | | **$11.17 a year** |

Why Cloudflare for both:

- **The renewal price is the same as the first-year price.** Cloudflare sells domains at cost, with no first-year discount followed by a higher renewal. Over five years it is the cheapest `.com` of the three registrars compared.
- **Domain and hosting share one account.** When you attach the domain to the site, Cloudflare creates the DNS records itself. There are no nameservers to copy between companies.
- **No traffic bill.** Cloudflare doesn't charge for or cap requests to static files, and this site is entirely static files.

One restriction: a domain registered with Cloudflare has to use Cloudflare's DNS. Since the site is hosted on Cloudflare, that suits this setup.

## Domain prices

| Registrar | `.com` first year | `.com` renewal | `.com` over 5 years | `.ca` first year | `.ca` renewal | `.ca` over 5 years |
|---|---|---|---|---|---|---|
| Cloudflare | $11.17 | $11.17 | **$55.85** | $9.19 | $9.19 | $45.95 |
| Porkbun | $11.81 | $11.81 | $59.05 | $8.56 sale ($11.12 regular) | $9.05 sale ($11.62 regular) | **$42.80** if all 5 years are prepaid during the sale |
| Namecheap | $11.38 promo (code HOLIDAYDEALS26, regular $15.98) | $19.98 | $91.30 | $11.98 | $14.98 | $71.90 |

Sources: [Cloudflare Registrar price list](https://pricing.registrar.cloudflare.com/), [Porkbun .com](https://porkbun.com/tld/com), [Porkbun .ca](https://porkbun.com/tld/ca), and Namecheap's public pricing data, read through Firecrawl's Namecheap provider. Namecheap marks its `.com` price as having extra fees at checkout.

All three include free WHOIS privacy for `.com`.

### `.com` or `.ca`?

- **`.com`** has no eligibility rules. Go with `hudahasan.com` if it's free.
- **`.ca`** is about $2 a year cheaper, but CIRA's [Canadian Presence Requirements](http://www.cira.ca/assets/Documents/Legal/Registrants/CPR.pdf) apply. For individuals that mostly means Canadian citizens and permanent residents. Check that you qualify before choosing it.
- If you choose `.ca` and want the lowest price, Porkbun is about $3 cheaper over five years, but only if you pay for all five years now during its sale. You would then have to point Porkbun's nameservers at Cloudflare (see *Using a domain from another registrar* below). For $3, keeping everything at Cloudflare is simpler.

## Hosting: free plans compared

| Host | Free plan | Limits that matter for this site | What happens if you go over |
|---|---|---|---|
| **Cloudflare Pages** | $0 | 500 builds a month; 20,000 files; 25 MiB per file; 100 custom domains per project. Requests for static files are free and uncapped. | The site isn't paused for traffic. |
| GitHub Pages | $0 (public repos on the free GitHub plan) | 1 GB site; soft limit of 100 GB of traffic a month; soft limit of 10 builds an hour; not for commercial sites. | GitHub may rate-limit the site or ask you to move. |
| Netlify | $0 | 300 credits a month, shared across deploys, bandwidth, requests and forms. | **The site is paused** until the next billing cycle, along with every other site on the account. |
| Vercel Hobby | $0 | 100 GB of data transfer and 1 million CDN requests a month. | Usage is capped, and Hobby accounts can't buy more. |

Sources: [Cloudflare Pages limits](https://developers.cloudflare.com/pages/platform/limits/), [Cloudflare static asset billing](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/), [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits), [Netlify pricing](https://www.netlify.com/pricing/), [Vercel pricing](https://vercel.com/pricing).

A portfolio sits well inside every one of these free plans. Cloudflare wins because of how it handles a traffic spike: Netlify can take your site offline, while Cloudflare keeps serving it.

## Step by step: publish on Cloudflare

### 1. Put the code on GitHub

The site's code lives in `github.com/hudah19/portfolio`. Every push to the `main` branch will redeploy the site.

### 2. Create a Cloudflare account

Sign up at [dash.cloudflare.com](https://dash.cloudflare.com/sign-up). The free plan is enough.

### 3. Create the Pages project

1. In the dashboard, open **Workers & Pages**, choose **Create**, then the **Pages** tab, then **Connect to Git**.
2. Authorise GitHub and pick the `hudah19/portfolio` repository.
3. Use these build settings:
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Build output directory: `dist`
   - The repository's `.node-version` file tells Cloudflare which Node.js version to build with. If the build log reports an older Node version, add an environment variable `NODE_VERSION` with the value `26`.
4. Choose **Save and Deploy**. After a minute or two the site is live at `https://<project-name>.pages.dev`.

### 4. Register the domain

1. In the dashboard, open **Domain Registration** and choose **Register Domains**.
2. Search for the name you want, for example `hudahasan.com`, and check out. Cloudflare redacts your contact details from the public WHOIS record for free.
3. Turn on auto-renew so the domain can't lapse.

### 5. Connect the domain to the site

1. Open the Pages project, go to **Custom domains** and choose **Set up a custom domain**.
2. Enter `hudahasan.com` and confirm. Because the domain is in the same account, Cloudflare adds the DNS record and the HTTPS certificate itself. It usually works within a few minutes.
3. Add `www.hudahasan.com` the same way if you want that address to work too.
4. In `astro.config.mjs`, uncomment the `site:` line and set it to your domain. Commit and push.

### Using a domain from another registrar (Porkbun or Namecheap)

1. In Cloudflare, choose **Add a domain**, enter your domain and pick the **Free** plan.
2. Cloudflare shows you two nameservers. At your registrar, replace the domain's nameservers with those two.
3. Wait until Cloudflare marks the domain as **Active**, which can take up to a day, then follow step 5 above.

## A professional email address (optional)

Once the domain is on Cloudflare, its free **Email Routing** can forward an address like `hello@hudahasan.com` to your existing inbox. I didn't check its current terms during this research, so confirm on Cloudflare before you rely on it.
