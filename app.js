var estudiantes = JSON.parse(localStorage.getItem("estudiantes")) || [];

function mostrar(id) {
  document.getElementById("examen").style.display = "none";
  document.getElementById("estudiantes").style.display = "none";
  document.getElementById(id).style.display = "block";

  if (id === "estudiantes") {
    mostrarTabla();
  }
}

function mostrarTabla() {
  var tbody = document.getElementById("tabla");
  var mensaje = document.getElementById("msg-tabla");

  tbody.innerHTML = "";

  if (estudiantes.length === 0) {
    mensaje.textContent = "No hay estudiantes registrados.";
    mensaje.className = "err";
    return;
  }

  mensaje.textContent = "";

  for (var i = 0; i < estudiantes.length; i++) {
    var e = estudiantes[i];

    tbody.innerHTML +=
      "<tr>" +
        "<td>" + e.id + "</td>" +
        "<td>" + e.nombre + "</td>" +
        "<td>" + e.email + "</td>" +
        "<td>" + (e.genero || "—") + "</td>" +
        "<td>" + e.fecha + "</td>" +
        "<td>" +
          "<button class='btn-editar' onclick='editar(" + i + ")'>Editar</button>" +
          "<button class='btn-eliminar' onclick='eliminar(" + i + ")'>Eliminar</button>" +
        "</td>" +
      "</tr>";
  }
}

function guardar() {
  var id     = document.getElementById("f-id").value.trim();
  var nombre = document.getElementById("f-nombre").value.trim();
  var email  = document.getElementById("f-email").value.trim();
  var genero = document.getElementById("f-genero").value;
  var fecha  = document.getElementById("f-fecha").value;
  var idx    = parseInt(document.getElementById("idx").value);
  var msg    = document.getElementById("msg-form");

  if (id === "" || nombre === "" || email === "" || fecha === "") {
    msg.textContent = "Completa todos los campos obligatorios.";
    msg.className = "err";
    return;
  }

  if (idx === -1) {

    for (var i = 0; i < estudiantes.length; i++) {
      if (estudiantes[i].id === id) {
        msg.textContent = "Ya existe un estudiante con esa identificación.";
        msg.className = "err";
        return;
      }
    }

    estudiantes.push({ id: id, nombre: nombre, email: email, genero: genero, fecha: fecha });

  } else {
    estudiantes[idx] = { id: id, nombre: nombre, email: email, genero: genero, fecha: fecha };
  }

  localStorage.setItem("estudiantes", JSON.stringify(estudiantes));

  msg.textContent = "Guardado correctamente.";
  msg.className = "ok";

  limpiar();
  mostrarTabla();
}

function editar(i) {
  var e = estudiantes[i];

  document.getElementById("f-id").value     = e.id;
  document.getElementById("f-nombre").value = e.nombre;
  document.getElementById("f-email").value  = e.email;
  document.getElementById("f-genero").value = e.genero;
  document.getElementById("f-fecha").value  = e.fecha;
  document.getElementById("idx").value      = i;

  document.getElementById("titulo-form").textContent = "Editar Estudiante";
}

function eliminar(i) {
  var confirmar = confirm("¿Eliminar a " + estudiantes[i].nombre + "?");

  if (confirmar) {
    estudiantes.splice(i, 1);
    localStorage.setItem("estudiantes", JSON.stringify(estudiantes));
    mostrarTabla();
  }
}

function limpiar() {
  document.getElementById("f-id").value     = "";
  document.getElementById("f-nombre").value = "";
  document.getElementById("f-email").value  = "";
  document.getElementById("f-genero").value = "";
  document.getElementById("f-fecha").value  = "";
  document.getElementById("idx").value      = "-1";
  document.getElementById("titulo-form").textContent = "Nuevo Estudiante";
}

function verificar() {
  var doc = document.getElementById("doc-examen").value.trim();
  var msg = document.getElementById("msg-examen");

  if (doc === "") {
    msg.textContent = "Ingresa tu documento.";
    msg.className = "err";
    return;
  }

  var encontrado = false;

  for (var i = 0; i < estudiantes.length; i++) {
    if (estudiantes[i].id === doc) {
      encontrado = true;
      break;
    }
  }

  if (encontrado) {
    msg.textContent = "✅ Verificado. Puedes iniciar el examen.";
    msg.className = "ok";
  } else {
    msg.textContent = "❌ No puedes realizar el examen porque no estás registrado.";
    msg.className = "err";
  }
}
