const start = document.getElementById(`start`);
const Stop = document.getElementById(`stop`);
const result = document.createElement(`div`);
result.classList = `result`;
document.body.appendChild(result);

var secs = 0;
var running = false;

function run(){
    Stop.textContent = `Stop`;
    Stop.hidden = false;

    running = true;
    start.hidden = true;

    setTimeout(() =>{
        let mins = Math.floor(secs/60);
        let hrs = Math.floor(mins/60);
        mins %= 60;
        result.innerText = 
        `${hrs}:${mins}:${Math.floor(secs%60)}`;
        secs += 0.130;
        if(running){
            run();
        }
    }
    , 130)
}

Stop.hidden = true;

function stopTime(){
    if (running){
        start.hidden = false;
        Stop.textContent = `Reset`;
        running = false;
    } else{
        Stop.hidden = true;
        Stop.textContent = `Stop`;
        secs = 0;
        result.textContent = `0:0:0`
    }
}

result.innerText = `0:0:0`;

start.onclick = run;
Stop.onclick = stopTime;