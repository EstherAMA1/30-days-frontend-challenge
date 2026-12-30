const heading = document.querySelector("h1");
const paragraph = document.querySelector("p");
const button = document.querySelector("button");
const list = document.querySelector("ul");
const image = document.querySelector("img");

heading.textContent = "Beads, Art & a Little Magic";
heading.style.color = "teal";
heading.classList.add("highlight");
heading.classList.toggle("highlight");
heading.classList.remove("highlight");

image.src = "../DAY-19/images/oyin.jpg";

const item = document.createElement("li");
item.textContent = "Search";
list.append(item);

heading.textContent = "A Closer Look!";
document.body.style.backgroundColor = "#E8C9CC";