// 2.1 Inserta dinamicamente en un html un div vacio con javascript.
const emptyDiv = document.createElement('div');
document.body.appendChild(emptyDiv);
// 2.2 Inserta dinamicamente en un html un div que contenga una p con javascript.
const divWithP = document.createElement('div');
const innerP = document.createElement('p');
innerP.textContent = 'Texto dentro del div';

divWithP.appendChild(innerP);
document.body.appendChild(divWithP);

// 2.3 Inserta dinamicamente en un html un div que contenga 6 p utilizando un loop con javascript.
const loopDiv = document.createElement('div');
for (let i = 0; i < 6; i++) {
  const p = document.createElement('p');
  p.textContent = `Párrafo número ${i + 1} del bucle`;
  loopDiv.appendChild(p);
}
document.body.appendChild(loopDiv);

// 2.4 Inserta dinamicamente con javascript en un html una p con el texto 'Soy dinámico!'.
const dynamicP = document.createElement('p');
dynamicP.textContent = 'Soy dinámico!';
document.body.appendChild(dynamicP);

// 2.5 Inserta en el h2 con la clase .fn-insert-here el texto 'Wubba Lubba dub dub'.
const h2ToInsert = document.querySelector('h2.fn-insert-here');
if (h2ToInsert) {
  h2ToInsert.textContent = 'Wubba Lubba dub dub';
}

// 2.6 Basandote en el siguiente array crea una lista ul > li con los textos del array.
const apps = ['Facebook', 'Netflix', 'Instagram', 'Snapchat', 'Twitter'];
const ulList = document.createElement('ul');

for (const app of apps) {
  const li = document.createElement('li');
  li.textContent = app;
  ulList.appendChild(li);
}
document.body.appendChild(ulList);

// 2.7 Elimina todos los nodos que tengan la clase .fn-remove-me
const elementsToRemove = document.querySelectorAll('.fn-remove-me');
for (const element of elementsToRemove) {
  element.remove(); 
}

// 2.8 Inserta una p con el texto 'Voy en medio!' entre los dos div. Recuerda que no solo puedes insertar elementos con .appendChild.
const allDivs = document.querySelectorAll('div');
if (allDivs.length >= 2) {
  const middleP = document.createElement('p');
  middleP.textContent = 'Voy en medio!';
  
  allDivs[1].before(middleP);
}

// 2.9 Inserta p con el texto 'Voy dentro!', dentro de todos los div con la clase .fn-insert-here
const targetDivs = document.querySelectorAll('div.fn-insert-here');

for (const div of targetDivs) {
  const insideP = document.createElement('p');
  insideP.textContent = 'Voy dentro!';
  div.appendChild(insideP);
}