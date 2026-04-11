//  Class vorisligi (extends) orqali meros olish
// Vazifa: Hayvon nomli class yarating, va undan meros oluvchi It classini yarating. Ikkalasining o‘ziga xos metodlari bo‘lishi kerak.
class hayovon {
    constructor(public name:string,public age:number){
        this.name=name,
        this.age=age
    }
    get():void{
        console.log(`this is ${this.name} ovqat yemoqda`)

    }
}

class it extends hayovon{
        constructor(nomi:string,yosh:number){
            super(nomi, yosh)
        }

        getsalom():void{
             console.log()
        }
}