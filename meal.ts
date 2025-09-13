 import { Item } from "./item";

 export class Meal {
    private items:Item[] = [];


    addItem(item:Item):void {
        this.items.push(item);
    }

    getCost():number{
        return this.items.reduce((sum,item)=> sum + item.price(), 0 )
     }

     showItems():void{
        this.items.forEach(item =>{
            console.log("Item:"+ item.name())
            console.log("Packing"+ item.packing().pack())                                        
            console.log("Price:" + item.price())
            console.log("-------")
        
        
        
        })
     }




 }