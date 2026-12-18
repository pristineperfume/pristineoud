# Pristine Oud (pristineoud.com) — 3-Step Free Launch Guide

## Step 1: GitHub Pages Hosting (₹0/year)
1. Create a new public GitHub repository (e.g., `pristineoud-site`).
2. Upload all files & the `assets/` folder from this ZIP to the root of the repo.
3. Go to **Settings → Pages → Branch: `main` / `/ (root)` → Save**. (`CNAME` is already set to `pristineoud.com`).

## Step 2: Cloudflare DNS (Hostinger → Cloudflare)
1. Add `pristineoud.com` to your Cloudflare account and update nameservers in Hostinger.
2. Add 4 `A` records for `@` pointing to GitHub Pages IPs:
   - `185.199.108.153`
   - `185.199.109.153`
   - `185.199.110.153`
   - `185.199.111.153`
3. Add 1 `CNAME` record for `www` pointing to `<your-github-username>.github.io`.

## Step 3: Firebase Spark Free Backend
1. Go to [Firebase Console](https://console.firebase.google.com/) → Create Project (Spark Free Plan).
2. Enable **Authentication → Email/Password** and create user `sales@pristineoud.com`.
3. Enable **Firestore Database** and paste the contents of `firestore.rules` into the **Rules** tab → Publish.
4. Copy your Web App config from **Project Settings** and paste it into `firebase-config.js`.
5. Open `https://pristineoud.com/admin.html` to edit USD rates, upload photos, toggle pack-size variables ON/OFF, and manage export orders.
