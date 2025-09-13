import { ColdDrink } from "./coldDrink";

export class Pepsi extends ColdDrink{
    name():string{
        return "Pepsi";
    }

    price(): number {
        return 35.0
    }
}