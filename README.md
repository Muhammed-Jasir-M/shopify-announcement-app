# shopify-announcement-app

Shopify app to set an announcement message from the admin. On save it writes to MongoDB (for history) and syncs to a shop metafield. The theme extension reads that metafield and shows a banner on the storefront.

Stack: React, Node, MongoDB, theme app extension.

## Requirements

- Node 20+
- [Shopify CLI](https://shopify.dev/docs/apps/tools/cli/getting-started)
- Partner account with a development store
- MongoDB (Atlas or local)

## Setup

```shell
npm install
cp .env.example .env
npm run setup
```

Add your MongoDB connection string to `.env`. The other vars are in `.env.example` — Shopify CLI fills most of them when you run dev.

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

`MONGODB_URI` is the one you need to set manually for local dev. Metafield namespace/key: `my_app.announcement`.

## Deploy

```shell
npm run build
npm run start
```

Host on Render, Fly.io, etc. Set the env vars on your host, update URLs in `shopify.app.toml`, then `npm run deploy` to push the extension.
