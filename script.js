let time = 10;
let timer;



function updatetimer(){
    document.getElementById("timer").innerText = time;

if (time === 0){
         clearInterval(timer);
    alert("time's up");

}

time--;

}

function startcountdown(){
    time = 10;
    timer =setInterval(updatetimer,1000);
}