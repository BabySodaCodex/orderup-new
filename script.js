const tags = ["Breakfast", "Made from Scratch", "Daily Specials"];
const prices = [5, 5, 5, 5];

const tagText = document.querySelector("#tags");
tagText.textContent = "";
for (let i = 0; i < tags.length; i++) {
  tagText.textContent = tagText.textContent + tags[i] + " · ";
}

let total = 0;
for (let i = 0; i < prices.length; i++) {
  total = total + prices[i];
}
document.querySelector("#total").textContent = "$" + total;