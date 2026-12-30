import { readFromJson, writeToJson } from "./file.service.js";
import { getInput } from "../app.js";
import { validateId, validateDetails } from "../utils/validator.js";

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
    console.log(error);
  }
}

async function getNextId() {
  const movies = await readFromJson();
  return Math.max(...movies.map((movie) => movie.id)) + 1;
}
