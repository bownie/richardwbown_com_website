// The facts a buyer, bemiddelaar or procurement desk asks for, in one place.
//
// The four TODO values below, and the CV file, are deliberately unfilled:
// scripts/check-placeholders.mjs blocks a production build until every TODO
// token is replaced, while pull-request preview builds still render the page so
// it can be reviewed. Replace each token with the real value, drop the CV at
// public/cv/richard-bown-cv.pdf, then the production build goes through.
//
// TODO: CV_FILE — drop the PDF at public/cv/richard-bown-cv.pdf (the download
// link on the contract page 404s until it is there).
export const contract = {
  email: "TODO: CONTRACT_EMAIL",
  kvk: "TODO: KVK_NUMBER",
  btw: "TODO: BTW_ID",
  availability: "TODO: AVAILABILITY",
  cvFile: "cv/richard-bown-cv.pdf"
};
