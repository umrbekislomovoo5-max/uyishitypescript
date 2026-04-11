// Arraydagi sonlardan juftlarini filtrlaydigan generic funksiya
// Vazifa: Sonlardan iborat massivni qabul qilib, faqat juft sonlarni qaytaruvchi generic funksiya yarating.

function salom<T extends number>(data:T[]){
    return data.filter(val=>val%2==0)
}


console.log(salom([1,2,3,4,5]))


