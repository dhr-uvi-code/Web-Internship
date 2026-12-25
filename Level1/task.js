let colors=["red","orange","blue","purple","sky","green"];
let i=0;
function changecolor() {
    let btn=document.getElementById('btncolor');
    btn.style.backgroundColor=colors[i];
    btn.style.color="white";
    i=i+1;
    if(i>=colors.length){
        i=0;
    }
}
function showGreeting(){
    let hour=new Date().getHours();
    if(hour < 12){
        alert("Good Morning!");
    }else if(hour <17){
        alert("Good Afternoon");
    }
    else{
        alert("Good Evening");
    }
}

function addsum(){
    let a=Number(document.getElementById("num1").value);
    let b=Number(document.getElementById("num2").value);
    let sum=a+b;
    document.getElementById("sumres").innerHTML="Answer:"+sum;
}