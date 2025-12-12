let second=0;
let minute=0;
let hour=0;

let currDate = new Date();
let dateElm = document.querySelector('.date')
 dateElm.innerHTML = `${currDate.getDate().toString().padStart(2,'0')}/${(currDate.getMonth()+1).toString().padStart(2,'0')}/${currDate.getFullYear()}`
// dateElm.innerHTML = currDate.toLocaleDateString()

setInterval(()=>{
    let currDate = new Date();
     dateElm.innerHTML = `${currDate.getDate().toString().padStart(2,'0')}/${(currDate.getMonth()+1).toString().padStart(2,'0')}/${currDate.getFullYear()}`
    // dateElm.innerHTML = currDate.toLocaleDateString()
},1000)

let clock=document.querySelector(".clock")
clock.innerHTML=`${String(hour).padStart(2,'0')}:${minute.toString().padStart(2,'0')}:${second.toString().padStart(2,'0')}`
function stopWatch(){
    second++;
    if(second>=60){
        minute++;
        second=0;
    }
    if(minute>=60){
        hour++;
        minute=0;
    }
    clock.innerHTML=`${String(hour).padStart(2,'0')}:${minute.toString().padStart(2,'0')}:${second.toString().padStart(2,'0')}`
}
let ref;
let startbtn=document.querySelector('.Startbtn')
let stopbtn=document.querySelector('.Stopbtn')
let resetbtn=document.querySelector('.Resetbtn')

startbtn.disabled = false;
stopbtn.disabled = true;
resetbtn.disabled = true;


startbtn.addEventListener("click",()=>{
   ref=setInterval(stopWatch,1000);
   startbtn.disabled=true;
   stopbtn.disabled=false;
   resetbtn.disabled=false;
})
stopbtn.addEventListener("click",()=>{
    clearInterval(ref);
   startbtn.disabled=false;
   stopbtn.disabled=true;
   resetbtn.disabled=false;
})
resetbtn.addEventListener("click",()=>{
    clearInterval(ref);
    second=0;
    minute=0;
    hour=0;
    clock.innerHTML = `${String(hour).padStart(2, "0")}:${minute
    .toString().padStart(2, "0")}:${second.toString().padStart(2, "0")}`;
   startbtn.disabled=false;
   stopbtn.disabled=true;
   resetbtn.disabled=true;
})