import readLine from "readline";
import {
  getAllMovies,
  getMovieById,
  createNewMovie,
  deleteMovie,
  updateRate,
  searchByTitle,
  sortByGenre,
  showStatistics,
} from "./services/movie.service.js";

const rl = readLine.createInterface({
  input: process.stdin,
  output: process.stdout,
});

export function getInput(quary) {
  return new Promise((resolve) => rl.question(quary, resolve));
}

async function menuHandler() {
  const display = `==============================
    Movie Collection Manager
==============================
1. Show all movies
2. Show by id
3 Create new movie
4. Delete movie
5. Update rate
6 Search by name
7. Sort by genre
8. Show statistics
9. Exit
`;
  let userChoice = "";
  while (userChoice != "9") {
    userChoice = await getInput(display);
    switch (userChoice) {
      case "1":
        await getAllMovies();
        break;
      case "2":
        await getMovieById();
        break;
      case "3":
        await createNewMovie();
        break;
      case "4":
        await deleteMovie();
        break;
      case "5":
        await updateRate();
        break;
      case "6":
        await searchByTitle();
        break;
      case "7":
        await sortByGenre();
        break;
      case "8":
        await showStatistics();
        break;
      case "9":
        break;
      default:
        console.log("Error! please choose an option (1-9)");
        break;
    }
  }
  rl.close();
}

menuHandler();
