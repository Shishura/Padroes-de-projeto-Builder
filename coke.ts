import { ColdDrink } from "./coldDrink";

export class Coke extends ColdDrink{
    name():string{
        return "Coke";
    }

    price(): number {
        return 35.0
    }
}