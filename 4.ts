//  Foydalanuvchi haqida ma’lumot saqlovchi interfeys tuzing. Interfeysda id maydoni readonly bo‘lishi kerak – ya’ni keyinchalik o‘zgartirib bo‘lmasligi kerak.
interface malumot{
     readonly id :3,
     name:string|number|boolean
}
const umar:malumot={
    id:3,
    name:'lofjdsof'
}
console.log(umar)