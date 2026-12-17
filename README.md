# Deden Hidayat — IoT Developer Portfolio

Modern Next.js 14 portfolio showcasing production Industrial IoT software, protocol gateways, GitOps OTA fleet control planes, and full-stack web platforms.

**Live:** [my-porto-coral.vercel.app](https://my-porto-coral.vercel.app)

## Highlights

- **Editorial Monochrome UI:** Built with Next.js 14 App Router, Tailwind CSS, Geist Sans & Mono, and switchable Dark (`#050505`) / Light (`#FFFFFF`) themes.
- **Real Product Media:** Looping H.264 showcase reels (`SMARTRACK DCIM`, `USB-C PD 60W Smart PSU`) and real application screenshots (`OTA Central`, `IOT BOM List`, `ROS 2 AMR`) with a full-viewport inspection lightbox.
- **Interactive Engineering Proof:** Live **11-Protocol Router** widget (`NexaBrick-Node`), interactive **Canary Rollout & Auto-Rollback** state machine (`OTA Central`), Framer Motion shared-element filter tabs, and a global **`⌘K` Command Palette**.
- **Hardened Contact Pipeline:** Rate-limited `/api/contact` endpoint backed by Resend with input trimming, subject sanitization, honeypot filtering, and accessible form feedback.

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Verification

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Environment Variables

| Variable | Description |
| :--- | :--- |
| `RESEND_API_KEY` | Resend API key for `/api/contact` email delivery |
| `EMAIL_FROM` | Optional sender address (defaults to Resend onboarding address) |
| `EMAIL_TO` | Recipient email (defaults to `dedenh842@gmail.com`) |
| `NEXT_PUBLIC_SITE_URL` | Canonical production URL for metadata, sitemap, and OpenGraph |
