// 8. Class ichida private, public, protected o‘zgaruvchilar
// Vazifa: Avtomobil (car) nomli class yarating. Unga uch xil ko‘rinishdagi o‘zgaruvchilarni joylashtiring: public (hamma joyda ko‘rinadigan), private (faqat class ichida), va protected (class va undan meros olganlar uchun).

class Avtomobil{
    private name:string
    public age:number
    protected idcode:number
    constructor(name:string,age:number, idcode:number){
        this.name=name,
        this.age=age,
        this.idcode=idcode
    }
}
const salom=new Avtomobil('umrbek',34,345345)
console.log(salom)