export const partA = [
  {
    q: "Invoice me GST calculation mismatch hai. Aap kya karoge?",
    options: [
      "Ignore kar dena",
      "Supplier se confirm",
      "Direct entry pass",
      "Manager ko inform"
    ],
    time: 60,
    image: "/sample-doc.png"
  },
  {
    q: "Qty aur amount match nahi kar raha.",
    options: [
      "Ignore",
      "Correct karo",
      "Supplier ko call",
      "Entry cancel"
    ],
    time: 120,
    image: "/sample-doc.png"
  }
  // baaki 6 baad me add
];

export const partB = [
  {
    q: "M/s Amit Enterprises ne credit purchase kiya hai. Entry banao.",
    time: 12 * 60
  },
  {
    q: "Cash withdrawn from bank for office use.",
    time: 10 * 60
  },
  {
    q: "Salary slip prepare karo.",
    time: 8 * 60
  }
];
