import { films } from "./films.mjs";

const list = document.getElementById("list");

function  addCard(film) {
    const card = document.createElement("li");
    card.className = "card";

    const poster = document.createElement("div");
    poster.className = "poster";

    const picture = document.createElement("img");
    picture.src = film.img[0];
    picture.alt = film.name;

    const top = document.createElement("div");
    top.className = "top";
    top.textContent = film.top;

    const rating = document.createElement("span");
    rating.className = "rating";
    rating.textContent = film.rating;

    const name = document.createElement("h2");
    name.className = "name";
    name.textContent = film.name;

    const genre = document.createElement("p");
    genre.className = "genre";
    genre.textContent = film.genre;

    poster.append(picture, top, rating)
    card.append(poster, name, genre);
    list.append(card);
}

for (const film of films) {
    addCard(film);
}