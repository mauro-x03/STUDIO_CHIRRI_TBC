// 1. REGISTRO DEL OCLUSOR (Para que los planos blancos sean invisibles)
AFRAME.registerComponent('oclusor-real', {
    init: function () {
        this.el.getObject3D('mesh').material.colorWrite = false;
    }
});

window.addEventListener('load', () => {
    console.log("Portal.js: Sistema cargado correctamente");

    // 2. VARIABLES ÚNICAS (Solo declaradas una vez)
    let portalAbierto = false;
    const btnPortal = document.querySelector("#btn-portal");
    const vid5 = document.querySelector("#vid5");
    const contenedorPortal = document.querySelector("#contenedor-PORTAL");
    const target1 = document.querySelector('[mindar-image-target="targetIndex: 1"]');

    // 3. INYECCIÓN DE PIEZAS (Tu dragón)
    if (contenedorPortal) {
        contenedorPortal.innerHTML = `
            <a-entity id="portal-oclusor-grupo">
                <a-plane position="0 2.24 0" width="5" height="3" oclusor-real></a-plane>   
                <a-plane position="0 -2.23 0" width="5" height="3" oclusor-real></a-plane>  
                <a-plane position="-1.5 0 0" width="2" height="2" oclusor-real></a-plane> 
                <a-plane position="1.5 0 0" width="2" height="2" oclusor-real></a-plane>   
            </a-entity>
             
            <a-plane id="LOGo2" src="#lg" position="0 0.6 0.095" width="1" height="0.5" scale="0.5 0.5 1"
                material="transparent: true; alphaTest: 0.5; shader: flat"
                 animation="property: scale; to:0.5 0.5 1"; dur: 900; easing: easeOutBack; startEvents: abrirPortal"
               >
            </a-plane>

            <a-plane id="fondo" src="#base" position="0 0 -1" width="4" height="4" scale="0 0 0"
                animation="property: scale; to: 1 1 1; dur: 900; easing: easeOutBack; startEvents: abrirPortal"
                animation__respirar="property: position; to: 0 0.05 -1; dur: 4000; dir: alternate; loop: true; easing: easeInOutSine; startEvents: abrirPortal">
            </a-plane>
            
            <a-plane id="marco-portal" src="#marco" position="0 0 0.01" scale="0 0 0" 
                material="transparent: true; alphaTest: 0.5; shader: flat"
                animation="property: scale; to: 1.5 1.7 1; dur: 900; easing: easeOutBack; startEvents: abrirPortal">
            </a-plane>

            <a-plane id="corona" src="#Corona" position="0 0 0.09" scale="0 0 0" 
                material="transparent: true; alphaTest: 0.5; shader: flat;"
                animation="property: scale; to: 1.3 1.3 1.3; dur: 1200; easing: easeOutBack; startEvents: abrirPortal"
                animation__respirar="property: position; to: 0 0.12 0.09; dur: 3000; dir: alternate; loop: true; easing: easeInOutSine; startEvents: abrirPortal">
            </a-plane>

            <a-plane id="ojo" src="#ojo" position="0 0 0.09" scale="0 0 0" 
                material="transparent: true; alphaTest: 0.5; shader: flat;"
                animation="property: scale; to: 1.3 1.3 1.3; dur: 1200; easing: easeOutBack; startEvents: abrirPortal"
                animation__respirar="property: position; to: 0 0.12 0.09; dur: 3000; dir: alternate; loop: true; easing: easeInOutSine; startEvents: abrirPortal">
            </a-plane>

            <a-plane id="dientes_s" src="#dientes_s" position="0 0 0.07" scale="0 0 0"
                material="transparent: true; alphaTest: 0.5; shader: flat;"
                animation="property: scale; to: 1.3 1.3 1.3; dur: 1100; easing: easeOutBack; startEvents: abrirPortal"
                animation__respirar="property: position; to: 0 0.12 0.07; dur: 3000; dir: alternate; loop: true; easing: easeInOutSine; startEvents: abrirPortal">
            </a-plane>

            <a-plane id="dientes_i" src="#dientes_i" position="0 0 0.05" scale="0 0 0"
                material="transparent: true; alphaTest: 0.5; shader: flat;"
                animation="property: scale; to: 1.3 1.3 1.3; dur: 1100; easing: easeOutBack; startEvents: abrirPortal"
                animation__respirar="property: position; to: 0 0.12  0.05; dur: 3000; dir: alternate; loop: true; easing: easeInOutSine; startEvents: abrirPortal">
            </a-plane>

            <a-plane id="quijada" src="#quijada" position="0 0 0.04" scale="0 0 0"
                material="transparent: true; alphaTest: 0.5; shader: flat;"
                animation="property: scale; to: 1.3 1.3 1.3; dur: 1100; easing: easeOutBack; startEvents: abrirPortal"
                animation__respirar="property: position; to: 0 0.12  0.04; dur: 3000; dir: alternate; loop: true; easing: easeInOutSine; startEvents: abrirPortal">
            </a-plane>

            <a-plane id="cuerpo" src="#cuerpo" position="0 0 -0.07" scale="0 0 0"
                material="transparent: true; alphaTest: 0.01; shader: flat;"
                animation="property: scale; to: 1.3 1.3 1.3; dur: 1400; easing: easeOutBack; startEvents: abrirPortal"
                animation__respirar="property: position; to: 0 0.07 -0.07; dur: 3000; dir: alternate; loop: true; easing: easeInOutSine; startEvents: abrirPortal">
            </a-plane>

            <a-plane id="pata_D" src="#pata_D" position="0 -0.1 -0.06" scale="0 0 0"
                material="transparent: true; alphaTest: 0.01; shader: flat;"
                animation="property: scale; to: 1.3 1.3 1.3; dur: 1300; easing: easeOutBack; startEvents: abrirPortal">
            </a-plane>

            <a-plane id="pata_T" src="#pata_T" position="0 0 -0.1" scale="0 0 0"
                material="transparent: true; alphaTest: 0.01; shader: flat;"
                animation="property: scale; to: 1.3 1.3 1.3; dur: 1500; easing: easeOutBack; startEvents: abrirPortal">
            </a-plane>

            <a-plane id="personajes" src="#personajes" position="-0.01 -0.1 -0.05" scale="0 0 0"
                material="transparent: true; alphaTest: 0.5; shader: flat;"
                animation="property: scale; to: 1.4 1.4 1.4; dur: 800; easing: easeOutBack; startEvents: abrirPortal"
                 animation__respirar="property: position; to: -0.01 -0.19 -0.05; dur: 2500; dir: alternate; loop: true; easing: easeInOutSine; startEvents: abrirPortal">
            </a-plane>
        `;
    }

    // 4. LÓGICA DE CONTROL
if (target1) {
    target1.addEventListener("targetFound", () => {
        console.log("Target 1 encontrado");
        if (btnPortal) {
            btnPortal.style.display = "block";
            setTimeout(() => {
                btnPortal.classList.add("aparecer-y-rebotar");
            }, 100);
        }
        if (!portalAbierto && vid5) {
            vid5.play().catch(e => console.log("Error Video:", e));
        }
    });

    target1.addEventListener("targetLost", () => {
        if (vid5) vid5.pause();
        if (btnPortal) {
            btnPortal.style.display = "none";
            btnPortal.classList.remove("aparecer-y-rebotar");
        }
    });
}

// EVENTO CLICK DEL BOTÓN
if (btnPortal) {
    btnPortal.addEventListener("click", () => {
        const videoIntro = document.querySelector("#video-intro");
        const piezas = contenedorPortal ? contenedorPortal.querySelectorAll("a-plane") : [];

        if (!portalAbierto) {
            // ACCIÓN: ABRIR
            if (vid5) {
                vid5.volume = 0.15; // Sonido lejano
                vid5.muted = false;
            }

            if (videoIntro) videoIntro.setAttribute("visible", "false");
            if (contenedorPortal) contenedorPortal.setAttribute("visible", "true");

            piezas.forEach(pieza => {
                if (pieza.id) {
                    pieza.setAttribute("visible", "true");
                    pieza.emit("abrirPortal");
                }
            });
            portalAbierto = true;
        } else {
            // ACCIÓN: CERRAR Y RESETEAR
            if (contenedorPortal) contenedorPortal.setAttribute("visible", "false");
            if (videoIntro) videoIntro.setAttribute("visible", "true");

            if (vid5) {
                vid5.volume = 1.0; // Sonido fuerte
                vid5.muted = false;
                vid5.play();
            }

            piezas.forEach(pieza => {
                if (pieza.id) {
                    pieza.setAttribute("scale", "0 0 0");
                    pieza.setAttribute("visible", "false");
                }
            });
            portalAbierto = false;
        }
    });
}

}); // CIERRE DEL window.addEventListener('load')