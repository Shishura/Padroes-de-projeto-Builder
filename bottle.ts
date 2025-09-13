import { Packing } from "./packing";

export class Bottle implements Packing {
    pack(): string {
        return "Bottle"
    }
}