// Vazifa: draw() deb nomlangan metodni o‘z ichiga olgan interfeys tuzing. Keyin esa ushbu interfeysni Circle yoki boshqa nomli classga implements orqali tatbiq eting.

interface salom{
    draw():void
}
class umar implements salom {
    constructor(public name:string,  public age:number){
        this.name=name,
        this.age=age
    }

    draw():void{
        console.log(` ${this.name} va &{this.age}`)
    }

}