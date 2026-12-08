 
import { searchDrinks, getDefaultDrinks } from "./api.js";
import { addToGroup } from "./group.js";
import {
  drinksContainer,
  showMessage,
  getDrinkById,
  renderDrinks,
  renderGroup,
  showDetails,
} from "./ui.js";

const searchInput = document.getElementById("search-input");
const searchBtn   = document.getElementById("search-btn");

async function handleSearch() {
  const query = searchInput.value.trim();
  showMessage("Loading...");
  try {
    const drinks = query === "" ? await getDefaultDrinks() : await searchDrinks(query);
    renderDrinks(drinks);
  } catch (error) {
    showMessage("Something went wrong. Please try again.");
    console.error(error);
  }
}

searchBtn.addEventListener("click", handleSearch);
searchInput.addEventListener("keydown", function (e) {
  if (e.key === "Enter") handleSearch();
});

drinksContainer.addEventListener("click", function (e) {
  const id = e.target.dataset.id;
  if (!id) return;

  const drink = getDrinkById(id);

  if (e.target.classList.contains("add-btn")) {
    if (addToGroup(drink)) {
      renderGroup();
      e.target.innerText = "Already selected";
      e.target.disabled = true;
      e.target.classList.replace("btn-warning", "btn-secondary");
    }
  }
  if (e.target.classList.contains("details-btn")) {
    showDetails(drink);
  }
});

async function init() {
  showMessage("Loading...");
  try {
    renderDrinks(await getDefaultDrinks());
  } catch (error) {
    showMessage("Could not load drinks.");
    console.error(error);
  }
}
init();
