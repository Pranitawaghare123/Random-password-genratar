let button=document.querySelector("#button-get")
button.addEventListener("click",()=>{
function Generator(password){  
    password=""
    let upperCase="ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    let lowerCase="abcdefghijklmnopqrstuvwxyz"
    let number="1234567890"
    let symbol="!\"#$%&'()*+,-./:;< =>?@[]^_`{|}~"
    password +=upperCase[Math.floor(Math.random() * upperCase.length)]
    password +=lowerCase[Math.floor(Math.random() * lowerCase.length)]
    password +=number[Math.floor(Math.random() * number.length)]
    password +=symbol[Math.floor(Math.random() * symbol.length)]
    // console.log("loop run")
    return password
} 
let password1=""
let i =0
 while(i < 12){
      a=Generator()
       password1 +=a
      i++;
 }
let finalPassword=""
j=0
while(j < 12){
      finalPassword +=password1[Math.floor(Math.random() * password1.length)];
      j++;
 }

 console.log(finalPassword)

 let input=document.querySelector(".input-filed")
 input.innerHTML=`<h1 id="input-filed2">${finalPassword}</h1>`;
 })