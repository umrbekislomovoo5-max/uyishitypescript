// Vazifa: Foydalanuvchi interfeysidan faqat name va email maydonlarini ajratib olish uchun Pick tipidan foydalaning.

interface  salom{
    name:string,
    age:number,
    email:string
}
type good=Pick<salom,'name'|'email'>



