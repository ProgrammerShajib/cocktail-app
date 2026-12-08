
import { INSTRUCTION_LIMIT } from "./config.js";
import { groupDrinks, isInGroup } from "./group.js";

let drinksById = {};

export const drinksContainer = document.getElementById("drinks-container");

const messageBox = document.getElementById("message");
const groupList  = document.getElementById("group-list");
const groupCount = document.getElementById("group-count");

export function showMessage(text) {
  messageBox.innerText = text;
}

export function getDrinkById(id) {
  return drinksById[id];
}

function shortText(text) {
  if (!text) return "No instructions";
  return text.length > INSTRUCTION_LIMIT ? text.slice(0, INSTRUCTION_LIMIT) + "..." : text;
}

export function renderDrinks(drinks) {
  drinksContainer.innerHTML = "";
  messageBox.innerText = "";
  drinksById = {};

  if (drinks.length === 0) {
    messageBox.innerText = "Not found";
    return;
  }

  drinks.forEach(function (drink) {
    drinksById[drink.idDrink] = drink;

    const selected = isInGroup(drink.idDrink);
    const addBtnHtml = selected
      ? `<button class="btn btn-sm btn-secondary add-btn" data-id="${drink.idDrink}" disabled>Already selected</button>`
      : `<button class="btn btn-sm btn-warning add-btn" data-id="${drink.idDrink}">Add to cart</button>`;

    const col = document.createElement("div");
    col.className = "col-md-6 col-xl-4";
    col.innerHTML = `
      <div class="card drink-card h-100 shadow-sm">
        <img src="${drink.strDrinkThumb}" class="card-img-top" alt="${drink.strDrink}">
        <div class="card-body d-flex flex-column">
          <h5 class="card-title">${drink.strDrink}</h5>
          <p class="mb-1"><strong>Category:</strong> ${drink.strCategory}</p>
          <p class="text-muted">${shortText(drink.strInstructions)}</p>
          <div class="mt-auto d-flex gap-2">
            ${addBtnHtml}
            <button class="btn btn-sm btn-outline-dark details-btn" data-id="${drink.idDrink}">Details</button>
          </div>
        </div>
      </div>`;
    drinksContainer.appendChild(col);
  });
}

export function renderGroup() {
  groupCount.innerText = groupDrinks.length;
  groupList.innerHTML = "";

  if (groupDrinks.length === 0) {
    groupList.innerHTML = `<tr><td colspan="3" class="text-muted">No drinks added yet</td></tr>`;
    return;
  }

  groupDrinks.forEach(function (drink, index) {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td class="fw-bold">${index + 1}</td>
      <td><img src="${drink.strDrinkThumb}" class="group-img rounded-circle" alt="${drink.strDrink}"></td>
      <td>${drink.strDrink}</td>`;
    groupList.appendChild(tr);
  });
}

export function showDetails(drink) {
  document.getElementById("modal-title").innerText = drink.strDrink;

  const ingredients = [];
  for (let i = 1; i <= 15; i++) {
    if (drink["strIngredient" + i]) ingredients.push(drink["strIngredient" + i]);
  }

  document.getElementById("modal-body").innerHTML = `
    <div class="row">
      <div class="col-md-5">
        <img src="${drink.strDrinkThumb}" class="img-fluid rounded" alt="${drink.strDrink}">
      </div>
      <div class="col-md-7">
        <p><strong>Category:</strong> ${drink.strCategory}</p>
        <p><strong>Type:</strong> ${drink.strAlcoholic}</p>
        <p><strong>Glass:</strong> ${drink.strGlass}</p>
        <p><strong>Ingredients:</strong> ${ingredients.join(", ")}</p>
        <p><strong>Instructions:</strong> ${drink.strInstructions}</p>
      </div>
    </div>`;

  new bootstrap.Modal(document.getElementById("detailsModal")).show();
}
