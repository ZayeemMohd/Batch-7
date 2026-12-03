// console.log("hello world");

// console.log("Before the long calculation");

// // Imagine this loop takes 5 seconds
// // for (let i = 0; i < 5000000000; i++) {
// //   // Heavy calculation
// // }

// setTimeout(() => {
//     console.log("I am inside settime out")
// }, 0);

// console.log("After the long calculation");

// Imagine: Register (backend) → Send Email (otp/verify backend) → Update Database → Welcome SMS

function registerUser(verificationCallback) {
  let delay = Math.floor(Math.random() * 4);
  setTimeout(() => {
    console.log("User form sent to backend");
    verificationCallback();
  }, delay * 1000);
}

function sendVerificationEmail(updateDBCallback) {
  let delay = Math.floor(Math.random() * 4);
  setTimeout(() => {
    console.log("Verify button pressed by user...");
    updateDBCallback();
  }, delay * 1000);
}

function updateDB(welcomeSMSCallback) {
  let delay = Math.floor(Math.random() * 4);
  setTimeout(() => {
    console.log("Data saved to DB...");
    welcomeSMSCallback();
  }, delay * 1000);
}

function welcomeSMS(callback) {
  let delay = Math.floor(Math.random() * 4);
  setTimeout(() => {
    console.log("Welcome sms send...");
    callback();
  }, delay * 1000);
}

console.log("task working started...");

// registerUser(() => {
//   sendVerificationEmail(() => {
//     updateDB(() => {
//       welcomeSMS(() => {
//         console.log("all task finished");
//       });
//     });
//   });
// });

// message1 then only message2 and then only message3

// color after dealy

// console.log("before async");

// function someAsync(callback) {
//   setTimeout(() => {
//     console.log("I am async I will take some time to run");
//     callback()
//   }, 2000);
// }

// someAsync(() => {
//   console.log("after async");
// });

// let result = null;

// function calculateSum(callback) {
//   setTimeout(() => {
//     console.log("calculating sum...");
//     result = 20;

//     callback();
//   }, 2000);
// }

// function printSum() {
//   console.log("Printing sum");
//   console.log(result);
// }

// calculateSum(() => {
//   printSum();
// });

// Example 3: Food delivery simulator functions
// orderBooked -> orderPrepared -> orderDelivered ->  console.log("all steps of order completed");
