/** Firm-level copy and contact details. Edit here; every section reads from it. */
export const site = {
  name: "Fintra",
  title: "Fintra | Medium-frequency trading",
  description:
    "Fintra is a medium-frequency trading firm. One side builds and runs strategies, the other builds the terminals, risk and back-office systems they run on.",
  // TODO: replace with the firm's real address before launch.
  email: "hello@fintra.example",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
};

export const disclaimer =
  "Trading and investing in securities carries market risk, including loss of capital. Nothing on this page is investment advice or an offer. Charts and figures inside the product visuals are simulated.";

export const navigation = [
  { label: "Strategies", href: "#strategies" },
  { label: "Platform", href: "#platform" },
  { label: "Life of a trade", href: "#lifecycle" },
  { label: "Wealth", href: "#wealth" },
];

export const verbs = ["Build", "Create", "Run", "Manage"];

export const record = {
  statement:
    "Every rule we automate was somebody’s judgement first. Two decades of watching markets open, stall and break is what we write into the code.",
  figures: [
    { value: 20, prefix: "", suffix: "+", unit: "years", label: "of market experience on the desk" },
    // Taken from a circled note that reads "250 Cr". Confirm before launch.
    { value: 250, prefix: "₹", suffix: "", unit: "crore", label: "run across our strategies" },
  ],
};
