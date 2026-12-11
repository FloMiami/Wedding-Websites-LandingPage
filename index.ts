import { products, checkout, shop, type Product } from "./catalog";
import { logo, contact, arrow } from "./common";
const featured = products[0];
function phone(p: Product) {
  return `<a class="phone" href="${p.demo}" aria-label="Open ${p.name} demo"><img alt="" src="${p.preview}"><i>♫</i><div><small>We’re getting married</small><strong>Clara<br><em>&</em> James</strong><small>06 · 15 · 2030</small><b>⌄</b></div></a>`;
}
function card(p: Product) {
  const link = checkout(p);
  return `<article class="product" id="${p.id}"><div class="stage">${phone(p)}</div><div>
<small>Digital invitation website</small><h3>${p.name}</h3>
<p>$${p.price.toFixed(2)} USD ${shop.approved ? "" : " · Preview price"}</p>
<p>${p.description}</p><ul>${p.features.map((f) => `<li>${f}</li>`).join("")}</ul>
<div class="actions"><a class="btn" href="${p.demo}">Live demo ${arrow}</a>
${link ? `<a class="outline" href="${link}">${shop.mode === "test" ? "Test checkout · no real payment" : "Buy invitation"}</a>` : '<button class="outline" disabled>Purchases unavailable</button>'}</div></div></article>`;
}
const faq = [
  [
    "What will I receive?",
    "A personalized invitation website and a link to share with guests by text, email or social message. No printed invitations are included.",
  ],
  [
    "Can I try it on my phone?",
    "Yes. Open the live demo, tap the seal and scroll through the invitation. Use the music button to play or pause the melody.",
  ],
  [
    "What do I need to provide?",
    "Your names, wedding date and time, venue, story, and photos you have permission to share. We’ll collect them after purchase.",
  ],
  [
    "When will it be ready?",
    "We personalize each website by hand. Contact us before ordering to discuss your date, revisions and how long the website will stay online.",
  ],
  [
    "Is the invitation private?",
    "Anyone with the invitation link can view and forward it. Only include details you are comfortable sharing.",
  ],
];
const policies = [
  [
    "Privacy",
    "Stripe handles payment details. We use order email and information submitted via Google Forms to match purchases, create invitations and provide support. Cloudflare hosts the site and may process technical request data. Invitation content is visible to anyone with the link. Contact support for access, corrections or deletion.",
  ],
  [
    "Refunds",
    "Contact support with your order email and reason as soon as possible to request a cancellation or refund. Personalized work may limit cancellation options once work begins. Your statutory rights remain unaffected.",
  ],
  [
    "Purchase terms",
    "Prices are in USD. This purchase covers one personalized digital invitation for one event. Confirm scope, delivery timing, hosting period and revisions with us before ordering. You must hold rights to submitted materials and authorize their publication. We begin after verifying payment and receiving your details.",
  ],
];
const list = (items: string[][]) =>
  items
    .map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`)
    .join("");
document.querySelector("main")!.innerHTML = `
<header>${logo}<nav id="navigation"><a href="#collection">Collection</a><a href="#process">How it works</a><a href="#faq">FAQ</a><a href="#contact">Contact</a></nav>
<a class="outline" href="${featured.demo}">Live demo ${arrow}</a><button id="menu" aria-controls="navigation" aria-expanded="false" aria-label="Toggle navigation">☰</button></header>
<section class="hero">
<div class="copy"><small>Digital wedding invitations</small>
<h1>Your love story,<br><em>beautifully invited.</em></h1>
<p>Personalized wedding invitation websites that bring your story to life, from the very first tap.</p>
<div class="actions"><a class="btn" href="#collection">Shop invitations <span>→</span></a><a class="play" href="${featured.demo}"><i aria-hidden="true"><svg width="10" height="12"><path fill="currentColor" d="M1 1v10l8-5z"/></svg></i>Try the demo</a></div></div>
<div class="showcase">${phone(featured)}<div class="note">Tap to open<svg width="86" height="54" viewBox="0 0 86 54" fill="none" stroke="currentColor"><path d="M7 4Q24 56 80 23m-14-2 15 1-8 13"/></svg></div></div>
</section>
<section id="collection"><small>Explore the collection</small><h2>Wedding invitations</h2>${products.map(card).join("")}</section>
<section id="process"><small>From our studio to your guests</small><h2>How it works</h2>
<div class="steps"><div><em>01</em><h3>Choose your design</h3>Explore the demo, then order through Stripe when purchases open.</div>
<div><em>02</em><h3>Share your story</h3>Send your wedding details and photos through our form. We verify payment and personalize your invitation by hand.</div>
<div><em>03</em><h3>Send the link</h3>Receive your finished website by email and share it with your guests.</div></div></section>
<section id="faq"><small>FAQ</small><h2>Frequently asked questions</h2>${list(faq)}</section>
<footer id="contact">${logo}<h3>Get in touch</h3><p>${contact}</p>
${shop.approved ? "" : "<small>Draft policies · Pending owner approval</small>"}${list(policies)}</footer>`;
const menu = document.querySelector("#menu")!;
const nav = document.querySelector("nav")!;
function toggle(open: boolean) {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
}
menu.addEventListener("click", () => toggle(!nav.classList.contains("open")));
nav.onclick = () => toggle(false);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") toggle(false);
});
