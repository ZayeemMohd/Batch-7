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

// function registerUser(verificationCallback) {
//   let delay = Math.floor(Math.random() * 4);
//   setTimeout(() => {
//     console.log("User form sent to backend");
//     verificationCallback();
//   }, delay * 1000);
// }

// function sendVerificationEmail(updateDBCallback) {
//   let delay = Math.floor(Math.random() * 4);
//   setTimeout(() => {
//     console.log("Verify button pressed by user...");
//     updateDBCallback();
//   }, delay * 1000);
// }

// function updateDB(welcomeSMSCallback) {
//   let delay = Math.floor(Math.random() * 4);
//   setTimeout(() => {
//     console.log("Data saved to DB...");
//     welcomeSMSCallback();
//   }, delay * 1000);
// }

// function welcomeSMS(callback) {
//   let delay = Math.floor(Math.random() * 4);
//   setTimeout(() => {
//     console.log("Welcome sms send...");
//     callback();
//   }, delay * 1000);
// }

// console.log("task working started...");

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

// function orderBooked(callback) {
//   let delay = Math.floor(Math.random() * 4); // 0 - 3

//   setTimeout(() => {
//     console.log("Order booked successfully:: ", delay);
//     callback();
//   }, delay * 1000);
// }

// function orderPrepared(callback) {
//   let delay = Math.floor(Math.random() * 5); // 0 - 4
//   setTimeout(() => {
//     console.log("Order prepared successfully:: ", delay);
//     callback();
//   }, delay * 1000);
// }

// function orderDelivered(callback) {
//   let delay = Math.floor(Math.random() * 5); // 0 - 4
//   setTimeout(() => {
//     console.log("Order delivered successfully:: ", delay);
//     callback();
//   }, delay * 1000);
// }

// // orderBooked(() => {
// //   orderPrepared(() => {
// //     orderDelivered(() => {
// //       console.log("All steps are done...");
// //     });
// //   });
// // });

// // Simple save messages to db functions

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

function saveMsg1() {
  return new Promise((resolve, reject) => {
    let delay = Math.floor(Math.random() * 5); // 0 - 4
    let isDBAvailable = Math.random() > 0.3;
    setTimeout(() => {
      if (isDBAvailable) {
        resolve();
      } else {
        reject();
      }
    }, delay * 1000);
  });
}

function saveMsg2() {
  return new Promise((resolve, reject) => {
    let delay = Math.floor(Math.random() * 5); // 0 - 4
    let isDBAvailable = Math.random() > 0.4;

    setTimeout(() => {
      if (isDBAvailable) {
        resolve();
      } else {
        reject();
      }
    }, delay * 1000);
  });
}

function saveMsg3() {
  return new Promise((resolve, reject) => {
    let delay = Math.floor(Math.random() * 5); // 0 - 4
    let isDBAvailable = Math.random() > 0.4;

    setTimeout(() => {
      if (isDBAvailable) {
        resolve();
      } else {
        reject();
      }
    }, delay * 1000);
  });
}

// function saveMsg4() {
//   return new Promise((resolve, reject) => {
//     let delay = Math.floor(Math.random() * 5); // 0 - 4
//     let isDBAvailable = Math.random() > 0.4;

//     setTimeout(() => {
//       if (isDBAvailable) {
//         resolve();
//       } else {
//         reject();
//       }
//     }, delay * 1000);
//   });
// }

// saveMsg1()
//   .then(() => {
//     console.log("msg 1 saved successfully");
//     return saveMsg2();
//   })
//   .then(() => {
//     console.log("msg 2 saved successfully");
//     return saveMsg3();
//   })
//   .then(() => {
//     console.log("msg 3 saved successfully");
//     return saveMsg4();
//   })
//   .then(() => {
//     console.log("msg 4 saved successfully");
//     console.log("all messages saved successfully");
//   })
//   .catch(() => {
//     console.log("db is down");
//   });

// console.log("some work 1");

// fetch("https://dummyjson.com/todos/1")
//   .then((resolveData) => {
//     return resolveData.json();
//   })
//   .then((resolveData) => {
//     console.log(resolveData)
//   })
//   .catch((rejectData) => {
//     console.log("Promise rejected");
//   });

// console.log("some work 2");

function registerUser() {
  return new Promise((resolve, reject) => {
    let delay = Math.floor(Math.random() * 4);
    let isOK = Math.random() > 0.4;
    setTimeout(() => {
      if (isOK) {
        resolve("User form sent to backend");
      } else {
        reject("User form could not sent");
      }
    }, delay * 1000);
  });
}

function sendVerificationEmail() {
  return new Promise((resolve, reject) => {
    let delay = Math.floor(Math.random() * 4);
    let isOK = Math.random() > 0.4;
    setTimeout(() => {
      if (isOK) {
        resolve("Verify button pressed by user...");
      } else {
        reject("User does not verify");
      }
    }, delay * 1000);
  });
}

// function updateDB(welcomeSMSCallback) {
//   let delay = Math.floor(Math.random() * 4);
//   setTimeout(() => {
//     console.log("Data saved to DB...");
//     welcomeSMSCallback();
//   }, delay * 1000);
// }

// function welcomeSMS(callback) {
//   let delay = Math.floor(Math.random() * 4);
//   setTimeout(() => {
//     console.log("Welcome sms send...");
//     callback();
//   }, delay * 1000);
// }

registerUser()
  .then((resolveMsg) => {
    console.log(resolveMsg);
    return sendVerificationEmail();
  })
  .then((resolveMsg) => {
    console.log(resolveMsg);
  })
  .catch((rejectMsg) => {
    console.log(rejectMsg);
  });
