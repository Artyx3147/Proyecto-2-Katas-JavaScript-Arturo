//4.1
const boton = document.getElementById('btnToClick');
boton.addEventListener('click', (event) => {
    console.log('Información del evento click:', event);
});

//4.2
const inputFocus = document.querySelector('.focus');
inputFocus.addEventListener('focus', (event) => {
    console.log('Valor del input al hacer focus:', event.target.value);
});

//4.3
const inputValue = document.querySelector('.value');
inputValue.addEventListener('input', (event) => {
    console.log('Valor actual del input en tiempo real:', event.target.value);
});