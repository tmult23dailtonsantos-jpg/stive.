// ================== DEEP LINK: ABRIR POPUP A PARTIR DO ID NA URL ==================
function getUrlParameter(name) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(name);
}

function openPopupFromId() {
    const idParam = getUrlParameter('id');
    if (!idParam) return;

    const targetId = parseInt(idParam, 10);
    if (isNaN(targetId)) return;

    // Aguarda os marcadores serem criados (já existem no objeto 'markers')
    setTimeout(() => {
        const marker = markers[targetId];
        if (marker) {
            map.setView(marker.getLatLng(), 14);
            marker.openPopup();
        } else {
            // Fallback: procura nos dados originais
            const item = tourismData.find(t => t.id === targetId);
            if (item) {
                map.setView(item.coordinates, 14);
                L.popup()
                    .setLatLng(item.coordinates)
                    .setContent(`<b>${item.name}</b><br>${item.description.substring(0, 100)}...`)
                    .openOn(map);
            }
        }
    }, 800); // tempo suficiente para o mapa e marcadores estarem prontos
}

// Chamar a função depois do mapa estar inicializado (dentro do DOMContentLoaded existente)
// Basta acrescentar esta linha no final do evento DOMContentLoaded:
openPopupFromId();