function irA(seccion) {
  const secciones = ["login", "menu", "canciones", "fotos", "corazon"];
  secciones.forEach(id => document.getElementById(id).style.display = "none");
  document.getElementById(seccion).style.display = "flex";
}

// Evento para el login
document.getElementById("btnEntrar").addEventListener("click", () => {
  document.getElementById("login").style.display = "none";
  document.getElementById("menu").style.display = "flex";
});

// Pausar todas las canciones excepto la que se está reproduciendo
const audios = document.querySelectorAll("#canciones audio");
audios.forEach(audio => {
  audio.addEventListener("play", () => {
    audios.forEach(otherAudio => {
      if (otherAudio !== audio) {
        otherAudio.pause();
      }
    });
  });
});
