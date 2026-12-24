// @ts-check
const canvas = document.getElementById("main")
if (!canvas) {
  throw new Error("no canvas")
}
const FPS_Slide = document.getElementById("FPS_Slide")
const FPS_Value = document.getElementById("FPS_Value")

const ctx = canvas.getContext("2d")
if (!ctx) {
  throw new Error("no 2d")
}

const alive = 1
const empty = 0
const gridW = canvas.width
const gridH = canvas.height
let bufferA = new Uint8Array(gridW * gridH).fill(empty)
let bufferB = new Uint8Array(gridW * gridH).fill(empty)

const imgData = ctx.createImageData(gridW,gridH)
const pixelBuffer = new Uint32Array(imgData.data.buffer)
const emptyColor = 0xff212C2B
const aliveColor = 0xffd4cbbd

let dtFrame = 1000
let prevTime = performance.now()
let accumulator = 0

bufferA.fill(alive,gridH,gridW * 20)
function setDtFrame(n){
  dtFrame = 1000 / n
}
function render(src,canvas,pixelBuffer) {
  for (let i = 0; i < src.length; i++) {
    if (src[i]) {
      pixelBuffer[i] = aliveColor
    }
    else {
      pixelBuffer[i] = emptyColor
    }
  }
  canvas.putImageData(imgData, 0,0)
}

function setcell(src,x,y,val) {  
  if (x < gridW && y < gridH && x > -1 && y > -1) {
    let target = x + (y * gridW)
    src[target] = val
    return true
  }
  return false
}
function getCell(src,x,y) {
  if (x < gridW && y < gridH && x > -1 && y > -1) {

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
    else setcell(dst,x,y,empty)
  }
}
function swapBuffer() {
  [bufferA, bufferB] = [bufferB, bufferA]
}
function Step(src,dst) {
  for (let y = 0; y < gridH; y++) {
    for (let x = 0; x < gridW; x++) {
      UpdateCell(src,dst,x,y)
    }
  }
}
setDtFrame(FPS_Slide.value)
let currentBuffer = 0;
function loop(){
  const curTime = performance.now()
  const dt = curTime - prevTime
  prevTime = curTime

  accumulator += dt
  while (accumulator >= dtFrame) {
    Step(bufferA,bufferB)
    swapBuffer()
    accumulator -= dtFrame
  }
  render(bufferB, ctx, pixelBuffer)
  requestAnimationFrame(loop)
}
requestAnimationFrame(loop)
FPS_Slide.addEventListener("input", function() {
  FPS_Value.textContent = FPS_Slide.value
  setDtFrame(FPS_Slide.value)
})
let mouseX = 0;
let mouseY = 0;
let canvasX = 0;
let canvasY = 0;
const rect = canvas.getBoundingClientRect()
let scaleX = gridW / rect.left
let scaleY = gridH / rect.top

canvas.addEventListener("pointermove", (Event) => {
  const rect = canvas.getBoundingClientRect()
  scaleX = gridW / rect.width
  scaleY = gridH / rect.height
  mouseX = Event.clientX - rect.left
  mouseY = Event.clientY - rect.top
})

canvas.addEventListener("pointerdown", (Event) => {
  if (Event.button === 0) {
    canvasX = Math.floor(mouseX * scaleX)
    canvasY = Math.floor(mouseY * scaleY)
    if (getCell(bufferA, canvasX, canvasY)) {
      setcell(bufferA, canvasX,canvasY,empty)
    }
    else {
      setcell(bufferA, canvasX,canvasY,alive)
    }
  }
})
