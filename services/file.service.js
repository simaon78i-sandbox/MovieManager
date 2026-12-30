import fs from "fs";

export function readFromJson() {
  return new Promise((resolve, reject) =>
    fs.readFile("data/movies.json", (err, data) =>
      err ? reject(err) : resolve(JSON.parse(data)),
    ),
  );
}

export async function writeToJson(movie) {
  let movies = await readFromJson();
  movies.splice(movies.length, 0, movie);
  fs.writeFile("data/movies.json", JSON.stringify(movies), () => null);
}

export async function updateJson(movies) {
  fs.writeFile("data/movies.json", JSON.stringify(movies), () => null);
}
