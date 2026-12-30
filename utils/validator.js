export function validateDetails(details) {
  validateId(details.id);
  validateTitle(details.title);
  validateGenre(details.genre);
  validateYear(details.year);
  validtaeRating(details.rating);
}

export function validateId(id) {
  if (id < 0) {
    throw new Error("Error:id must be an integer greater then 0.");
  }
  return id;
}

export function validateTitle(title) {
  if (!title) {
    throw new Error("Error:movie title cannot be empty.");
  }
}

export function validateGenre(genre) {
  if (!genre) {
    throw new Error("Error:movie genre cannot be empty.");
  }
}

export function validateYear(year) {
  if (year <= 1900) {
    throw new Error("Error:year in wrong format!");
  }
  if (Date.now() < Date.UTC(year)) {
    throw new Error("Error:year cannot be in the future.");
  }
}

export function validtaeRating(rating) {
  if (rating < 0 || rating > 10) {
    throw new Error("Error:rating must be number between(0-10)");
  }
}
