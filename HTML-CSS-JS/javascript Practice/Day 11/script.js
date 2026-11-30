console.dir(document);

const photos = [
  {
    imageUrl:
      '"https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?w=400"',
  },
  {
    imageUrl:
      "https://images.unsplash.com/photo-1630839437035-dac17da580d0?w=400",
  },
  {
    imageUrl:
      "https://images.unsplash.com/photo-1610296669228-602fa827fc1f?w=400",
  },
];

// Step 1: select the element
// Step 2: then only modify

// const heading1 = document.querySelector("#heading1");

// // modifing text
// heading1.innerHTML = "Our Amazing Solar System";

// let idAttr = heading1.getAttribute("id");
// console.log(idAttr);

// heading1.setAttribute("class", "kuchbhi");

// let classAttr = heading1.getAttribute("src");
// console.log(classAttr);

// let imgArr = document.querySelectorAll("img");

// console.log(imgArr);

// [imgObj, imgObj, imgObj]
// imgArr.forEach((imgObj) => {
//   imgObj.setAttribute(
//     "src",
//     "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUKhEragxaH7-3jd95NkL6ZOiSuGoECK4PJd80cznuTA&s=10",
//   );
// });

// setTimeout(() => {
//   heading1.setAttribute("class", "red");
// }, 2000);

// const heading1 = document.querySelector("#heading1");

// manipulating inline css
// heading1.style.backgroundColor = "beige";
// heading1.style.color = "red";

// console.log(heading1.style);

// manipulating external css by adding classes to the element

// heading1.setAttribute("class", "red");

// setTimeout(() => {
//   heading1.setAttribute("class", "underline");
// }, 2000);

// const heading1 = document.querySelector("#heading1");

// heading1.classList.add("red");

// setInterval(() => {
//   heading1.classList.toggle("red");
// }, 500);

// setTimeout(() => {
//   heading1.classList.remove("red");
// }, 2000);

// const isRedClass = heading1.classList.contains("red");

// console.log(isRedClass);

// const body = document.querySelector("body");

// let bodyId = setInterval(() => {
//   body.classList.toggle("yellowBg");
// }, 500);

// setTimeout(() => {
//   clearInterval(bodyId);
// }, 5000);

// const heading1 = document.querySelector("#heading1");

// const h1PrevElem = heading1.previousElementSibling;

// const h1NextElem = heading1.nextElementSibling;

// const h1ParentElem = heading1.parentElement;

// console.log(h1PrevElem);
// console.log(h1NextElem);

// console.log(h1ParentElem);

// Creating and Adding Elements

// const bodyElem = document.querySelector("body");

// const newH1Elem = document.createElement("h1");
// newH1Elem.innerHTML = "Hello this is my new Element";

// bodyElem.append(newH1Elem);

const descriptionElem = document.querySelector("#description");

descriptionElem.classList.add("highlight");

const newParaElem = document.createElement("p");
newParaElem.innerHTML = "Hello I am new Para";
newParaElem.classList.add("red");
newParaElem.classList.add("yellowBg");

setTimeout(() => {
  descriptionElem.insertAdjacentElement("beforebegin", newParaElem);
}, 1000);

setTimeout(() => {
  descriptionElem.insertAdjacentElement("afterbegin", newParaElem);
}, 2000);

setTimeout(() => {
  descriptionElem.insertAdjacentElement("beforeend", newParaElem);
}, 3000);

setTimeout(() => {
  descriptionElem.insertAdjacentElement("afterend", newParaElem);
}, 4000);

const firstImg = document.querySelector("img");

const body = document.querySelector("body");

setTimeout(() => {
  body.removeChild(firstImg);
}, 5000);

// CRUD: Create, Read, Update, Delete

// creating an element
// selecting an element
// updating or manipulating element (content, attributes)
// delete (remove)

const newH3 = document.createElement("h3");
newH3.innerHTML = "Created by JS"

descriptionElem.insertAdjacentElement("beforebegin", newH3)