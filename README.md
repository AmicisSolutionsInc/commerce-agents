# Amicis Commerce Agents

**AI agents for Microsoft Dynamics 365 Commerce.** Store associates, managers and head-office teams ask in plain language; the agents find products, build carts, look up customers and check prices in Commerce, and ask before they change anything.

[agent.amicis.cloud](https://agent.amicis.cloud) · [Sign in to Amicis Commerce Hub](https://app-commerce-hub-img4ycg2q2arw.azurewebsites.net/) · [Book a demo](mailto:sales@amicissolutions.com?subject=Amicis%20Commerce%20demo)

> **Meet us at NRF 2027: Retail's Big Show.** Booth #3121 with PartnerTech · January 10–12, 2027 · Javits Center, New York.

## Products

| Product | What it does |
| --- | --- |
| **Amicis Commerce Agents** | Windows app for store teams and business users. Six role agents (Products & Stock, Cart & Checkout, Clienteling, Tasks, Endless Aisle, Commerce HQ) that work with Store Commerce, the Commerce Scale Unit and Commerce headquarters in Finance & Operations. |
| **Amicis Commerce Hub** | Fleet status, live remote assist, approvals, policies with store overrides, a kill switch and a full audit log, with Microsoft Entra sign-in. |
| **Amicis Commerce Vision Agents** | On-device store-floor AI on NVIDIA Jetson: Smart Basket, Inventory, Queue Buster, Style Advisor, Badge Scan and Fitness Coach, with hands-free voice. No cloud calls. |
| **Amicis Commerce Voice Agents** *(Preview)* | Real-time voice ordering connected to Dynamics 365 Commerce, built on Microsoft Foundry. |
| **Amicis Meeting Canvas** | Live meeting transcription on the device, AI notes and insights, and Word export. |

Try Commerce Agents in your browser with sample data: [agent.amicis.cloud/try](https://agent.amicis.cloud/try/).

## This repository

The marketing site, served by GitHub Pages at `agent.amicis.cloud`. It's static HTML, CSS and JavaScript with no build step:

- `index.html`: the page
- `assets/css/site.css`: styles, using the same `--ca-*` design tokens as Commerce Agents and Commerce Hub (light and dark)
- `assets/js/site.js`: theme toggle, tabs, mobile menu and the on-demand live demo
- `assets/icons.svg`: [Lucide](https://lucide.dev) icons (ISC license)
- `assets/img/`: product screenshots (sample Contoso data) and the social preview image
- `try/`: a static build of the Commerce Agents interface in demo mode (scripted responses, sample data, no back end)

To preview locally: `python -m http.server 8088`, then open http://localhost:8088.

The previous Amicis Commerce Hub is still available as [Amicis Commerce Hub (classic)](https://web.happysky-5ae07867.eastus2.azurecontainerapps.io/) and will be retired.

---

**Amicis Solutions** is a Microsoft Cloud Partner specializing in Microsoft Dynamics 365 for retail, restaurants, convenience and hospitality. [amicissolutions.com](https://www.amicissolutions.com)
