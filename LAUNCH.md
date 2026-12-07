# Launch checklist

Run `python3 check-launch.py` any time to see what is left.

## Before you publish
- [ ] Choose your web address, then run `python3 set-domain.py https://www.yourdomain.com`
- [ ] Check the WhatsApp number and email in index.html (`WHATSAPP_NUMBER`, `EMAIL`)
- [ ] Add your payment details (M-Pesa, and PayPal or Wise) and read the How to pay section as a customer would
- [ ] Add your booking link, or leave it empty to use WhatsApp
- [ ] Read every price and fee. Park fees say "last checked November 2026": recheck them before launch
- [ ] Read the Privacy, Refunds and Terms text and make sure it matches how you work
- [ ] If you turn on analytics, set `ANALYTICS_DOMAIN` (the privacy text updates itself)

## Content that makes it yours (optional but valuable)
- [ ] Photos in images/gallery/ (see the README there) and short descriptions in `GALLERY_CAPTIONS`
- [ ] Audio recordings in audio/ (see the README) so the Listen button appears
- [ ] A 30-second hello video in video/
- [ ] Real testimonials, only with each person's permission

## Test on a real phone
- [ ] Open the site over https (the offline mode and "install" only work on https)
- [ ] Tap every WhatsApp button and send a test message to yourself
- [ ] Fill in Plan my trip and check the message reads well
- [ ] Switch to dark mode and scroll the page
- [ ] Turn on airplane mode after one visit and open the phrasebook
- [ ] Print the packing list and the cost estimate
- [ ] Share the link in WhatsApp and check the preview picture and title

## After publishing
- [ ] Submit sitemap.xml in Google Search Console
- [ ] Add the site to your Google Business Profile or social bios
- [ ] If you change any page later, edit `VERSION` in sw.js (ss-v2 to ss-v3) so visitors get the new copy
