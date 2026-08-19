process.stdin.setRawMode(true)
process.stdin.on('data', (data) => {
    console.log(data.toString(), data)
    if (data[0] === 0x03) {
        process.exit(0)
    }
    if (data[0]===0x1b && data[1]===0x5b){
        if (data[2]===0x41){
            console.log("Arrow UP")}
            
        if (data[2]==0x42){
            console.log('Down Arrow')
        }
        
        
    }
})
// ExitZone@DadiDineshs-MacBook-Pro lec4 % node raw_io.js 
//  <Buffer 1b 5b 42>
//  <Buffer 1b 5b 41>
// Arrow UP
//  <Buffer 03>
//  <Buffer 1b 5b 41>hs-MacBook-Pro lec4 % node raw_io.js
// Arrow UP
//  <Buffer 1b 5b 42>
// Down Arrow
//  <Buffer 1b 5b 42>
//  <Buffer 1b 5b 41>
//  <Buffer 1b 5b 41>
// Arrow UP
//  <Buffer 1b 5b 42>
// Down Arrow
//   <Buffer 1b 5b 43>
//  <Buffer 1b 5b 44>
//   <Buffer 1b 5b 43>
//  <Buffer 1b 5b 44>
//  <Buffer 1b 5b 41>>
// Arrow UP
//  <Buffer 1b 5b 42>
// Down Arrow
