const API_URL = "./films.json";

const list = document.getElementById("list");
const status = document.getElementById("status");
const more = document.querySelector("button");

let allFilms = [];
let renderedCount = 0;

function  addCard(film) {
    const card = document.createElement("li");
    card.className = "card";

    const poster = document.createElement("div");
    poster.className = "poster";

    if(film.img && film.img.length > 0) {
        const picture = document.createElement("img");
        picture.src = film.img[0];
        picture.alt = film.name;
        poster.append(picture);
    } else {
        const placeholder = document.createElement("div");
        placeholder.className = "placeholder";
        placeholder.textContent = "No picture";
        poster.append(placeholder);
    }
    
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

    poster.append(top, rating)
    card.append(poster, name, genre);
    list.append(card);
}

function renderNextBatch(count) {
    const nextFilms = allFilms.slice(renderedCount, renderedCount + count);
    for (const film of nextFilms) {
        addCard(film);
    }
    renderedCount += nextFilms.length;

    if (renderedCount >= allFilms.length) {
        const end = document.createElement("p");
        end.id = "end";
        end.textContent = "That is all of them.";
        more.replaceWith(end);
  }
}

async function loadPage() {
    more.disabled = true;
    status.textContent = "Loading...";
    status.className = "";
    status.hidden = false;

    try {
        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error(`status ${response.status}`);
        }

        const body = await response.json();
        allFilms = Array.isArray(body.data) ? body.data : [];

        status.hidden = true;
        renderNextBatch(6);
        more.disabled = false;
    } catch (error) {
        status.textContent = `Could not load the films: ${error.message}`;
        status.className = "error";
    }
}

more.addEventListener("click", () => {
    renderNextBatch(6);
});

loadPage();