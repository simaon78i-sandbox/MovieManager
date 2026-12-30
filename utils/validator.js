export function validateDetails(details) {
  validateId(details.id);
  validateTitle(details.title);
  validateGenre(details.genre);
  validateYear(details.year);
  validtaeRating(details.rating);
}

export function validateId(id) {
  if (id < 0) {
    throw new Error("id must be an integer greater then 0.");
  }
}

export function validateTitle(title) {
  if (!title) {
    throw new Error("movie title cannot be empty.");
  }
}

export function validateGenre(genre) {
  if (!genre) {
    throw new Error("movie genre cannot be empty.");
  }
}

export function validateYear(year) {
  if (!year > 0) {
    throw new Error("year in wrong format!");
  }
  if (Date.now() < year) {
    throw new Error("year cannot be in the future.");
  }
}

export function validtaeRating(rating) {
  if (!rating > 0 || rating > 10) {
    throw new Error("rating must be number between(1-10)");
  }
}
