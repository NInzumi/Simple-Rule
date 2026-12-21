// @ts-check
const canvas = document.querySelector("canvas")
const ctx = canvas.getContext("2d")

const alive = 1
const empty = 0
const gridW = canvas.width
const gridH = canvas.height
let bufferA = new Uint8Array(gridW * gridH).fill(empty)
let bufferB = new Uint8Array(gridW * gridH).fill(empty)
function setcell(src,x,y,val) {  
  if (x < gridW && y < gridH && x > -1 && y > -1) {
    let target = x + (y * gridW)
    src[target] = val
    return true
  }
  return false
}
function getCell(src,x,y) {
  if (x < gridW && y && gridH && x > -1 && y > -1) {
    let target = x + (y * gridW)
    return src[target]
  }
  return null
}
function getNeighborCount(src,x,y) {
  let neighborCount=0
  for (let dy = -1; dy <= 1; dy++) {
    for (let dx = -1; dx <= 1; dx++) {
      if (dx === 0 && dy === 0) continue
      if (getCell(src,dx + x,dy + y)) neighborCount += 1
    }
  }
  return neighborCount
}
function UpdateCell(src,dst,x,y) {
  let cell = getCell(src,x,y)
  let neighbor = getNeighborCount(src,x,y)
  if (cell) {
    if (neighbor < 2) setcell(dst,x,y,empty)
    else if (neighbor > 3) setcell(dst,x,y,empty)
    else setcell(dst,x,y,alive)
  }
  //dead or empty
  else {
    if (neighbor === 3) setcell(dst,x,y,alive)
  }
}
