const btn = document.getElementById("btnVideos");
const contenedorVideos = document.getElementById("videos");

btn.addEventListener("click", () => {
    contenedorVideos.classList.remove("oculto");
    btn.style.display = "none";

    const primerVideo = contenedorVideos.querySelector("video");
    if (primerVideo.requestFullscreen) {
        primerVideo.requestFullscreen();
    }
});
