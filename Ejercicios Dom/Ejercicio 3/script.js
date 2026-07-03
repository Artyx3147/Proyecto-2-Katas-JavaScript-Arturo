//3.1
const countries = ['Japón', 'Nicaragua', 'Suiza', 'Australia', 'Venezuela'];

const ulCountries = document.createElement('ul');
countries.forEach(country => {
    const li = document.createElement('li');
    li.textContent = country;
    ulCountries.appendChild(li);
});
document.body.appendChild(ulCountries);


//3.2
const removeMe = document.querySelector('.fn-remove-me');
if (removeMe) {
    removeMe.remove();
}


//3.3
const cars = ['Mazda 6', 'Ford fiesta', 'Audi A4', 'Toyota corola'];
const printHereDiv = document.querySelector('[data-function="printHere"]');

if (printHereDiv) {
    const ulCars = document.createElement('ul');
    cars.forEach(car => {
        const li = document.createElement('li');
        li.textContent = car;
        ulCars.appendChild(li);
    });
    printHereDiv.appendChild(ulCars);
}


//3.4
const itemsData = [
	{title: 'Random title 1', imgUrl: 'https://picsum.photos/300/200?random=1'},
	{title: 'Random title 2', imgUrl: 'https://picsum.photos/300/200?random=2'},
	{title: 'Random title 3', imgUrl: 'https://picsum.photos/300/200?random=3'},
	{title: 'Random title 4', imgUrl: 'https://picsum.photos/300/200?random=4'},
	{title: 'Random title 5', imgUrl: 'https://picsum.photos/300/200?random=5'}
];

const container = document.createElement('div');
container.className = 'cards-container';
document.body.appendChild(container);

itemsData.forEach(item => {
    const cardDiv = document.createElement('div');
    cardDiv.className = 'country-card';

    const h4 = document.createElement('h4');
    h4.textContent = item.title;

    const img = document.createElement('img');
    img.src = item.imgUrl;
    img.alt = item.title;

    //3.6
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Eliminar este elemento';
    deleteBtn.addEventListener('click', () => {
        cardDiv.remove();
    });

    cardDiv.appendChild(h4);
    cardDiv.appendChild(img);
    cardDiv.appendChild(deleteBtn);
    
    container.appendChild(cardDiv);
});

//3.5
const deleteLastBtn = document.createElement('button');
deleteLastBtn.textContent = 'Eliminar ÚLTIMO elemento';
deleteLastBtn.style.display = 'block';
deleteLastBtn.style.marginTop = '20px';

deleteLastBtn.addEventListener('click', () => {
    const allCards = container.querySelectorAll('.country-card');
    if (allCards.length > 0) {
        allCards[allCards.length - 1].remove();
    }
});

document.body.appendChild(deleteLastBtn);