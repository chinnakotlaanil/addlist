let btn=document.getElementById("btn")
let input =document.getElementById("input")
let ultag =document.getElementById("ultag");

btn.addEventListener("click",()=>{
let value=input.value
if(value!==""){
console.log(ultag.innerHTML+=`<li>${value}</li>`);
input.value="";
}
else{
confirm("enter input");
}
})