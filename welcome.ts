import { shop, validForm } from "./catalog";
import { logo, contact } from "./common";
document.querySelector("main")!.innerHTML =
  `<article class="welcome">${logo}<h1>Make it yours</h1>
<p>This page does not confirm payment. We verify your payment directly in Stripe before starting work.</p>
<ol><li>Check for your Stripe receipt. If you’re unsure whether payment went through, contact us before paying again.</li>
<li>After payment, share your order email, names, date, venue, story and photos you have permission to use. Never include card details.</li>
<li>We’ll match your details to the payment and contact you by email about personalization and delivery.</li></ol>
${shop.mode === "live" && shop.approved && validForm(shop.form) ? `<a class="btn" href="${shop.form}">Share wedding details</a>` : "<p>Personalization form unavailable. Please do not send wedding details yet.</p>"}
<p>${contact}</p><a href="/">Return to the shop</a></article>`;
