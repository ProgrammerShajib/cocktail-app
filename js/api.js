import { API_BASE, INITIAL_DRINK_LIMIT } from "./config.js";

export async function searchDrinks(query) {
  const response = await fetch(`${API_BASE}/search.php?s=${encodeURIComponent(query)}`);
  const data = await response.json();
  return Array.isArray(data.drinks) ? data.drinks : [];
}

async function getDrinksByLetter(letter) {
  try {
    const response = await fetch(`${API_BASE}/search.php?f=${letter}`);
    const data = await response.json();
    return Array.isArray(data.drinks) ? data.drinks : [];
  } catch (error) {
    return [];    
  }
}

export async function getDefaultDrinks() {
  const letters = "abcdefghijklmnopqrstuvwxyz".split("");
  const results = await Promise.all(letters.map(getDrinksByLetter));
  return results.flat().slice(0, INITIAL_DRINK_LIMIT);
}
