import { Burger } from "./burger";

export class VegBurger extends Burger{
    name(): string {
        return "Veg Burger";
    }

    price(): number {
        return 25.0
    }
}