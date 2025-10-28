document.addEventListener('DOMContentLoaded', function () {
    const rulesButton = document.getElementById("rules-button");
    const closeButton = document.getElementById("close-button");
    const modalRules = document.getElementById("modal-rules");
    const playButton = document.getElementById("play")

    rulesButton.addEventListener("click", function () {
        modalRules.style.display = "block"
    })

    closeButton.addEventListener("click", function () {
        modalRules.style.display = "none"

    })

    playButton.addEventListener("click", function(){
        window.location.href = "game.html"
    })
})