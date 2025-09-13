import { Packing } from "./packing";

export interface Item{
    name():string;
    packing():Packing;
    price():number;
}