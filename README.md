# Restaurant QR Ordering System

A real-time QR ordering system for a small restaurant (7 tables to start, more can be added).

| Screen | URL | Device | Login |
|---|---|---|---|
| Customer menu | `/table/<n>?t=<token>` (from the table QR code) | Phone | none |
| Kitchen display | `/kitchen` | Tablet | PIN (default **1234**) |
| Owner dashboard | `/owner` | Phone / desktop | Password (default **admin123**) |
| Printable QR sheet | `/owner/qr-print` | Desktop + printer | Owner login |

All screens update live over WebSockets (Socket.IO). You never need to refresh.

---

## 1. Run it

Requirements: **Node.js 22.13 or newer** (it uses Node's built-in SQLite, so there is no database to install).

```bash
cd Resturant_system
npm install        # first time only
npm start
```

The console prints something like:

```
Local:    http://localhost:3000
Network:  http://192.168.1.20:3000   (use this on phones / tablets on the same Wi-Fi)
Kitchen:  http://192.168.1.20:3000/kitchen   (default PIN 1234)
Owner:    http://192.168.1.20:3000/owner     (default password admin123)
```

* Phones and tablets must be on the **same Wi-Fi** as the computer running the server, and must use the **Network** address, not `localhost`.
* Change the port with `PORT=8080 npm start`.
* `npm run dev` restarts the server automatically when you edit code.
* `npm run reset` deletes the database. It is re-seeded with 7 tables and 31 sample meals on the next start. **This erases all orders.**
* Data is stored in `data/restaurant.db`, and uploaded photos in `data/uploads/`. Back up the `data/` folder to keep your history.

**Change the default PIN and password right away** in Owner → Settings → Security.

### First-time checklist
1. Start the server and open `/owner` on your phone.
2. Settings: set the restaurant name, logo, currency, opening hours, and service charge or tax if you use them.
3. Settings → Tables & QR codes → **Print all**, then put the codes on the tables (see section 2).
4. Open `/kitchen` on the kitchen tablet, log in with the PIN, and tap **Enable sound**.
5. Each morning, go to Owner → Menu → **Copy yesterday's menu**, then switch individual items on or off.

---

## 2. Printing the table QR codes

1. Log in at `/owner` on a computer connected to a printer.
2. Go to **Settings** (⚙️) and scroll to **Tables & QR codes**.
3. Check the address shown under each QR code. It must be reachable from customers' phones (see "Which address goes in the QR code?" below).
4. Click **🖨️ Print all**. A print-ready page opens with one card per table, showing the restaurant name, the table number in large type, the QR code, and the text "Scan to see the menu & order" in English and Thai.
5. Choose 1, 2 or 3 cards per row. Two per row fits A4 nicely, about 5.5 cm per code.
6. Click **Print**, or use your browser's "Save as PDF" and print it at a shop.
7. Cut along the dashed lines. Laminate the cards or put them in table stands.
8. To print a single table, click **⬇️ PNG** under that table and print the image.

**Test each code** with a phone before using it. The phone should open the menu showing the right table number.

### Which address goes in the QR code?
By default the QR codes use the server's detected Wi-Fi address (for example `http://192.168.1.20:3000`).
* Give the server computer a **fixed / reserved IP** in your router settings. Otherwise the address can change and the printed codes stop working.
* If you host the app on the internet or use a domain name, enter it in **Settings → Public address used in QR codes** (for example `https://order.myrestaurant.com`) and reprint.

### Security of the QR codes
Each table's QR link contains a secret token (`/table/3?t=8f2c…`). A customer cannot order for another table by changing the number in the URL, because the token would not match. If a code is photographed and misused, click **↻ New code** for that table. The old code stops working immediately, and you print the new one.

---

## 3. How it works

### Customer (phone, no login)
* Scanning the QR code opens the menu with the table number already set.
* Only meals the owner marked **available today** are shown, grouped by category (Rice, Noodles, Drinks, Desserts…). Each shows a photo, description and price.
* The customer adds items to the cart, changes quantities, removes items, and adds a note per item ("no chili", "less sugar"). A running total is shown.
* **Confirm order** shows a review screen. Then **Yes, send order** sends it to the kitchen and shows a success screen.
* **My orders** shows each order's live status: Pending → Cooking → Ready / Served. It also shows the running table bill, including service charge and tax.
* Customers can order more during the same visit. All orders group into one table bill until the owner marks it paid.
* **Call waiter** and **Request bill** alert the kitchen and owner screens instantly, with a sound.
* EN / ไทย language switch. Meals can have a Thai name and description.
* If an item sells out (kitchen, owner, or daily limit) it changes to **Sold out** live. A cart containing a sold-out item cannot be sent.

### Kitchen (tablet, PIN)
* Order cards appear **oldest first**, showing the table, order time, items with quantities, and highlighted notes.
* New orders play a chime and the new card pulses blue. Tap **Enable sound** once after opening, because browsers require a tap before playing audio.
* **Start cooking** → **Finished**. A finished order leaves the active list and moves to **Completed today**. Mistakes can be undone with ↩.
* A live timer runs on each card. The card turns **orange after 15 min** and **red after 25 min**.
* **Menu stock** tab: switch off an item to mark it out of stock. Customers see "Sold out" instantly and the owner gets an alert.
* Waiter calls and bill requests appear as banners with a **Got it** button.

### Owner (phone, password)
* **Today**: revenue (paid only) in large type, unpaid amount, orders, items sold. A live table map shows each table as Empty / Ordering / Waiting for food / Eating / Bill requested. Below it, all of today's orders are listed per table with subtotals. Tap a busy table to open its bill.
* **Menu**: add, edit and delete meals (name, Thai name, price, category, photo, description, optional daily limit). Toggle **Available today**. **Copy yesterday's menu** copies the most recent previous day's menu. Meals with a daily limit sell out automatically when the limit is reached.
* **Billing**: open bills per table. Cancel an item or a whole order, with a reason, while it is still *pending*. Print the bill, then mark it **Paid** by Cash, QR transfer or Card. A receipt is shown for printing, and the table resets so the next customer starts fresh.
* **History**: date range and table filters. Shows totals, a per-day breakdown by table, weekly totals (12 weeks) and monthly totals (12 months) as bar charts, the top 10 meals by quantity and by revenue, a busiest-hours chart, and **Export CSV**, which opens in Excel and keeps Thai text intact.
* **Settings**: name, logo, currency, opening hours, timezone, the hour a new business day starts, service charge %, tax %, owner password, kitchen PIN, and tables & QR codes (add, remove, regenerate, download, print).

### Business rules
* "Today" uses the restaurant's **timezone** (default `Asia/Bangkok`). The day rolls over at a configurable hour (default **04:00**), so orders placed at 01:00 count toward the previous evening.
* The price is saved on each order item at order time, so changing a meal's price never changes history.
* Revenue counts only **paid** bills and is credited to the business day the bill was paid. Order and item counts use the day the order was placed. Daily totals are stored in `daily_totals` and refreshed on every change.
* Bill = subtotal + service charge % + tax % (tax is applied after the service charge).
* Taking payment while food is still pending or cooking marks that food as served.
* Deleting a meal hides it but keeps it in history.

---

## 4. Project structure

```
server/
  server.js      Express API, auth, Socket.IO events, billing / history / reports
  db.js          SQLite schema, settings, business-day logic, seed data
public/
  customer.html  js/customer.js   Customer menu, cart, order status (EN/TH)
  kitchen.html   js/kitchen.js    Kitchen display
  owner.html     js/owner.js      Owner dashboard
  qr-print.html                   Printable QR sheet
  js/common.js                    Shared helpers (API, money, modals, sound, printing)
  css/style.css                   Mobile-first styles
  img/meals/*.svg                 Placeholder photos for the 31 sample meals
data/            Created at runtime: restaurant.db + uploads/
```

### Data model
`tables` (id, table_number, token, active, waiter_called_at, bill_requested_at) ·
`meals` (id, name, name_local, price, category, photo, description, description_local, daily_limit, sold_out_date, deleted) ·
`menu_days` (business_date, meal_id) — a meal is available today when a row exists for today ·
`visits` (id, table_id, started_at, closed_at, status, subtotal, service_charge, tax, total, payment_method, paid_business_date) ·
`orders` (id, table_id, visit_id, business_date, created_at, started_at, finished_at, status, payment_status, payment_method, cancel_reason) ·
`order_items` (id, order_id, meal_id, meal_name, quantity, unit_price_at_order_time, note, cancelled, cancel_reason) ·
`daily_totals` (business_date, revenue, orders_count, items_sold) ·
`notifications`, `sessions`, `settings`.

`sold_count_today` and table status are calculated live from orders, so they can never drift out of sync.

### Security notes
* Kitchen and owner APIs require a session token issued after PIN or password login. The kitchen role cannot use owner endpoints. Customers only have access to the table endpoints, and only with a valid table token.
* Passwords and PINs are stored as salted scrypt hashes. Logins are rate-limited.
* Changing the owner password logs out other owner sessions. Changing the kitchen PIN logs out the kitchen.
* The app runs over plain HTTP on your local network. If you expose it to the internet, put it behind HTTPS (for example Caddy, nginx or Cloudflare Tunnel) and set the public address in Settings.
