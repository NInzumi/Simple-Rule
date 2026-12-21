const canvas = document.querySelector("canvas")
const ctx = canvas.getContext("2d")

const alive = 1
const empty = 0
const gridW = canvas.width
const gridH = canvas.height
const grid = new Uint8Array(gridW * gridH).fill(alive)


function getCell(x,y) {
  let target = x + (y * gridW)
  if (target > gridW * gridH) return null
  else return grid[x + (y * gridW)]
}
function UpdateCell(x,y) {
  if ()
}
