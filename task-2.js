function onlyCharacter(str) {
  // You have to write your code here
  if (typeof str !== "string") {
    return "Invalid";
  } else {
    let noSpaces = str.split(" ").join("");
    noSpaces = noSpaces.toUpperCase();
    return noSpaces;
  }
}
// console.log(onlyCharacter(true));
