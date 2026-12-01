 var formulario = document.getElementById("formulario");
    var resultado = document.getElementById("mensaje-resultado");
 
    formulario.addEventListener("submit", function (evento) {
      evento.preventDefault();
 
      var nombre = document.getElementById("nombre").value;
      var correo = document.getElementById("correo").value;
      var mensaje = document.getElementById("mensaje").value;
 
      if (nombre === "" || correo === "" || mensaje === "") {
        resultado.style.color = "red";
        resultado.textContent = "Por favor, completa todos los campos.";
      } else {
        resultado.style.color = "green";
        resultado.textContent = "¡Gracias, " + nombre + "! Tu mensaje fue enviado (simulación).";
        formulario.reset();
      }
    });