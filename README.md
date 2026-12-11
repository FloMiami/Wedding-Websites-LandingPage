# Vellora · digital wedding invitations

A static storefront, fictional invitation and post-checkout guide. No database, server credentials or recurring hosting subscription required within free quotas. Checkout is off. See [desktop](docs/desktop.jpg), [mobile](docs/mobile.jpg), [tablet](docs/tablet.jpg) and [envelope](docs/demo.jpg).

## Editing from your phone

In GitHub open [catalog.ts](catalog.ts), choose Edit, and propose a change on a branch. Review the checks and preview before merging. Everything in this file is public. Never add passwords, Stripe keys, order records or real customer details.

- Change **brand** for the wordmark and page titles. Check name availability and regenerate public/share.jpg after rebranding.
- Set **email** to your monitored support inbox. Until then visitors are directed back to your TikTok account. Adjust the contact copy in common.ts if needed.
- **price** is a number in USD. The initial 49.99 is a proposal. Stripe sets the actual charge independently. Disable sales while changing prices, replace or deactivate the old Stripe link, then match both prices before reopening.
- For a new design, copy the product object inside **products**. Give it a unique lowercase id, name, description, price, features, vertical WebP preview in public, and a demo URL. The first entry appears in the hero. All phone previews share a fictional name and date overlay. Use an existing hosted sample or create another demo page and register it in vite.config.ts. Give each design its own Stripe link and keep available false until ready.
- Before accepting orders, finalize the draft policies and FAQ in index.ts. Include seller identity, privacy and retention practices, revision limits, delivery schedule, hosting duration, applicable taxes and cancellation rights. Obtain appropriate legal review. Only set approved true after approving the policies and pricing.

## Cloudflare Pages free hosting

1. After review and merge, connect this GitHub repo in Cloudflare Workers & Pages → Create → Pages → Import a repository. Select main, root directory, build command npm run build, output dist and NODE_VERSION 24. Use the included pages.dev address to avoid a domain purchase.
2. Set VITE_SITE_URL to the complete public HTTPS origin for absolute social images, then rebuild. Open /, /demo and /welcome on a phone and check the image at /share.jpg. Keep test links on a separate preview branch.
3. Monitor free plan limits. Stripe charges payment processing fees. Hosting plans, storage and third-party quotas can change.

## Stripe and intake

1. In Stripe sandbox create a one-time USD product and Payment Link for each design. Limit quantity to one, collect the buyer email, configure receipts and redirect after payment to your storefront's /welcome path.
2. On a test branch set shop.mode to 'test', stripe to the full https://buy.stripe.com/test_… link and available to true. Check the test label, use Stripe test data only, verify the test payment in the dashboard and check the redirect. Test mode hides the real intake form. No payment was processed during development.
3. Create a private-response Google Form requesting checkout email, design, names, date with time zone, venue and directions, story, photo sharing links and publication consent. Avoid card data. Restrict response access to the owners and disable public results. Try the responder link signed out. Put the forms.gle or docs.google.com/forms/d/…/viewform responder URL in shop.form.
4. After approval, complete Stripe account verification and create a live Payment Link with the same settings. Use the plain link without query parameters. Set shop.mode to 'live' and available to true only when ready. Check the item, currency and price on hosted checkout. To stop sales, deactivate the link in Stripe as well as disabling it in the catalog.

## Fulfilling each order

Check the **live Stripe dashboard** for successful payment, amount, currency, product and email. Wait for delayed payments to succeed. A redirect, form response or receipt screenshot proves nothing. Match the form to the order and resolve discrepancies with the payer. Confirm timing and scope. Prepare a separate customer site outside this public repository, using only authorized content. Check mobile layout, local time, countdown, music, photos and map. Send a private proof for approval, then deliver the final link by email. Explain that link recipients can forward it. Track revisions and delete data according to your policy.

## Development

Use Node 24. Run npm ci, then npm run dev. Run npm run check and npm run build before npm test. Install Chromium once with npx playwright install --with-deps chromium or set CHROMIUM_PATH to a compatible system executable. Tests use Vite preview on port 4180. GitHub Actions repeats these checks.

The satin background and fictional couple are original AI-generated images created for this project. No third-party wedding photography or source invitation assets are used. The melody uses Web Audio synthesis. Self-hosted Fontsource fonts include their SIL Open Font Licenses in public. Confirm commercial terms for any replacement material.
