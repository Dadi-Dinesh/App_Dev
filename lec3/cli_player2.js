const { spawn } = require('child_process')
const dir = './songs'
const math=require(math)

let songs = []

function listSongs(dir_path) {
    const songslist = spawn("ls", [dir_path])

    songslist.stdout.on('data', (data) => {
        songs = data.toString().trim().split("\n")

        songs.forEach((song, i) => {
            console.log(`${i}: ${song}`)
        })
    })
}

listSongs(dir)

function playSong(song_name) {
    const player = spawn("afplay", [song_name])
    return player
}

process.stdin.on('data', (data) => {
    const userChoice = Number(data.toString().trim())

    console.log(`User chose ${userChoice}`)
    console.log(songs)

    console.log(dir + "/" + songs[userChoice])

    playSong(dir + "/" + songs[userChoice])
})
