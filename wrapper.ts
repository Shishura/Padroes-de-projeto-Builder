import { Packing } from "./packing";


export class Wrapper implements Packing {
    pack(): string {
        return "Wrapper";
    }
}