class Computador{
    private partes: string[] = []

    public addParte(partes:string):void{
        this.partes.push(partes)
    }

    public mostrar():void{
        console.log("Conmputador montado com:" +  this.partes.join(", "))
    }
}
class ComputadorBuilder{
    private pc:Computador;


    constructor(){
        this.pc = new Computador()
    }


    public addCPU():this{
        this.pc.addParte("Processador I7")
        return this
    }

    public addRAM(): this{
        this.pc.addParte("Memoria RAM Fury")
        return this
    }
    
    public addHD(): this{
        this.pc.addParte("HD Kingston")
        return this
    }
    
    public addGPU(): this{
        this.pc.addParte("RTX 4090")
        return this
    }
    public build():Computador{
        return this.pc;
    }
}
const pcGamer = new ComputadorBuilder()
    .addCPU()
    .addGPU()
    .addHD()
    .addRAM()
    .build()

pcGamer.mostrar();

const pcBasico = new ComputadorBuilder()

    .addCPU()
    .addHD()
    .addRAM()
    .build()

pcBasico.mostrar();