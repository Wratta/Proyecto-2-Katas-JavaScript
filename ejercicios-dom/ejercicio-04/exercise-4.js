// 1.1 Añade un botón a tu html con el id btnToClick y en tu javascript añade el evento click que ejecute un console log con la información del evento del click
const button = document.querySelector('#btnToClick');

button.addEventListener('click', function(event) {
  console.log('Información completa del evento click:', event);
  console.log('¿Dónde se hizo clic?:', event.target);
});
// 1.2 Añade un evento 'focus' que ejecute un console.log con el valor del input.
const focusInput = document.querySelector('.focus');

focusInput.addEventListener('focus', function(event) {
  console.log('Valor del input al ganar el foco:', event.target.value);
});
// 1.3 Añade un evento 'input' que ejecute un console.log con el valor del input.
const valueInput = document.querySelector('.value');

valueInput.addEventListener('input', function(event) {
  console.log('Texto actual en tiempo real:', event.target.value);
});