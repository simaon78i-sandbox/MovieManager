import { readFromJson, writeToJson, updateJson } from "./file.service.js";
import { getInput } from "../app.js";
import {
  validateId,
  validateDetails,
  validtaeRating,
  validateTitle,
  validateGenre,
} from "../utils/validator.js";
import { log } from "console";

export async function getAllMovies() {
  try {
    const movies = await readFromJson();
    console.log(movies);
  } catch (err) {
    console.log("movies list incorrect!");
  }
}

export async function getMovieById() {
  try {
    const id = await getInput("please enter movie is: ");
    validateId(id);
    const movies = await readFromJson();
    for (const movie of movies) {
      if (movie.id == id) {
        console.log(movie);
        return;
      }
    }
    console.log("movie not exsits.");
  } catch (err) {
    console.log(err.message);
  }
}

export async function createNewMovie() {
  const details = {
    id: await getNextId(),
    title: await getInput("please enter movie title: "),
    genre: await getInput("please enter movie genre: "),
    year: await getInput("please enter movie year: "),
    rating: await getInput("please enter movie rating: "),
  };
  try {
    validateDetails(details);
    writeToJson(details);
  } catch (error) {
    console.log(error.message);
  }
}

export async function deleteMovie() {
  const id = await getInput("please enter your movie id: ");
  try {
    validateId(id);
    let movies = await readFromJson();
    let newMovies = movies.slice(0, movies.length);
    for (let i = 0; i < movies.length; i++) {
      if (movies[i].id == id) {
        movies.splice(i);
      }
    }
    updateJson(movies);
  } catch (error) {
    console.log(error.message);
  }
}

export async function updateRate() {
  const id = await getInput("please enter movie id: ");
  const newRate = await getInput("please enter new rate: ");
  try {
    validateId(id);
    validtaeRating(newRate);
    const movies = await readFromJson();
    for (const movie of movies) {
      if (movie.id == id) {
        movie.rating = Number(newRate);
      }
    }
    updateJson(movies);
  } catch (error) {
    console.log(error.message);
  }
}

export async function searchByTitle() {
  const title = await getInput("please enter you movie title: ");
  const res = [];
  try {
    validateTitle(title);
    const movies = await readFromJson();
    for (const movie of movies) {
      if (movie.title.toLowerCase().includes(title.toLowerCase())) {
        res.push(movie);
      }
    }
    if (!res) {
      console.log("movie title did not found.");
    } else {
      console.log(res);
    }
  } catch (error) {
    console.log(error.message);
  }
}

export async function sortByGenre() {
  const genre = await getInput("please enter your movie genre: ");
  const res = [];
  try {
    validateGenre(genre);
    const movies = await readFromJson();
    for (const movie of movies) {
      if (movie.genre == genre) {
        res.push(movie);
      }
    }
    if (!res) {
      console.log("genre not found. ");
    } else {
      console.log(res);
    }
  } catch (error) {
    console.log(error.message);
  }
}

export async function showStatistics() {
  const movies = await readFromJson();
  console.log(`
    amount: ${movies.length}
    average:${movies.reduce((sum, cur) => (sum += cur.rating), 0) / movies.length}
    max rating:${Math.max(...movies.map((movie) => movie.rating))}
    `);
}
async function getNextId() {
  const movies = await readFromJson();
  return Math.max(...movies.map((movie) => movie.id)) + 1;
}
