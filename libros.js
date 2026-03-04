window.addEventListener('load', () => {
    console.log("El archivo libros.js se cargó correctamente");
    // --- LIBRO ZAZIPA
    const target0 = document.querySelector('[mindar-image-target="targetIndex: 0"]');
    if (target0) {
        target0.addEventListener("targetFound", () => {
            const v0 = document.querySelector("#vid0"); // Cambia al ID de tu otro video
            if (v0) v0.play();
        });
        target0.addEventListener("targetLost", () => {
            const v0 = document.querySelector("#vid0");
            if (v0) v0.pause();
        });
    }
    // LIBRO ERETAMA
     const t2 = document.querySelector('[mindar-image-target="targetIndex: 2"]');
    if (t2) {
    t2.addEventListener("targetFound", () => { document.querySelector("#vid2")?.play(); });
    t2.addEventListener("targetLost", () => { document.querySelector("#vid2")?.pause(); });
    
    }
    // LIBRO IMURA
     const t3 = document.querySelector('[mindar-image-target="targetIndex: 3"]');
    if (t3) {
    t3.addEventListener("targetFound", () => { document.querySelector("#vid3")?.play(); });
    t3.addEventListener("targetLost", () => { document.querySelector("#vid3")?.pause(); });
    }


    // LIBRO TEYUNA
     const t4 = document.querySelector('[mindar-image-target="targetIndex: 4"]');
    if (t3) {
    t4.addEventListener("targetFound", () => { document.querySelector("#vid4")?.play(); });
    t4.addEventListener("targetLost", () => { document.querySelector("#vid4")?.pause(); });
    }


    // MAPA
     const t5 = document.querySelector('[mindar-image-target="targetIndex: 5"]');
    if (t3) {
    t5.addEventListener("targetFound", () => { document.querySelector("#vid6")?.play(); });
    t5.addEventListener("targetLost", () => { document.querySelector("#vid6")?.pause(); });
    }
});
