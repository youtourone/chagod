$(function () {
  const d = window.datos || {};
  $("#factura").text(d.factura || "");
  $("#fecha_salida_scu").text(d.fecha_salida_scu || "");
  $("#fecha_llegada_geo").text(d.fecha_llegada_geo || "");
  $("#fecha_salida_geo").text(d.fecha_salida_geo || "");
  $("#fecha_llegada_scu").text(d.fecha_llegada_scu || "");
  $("#hora_salida_scu").text(d.hora_salida_scu || "");
  $("#hora_llegada_geo").text(d.hora_llegada_geo || "");
  $("#hora_salida_geo").text(d.hora_salida_geo || "");
  $("#hora_llegada_scu").text(d.hora_llegada_scu || "");
  $("#person").text(d.person || "");
  $("#passport").text(d.passport || "");
  $("#category").text(d.category || "");
  $("#email").text(d.email || "");
  $("#nationality").text(d.nationality || "");
  $("#gender").text(d.gender || "");
  $("#phone").text(d.phone || "");

  const flightLegs = {
    outbound: [
      {
        cabin: d.cabina_ida_1 || "Clase económica (E)",
        flightNumber: d.vuelo_ida_1 || "821",
        origin: "SCU",
        originDate: d.fecha_salida_scu || $("#fecha_salida_scu").text().trim() || "2026-06-17",
        originTime: d.hora_salida_scu || $("#hora_salida_scu").text().trim() || "16:30",
        destination: d.escala_ida || "SDQ",
        destDate: d.fecha_escala_ida || d.fecha_salida_scu || "2026-06-17",
        destTime: d.hora_escala_ida || "17:45",
        duration: d.duracion_ida_1 || "01:15",
        airline: d.aerolinea || "Sky High",
        status: d.estado_vuelo || "Confirmed"
      },
      {
        cabin: d.cabina_ida_2 || "Clase económica (E)",
        flightNumber: d.vuelo_ida_2 || "764",
        origin: d.escala_ida || "SDQ",
        originDate: d.fecha_escala_ida || d.fecha_salida_scu || "2026-06-17",
        originTime: d.hora_salida_escala_ida || "19:00",
        destination: "GEO",
        destDate: d.fecha_llegada_geo || $("#fecha_llegada_geo").text().trim() || "2026-06-17",
        destTime: d.hora_llegada_geo || $("#hora_llegada_geo").text().trim() || "21:35",
        duration: d.duracion_ida_2 || "02:35",
        airline: d.aerolinea || "Sky High",
        status: d.estado_vuelo || "Confirmed"
      }
    ],
    inbound: [
      {
        cabin: d.cabina_vuelta_1 || "Clase económica (E)",
        flightNumber: d.vuelo_vuelta_1 || "765",
        origin: "GEO",
        originDate: d.fecha_salida_geo || $("#fecha_salida_geo").text().trim() || "2026-06-30",
        originTime: d.hora_salida_geo || $("#hora_salida_geo").text().trim() || "20:25",
        destination: d.escala_vuelta || "SDQ",
        destDate: d.fecha_escala_vuelta || d.fecha_salida_geo || "2026-06-30",
        destTime: d.hora_escala_vuelta || "22:55",
        duration: d.duracion_vuelta_1 || "02:30",
        airline: d.aerolinea || "Sky High",
        status: d.estado_vuelo || "Confirmed"
      },
      {
        cabin: d.cabina_vuelta_2 || "Clase económica (E)",
        flightNumber: d.vuelo_vuelta_2 || "820",
        origin: d.escala_vuelta || "SDQ",
        originDate: d.fecha_escala_vuelta_salida || d.fecha_llegada_scu || "2026-07-01",
        originTime: d.hora_salida_escala_vuelta || "08:15",
        destination: "SCU",
        destDate: d.fecha_llegada_scu || $("#fecha_llegada_scu").text().trim() || "2026-07-01",
        destTime: d.hora_llegada_scu || $("#hora_llegada_scu").text().trim() || "09:40",
        duration: d.duracion_vuelta_2 || "01:25",
        airline: d.aerolinea || "Sky High",
        status: d.estado_vuelo || "Confirmed"
      }
    ]
  };

  function renderFlightSegments(segments) {
    const html = segments
      .map(
        (seg) => `
        <div class="flight-segment-card">
          <div class="flight-segment-top">
            <div class="flight-segment-meta">
              <div>${seg.cabin}</div>
              <div>Flight: ${seg.flightNumber}</div>
            </div>
            <div class="flight-segment-status">
              <i class="fa-solid fa-check"></i> ${seg.status}
            </div>
          </div>
          <div class="flight-segment-route">
            <div>
              <div class="flight-point-code">${seg.origin}</div>
              <div class="flight-point-date">${seg.originDate}</div>
              <div class="flight-point-time">${seg.originTime}</div>
            </div>
            <div>
              <div class="flight-duration">${seg.duration}</div>
              <div class="flight-airline">${seg.airline}</div>
            </div>
            <div>
              <div class="flight-point-code">${seg.destination}</div>
              <div class="flight-point-date">${seg.destDate}</div>
              <div class="flight-point-time">${seg.destTime}</div>
            </div>
          </div>
        </div>
      `
      )
      .join("");

    $("#flightModalSegments").html(html);
  }

  $(".btn-details").on("click", function () {
    const leg = $(this).data("leg") || "outbound";
    renderFlightSegments(flightLegs[leg] || flightLegs.outbound);
    $("#flightDetailsModal").addClass("is-open").attr("aria-hidden", "false");
  });

  function closeFlightModal() {
    $("#flightDetailsModal").removeClass("is-open").attr("aria-hidden", "true");
  }

  $("#closeFlightModal").on("click", closeFlightModal);

  $("#flightDetailsModal").on("click", function (e) {
    if (e.target === this) {
      closeFlightModal();
    }
  });

  $(document).on("keydown", function (e) {
    if (e.key === "Escape" && $("#flightDetailsModal").hasClass("is-open")) {
      closeFlightModal();
    }
  });
});
```[cite: 4]

*Verificación:* Guarda `js/metodos.js` y abre `index.html` en tu navegador; los campos de la reserva (`#factura`, fechas, horas y pasajero) deben seguir cargando con normalidad y, al pulsar **View details**, debe abrirse el modal con los tramos[cite: 3, 4].

### Siguiente paso para subirlo a GitHub
Cuando confirmes que se ve y se cierra bien en el navegador, ejecuta en tu terminal dentro de la carpeta del proyecto:

```bash
git add index.html styles/section2.css js/metodos.js
git commit -m "Add flight details modal and segment data to metodos.js"
git push
