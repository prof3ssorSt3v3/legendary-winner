import movies from './fantasy.js';

// import {comedyMovies} from './comedy.js';

function init() {
  //first function version 1
  //function declaration
}
init(); //and call (later by event listener)

(function main() {
  //first function version 2
  //IIFE
  buildCards(movies);
})(); //if in module event listener not needed

function buildCards(_movies) {
  // _movies is a local variable only to be used inside this function
  const section = document.querySelector('.movies');
  section.innerHTML = ''; //removed old cards, if they exist

  const html = _movies.map(function (movie) {
    let img = movie.imageUrl;
    img = img.replace('{title}', movie.title);

    return `<div class="card" data-uuid="${movie.uuid}">
      <h3 class="card__title">${movie.title}</h3>
      <p class="card__image"><img src="${img}" alt="${movie.title}" /></p>
      <p class="card__director">${movie.director}</p>
      <p class="card__year"><time datetime="${movie.year}">${movie.year}</time></p>
    </div>`;
  });
  console.log(html); //array of HTML strings
  const allHTML = html.join(''); //turn the array into ONE string
  section.innerHTML = allHTML;
}
/*
  <div class="card" data-id="123">
    <h3 class="card__title">Title</h3>
    <p class="card__image"><img src="https://picsum.photos/id/110/300/200" alt="title" /></p>
    <p class="card__director">Mr. Man</p>
    <p class="card__year"><time datetime="2000">2000</time></p>
  </div>
{
    uuid: '2p8m2n9p-5o4m-5l3m-6n2p-2l3m4n5o6p7q',
    title: 'Legend',
    year: 1985,
    director: 'Ridley Scott',
    imageUrl: 'https://picsum.photos/seed/{title}/300/200',
  },
*/
