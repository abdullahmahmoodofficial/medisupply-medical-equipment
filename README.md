# MediSupply Medical Equipment

Website **#15 of the 100 Websites Challenge** — a complete, professional
website for a medical equipment supplier in Lahore, Pakistan.

Built by **Abdullah Mahmood**.

## What it is

A six-page supplier website for **MediSupply Medical Equipment**:

- **Home** (`index.html`) — hero with free delivery & installation in
  Lahore, genuine products with warranty, and after-sales service;
  why MediSupply, delivery & installation banner, testimonials
  (4.8★ from 240+ customers)
- **Products** (`products.html`) — a 12-product catalog with prices in
  Rs. and a filter by category (All / Diagnostics / Life Support /
  Lab & Furniture): ultrasound machine (Rs. 1,850,000), patient
  monitor (Rs. 285,000), digital X-ray (Rs. 4,500,000), ECG machine
  (Rs. 145,000), ICU ventilator (Rs. 2,950,000), anaesthesia machine
  (Rs. 3,200,000), oxygen concentrator (Rs. 185,000), infusion pump
  (Rs. 95,000), laboratory centrifuge (Rs. 125,000), electric
  hospital bed (Rs. 165,000), autoclave sterilizer (Rs. 240,000),
  examination couch (Rs. 48,000)
- **Categories** (`categories.html`) — four category cards plus bulk
  orders and service & spares; a featured ICU ventilator banner;
  a delivery-time checker (pick your city and equipment size);
  this month's four best sellers
- **Quote** (`quote.html`) — three clear steps: pick product &
  quantity, add installation & delivery, then send. The estimated
  total updates live; a sent request gets a reference like
  `MS-XXXXXX` and a one-tap WhatsApp confirmation to the supplier
- **About** (`about.html`) — Usman Tariq (Founder & Sales Director),
  Ayesha Khan (Biomedical Engineer), Bilal Hussain (Installation &
  Service Lead); annual service plans — Basic Care Rs. 25,000/year,
  Standard Care Rs. 55,000/year, Premium Care Rs. 120,000/year;
  testimonials and FAQs
- **Contact** (`contact.html`) — Johar Town,
  Lahore. Mon–Thu & Sat 9:00 AM – 8:00 PM, Fri 9:00 AM –
  1:00 PM and 3:00 PM – 8:00 PM, Sun closed. Sales 0300 765 4321,
  sales@medisupply.pk, Google Maps directions, and a message form

## How to run locally

No build step and no backend. Any static server works:

```bash
# Option 1 — Python (from this folder)
python3 -m http.server 8000
# then open http://localhost:8000

# Option 2 — just open index.html in a browser
```

Google Fonts (Manrope + Sora) load from fonts.googleapis.com; the site
falls back to system fonts offline.

## Project structure

```text
.
├── index.html            # Home
├── products.html         # 12-product catalog with category filter
├── categories.html       # Categories + delivery checker + best sellers
├── quote.html            # Quotation steps, live estimate, reference + WhatsApp
├── about.html            # Team, service plans, testimonials, FAQs
├── contact.html          # Hours, location, sales, message form
├── assets/
│   ├── css/
│   │   └── style.css     # All styles (responsive, light + dark)
│   ├── js/
│   │   └── script.js     # Menu, filter, delivery checker, quote
│   │                     # form + live estimate + reference + WhatsApp,
│   │                     # FAQ, hours highlight, open/closed badge
│   └── img/
│       ├── img-01.jpg    # Hero — anaesthesia machine & patient monitor
│       ├── img-02.jpg    # About — warehouse stocked with devices
│       ├── img-03.jpg    # About — ultrasound systems on display
│       ├── img-04.jpg    # About — patient monitor beside a bed
│       ├── img-05.jpg    # Categories banner — ventilator & life support
│       ├── img-06.jpg    # Visit — engineers installing equipment
│       └── img-07.jpg    # Oxygen equipment & monitors
├── README.md
└── .gitignore
```

## Notes

- Quote requests are front-end only: the form validates the required
  fields and shows an on-page confirmation. There is no server or
  database.
- Business name, products, prices, team, hours and contact details are
  placeholders written for the challenge episode — please update them
  here if the supplier changes them.
- The hero "Open Now" badge is time-aware: it reads the visitor's
  clock against the opening hours above.

## Challenge

This is website #15 in Abdullah Mahmood's **100 Websites Challenge**
— one professional business website at a time, following the
"Top 100 Business Website Ideas for Pakistan" list.
