import { Meal } from "./Meal";
import { VegBurger } from "./vegBurger";
import { ChikenBurger } from "./chickenBurger";
import { Coke } from "./coke";
import { Pepsi } from "./pepsi";


export class MealBuilder{
    prepareVegMeal():Meal{
        const meal = new Meal()
        meal.addItem(new VegBurger())
        meal.addItem(new Coke())
        return meal;
    }

    prepareNonVegMeal():Meal{
        const meal = new Meal();
        meal.addItem(new ChikenBurger())
        meal.addItem(new Pepsi())
        return meal;
    }
}
