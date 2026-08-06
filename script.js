const form = document.getElementById("generator-form");
const titleOutput = document.getElementById("title-output");
const keywordOutput = document.getElementById("keyword-output");
const descriptionOutput = document.getElementById("description-output");
const copyButtons = document.querySelectorAll("[data-copy-target]");

function toTitleCase(text) {
  return text
    .split(" ")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
}

function buildTitle(productName, category, style) {
  const phrases = [
    toTitleCase(productName),
    `${category} for Etsy`,
    style ? toTitleCase(style) : "Gift Idea",
    "Seller Favorite"
  ];

  return phrases.join(", ");
}

function buildKeywords(productName, category, style) {
  const baseTerms = [
    productName.toLowerCase(),
    category.toLowerCase(),
    "etsy listing",
    "small business",
    "handmade gift",
    "shop update"
  ];

  if (style) {
    baseTerms.unshift(style.toLowerCase());
  }

  return baseTerms.join(", ");
}

function buildDescription(productName, category, style) {
  const audience = style ? ` for ${style}` : "";

  return `Make your shop stand out with this ${productName} in the ${category} category. Crafted${audience}, this item is designed to help Etsy shoppers quickly understand the value, style, and gifting potential of your product. Use this polished description as a starting point, then add your own materials, sizing, and shipping details before publishing.`;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const productName = document.getElementById("product-name").value.trim();
  const category = document.getElementById("product-category").value.trim();
  const style = document.getElementById("product-style").value.trim();

  if (!productName) {
    titleOutput.textContent = "Please enter a product name to generate a title.";
    keywordOutput.textContent = "Add a product name to see keyword ideas.";
    descriptionOutput.textContent = "Add a product name to create a description.";
    return;
  }

  titleOutput.textContent = buildTitle(productName, category, style);
  keywordOutput.textContent = buildKeywords(productName, category, style);
  descriptionOutput.textContent = buildDescription(productName, category, style);
});

copyButtons.forEach((button) => {
  button.addEventListener("click", async () => {
    const targetId = button.getAttribute("data-copy-target");
    const target = document.getElementById(targetId);

    if (!target || !target.textContent.trim()) {
      return;
    }

    const originalLabel = button.textContent;

    try {
      await navigator.clipboard.writeText(target.textContent.trim());
      button.textContent = "Copied";
    } catch (error) {
      button.textContent = "Copy failed";
    }

    window.setTimeout(() => {
      button.textContent = originalLabel;
    }, 1200);
  });
});
