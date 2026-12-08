
import { MAX_GROUP_SIZE } from "./config.js";

export const groupDrinks = [];

export function isInGroup(id) {
  return groupDrinks.some(function (drink) {
    return drink.idDrink === id;
  });
}

export function addToGroup(drink) {
  if (isInGroup(drink.idDrink)) return false;
  if (groupDrinks.length >= MAX_GROUP_SIZE) {
    alert(`You cannot add more than ${MAX_GROUP_SIZE} drinks to a group!`);
    return false;
  }
  groupDrinks.push(drink);
  return true;
}
