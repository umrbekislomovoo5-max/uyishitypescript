// o‘liq foydalanuvchi ma’lumotlari bo‘lgan interfeysdan foydalanib, faqat kerakli qismlarini to‘ldirish mumkin bo‘lgan Partial tipini ishlating (masalan, faqat ismi yoki emaili).
interface salom{
    age:number,
    name:string,
    nimadir:string}
    type good=Partial<salom>
const umarbek:good={
    age:34
}

console.log(umarbek)