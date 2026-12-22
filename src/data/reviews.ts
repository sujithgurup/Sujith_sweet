export interface Review {
  id: string;
  quote: string;
  author: string;
  role: string;
}

// Real customer feedback as supplied in the brief. Do not add, edit, or
// invent additional reviews here — only update from verified Google data.
export const reviews: Review[] = [
  {
    id: "erodai-yousufi",
    quote:
      "One of the good sweet and bakery shop in it's kind around the area. Nice ambience. I bought some sweets and samosa.",
    author: "Erodai Yousufi",
    role: "Google Local Guide",
  },
  {
    id: "karthi-keyan",
    quote:
      "One of the popular sweet shop in Chidambaram. Here Masala Milk (Masala Paal), Samosa-spicy & onion Bakoda is very tasty.",
    author: "Karthi Keyan",
    role: "Google Local Guide",
  },
  {
    id: "ashok-p",
    quote: "Special place for Masala paal and pakado.",
    author: "Ashok P",
    role: "Google Local Guide",
  },
];
