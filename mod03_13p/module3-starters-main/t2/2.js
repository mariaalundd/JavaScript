const target = document.getElementById("target");

// Create first list item
const first = document.createElement("li");
first.textContent = "First item";
target.appendChild(first);

// Create second list item
const second = document.createElement("li");
second.textContent = "Second item";
second.classList.add("my-item");
target.appendChild(second);

// Create third list item
const third = document.createElement("li");
third.textContent = "Third item";
target.appendChild(third);