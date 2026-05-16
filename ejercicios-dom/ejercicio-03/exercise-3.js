// 1.1 Basandote en el array siguiente, crea una lista ul > li dinámicamente en el html que imprima cada uno de los paises.
const countries = ['Japón', 'Nicaragua', 'Suiza', 'Australia', 'Venezuela'];

const ulCountries = document.createElement('ul');

for (const country of countries) {
  const li = document.createElement('li');
  li.textContent = country;
  ulCountries.appendChild(li);
}
document.body.appendChild(ulCountries);

// 1.2 Elimina el elemento que tenga la clase .fn-remove-me.

const elementToRemove = document.querySelector('.fn-remove-me');
if (elementToRemove) {
  elementToRemove.remove();
}

// 1.3 Utiliza el array para crear dinamicamente una lista ul > li de elementos en el div de html con el atributo data-function="printHere".
const cars = ['Mazda 6', 'Ford fiesta', 'Audi A4', 'Toyota corola'];

const printHereDiv = document.querySelector('[data-function="printHere"]');

if (printHereDiv) {
  const ulCars = document.createElement('ul');
  
  for (const car of cars) {
    const li = document.createElement('li');
    li.textContent = car;
    ulCars.appendChild(li);
  }
  
  printHereDiv.appendChild(ulCars);
}

// 1.4 Crea dinamicamente en el html una serie de divs que contenga un elemento h4 para el titulo y otro elemento img para la imagen.
const countries = [
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=1'},
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=2'},
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=3'},
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=4'},
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=5'}
];
const galleryContainer = document.createElement('div');
galleryContainer.className = 'gallery';

for (const item of countryObjects) {
  const cardDiv = document.createElement('div');
  cardDiv.className = 'card'; 
  
  const h4 = document.createElement('h4');
  h4.textContent = item.title;
  
  const img = document.createElement('img');
  img.src = item.imgUrl;
  img.alt = item.title;
  
  cardDiv.appendChild(h4);
  cardDiv.appendChild(img);

// 1.5 Basandote en el ejercicio anterior. Crea un botón que elimine el último elemento de la serie de divs.
const deleteLastBtn = document.createElement('button');
deleteLastBtn.textContent = 'Eliminar el ÚLTIMO bloque';

deleteLastBtn.addEventListener('click', function() {
  const allCards = galleryContainer.querySelectorAll('.card');
  
  if (allCards.length > 0) {
    allCards[allCards.length - 1].remove();
  }
});

document.body.appendChild(deleteLastBtn);

// 1.6 Basandote en el ejercicio anterior. Crea un botón para cada uno de los divs que elimine ese mismo elemento del html.
const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'Eliminar este bloque';
  
  deleteBtn.addEventListener('click', function() {
    cardDiv.remove();
  });
  
  cardDiv.appendChild(deleteBtn);
  galleryContainer.appendChild(cardDiv);
}

document.body.appendChild(galleryContainer);