import { Item } from "./item";
import { Packing } from "./packing";
import { Wrapper } from "./wrapper";

export abstract class Burger implements Item{
    abstract name():string
    abstract price(): number;

    packing(): Packing {
        return new Wrapper()
    }
}