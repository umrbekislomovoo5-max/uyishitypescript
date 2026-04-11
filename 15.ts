// readonly array ishlatish
// Vazifa: O‘zgartirib bo‘lmaydigan massiv (readonly array) yarating, ya’ni unga yangi element qo‘shib yoki olib tashlab bo‘lmaydi.

function salom(a:unknown){
    if(typeof(a)==="number"){
        return a**2
    }else if  (typeof(a)==="string"){
        return a.charAt(0).toUpperCase() + a.slice(1)
    }
}

console.log(salom(23))