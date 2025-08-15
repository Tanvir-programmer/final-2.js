function totalFine(fare) {
  // You have to write your code here
  if (fare <= 0 || typeof fare !== "number") {
    return "Invalid";
  } else {
    const fine = fare + fare * 0.2 + 30;
    return fine;
  }
}
// console.log(totalFine(0));
