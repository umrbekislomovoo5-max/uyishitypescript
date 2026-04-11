// 1. Interfeys bilan foydalanuvchi ma'lumotlarini model qilish
// Vazifa: Shaxs haqida ma'lumot saqlaydigan interfeys tuzing. U ism, yosh, va studentmi degan maydonlarni o‘z ichiga olsin. Interfeys yordamida turli foydalanuvchilarning ma’lumotlarini tiplang.

interface malumot{
    ism:string,
    yosh:number,
    isstudent:boolean
}


const umrbek:malumot={
    ism:"umrbek",
    yosh:20,
    isstudent: true
}
console.log(umrbek)


