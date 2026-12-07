# Safari Speak: what to fill in

Everything below works without you touching the design. Each item switches on by itself once you add it.
Open `index.html` in a text editor and search for the name in the left column.

| What | Where | What happens when you add it |
|---|---|---|
| Real web address | run `python3 set-domain.py https://www.yourdomain.com` | Fixes the sitemap, robots.txt, share previews and search listing |
| M-Pesa | `var MPESA = {...}` (type is till, paybill or send) | Shows the exact M-Pesa steps with amounts in KES |
| PayPal / Wise / card | `var PAY_LINKS = {...}` | Adds a direct pay button for each link you paste |
| Free lesson file | `var FREE_LESSON_URL` | Shows a direct download button |
| Booking calendar | `var BOOKING_URL` (Calendly, Cal.com) | Replaces the WhatsApp call request |
| Testimonials | `var TRUST = {... testimonials: [] ...}` | Shows each quote in the About section. Use real quotes only, e.g. `{quote: "...", name: "Anna, Germany"}` |
| Your story / licence | `TRUST.story`, `TRUST.licence` | Shows in About |
| Pronunciation audio | `audio/` folder (see `audio/README.txt`) | A Listen button appears on the phrase card, and on every phrase in the phrasebook once `karibu.mp3` exists |
| Hello video | `video/` folder (see `video/README.txt`) | A video box appears in About, and a "Watch my hello" link under the phrase card |
| Photos | `images/` folder (see `images/README.txt`) | Overwrite a file to replace a photo |

## Putting it online
Upload the whole folder (keep the folder structure) to any static host, such as Netlify, Cloudflare Pages or GitHub Pages.
Then run `set-domain.py` first, before you upload.

## Offline phrasebook (phrasebook.html)
- Visitors open `phrasebook.html` once with a connection. After that the whole site, including the phrasebook, works with no signal.
- Android Chrome shows an "Install on this phone" button. On iPhone, Share then "Add to Home Screen".
- Offline mode and installing only work on https (every normal web host gives you this), not when opening the file from a folder.
- Edits you make show up for returning visitors on their next visit. To force everyone to refresh, change `VERSION` at the top of `sw.js`.
- To add a phrase to the phrasebook, copy an existing line in `phrasebook.html` and also add it to the `PHRASES` list in the same file.

## Best time to go (index.html, section "when")
The calendar is a plain table in `index.html`. The month summary reads from the `WHEN` list in the script. If your own experience says a month should change, edit both the cell and its entry in `WHEN`.
Wildebeest positions follow the usual pattern from published safari guides and park-fee seasons match the Maasai Mara figures on the site. Please check them against current park announcements before you rely on them.

## Newest features (decoration and tools)

| Feature | What to know |
|---|---|
| Jeep on the kanga stripe | Moves with scroll progress. Nothing to set up. |
| Time-of-day hero | Shows Nairobi time and a greeting (dawn, day, golden hour, dusk, night). Test with `?tod=17:30`. |
| Quiz passport stamp | Appears on the quiz result with a WhatsApp "Share my score" link. |
| Footer horizon | Decorative silhouette above the footer. |
| Budget estimator | In the cost calculator: nights, lodging, flights, extras, plus Print and "Ask for a full quote". Figures are estimates. |
| Packing checklist | Section `#pack`. Saved in the visitor's browser only, printable. |
| Analytics (optional) | In index.html set `var ANALYTICS_DOMAIN = "yourdomain.com";` to load Plausible. Leave empty for none. Add a line to your privacy policy if you turn it on. |

## Round 3 additions

| Feature | What to know |
|---|---|
| Plan my trip form | Section `#enquire`. Builds a WhatsApp or email message from the visitor's answers. Nothing is stored or sent to a server. |
| Plan this trip buttons | On each sample trip. They preselect that trip in the form. |
| Why book with me strip | In About. Uses only facts already on the site. Edit the text in index.html if you want to add real credentials (years guiding, licences). |
| Photo gallery | Drop photos in images/gallery/ (see README there). Hidden until a photo exists. Captions: `GALLERY_CAPTIONS`. |
| Search-result markup | Invisible FAQ, organisation and website data for Google. Domain is filled by set-domain.py. If you change an FAQ answer, update the data in the `application/ld+json` block too. |
| Hero extras | Season line and decoration come from the Best time to go table. Test with `?month=8`. A daily phrase streak is stored in the visitor's browser only. |
| Phrase card PDF | downloads/safari-speak-10-phrases.pdf. Replace it with your own file of the same name anytime. |
| Page wipe | A short kanga wipe on every page load. Skipped for visitors who prefer reduced motion. |
| Accessibility | Skip link, contrast checked in light and dark, keyboard-friendly gallery and form. |
| Launch | See LAUNCH.md and run `python3 check-launch.py`. |

## Toolbar menus
The top toolbar has five grouped menus (Learn Swahili, Plan your trip, Destinations, Cost and booking, About). Hover or click the arrow to open one; clicking the name jumps to its main section. The item for the section you are viewing lights up, and so does its group. To add or move an item, edit the `<nav class="navmain">` block in index.html: each group is a `div.ng` with its links inside `div.gdrop`. On phones the same menu becomes tap-to-expand sections.

## Conversion tools (round 4)

| Feature | What to know |
|---|---|
| Try lesson 1, free (`#try`) | A five-minute lesson in the browser: six phrases, three practice questions, then buttons to buy or ask. Built from the sample lesson phrases. To change the phrases or questions edit the `P` and `Q` lists in index.html. The Listen button appears when `audio/<phrase>.mp3` files exist (see audio/README.txt). |
| Find my best fit (`#find`) | A short quiz that recommends one product. The mapping is in the `result()` function. Prices are read from the same list as the payment section, so they always match. "Message me about this" sends the visitor's answers to your WhatsApp. |
| Pricing cards | Edit the text in the `pgrid` block of the Pricing section. Every pay button preselects its item in How to pay. The "$10 saved" line on the bundle is $29 + $30 - $49; change it if you change those prices. |
| Phone action bar | On screens under 761 px a bottom bar offers WhatsApp, Plan my trip and Get the course. It hides near the top of the page, while typing, and when the visitor is already in the enquiry, payment, booking or contact sections. |

## Analytics events (only active when ANALYTICS_DOMAIN is set)
With a Plausible account and `ANALYTICS_DOMAIN` filled in, the site records these events, with no cookies and no personal data: WhatsApp click, Email click, Lesson 1 complete, Best fit result (which product), Chose item, Trip form sent, and Payment step. In Plausible, add each as a Goal (Settings, Goals, Custom event) to see them on your dashboard.

## Payment methods
- **M-Pesa:** Send Money to 0742556748 (name shown on the site as "Sh***r"; the real letters are hidden for privacy). When you get a Till number, change the `MPESA` line (see the comment above it).
- **Sendwave:** shown automatically while M-Pesa is set to Send Money. Customers send to the same M-Pesa number.
- **PayPal:** your payment link is attached to the course only, because that PayPal link is for "Swahili for your safari". For every other item the page offers "Ask for a PayPal link". Create one PayPal payment link per item (course launch price, 30 and 60 minute calls, bundle, one-to-one lesson) and add each in `PAY_ITEM_LINKS`, using the item numbers in the comment. If you ever make a PayPal link that accepts any amount, put it in `PAY_LINKS` instead and it is used for every item.
- **Wise and card:** same idea. Until a link exists the customer sees "Wise or card (ask me for a link)".
- The PayPal QR code (images/paypal-course-qr.png) shows under the course's PayPal steps.

**Update:** the PayPal link and QR are now used for every item (set in `PAY_LINKS`). The PayPal page has its own price, so the page tells the customer to enter the amount shown if asked. To go back to one link per item, empty `PAY_LINKS.paypal` and use `PAY_ITEM_LINKS`.

## After-you-pay page and booking
- `thanks.html` explains what happens after payment (linked from the How to pay section). Edit the wording to match what you really do and how fast you reply.
- Share image: `images/og-image.png` (1200x630) is already used for WhatsApp and social previews once the domain is set.
- Booking: put a Calendly or Cal.com link in `BOOKING_URL` in index.html and the "Choose a time" buttons use it.

## Trip phrases and pair pricing
- "Phrases for your trip" (#tripcards) shows ten phrases for Safari, Beach, Kilimanjaro and Nairobi. To change them, edit the `TC` list in index.html.
- The pricing card "Two or more travelling?" opens WhatsApp with a ready message and no fixed price. When you decide a pair price, change the card text.
- Meet your teacher: set `TRUST.story` (a few sentences about you) in index.html, and replace `images/teacher.webp` with your real photo.

## Share button and the site link in WhatsApp messages
- Every WhatsApp or email message the site prepares now ends with "Safari Speak: <your site link>". Once you set your domain (set-domain.py) this is your real address. Before that it uses the address the page is opened from.
- The Share button (menu bar on computers, bottom bar on phones, and the footer) opens a pop-up with WhatsApp, Facebook, X, Telegram, LinkedIn, Email, Copy link, and "More apps" on phones. To change the share text, edit `TEXT` in the share script in index.html.
- WhatsApp shows a picture card for the link only when the domain is live and images/og-image.png is online.
- In the WhatsApp Business app, add the website address and business name to your profile so customers see them when they open the chat.
- Share pop-up icons are Font Awesome Free (CC BY 4.0), inlined as SVG so they work offline and under the site's security rules. Platform logos belong to their owners.

## Translation
- Swahili phrases and pronunciation are marked `lang="sw" translate="no"`, so a browser's Translate option translates the English around them but keeps the Swahili. If you add new phrases, add the same two attributes.
- A full multi-language version (with a language switch) needs reviewed translations of every section, including prices, payment steps and policies. Do it later, for the one or two languages your customers ask for most.

## Name change
The brand is now **Safari Speak** (it was Safari Swahili). The phrase card is downloads/safari-speak-10-phrases.pdf. The contact email is still safarispeak7@gmail.com until you create a matching one; change `EMAIL` in index.html then.

## Light mode is the default
The site opens in light mode for everyone, even on phones set to dark. Visitors can switch to dark with the toggle in the menu, and the site remembers their choice.

## Protecting your work from copying
- Every page has a faint "Safari Speak" watermark across the background, a copyright comment and a copyright meta tag, and the footer states that copying is not allowed.
- When a visitor copies a long piece of text from the home page, a short "From Safari Speak (link). Copyright 2026" line is added to what they paste.
- Hidden or white-on-white text is NOT used: Google treats it as spam and screen readers read it aloud.
- For your own photos, run owner-kit/watermark-photos.py (kept outside the site) to stamp a small mark before you upload them.
- If someone copies the site, take a screenshot, note the date, and report it: GitHub, Netlify, the domain registrar, Google (search "Google DMCA removal") and the social platform all have copyright report forms.

## Photo credits
Every destination page and the home page footer have a collapsed "Photo credits and rights" section. When you replace a photo with your own, or know the photographer, add a credit line inside it (for example "Amboseli photo: Name"). A notice does not give you permission to use a photo: use only photos you took, bought or were allowed to use.

## PayPal links per item
The launch-price item (1) has its own PayPal link and QR (images/paypal-launch-qr.png). Items without their own link use the course link as a fallback. To add another: put its link in `PAY_ITEM_LINKS` (paypal: {N: "link"}) and its QR image in `PAY_QR` (link: "images/file.png") in index.html.

All six items now have their own PayPal link and QR code (images/paypal-*-qr.png). If you change an item's price or create a new link, update `PAY_ITEM_LINKS` and `PAY_QR` in index.html and replace its QR image.
