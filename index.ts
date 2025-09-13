import { MealBuilder } from "./mealBuilder";

const mealBuilder = new MealBuilder()

console.log("Veg Meal");
const vegMeal = mealBuilder.prepareNonVegMeal()
vegMeal.showItems();
console.log("Total Cost:" + vegMeal.getCost());


console.log("\nNon-Veg Meal");
const nonVegMeal = mealBuilder.prepareVegMeal();
nonVegMeal.showItems();
console.log("Total Cost:" + nonVegMeal.getCost())