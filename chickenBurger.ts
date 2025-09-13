import { Burger } from "./burger";

export class ChikenBurger extends Burger{
    name():string {
        return "Chiken Burger"
    }


    price(): number {
        return 50.5
    }
}