let isplaying=false;
const playbutton= document.getElementById("play");
const song=document.getElementById("song");
const prev=document.getElementById("prev");
const next=document.getElementById("next");
const volume=document.getElementById("volume");
const currenttime=document.getElementById("time");
const totaltime=document.getElementById("totaltime");
const progress=document.getElementById("progress");
const image= document.getElementById("musicimage");
const volumebtn = document.getElementById("volumebtn");
const songinfo= ["music/music1.mp3","music/music2.mp3","music/music3.mp3"];
const songphoto=["images/photo1.png","images/photo2.png","images/photo3.png"];
const songtitle=["EXIT MUSIC","NO SURPRISES","CREEP"];
const songgenre=["ROCK","RAP","LO-FI"];
const namee=document.getElementById("musicname");
const genre=document.getElementById("musicgenre");
image.src="images/photo3.png"; 
let i=0;
//load 1st song instantly 
song.src = songinfo[i];
image.src = songphoto[i];
namee.textContent = songtitle[i];
genre.textContent = songgenre[i];

song.load();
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
// volume functionality
volumebtn.addEventListener("input", event=>
{
    let v=volumebtn.value;
    song.volume=v/100;
}
);
//next song functionality
next.addEventListener("click",event=>
{i++;
    if(i>2)
    {
        i=i%3;
    }
    song.src=songinfo[i];
    image.src=songphoto[i];
    song.load();
    song.play();
    playbutton.textContent="⏸️";
    isplaying=true;
    namee.textContent=songtitle[i];
    genre.textContent=songgenre[i];

}
);
//previous song functionality
prev.addEventListener("click",event=>
{i--;
    if(i<0)
    {
        i=2;
    }
    song.src=songinfo[i];
    image.src=songphoto[i];
    song.load();
    song.play();
    playbutton.textContent="⏸️";
    isplaying=true;
    namee.textContent=songtitle[i];
    genre.textContent=songgenre[i];

}
);
//used to format song time in 00:00
function formatTime(time)
{
    let min=Math.floor(time/60);
    let sec=Math.floor(time%60);
    return `${min}:${sec<10?"0":""}${sec}`;
}