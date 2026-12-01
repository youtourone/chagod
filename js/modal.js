$(document).ready(function() {
    
    // ==========================================
    // MODAL IZQUIERDO
    // ==========================================
    
    // Abrir modal izquierdo
    $('#izq-details').on('click', function(e) {
        e.preventDefault();
        $('#flightModal').addClass('active');
    });

    // Cerrar modal izquierdo con la "X"
    $('#closeModal').on('click', function() {
        $('#flightModal').removeClass('active');
    });

    // Cerrar modal izquierdo haciendo clic en el fondo
    $('#flightModal').on('click', function(e) {
        if (e.target === this) {
            $(this).removeClass('active');
        }
    });

    // ==========================================
    // MODAL DERECHO
    // ==========================================
    
    // Abrir modal derecho
    $('#der-details').on('click', function(e) {
        e.preventDefault();
        $('#flightModalRight').addClass('active');
    });

    // Cerrar modal derecho con la "X"
    $('#closeModalRight').on('click', function() {
        $('#flightModalRight').removeClass('active');
    });

    // Cerrar modal derecho haciendo clic en el fondo
    $('#flightModalRight').on('click', function(e) {
        if (e.target === this) {
            $(this).removeClass('active');
        }
    });

    // ==========================================
    // CERRAR CON LA TECLA ESCAPE (Para ambos)
    // ==========================================
    $(document).on('keydown', function(e) {
        if (e.key === "Escape") {
            $('#flightModal').removeClass('active');
            $('#flightModalRight').removeClass('active');
        }
    });

});