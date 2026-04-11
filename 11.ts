//  Har qanday turdagi qiymatni qabul qilib, o‘sha qiymatni qaytaruvchi umumiy funksiya (generic function) yarating

function salom<T>(a:T){
    return a
}

console.log(salom<string>('asads'))