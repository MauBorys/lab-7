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

const alertPlaceholder = document.getElementById('liveAlertPlaceholder')
const appendAlert = (message, type) => {
  const wrapper = document.createElement('div')
  wrapper.innerHTML = [
    `<div class="alert theme-${type} cambio" role="alert">`,
    `   <p texto>${message}</p>`,
    '   <button type="button" class="btn-close ms-auto x" data-bs-dismiss="alert" aria-label="Close"></button>',
    '</div>'
  ].join('')

  alertPlaceholder.append(wrapper)
}

const alertTrigger = document.getElementById('liveAlertBtn')
if (alertTrigger) {
  alertTrigger.addEventListener('click', () => {
    appendAlert('Mensaje enviado', 'success')
  })
}