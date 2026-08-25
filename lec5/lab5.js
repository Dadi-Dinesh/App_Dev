const { readdirSync } = require('fs');
const { spawn } = require('child_process');
const { join } = require('path');

let allSongs = null;
let currentMusicIndex = 0;
let cursor = 0;

function listSongs(songDirPath) {
    allSongs = readdirSync(songDirPath);

    allSongs.forEach((data, index) => {
        console.log(``)
    })
}

function playSong(songPath) {
    spawn('afplay', [songPath])
}
process.stdin.on('data',data=>{
    const final = data.toString();
    if (data=== '^[[A'){
        cursor--;
        listSongs()
        return 
    }
    if (data=== '^[[B'){
        cursor++;
        listSongs()
        return 
    }
    console.log(final)
})
//