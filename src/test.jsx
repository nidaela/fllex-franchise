console.log("Test file loaded");

const testDiv = document.createElement("div");
testDiv.innerHTML = "<h1>Test React Loading</h1><p>If you see this, JavaScript is working</p>";
testDiv.style.cssText = "text-align: center; padding: 20px; background: #f0f0f0;";

document.addEventListener("DOMContentLoaded", () => {
  console.log("DOM loaded");
  const root = document.getElementById("root");
  if (root) {
    root.appendChild(testDiv);
    console.log("Test content added to root");
  } else {
    console.error("Root element not found");
  }
});
