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
    GoSection(go)
  }
})
