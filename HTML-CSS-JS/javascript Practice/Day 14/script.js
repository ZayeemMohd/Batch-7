// console.log("Hello world")

// function fetchEmail() {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       resolve("abcd@gmail.com");
//     }, 3000);
//   });
// }

// function fetchPhoneNumber() {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       resolve("0987432535");
//     }, 3000);
//   });
// }

// fetchEmail()
//   .then((resolveData) => {
//     console.log(resolveData);

//     return fetchPhoneNumber();
//   })
//   .then((phoneNumber) => {
//     console.log(phoneNumber);
//   })
//   .catch((rejectData) => {
//     console.log(rejectData);
//   });

// save messages to DB

// function saveMsg1(callback) {
//   let delay = Math.floor(Math.random() * 5); // 0 - 4

//   let isDBAvailable = Math.random() > 0.5;

//   setTimeout(() => {
//     if (isDBAvailable) {
//       console.log("message 1 saved successfully");
//       callback();
//     } else {
//       console.log("db down!...");
//     }
//   }, delay * 1000);
// }

// function saveMsg2(callback) {
//   let delay = Math.floor(Math.random() * 5); // 0 - 4
//   let isDBAvailable = Math.random() > 0.4;

//   setTimeout(() => {
//     if (isDBAvailable) {
//       console.log("message 2 saved successfully");
//       callback();
//     } else {
//       console.log("db down!...");
//     }
//   }, delay * 1000);
// }

// saveMsg1(() => {
//   saveMsg2(() => {
//     console.log("all messages send successfully");
//   });
// });

// function saveMsg1() {
//   return new Promise((resolve, reject) => {
//     let delay = Math.floor(Math.random() * 5); // 0 - 4
//     let isDBAvailable = Math.random() > 0.3;
//     setTimeout(() => {
//       if (isDBAvailable) {
//         resolve("Messsage 1 Successfully Saved.");
//       } else {
//         reject("Messsage 1 not Saved.");
//       }
//     }, delay * 1000);
//   });
// }

// function saveMsg2() {
//   return new Promise((resolve, reject) => {
//     let delay = Math.floor(Math.random() * 5); // 0 - 4
//     let isDBAvailable = Math.random() > 0.3;

//     setTimeout(() => {
//       if (isDBAvailable) {
//         resolve("Messsage 2 Successfully Saved.");
//       } else {
//         reject("Messsage 2 not Saved.");
//       }
//     }, delay * 1000);
//   });
// }

// function saveMsg3() {
//   return new Promise((resolve, reject) => {
//     let delay = Math.floor(Math.random() * 5); // 0 - 4
//     let isDBAvailable = Math.random() > 0.3;

//     setTimeout(() => {
//       if (isDBAvailable) {
//         resolve("Messsage 3 Successfully Saved.");
//       } else {
//         reject("Messsage 3 not Saved.");
//       }
//     }, delay * 1000);
//   });
// }

// function saveMsg4() {
//   return new Promise((resolve, reject) => {
//     let delay = Math.floor(Math.random() * 5); // 0 - 4
//     let isDBAvailable = Math.random() > 0.3;

//     setTimeout(() => {
//       if (isDBAvailable) {
//         resolve("Messsage 4 Successfully Saved.");
//       } else {
//         reject("Messsage 4 not Saved.");
//       }
//     }, delay * 1000);
//   });
// }

// async-await

// async function sendMessages() {
//   try {

//     const resolveData1 = await saveMsg1(); // .then() // async
//     console.log(resolveData1); // simple Sync

//     const resolveData2 = await saveMsg2();
//     console.log(resolveData2);

//   } catch (rejectMsg) {
//     console.log(rejectMsg)
//   }
// }

// sendMessages();

// saveMsg1()
//   .then((resolveData) => {
//     console.log(resolveData);

//     return saveMsg2();
//   })
//   .then((resolveData) => {
//     console.log(resolveData);

//     return saveMsg3();
//   })
//   .then((resolveData) => {
//     console.log(resolveData);

//     return saveMsg4();
//   })
//   .then((resolveData) => {
//     console.log(resolveData);

//     console.log("All Messages delivered successfully...");
//   })
//   .catch((rejectData) => {
//     console.log(rejectData);
//   });

// async function saveMsg1() {
//   let delay = Math.floor(Math.random() * 5); // 0 - 4
//   let isDBAvailable = Math.random() > 0.3;
//   setTimeout(() => {
//     if (isDBAvailable) {
//       return "Messsage 1 Successfully Saved.";
//     } else {
//       throw new Error("Messsage 1 not Saved.");
//     }
//   }, delay * 1000);
// }

// async function sendMessages() {
//   try {

//     let resolveMsg1 = await saveMsg1();
//     console.log(resolveMsg1);

//   } catch (rejectMsg) {
//     console.log(rejectMsg);
//   }
// }

// sendMessages();

// async function dummy() {
//   let isDBAvailable = Math.random() > 0.3;

//   if (isDBAvailable) {
//     return "Yes db available, message send..";
//   } else {
//     throw "db not available";
//   }
// }

// async function callDummy() {
//   try {
//     const resolveData = await dummy();
//     console.log(resolveData);
//   } catch (rejectData) {
//     console.log(rejectData);
//   }
// }

// callDummy();

// dummy()
//   .then((resolveMsg) => {
//     console.log(resolveMsg);
//   })
//   .catch((rejectMsg) => {
//     console.log(rejectMsg);
//   });

// function saveMsg1() {
//   return new Promise((resolve, reject) => {
//     let delay = Math.floor(Math.random() * 5); // 0 - 4
//     let isDBAvailable = Math.random() > 0.3;
//     setTimeout(() => {
//       if (isDBAvailable) {
//         resolve("Messsage 1 Successfully Saved.");
//       } else {
//         reject("Messsage 1 not Saved.");
//       }
//     }, delay * 1000);
//   });
// }

// fetch()
// Question) Where are you?
// Answer) I am at home

// Q. How are you
// A. I am fine

// {
//      "question": "where are you",
//      "answer": "I am at home"
// }

// let obj = {
//     question: "how are you",
//     answer: "I am fine"
// }

// let sampleJSON = `{
// "id": 1,
// "todo": "Do something nice for someone you care about",
// "completed": false,
// "userId": 152
// }`;

// console.log(first)

// let finalObj = JSON.parse(sampleJSON);

// console.log(finalObj);

let studentObj = {
  name: "Mohd",
  age: 25,
  marks: [22, 33, 44],
};

console.log(studentObj);

const finalJSON = JSON.stringify(studentObj);

console.log(finalJSON);
