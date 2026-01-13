$(document).ready(function() {
    
    // --- 1. CONFIGURACIÓN INICIAL (Base de datos simulada) ---
    
    // Verificamos si ya existe un saldo guardado, si no, lo iniciamos en 0
    let saldo = localStorage.getItem('alke_wallet_saldo');
    if (saldo === null) {
        saldo = 0; // Saldo inicial por defecto si es usuario nuevo
        localStorage.setItem('alke_wallet_saldo', saldo);
    } else {
        saldo = parseFloat(saldo); // Convertimos el texto guardado a número
    }

    // Datos de usuario para login
    const usuarioCorrecto = "usuario@alke.com";
    const passCorrecto = "123456";


    // --- 2. FUNCIONES REUTILIZABLES ---

    // Función para actualizar el texto del saldo en cualquier página
    function actualizarVisualizacionSaldo() {
        // Buscamos elementos con ID 'balance' o 'balance-display'
        if ($("#balance").length) {
            $("#balance").text(saldo.toLocaleString('es-CL')); // Formato moneda Chile
        }
        if ($("#balance-display").length) {
            $("#balance-display").text(saldo.toLocaleString('es-CL'));
        }
    }

    // Llamamos a esta función apenas carga la página
    actualizarVisualizacionSaldo();


    // --- 3. LÓGICA POR PÁGINA ---

    // A) PANTALLA LOGIN (login.html)
    $("#login-form").on("submit", function(e) {
        e.preventDefault();
        
        let email = $("#email").val();
        let pass = $("#password").val();

        if (email === usuarioCorrecto && pass === passCorrecto) {
            window.location.href = "menu.html";
        } else {
            $("#error-message").removeClass("d-none").hide().fadeIn();
        }
    });

    // B) PANTALLA DEPOSITO (deposit.html)
    $("#deposit-form").on("submit", function(e) {
        e.preventDefault();
        
        // Obtener valor y asegurar que es número
        let monto = parseFloat($("#deposit-amount").val());

        if (isNaN(monto) || monto <= 0) {
            alert("Por favor ingresa un monto válido.");
            return;
        }

        // Lógica de negocio: Sumar
        saldo += monto;
        
        // Guardar en "Base de datos" (localStorage)
        localStorage.setItem('alke_wallet_saldo', saldo);

        // Feedback Visual
        $("#deposit-message").removeClass("d-none").hide().fadeIn();
        $("#deposit-form")[0].reset(); // Limpiar formulario
        
        // Esperar 2 segundos y volver al menú (Opcional, pero buena UX)
        setTimeout(function() {
            window.location.href = "menu.html";
        }, 2000);
    });

    // C) PANTALLA ENVIAR DINERO (sendmoney.html)
    $("#send-form").on("submit", function(e) {
        e.preventDefault();

        let monto = parseFloat($("#send-amount").val());

        if (isNaN(monto) || monto <= 0) {
            alert("Monto inválido");
            return;
        }

        // Lógica de negocio: Validar fondos suficientes
        if (monto > saldo) {
            $("#send-success").addClass("d-none");
            $("#send-error").removeClass("d-none").text("Fondos insuficientes. Tu saldo es: $" + saldo);
        } else {
            // Restar
            saldo -= monto;
            localStorage.setItem('alke_wallet_saldo', saldo);

            $("#send-error").addClass("d-none");
            $("#send-success").removeClass("d-none").hide().fadeIn();
            $("#send-form")[0].reset(); // Limpiar formulario
            
            // Actualizar el saldo mostrado en la alerta informativa inmediatamente
            actualizarVisualizacionSaldo();
            
            setTimeout(function() {
                window.location.href = "menu.html";
            }, 2000);
        }
    });
});