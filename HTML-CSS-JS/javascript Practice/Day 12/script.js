// const likeBtn = document.querySelector("#like-btn");
// const likeSpan = document.querySelector("#like-count-span");

// console.log(likeBtn);
// likeBtn.addEventListener("click", ()=>{
//     console.log("Button is clicked")
// })

// toggle logic

// let toogleState = false;

// let likeCounter = 0;

// likeBtn.addEventListener("click", () => {
//   if (toogleState == false) {

//     toogleState = !toogleState;
//     likeBtn.style.backgroundColor = "red";

//   } else {

//     toogleState = !toogleState;
//     likeBtn.style.backgroundColor = "white";

//   }

//   likeCounter++;

//   likeSpan.innerHTML = likeCounter;
//   console.log("Like Count Increased...", likeCounter);
// });

// likeBtn.onclick = () =>{
//     console.log("like button is clicked")
// }

// likeBtn.onclick = () => {
//     console.log("some other work as well")
// }

// const h1 = document.querySelector("h1");
// const h2 = document.querySelector("h2");
// const button = document.querySelector("button");
// const span = document.querySelector("span");

// const changeColor = function() {
//   console.log(this);
//   this.style.backgroundColor = "blue";
// };

// h1.addEventListener("click", changeColor);

// h2.addEventListener("click", changeColor);

// button.addEventListener("click", changeColor);

// span.addEventListener("click", changeColor);

// const inputBox = document.querySelector("input");
// const box = document.querySelector("#box");

// box.style.right = "0px";
// box.style.top = "0px";
// box.style.bottom = "0px";
// box.style.left = "0px";

// window.addEventListener("keydown", (event) => {
//   if (event.code == "ArrowUp") {
//     box.style.top = parseInt(box.style.top) + parseInt("-10px") + "px";
//     console.log(box.style.top);
//   } else if (event.code == "ArrowDown") {
//     box.style.bottom = parseInt(box.style.bottom) + parseInt("10px") + "px";
//     console.log(box.style.bottom);
//   } else if (event.code == "ArrowLeft") {
//     box.style.right = parseInt(box.style.right) + parseInt("-10px") + "px";
//     console.log(box.style.right);
//   } else if (event.code == "ArrowRight") {
//     box.style.left = parseInt(box.style.left) + parseInt("10px") + "px";
//     console.log(box.style.left);
//   }
// });

// let form = document.querySelector("form");

// form.addEventListener("submit", (event) => {
//   event.preventDefault();

//   const inputValue = document.querySelector("#emailInput").value
//   const passwordValue = document.querySelector("#passwordInput").value

//   const userDataObj = {
//     username: inputValue,
//     password: passwordValue
//   }

//   // fetch('localhost:8080', {})

//   console.log(userDataObj)
// });

const inputBox = document.querySelector("input");
const h2 = document.querySelector("h2");

inputBox.addEventListener("input", (event) => {
  h2.innerText = event.target.value;
});
