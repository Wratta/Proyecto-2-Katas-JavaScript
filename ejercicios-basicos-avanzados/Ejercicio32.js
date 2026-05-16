const xMen = [
  { name: 'Wolverine', year: 1974 },
  { name: 'Cyclops', year: 1963 },
  { name: 'Storm', year: 1975 },
  { name: 'Phoenix', year: 1963 },
  { name: 'Beast', year: 1963 },
  { name: 'Gambit', year: 1990 },
  { name: 'Nightcrawler', year: 1975 },
  { name: 'Magneto', year: 1963 },
  { name: 'Professor X', year: 1963 },
  { name: 'Mystique', year: 1978 }
];

function findOldestXMen(list) {
  let oldestMember = list[0];

  for (let i = 1; i < list.length; i++) {
    if (list[i].year < oldestMember.year) {
      oldestMember = list[i];
    }
  }

  return oldestMember;
}

console.log("El miembro más antiguo es:", findOldestXMen(xMen));