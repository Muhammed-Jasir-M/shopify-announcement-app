# shopify-announcement-app

Shopify app to set an announcement message from the admin. On save it writes to MongoDB (for history) and syncs to a Shop Metafield using the Shopify GraphQL Admin API. The theme extension reads that metafield and shows a banner on the storefront.

Stack: React, Node, MongoDB, theme app extension.

## Features

- Create and update announcement banners
- Store announcement history in MongoDB
- Sync announcements to Shopify Shop Metafields
- Display announcements using a Theme App Embed
- Deployed on Render

## Architecture

```text
Shopify Admin
      │
      ▼
React Admin App
      │
      ▼
Node.js Backend
      ├── MongoDB (Audit History)
      └── Shopify GraphQL Admin API
               │
               ▼
Shop Metafield
               │
               ▼
Theme App Extension
               │
               ▼
Storefront Banner
```

## Live demo

https://shopify-announcement-app-pyfw.onrender.com

This is the app backend URL. Open the app from Shopify Admin after installing on a dev store — not by visiting the Render URL directly.

## Requirements

- Node 20+
- [Shopify CLI](https://shopify.dev/docs/apps/tools/cli/getting-started)
- Partner account with a development store
- MongoDB (Atlas or local)

## Setup

Clone the repo:

```shell
git clone https://github.com/Muhammed-Jasir-M/shopify-announcement-app.git
cd shopify-announcement-app
npm install
npm run setup
```

`npm run setup` initializes the session store for Shopify OAuth.

Copy the env file and add your MongoDB connection string:

```shell
cp .env.example .env
```

Edit `.env` and set `MONGODB_URI`. Shopify CLI fills the other vars when you run dev.

Start local development:

```shell
shopify app dev
```

Install the app on your dev store when it opens.

## Theme extension

The banner is an app embed, not a section block. After installing:

1. Online Store → Themes → Customize
2. App embeds → enable **Announcement Banner**
3. Save

Then set your message in the app and it should show on the store.

## Environment variables

```
SHOPIFY_API_KEY=
SHOPIFY_API_SECRET=
SHOPIFY_APP_URL=
MONGODB_URI=
```

`MONGODB_URI` is the one you need to set manually for local dev. Metafield access is declared in `shopify.app.toml`. Metafield namespace/key: `my_app.announcement`.

## Deploy

The application is deployed on Render. Configure the required environment variables and deploy using the included Dockerfile or Render's Node runtime.

```shell
npm run build
npm run start
```

Set these on your host:

- `SHOPIFY_API_KEY`
- `SHOPIFY_API_SECRET`
- `SHOPIFY_APP_URL` (your deployed URL)
- `MONGODB_URI`
- `NODE_ENV=production`

Update URLs in `shopify.app.toml`, then:

```shell
shopify app deploy
```

Reinstall the app on your dev store after deploying.
