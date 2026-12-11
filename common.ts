import { brand, shop, validEmail } from "./catalog";
export const logo = `<a class="logo" href="/">${brand}<small>Invitations</small></a>`;
export const contact = validEmail(shop.email)
  ? `<a href="mailto:${shop.email}">${shop.email}</a>`
  : "Email support opens with the collection. For now, message us on the TikTok account that shared this shop.";
export const arrow =
  '<svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16"><path d="M2 14 14 2M3 2h11v11" stroke="currentColor" fill="none"/></svg>';
