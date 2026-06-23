# Photo Gallery

Simple React + Vite photo gallery powered by the Unsplash Search API.

## Features

- Search Unsplash photos by keyword
- Filter results by minimum image width
- Open a selected photo in a modal
- Load more results with pagination

## Tech Stack

- React
- Vite
- Unsplash API

## Getting Started

### Prerequisites

- Node.js
- npm or pnpm
- An Unsplash developer account

### Install dependencies

With npm:

```bash
npm install
```

With pnpm:

```bash
pnpm install
```

### Run the project

With npm:

```bash
npm run dev
```

With pnpm:

```bash
pnpm dev
```

## Unsplash API Key Configuration

This project reads the Unsplash access key from the Vite environment variable:

```bash
VITE_UNSPLASH_ACCESS_KEY
```

### 1. Create an Unsplash application

Go to the Unsplash developer dashboard and create an app:

- https://unsplash.com/developers

Then copy the **Access Key**.

Important:

- Use the **Access Key**
- Do not use the **Secret Key** in this frontend project

### 2. Configure the key locally

Create a file named `.env.local` at the project root and add:

```bash
VITE_UNSPLASH_ACCESS_KEY=your_unsplash_access_key_here
```

Project structure example:

```text
module photo/
├── .env.local
├── package.json
├── README.md
└── src/
```

### 3. Restart the development server

If the dev server is already running, stop it and start it again. Vite only reads environment variables when the server starts.

### 4. Verify that the site uses the key correctly

The application reads the key in:

- [src/api/unsplash.js](/home/mon_pc/project/github/module%20thp/module_front/module%20photo/src/api/unsplash.js:2)

It is used in the request header like this:

```js
Authorization: `Client-ID ${VITE_UNSPLASH_ACCESS_KEY}`
```

If the key is missing or invalid, the site will fail to load photos.

## Configure the Unsplash Key on the Deployed Site

If you deploy the site, adding `.env.local` on your machine is not enough. You must also configure the environment variable in your hosting platform.

Set this exact variable in the hosting dashboard:

```bash
VITE_UNSPLASH_ACCESS_KEY=your_unsplash_access_key_here
```

Then trigger a new build/deployment.

Why this matters:

- This is a Vite frontend app
- Vite injects `import.meta.env.*` variables at build time
- If the variable is missing during build, the deployed site will not be able to call Unsplash correctly

In practice:

1. Open your hosting provider dashboard
2. Find the project settings
3. Open the environment variables section
4. Add `VITE_UNSPLASH_ACCESS_KEY`
5. Paste your Unsplash Access Key as the value
6. Save
7. Redeploy the site

## Important Security Note

This project calls Unsplash directly from the browser. That means the access key is exposed to the client bundle.

That is acceptable for a public Unsplash Access Key in a small frontend project, but you should know the trade-off:

- simple setup
- no backend required
- key visible in browser requests

If you need stronger control, rate limiting, or secret protection, the better architecture is:

1. Create a backend endpoint
2. Store the Unsplash credentials server-side
3. Proxy requests through the backend

## Available Scripts

- `npm run dev` or `pnpm dev`: start the development server
- `npm run build` or `pnpm build`: build the project for production
- `npm run preview` or `pnpm preview`: preview the production build locally
