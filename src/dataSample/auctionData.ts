import { Auction } from "../types/auction";

export const auctionSample: Auction = {
  id: 1,
  product_id: 1,
  seller_id: 1,
  start_price: 500,
  current_price: 725,
  bid_increment: 25,
  reserve_price: 700,
  buy_now_price: 1200,
  starts_at: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
  ends_at: new Date(Date.now() + 1000 * 60 * 60 * 8).toISOString(),
  status: "live",
  product: {
    id: 1,
    seller_id: 1,
    category_id: 1,
    title: "iPhone 15 Pro Max",
    description: "Excellent condition, clean body, battery health 96%.",
    images: [
      "https://images.unsplash.com/photo-1695048133142-1a20484d2569?q=80&w=1200",
    ],
    condition: "used",
    status: "active",
    category: {
      id: 1,
      name: "Electronics",
      slug: "electronics",
    },
  },
};