console.log("hello");

//Initialize the variables
let songIndex = 0;
let audioElement = new Audio('songs/1.mp3');
let masterPlay = document.getElementById('masterPlay');
let myProgressBar = document.getElementById('myProgressBar');
let gif = document.getElementById('gif');
let songItems = Array.from(document.getElementsByClassName('songItem'));
myProgressBar.value = 0;




let songs = [
    {songName: "Warriyo - Mortals [NCS Release]", filePath: "songs/1.mp3", coverPath: "covers/1.jpg"},
    {songName: "LONOWN - AVANGARD (SLOWED)", filePath: "songs/2.mp3", coverPath: "covers/Avanguard cover.jpg"},
    {songName: "Lost Sky - Fearless pt. II (feat. Chris Linton) ", filePath: "songs/3.mp3", coverPath: "covers/fearless.jpg"},
    {songName: "Fight Like Sin - Fire Away", filePath: "songs/4.mp3", coverPath: "covers/fireaway singularity.png"},
    {songName: "Cult To Follow - Leave It All Behind", filePath: "songs/5.mp3", coverPath: "covers/leave it all behind.jpg"},
    {songName: "Linkin Park - Lost In The Echo", filePath: "songs/6.mp3", coverPath: "covers/lost in the echo.jpg"},
    {songName: "ONLAP - Out Of My Way", filePath: "songs/7.mp3", coverPath: "covers/out of my way.jpg"},
    {songName: "SLAVA FUNK! · MVSTERIOUS", filePath: "songs/8.mp3", coverPath: "covers/slava funk.jpg"},
    {songName: "Leader - Warrior Inside (Official)", filePath: "songs/9.mp3", coverPath: "covers/warrior inside.jpg"},
    {songName: "Blackway & Black Caviar - What's Up Danger", filePath: "songs/10.mp3", coverPath: "covers/whats up danger.jpg"},
]

songItems.forEach((element,i)=>{
    console.log(element, i);
    element.getElementsByTagName('img')[0].src = songs[i].coverPath;
    element.getElementsByClassName('songName')[0].innerText = songs[i].songName;


})

masterPlay.addEventListener('click', () => {
    if (audioElement.paused || audioElement.currentTime <= 0) {
        audioElement.play();
        masterPlay.classList.remove('fa-solid', 'fa-play-circle');
        masterPlay.classList.add('fa-solid', 'fa-pause-circle');
        gif.style.opacity = 1;

        // ✅ update small buttons
        makeAllPlays();
        let currentBtn = document.getElementById(songIndex);
        if (currentBtn) {
            currentBtn.classList.remove('fa-solid', 'fa-circle-play');
            currentBtn.classList.add('fa-solid', 'fa-circle-pause');
        }
    } else {
        audioElement.pause();
        masterPlay.classList.remove('fa-solid', 'fa-pause-circle');
        masterPlay.classList.add('fa-solid', 'fa-play-circle');
        gif.style.opacity = 0;

        // ✅ update small buttons
        let currentBtn = document.getElementById(songIndex);
        if (currentBtn) {
            currentBtn.classList.remove('fa-solid', 'fa-circle-pause');
            currentBtn.classList.add('fa-solid', 'fa-circle-play');
        }
    }
});


audioElement.addEventListener('timeupdate', () => {
    console.log('timeupdate');
    progress = parseInt((audioElement.currentTime/audioElement.duration)* 100);
    console.log(progress);
    myProgressBar.value = progress;
})

myProgressBar.addEventListener('change', () =>{
    audioElement.currentTime = myProgressBar.value * audioElement.duration/100;
})

const makeAllPlays = () => {
    Array.from(document.getElementsByClassName('songItemPlay')).forEach((element) => {
        element.classList.remove('fa-circle-pause');
        element.classList.add('fa-circle-play');
    });
};

Array.from(document.getElementsByClassName('songItemPlay')).forEach((element) => {
    element.addEventListener('click', (e) => {
        let clickedIndex = parseInt(e.target.id);

        // Case 1: Clicked the same song that's currently playing
        if (songIndex === clickedIndex && !audioElement.paused) {
            audioElement.pause();
            e.target.classList.remove('fa-circle-pause');
            e.target.classList.add('fa-circle-play');
            masterPlay.classList.remove('fa-pause-circle');
            masterPlay.classList.add('fa-play-circle');
            gif.style.opacity = 0;
        } 
        // Case 2: Clicked a different song (or the same one but paused)
        else {
            makeAllPlays(); // reset all buttons
            songIndex = clickedIndex;

            e.target.classList.remove('fa-circle-play');
            e.target.classList.add('fa-circle-pause');

            audioElement.src = songs[songIndex].filePath;
            masterSongName.innerText = songs[songIndex].songName;
            audioElement.currentTime = 0;
            audioElement.play();

            gif.style.opacity = 1;
            masterPlay.classList.remove('fa-play-circle');
            masterPlay.classList.add('fa-pause-circle');
        }
    });
});



document.getElementById('next').addEventListener('click', () => {
    if (songIndex >= songs.length - 1) {
        songIndex = 0;
    } else {
        songIndex += 1;
    }
    audioElement.src = songs[songIndex].filePath;
    masterSongName.innerText = songs[songIndex].songName;
    audioElement.currentTime = 0;
    audioElement.play();

    // ✅ update big button
    masterPlay.classList.remove('fa-solid', 'fa-play-circle');
    masterPlay.classList.add('fa-solid', 'fa-pause-circle');

    // ✅ update small buttons
    makeAllPlays();
    let currentBtn = document.getElementById(songIndex);
    if (currentBtn) {
        currentBtn.classList.remove('fa-solid', 'fa-circle-play');
        currentBtn.classList.add('fa-solid', 'fa-circle-pause');
    }
});

document.getElementById('previous').addEventListener('click', () => {
    if (songIndex <= 0) {
        songIndex = 0;
    } else {
        songIndex -= 1;
    }
    audioElement.src = songs[songIndex].filePath;
    masterSongName.innerText = songs[songIndex].songName;
    audioElement.currentTime = 0;
    audioElement.play();

    // ✅ update big button
    masterPlay.classList.remove('fa-solid', 'fa-play-circle');
    masterPlay.classList.add('fa-solid', 'fa-pause-circle');

    // ✅ update small buttons
    makeAllPlays();
    let currentBtn = document.getElementById(songIndex);
    if (currentBtn) {
        currentBtn.classList.remove('fa-solid', 'fa-circle-play');
        currentBtn.classList.add('fa-solid', 'fa-circle-pause');
    }
});


// ✅ Auto play next song when current ends
audioElement.addEventListener('ended', () => {
    if (songIndex >= songs.length - 1) {
        songIndex = 0; // loop back to first song
    } else {
        songIndex += 1;
    }
    audioElement.src = songs[songIndex].filePath;
    masterSongName.innerText = songs[songIndex].songName;
    audioElement.currentTime = 0;
    audioElement.play();

    // ✅ update big play button
    masterPlay.classList.remove('fa-solid', 'fa-play-circle');
    masterPlay.classList.add('fa-solid', 'fa-pause-circle');

    // ✅ update small play buttons
    makeAllPlays();
    let currentBtn = document.getElementById(songIndex);
    if (currentBtn) {
        currentBtn.classList.remove('fa-solid', 'fa-circle-play');
        currentBtn.classList.add('fa-solid', 'fa-circle-pause');
    }
});





// audioElement.play();

//Listen to events
