let str:string = "banana";
let result = "";
for(let item of str){
   if(!result.includes(item)){
       result += item;
   }
}
console.log(result);