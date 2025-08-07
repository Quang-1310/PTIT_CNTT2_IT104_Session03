let num1:any = 18;
let num2:any = "20"

function checktypeof(number:number | string): number | null {
    if (typeof number === "number") {
        return number;
    }
    if(typeof number === "string"){
        let parNumber = Number(number);
        return isNaN(parNumber)? null : parNumber;
    }
    return null;
}

let sumNumber = (a:any,b:any): number | string => {
   let numA =  checktypeof(a);
   let numB =  checktypeof(b);
   if (numA === null || numB === null) {
       return "du lieu khong hop le"
   }
   return numA + numB;
}

let minusNumber = (a:any,b:any): number | string => {
       let numA =  checktypeof(a);
   let numB =  checktypeof(b);
   if (numA === null || numB === null) {
       return "du lieu khong hop le"
   }
   return numA - numB;

}

let divideNumber = (a:any,b:any): number | string => {
   let numA =  checktypeof(a);
   let numB =  checktypeof(b);
   if (numA === null || numB === null) {
       return "du lieu khong hop le"
   }
   return numA / numB;
}

let populaNumber = (a:any,b:any): number | string => {
   let numA =  checktypeof(a);
   let numB =  checktypeof(b);
   if (numA === null || numB === null) {
       return "du lieu khong hop le"
   }
   return numA * numB;
}

console.log(` Tổng : `,sumNumber(num1,num2));
console.log(` Hiệu : `,minusNumber(num1,num2));
console.log(` Tích : `,populaNumber(num1,num2));
console.log(` Thương : `,divideNumber(num1,num2));