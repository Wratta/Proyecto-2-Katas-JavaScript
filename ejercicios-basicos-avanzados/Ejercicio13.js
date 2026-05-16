const names = [
  'Peter',
  'Steve',
  'Tony',
  'Natasha',
  'Clint',
  'Logan',
  'Xavier',
  'Bruce',
  'Peggy',
  'Jessica',
  'Marc'
];
function nameFinder(nameList, nameToFind) {
  for (let i = 0; i < nameList.length; i++) {
    if (nameList[i] === nameToFind) {
      return { encontrado: true, posicion: i };
    }
  }

  return { encontrado: false };
}

// Ejemplos:
console.log(nameFinder(names, 'Tony'));  
console.log(nameFinder(names, 'Wanda'));