# Rajnish Dubey Portfolio

A production-ready static portfolio for Rajnish Dubey, Business Intelligence Manager. It uses Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, Lucide, React CountUp, Swiper, and EmailJS.

## Run locally

```bash
pnpm install
pnpm dev
```

The site is available at `http://localhost:3000`. Use `pnpm build` to produce the static site in `out/`.

## Configure EmailJS

Copy `.env.example` to `.env.local` and add your EmailJS values:

```bash
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
```

The form submits `name`, `email`, `subject`, and `message`. Until these values are configured, it safely prompts visitors to use the direct email link.

## Deployment

### Vercel

Import the repository, add the EmailJS environment variables in **Settings → Environment Variables**, and deploy. The default build command is supported.

### Netlify

Set build command to `pnpm build` and publish directory to `out`. Add the EmailJS variables in the site environment settings.

### GitHub Pages

Run `pnpm build`, then publish the generated `out/` folder using GitHub Actions or a Pages deployment action. Set `NEXT_PUBLIC_SITE_URL` to the final Pages URL before building.

### AWS S3 + CloudFront

Run `pnpm build`; upload the contents of `out/` to an S3 static website bucket. Point CloudFront at the bucket, set `index.html` as the default root object, and configure SPA-style 404 handling only if you add client-only routes.

### Docker

This site is a static export. Build it in a Node image with `pnpm build`, then copy `out/` into an Nginx or Caddy image. No Node server is required at runtime.

## Content

Résumé content is stored in `data/profile.json`, `data/experience.json`, `data/projects.json`, and `data/skills.json`. Update those files to change rendered content. The downloadable PDF is at `public/resume/rajnish-dubey-resume.pdf`.

## Quality checks

```bash
pnpm lint
pnpm build
```
