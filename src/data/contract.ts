// The facts a buyer, bemiddelaar or procurement desk asks for, in one place.
//
// The remaining TODO is deliberately unfilled: scripts/check-placeholders.mjs
// blocks a production build until it is replaced, while pull-request preview
// builds still render the page so it can be reviewed.
export const contract = {
  tradingName: "Tulipesque VOF",
  email: "me@richardwbown.com",
  kvk: "71793542",
  // TODO: BTW_ID — the BTW-id to print on the contract page.
  btw: "TODO: BTW_ID",
  availability:
    "I'm currently at Rabobank. Ask for the next start date — I'd rather give you a real one than a vague window.",
  cvFile: "cv/richard-bown-cv.pdf"
};
