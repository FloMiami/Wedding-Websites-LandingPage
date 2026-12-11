export const brand = "Vellora";
export const shop: {
  mode: "off" | "test" | "live";
  email: string;
  form: string;
  approved: boolean;
} = {
  mode: "off",
  email: "",
  form: "",
  approved: false,
};
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  preview: string;
  demo: string;
  stripe: string;
  features: string[];
  available: boolean;
}
export const products: Product[] = [
  {
    id: "como",
    name: "The Como",
    description:
      "A pearl satin envelope opens to a black-and-white portrait, handwritten names and an intimate celebration by the lake.",
    price: 49.99,
    preview: "/portrait.webp",
    demo: "/demo.html",
    stripe: "",
    available: false,
    features: [
      "Animated envelope",
      "Background music",
      "Live countdown",
      "Photo gallery",
      "Your love story",
      "Venue directions",
    ],
  },
];
export function checkout(product: Product, settings = shop) {
  if (
    !product.available ||
    !/^https:\/\/buy\.stripe\.com\/[A-Za-z0-9_]+$/.test(product.stripe)
  )
    return "";
  const sandbox = product.stripe.startsWith("https://buy.stripe.com/test_");
  if (sandbox) return settings.mode === "test" ? product.stripe : "";
  return settings.mode === "live" &&
    settings.approved &&
    validForm(settings.form) &&
    validEmail(settings.email)
    ? product.stripe
    : "";
}
export const validForm = (url: string) =>
  /^https:\/\/(forms\.gle\/[\w-]+|docs\.google\.com\/forms\/d\/(e\/)?[\w-]+\/viewform)(\?[^\s]*)?$/.test(
    url,
  );
export const validEmail = (email: string) =>
  /^[\w.+-]+@[\w.-]+\.[a-zA-Z]+$/.test(email);
