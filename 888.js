let promise = new Promise((resolve,rejected)=>{
    let randomNum = Math.floor(Math.random()*100);
    if(randomNum > 50){
   resolve("Number is true");
    } 
    else{

        rejected("Number is false");

    }
});

promise.then((value)=>{
    console.log(value);
    
})
.catch((error)=>{
    console.log(error);
    
});

console.log("Hello its Js");