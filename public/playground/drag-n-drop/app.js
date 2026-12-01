const item = document.querySelector(".item");
const placeholders = document.querySelectorAll(".placeholder");

item.addEventListener("dragstart", dragstart);
item.addEventListener("dragend", dragend);

for (const placeholder of placeholders) {
  placeholder.addEventListener("dragover", dragover);
  placeholder.addEventListener("dragenter", dragenter);
  placeholder.addEventListener("dragleave", dragleave);
  placeholder.addEventListener("drop", dragdrop);
}

function dragstart(e) {
  e.target.classList.add("hold");
  setTimeout(() => e.target.classList.add("hide"), 0);
}

function dragend(e) {
  e.target.className = "item";
}

function dragover(event) {
  event.preventDefault();
}

function dragenter(e) {
  e.currentTarget.classList.add("hovered");
}

function dragleave(e) {
  e.currentTarget.classList.remove("hovered");
}

function dragdrop(e) {
  e.currentTarget.classList.remove("hovered");
  e.currentTarget.append(item);
}
