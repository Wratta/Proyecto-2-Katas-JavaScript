const duplicates = [
  'sushi',
  'pizza',
  'burger',
  'potatoe',
  'pasta',
  'ice-cream',
  'pizza',
  'chicken',
  'onion rings',
  'pasta',
  'soda'
];
function removeDuplicates(list) {
  const uniqueList = []; 

  for (let i = 0; i < list.length; i++) {
    const item = list[i];

    if (!uniqueList.includes(item)) {
      uniqueList.push(item);
    }
  }

  return uniqueList;
}
const cleanList = removeDuplicates(duplicates);
console.table(cleanList);