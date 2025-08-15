function resultReport(marks) {
  // You have to write your code here
  if (!Array.isArray(marks)) {
    return "Invalid";
  }

  let total = 0;
  let passCount = 0;
  let failCount = 0;

  for (let mark of marks) {
    total += mark;
    if (mark >= 40) {
      passCount++;
    } else {
      failCount++;
    }
  }
  let finalScore;
  if (marks.length === 0) {
    finalScore = 0;
  } else {
    finalScore = Math.round(total / marks.length);
  }
  return {
    finalScore: finalScore,
    pass: passCount,
    fail: failCount,
  };
}
// // Test cases
// console.log(resultReport([]));
// // { finalScore: 0, pass: 0, fail: 0 }

// console.log(resultReport([98, 87, 67, 91, 92, 33, 87]));
// // { finalScore: 79, pass: 6, fail: 1 }

// console.log(resultReport([99, 87, 67, 12, 87]));
// // { finalScore: 70, pass: 4, fail: 1 }

// console.log(resultReport([99]));
// // { finalScore: 99, pass: 1, fail: 0 }

// console.log(resultReport(100));
// // Invalid
