document.addEventListener("DOMContentLoaded",()=>{
    const playBtn=document.getElementById("play");
    const pauseBtn=document.getElementById("pause");
    const audio=document.getElementById("audio");
    const songTitle=document.querySelector("#title h1");
    const artistName=document.querySelector("#title p");
    const songLength=document.getElementById("song-length");
    const currLength=document.getElementById("curr-length");
    const progressBar=document.querySelector(".progress")
    const cover=document.querySelector(".cover-area img")
    let song_number=1;
    let updateCurr;

    
    playBtn.addEventListener("click",()=>{
        playBtn.classList.add("hidden")
        pauseBtn.classList.remove("hidden");
        playsong();
    })

    audio.addEventListener("timeupdate", () => {

        let percentage =
        (audio.currentTime / audio.duration) * 100;

        progressBar.style.width =
        percentage + "%";

    });

    pauseBtn.addEventListener("click",()=>{
        audio.pause();
        clearInterval(updateCurr);
        
        playBtn.classList.remove("hidden")
        pauseBtn.classList.add("hidden");
    })

    document.getElementById("next")
    .addEventListener("click",()=>{
        nextsong();
    })
    function nextsong(){
        audio.pause();
        clearInterval(updateCurr);
        song_number++;
        if(song_number==songList.length)song_number=0;
        playsong();
    }
    

    document.getElementById("prev")
    .addEventListener("click",()=>{
        audio.pause();
        clearInterval(updateCurr);
        song_number--;
        if(song_number==-1)song_number= songList.length-1;
        playsong();
    })
    
    function playsong(){
        audio.src = songList[song_number].link;
        cover.src=songList[song_number].cover;
        let a = songList[song_number].size;

        songLength.textContent =secToMin(a) + ":" + sectosec(a);

         
        
        let curr = 0;
        let percentage=0;
        
        currLength.textContent = "0:00";
        progressBar.style.width="0%";
        
        songTitle.textContent = songList[song_number].title;
        artistName.textContent = songList[song_number].artist;
        
        updateCurr = setInterval(() => {
            curr++;
            if(curr==a){
                nextsong();
            }
            currLength.textContent =secToMin(curr)+":"+sectosec(curr);
        }, 1000);
        
        
        
        audio.play();
    }


    function secToMin(sec){
        return Math.floor(sec/60);
    }

    function sectosec(a){
        let ans = (a%60<10) ? "0"+(a%60) : a%60;
        return ans;
    }

    let songList=[
        {title:"Fly Day ChinaTown",link:"music/flyday-chinatown.mp3",artist:"Yashua",size:209,cover:"images/1.webp"},
        {title:"Remember Summer Days",link:"music/Remember-Summer-Days.mp3",artist:"Anri",size:295,cover:"images/2.jpg"},
        {title:"driving My Love",link:"music/driving-my-love.mp3",artist:"Anri",size:291,cover:"images/3.webp"},
        {title:"Good Bye Boogie",link:"music/Good-Bye_boogie-Dance.mp3",artist:"Anri",size:282,cover:"images/4.webp"}
    ];
})