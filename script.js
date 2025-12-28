/* Logo aleatorio */
const logos = ["🌦️", "⛅", "🌤️", "🌧️", "❄️", "🌪️"];
document.getElementById("logo").textContent =
    logos[Math.floor(Math.random() * logos.length)];

/* Datos meteorológicos simulados */
function generarDatos() {
    const temp = (18 + Math.random() * 10).toFixed(1);
    const hum = (50 + Math.random() * 40).toFixed(0);
    const wind = (2 + Math.random() * 20).toFixed(1);
    const uv = (1 + Math.random() * 10).toFixed(1);
    const press = (1008 + Math.random() * 15).toFixed(0);

    document.getElementById("temp").textContent = `${temp} °C`;
    document.getElementById("hum").textContent = `${hum} %`;
    document.getElementById("wind").textContent = `${wind} km/h`;
    document.getElementById("uv").textContent = uv;
    document.getElementById("press").textContent = `${press} hPa`;

    actualizarMascota(uv);
}

/* Mascota según UV */
function actualizarMascota(uv) {
    const face = document.querySelector(".mascot-face");
    const text = document.querySelector(".mascot-text");

    if (uv < 3) {
        face.textContent = "☁️";
        text.textContent = "UV bajo, disfruta el día 😎";
    } else if (uv < 6) {
        face.textContent = "🌤️";
        text.textContent = "UV moderado, usa protección 🧴";
    } else {
        face.textContent = "☀️";
        text.textContent = "UV alto, evita el sol ☂️";
    }
}

generarDatos();
setInterval(generarDatos, 5000);
