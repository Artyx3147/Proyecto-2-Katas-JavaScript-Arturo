//2.1
const div = document.createElement('div')
document.body.appendChild(div)

//2.2
const divConP = document.createElement('div');
const pInterna = document.createElement('p');
pInterna.textContent = 'Texto dentro del div';

divConP.appendChild(pInterna);
document.body.appendChild(divConP);

//2.3
const divConSeisP = document.createElement('div');

for (let i = 0; i < 6; i++) {
    const pBucle = document.createElement('p');
    pBucle.textContent = "Párrafo";
    divConSeisP.appendChild(pBucle);
}
document.body.appendChild(divConSeisP);

//2.4
const p = document.createElement('p');
p.textContent = "Soy dinámico!";
document.body.appendChild(p);

//2.5
const h2Insertar = document.querySelector('h2.fn-insert-here');
if (h2Insertar) {
    h2Insertar.textContent = 'Wubba Lubba dub dub';
}

//2.6
const apps = ['Facebook', 'Netflix', 'Instagram', 'Snapchat', 'Twitter'];

const listaUl = document.createElement('ul');

apps.forEach(app => {
    const elementoLi = document.createElement('li');
    elementoLi.textContent = app;
    listaUl.appendChild(elementoLi);
});
document.body.appendChild(listaUl);

//2.7
const elementosBorrar = document.querySelectorAll('.fn-remove-me');
elementosBorrar.forEach(elemento => {
    elemento.remove();
});

//2.8
const todosLosDivs = document.querySelectorAll('div');

const segundoDiv = todosLosDivs[1]; 

const pEnMedio = document.createElement('p');
pEnMedio.textContent = 'Voy en medio!';

segundoDiv.parentNode.insertBefore(pEnMedio, segundoDiv);

//2.9
const divsInsertarAqui = document.querySelectorAll('div.fn-insert-here');

divsInsertarAqui.forEach(div => {
    const pDentro = document.createElement('p');
    pDentro.textContent = 'Voy dentro!';
    div.appendChild(pDentro);
});