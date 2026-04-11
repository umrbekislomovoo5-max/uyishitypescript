// never turli funksiya yozish
// Vazifa: Har doim xatolik chiqaradigan funksiya yozing (masalan, noto‘g‘ri holatda ishlashda throw bilan xato chiqaradi).
function xatolikChiqar(xabar: string): never {
    throw new Error(xabar);

}

// Ishlatilishi:
xatolikChiqar("Tizimda kutilmagan xato yuz berdi!");