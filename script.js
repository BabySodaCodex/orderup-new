const tags = ["Breakfast", "Made from Scratch", "Daily Specials"];
const prices = ["$5.00", "$5.00", "$5.00", "$5.00"];

const tagText = document.querySelector("#tags");
tagText.textContent = "";
for (let i = 0; i < tags.length; i++) {
  tagText.textContent = tagText.textContent + tags[i] + " · ";
}
