const mixedElements = [
  6,
  1,
  "Marvel",
  1,
  "hamburguesa",
  "10",
  "Prometeo",
  8,
  "Hola mundo",
];
function averageWord(list) {
let totalSum = 0;

  for (let i = 0; i < list.length; i++) {
    const element = list[i];

    if (typeof element === "number") {
      totalSum += element;
    } 

    else if (typeof element === "string") {
      totalSum += element.length;
    }
  }


  return totalSum;
}

console.log(averageWord(mixedElements));