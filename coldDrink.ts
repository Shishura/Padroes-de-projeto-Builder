import { Item } from "./item";
import { Packing } from "./packing";
import { Bottle } from "./bottle";

export abstract class ColdDrink implements Item{
    abstract name():string;
    abstract price(): number;

    packing(): Packing {
        return new Bottle();
    }
}