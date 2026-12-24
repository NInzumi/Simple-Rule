// @ts-check
const SectionExplain = document.getElementById("Explain")
const ExplainChild = [...SectionExplain.querySelectorAll("[data-count]")]



function GoSection(n) {
  const num = Number(n)
  for (let i = 0; i < ExplainChild.length; i++){
    if (Number(ExplainChild[i].dataset.count) === num) {
      ExplainChild[i].hidden = false
      i++
    }
    ExplainChild[i].hidden = true
  }
}

ExplainChild[0].hidden = false

SectionExplain.addEventListener("click", (event) => {
  const go = event.target.dataset.to
  if (go) {
    SetURLParam("page", go)
  }
})
function getURLParam(param) {
  const par = new URLSearchParams(window.location.search)
  return par.get(param)
}
function SetURLParam(param,val) {
  const url = new URL(window.location.href)
  if (val === null || val === undefined || val === "") {
    url.searchParams.delete(param,val)
  } else {
    url.searchParams.set(param, val)
  }
  window.history.pushState({},"",url)
  if (param === "page") {
    GoSection(val)
  }
}
window.addEventListener("DOMContentLoaded", () => {
  const navigation = performance.getEntriesByType("navigation")[0]
  if (navigation.type === "reload") {
    const page = Number(getURLParam("page"))
    GoSection(page)
  }
})
