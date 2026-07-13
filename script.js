const movieName = document.getElementById("movieName");
const searchBtn = document.getElementById("searchBtn");

const status = document.getElementById("status");

const poster = document.getElementById("poster");
const title = document.getElementById("title");
const year = document.getElementById("year");
const runtime = document.getElementById("runtime");
const language = document.getElementById("language");
const genre = document.getElementById("genre");
const rating = document.getElementById("rating");
const plot = document.getElementById("plot");

const apiKey = "90a8aea6";

async function searchMovie() {
  const movie = movieName.value.trim();
  if (movie === "") {
    alert("Please enter a movie name.");
    return;
  }
  status.textContent = "Loading...";
  const url = `https://www.omdbapi.com/?apikey=${apiKey}&t=${movie}`;
  try {
    const response = await fetch(url);
    const data = await response.json();
    if (data.Response === "False") {
      throw new Error(data.Error);
    }
    poster.src = data.Poster;
    title.textContent = data.Title;
    year.textContent = data.Year;
    runtime.textContent = data.Runtime;
    language.textContent = data.Language;
    genre.textContent = data.Genre;
    rating.textContent = `⭐ ${data.imdbRating}`;
    plot.textContent = data.Plot;
    status.textContent = "";
    
  } catch (error) {}
}

searchBtn.addEventListener("click", searchMovie);
