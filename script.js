let isplaying=false;
const playbutton= document.getElementById("play");
const song=document.getElementById("song");
const prev=document.getElementById("prev");
const next=document.getElementById("next");
const volume=document.getElementById("volume");
const currenttime=document.getElementById("time");
const totaltime=document.getElementById("totaltime");
const progress=document.getElementById("progress");
// sets the total time after metadata is loaded
song.addEventListener("loadedmetadata", event=>{
        progress.max=Math.floor(song.duration);
        totaltime.textContent=formatTime(song.duration);
    });
//current time updates with song current time 
song.addEventListener("timeupdate", event=>{
    progress.value=Math.floor(song.currentTime);
    currenttime.textContent=formatTime(song.currentTime);
});
//change song currenttime according to the music slider
progress.addEventListener("input",event=>
{
    song.currentTime=progress.value;
}
);
// toggle play pause button 
playbutton.addEventListener("click",event =>
{
    
    if(!isplaying)
    {
         playbutton.textContent="⏸️";
         song.play();
         isplaying=true;
    }
    else{
        playbutton.textContent="▶️";
        song.pause();
        isplaying=false;
    }
   
}
);
//used to format song time in 00:00
function formatTime(time)
{
    let min=Math.floor(time/60);
    let sec=Math.floor(time%60);
    return `${min}:${sec<10?"0":""}${sec}`;
}