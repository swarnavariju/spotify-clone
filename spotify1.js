console.log("welcome to sangeet");

// Initialize the variables
let songindex = 0;
let audioElement = new Audio('1.mp3');
let masterPlay = document.getElementById('masterPlay');
let myprogressbar = document.getElementById('myprogressbar');
let gif = document.getElementById('gif');
let mastersonginfo = document.getElementsByClassName('mastersonginfo')[0]; // Fixed: get first element
let songItems = Array.from(document.getElementsByClassName('songItem'));

let songs = [
    {songName: "sataranga ishq", filepath: "1.mp3", coverpath: "cover1.png"},
    {songName: "banke hawa main", filepath: "2.mp3", coverpath: "cover2.png"},
    {songName: "dil-ek villen", filepath: "3.mp3", coverpath: "cover3.png"},
    {songName: "ram siya ram", filepath: "4.mp3", coverpath: "cover4.png"},
    {songName: "oonchi oonchi", filepath: "5.mp3", coverpath: "cover5.png"},    
    {songName: "kya pyaar saza hai", filepath: "6.mp3", coverpath: "cover6.png"},
];

songItems.forEach((element, i) => {
    if (i < songs.length) { // Added safety check
        element.getElementsByTagName("img")[0].src = songs[i].coverpath;
        element.getElementsByClassName("songName")[0].innerText = songs[i].songName;
    }
});

// Handle play/pause click
masterPlay.addEventListener('click', () => {
    if (audioElement.paused || audioElement.currentTime <= 0) {
        audioElement.play();
        masterPlay.classList.remove('fa-circle-play'); // Fixed: remove play, add pause
        masterPlay.classList.add('fa-circle-pause');
        gif.style.opacity = 1;
    } else {
        audioElement.pause();
        masterPlay.classList.remove('fa-circle-pause'); // Fixed: remove pause, add play
        masterPlay.classList.add('fa-circle-play');
        gif.style.opacity = 0;
    }
});

// Listen to events 
audioElement.addEventListener('timeupdate', () => {
    // Update seekbar
    if (audioElement.duration) { // Added check to avoid NaN
        let progress = parseInt((audioElement.currentTime / audioElement.duration) * 100);
        myprogressbar.value = progress;
    }
});

myprogressbar.addEventListener('change', () => {
    if (audioElement.duration) { // Added check to avoid NaN
        audioElement.currentTime = ((myprogressbar.value * audioElement.duration) / 100);
    }
});

const makeAllPlays = () => {
    Array.from(document.getElementsByClassName('songItemPlay')).forEach((element) => {
        element.classList.remove('fa-circle-pause');
        element.classList.add('fa-circle-play');
    });
};

// Handle individual song play buttons
Array.from(document.getElementsByClassName('songItemPlay')).forEach((element) => {
    element.addEventListener('click', (e) => {
        makeAllPlays();
        songindex = parseInt(e.target.id);
        
        // Validate songindex
        if (songindex >= 0 && songindex < songs.length) {
            console.log(songs[songindex].songName);
            mastersonginfo.textContent = songs[songindex].songName; // Fixed: use textContent
            audioElement.src = songs[songindex].filepath; // Fixed: use actual filepath
            audioElement.currentTime = 0;
            audioElement.play();
            gif.style.opacity = 1;
            
            // Update button states
            e.target.classList.remove('fa-circle-play');
            e.target.classList.add('fa-circle-pause');
            masterPlay.classList.remove('fa-circle-play');
            masterPlay.classList.add('fa-circle-pause');
        }
    });
});

// Next button
document.getElementById('next').addEventListener('click', () => {
    if (songindex >= songs.length - 1) { // Fixed: use songs.length - 1
        songindex = 0;
    } else {
        songindex += 1;
    }
    
    audioElement.src = songs[songindex].filepath; // Fixed: use actual filepath
    mastersonginfo.textContent = songs[songindex].songName; // Fixed: use textContent
    audioElement.currentTime = 0;
    audioElement.play();
    masterPlay.classList.remove('fa-circle-play');
    masterPlay.classList.add('fa-circle-pause');
    gif.style.opacity = 1;
    makeAllPlays(); // Update all button states
    
    // Update current song button
    let currentButton = document.getElementById(songindex.toString());
    if (currentButton) {
        currentButton.classList.remove('fa-circle-play');
        currentButton.classList.add('fa-circle-pause');
    }
});

// Previous button
document.getElementById('previous').addEventListener('click', () => {
    if (songindex <= 0) {
        songindex = songs.length - 1; // Fixed: go to last song instead of staying at 0
    } else {
        songindex -= 1;
    }
    
    audioElement.src = songs[songindex].filepath; // Fixed: use actual filepath
    mastersonginfo.textContent = songs[songindex].songName; // Fixed: use textContent
    audioElement.currentTime = 0;
    audioElement.play();
    masterPlay.classList.remove('fa-circle-play');
    masterPlay.classList.add('fa-circle-pause');
    gif.style.opacity = 1;
    makeAllPlays(); // Update all button states
    
    // Update current song button
    let currentButton = document.getElementById(songindex.toString());
    if (currentButton) {
        currentButton.classList.remove('fa-circle-play');
        currentButton.classList.add('fa-circle-pause');
    }
});