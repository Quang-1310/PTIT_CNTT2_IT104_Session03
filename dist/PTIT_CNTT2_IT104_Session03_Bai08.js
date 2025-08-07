let num1 = 18;
let num2 = "20";
function checktypeof(number) {
    if (typeof number === "number") {
        return number;
    }
    if (typeof number === "string") {
        let parNumber = Number(number);
        return isNaN(parNumber) ? null : parNumber;
    }
    return null;
}
let sumNumber = (a, b) => {
    let numA = checktypeof(a);
    let numB = checktypeof(b);
    if (numA === null || numB === null) {
        return "du lieu khong hop le";
    }
    return numA + numB;
};
let minusNumber = (a, b) => {
    let numA = checktypeof(a);
    let numB = checktypeof(b);
    if (numA === null || numB === null) {
        return "du lieu khong hop le";
    }
    return numA - numB;
};
let divideNumber = (a, b) => {
    let numA = checktypeof(a);
    let numB = checktypeof(b);
    if (numA === null || numB === null) {
        return "du lieu khong hop le";
    }
    return numA / numB;
};
let populaNumber = (a, b) => {
    let numA = checktypeof(a);
    let numB = checktypeof(b);
    if (numA === null || numB === null) {
        return "du lieu khong hop le";
    }
    return numA * numB;
};
console.log(` Tổng : `, sumNumber(num1, num2));
console.log(` Hiệu : `, minusNumber(num1, num2));
console.log(` Tích : `, populaNumber(num1, num2));
console.log(` Thương : `, divideNumber(num1, num2));
export {};
//# sourceMappingURL=PTIT_CNTT2_IT104_Session03_Bai08.js.map