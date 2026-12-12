# Selasi's Traditional Market – Ordering App

Customers use `index.html`; staff use `admin.html`. Free hosting on GitHub Pages, data in Firebase (project selasi-6fa5b).

## Setup (once)
1. Firebase console: **Firestore Database** (create), **Authentication > Email/Password** (enable) and add each staff email as a user.
2. Firestore > **Rules**: paste `firestore.rules`, Publish. (Staff emails are listed at the top of that file.)
3. Upload all files to the GitHub repo root; Settings > Pages > deploy from `main`.
4. Authentication > Settings > **Authorized domains**: add `USERNAME.github.io`.
5. Open `/admin.html`, sign in, tap **Categories** (or Products) > **Import the default catalogue**.

## Daily use (admin)
- **Products**: add products with photo, in-stock switch, one or more prices (per kg, basket, piece…) and optional varieties (e.g. Jasmine, Local rice) that each have their own prices. Edit any price right in the list.
- **Categories**: add, rename, reorder (▲▼), change icon.
- **Orders**: filter, search, set delivery fee / final total, update status, send a message to the customer (appears live in their app under Track), add private staff notes, call or WhatsApp, print.
- **Dashboard**: new orders, today's sales, most ordered items.
- **Settings**: WhatsApp number, delivery fee, announcement banner, pause orders.

## Notes
- Product photos are cropped square, shrunk to 360px and stored inside Firestore (no paid Storage plan needed). Keep to a few hundred products with photos.
- Until the catalogue is imported, the shop shows the default product list without prices.
