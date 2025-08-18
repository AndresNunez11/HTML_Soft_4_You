function mostrarEmpleados() {
  var lista = document.getElementById("id_emple");
  if (lista.classList.contains("cla_emple")) {
    lista.classList.remove("cla_emple");
  } else {
    lista.classList.add("cla_emple");
  }
}

function mostrarProveedores() {
  var lista = document.getElementById("id_prove");
  if (lista.classList.contains("cla_prove")) {
    lista.classList.remove("cla_prove");
  } else {
    lista.classList.add("cla_prove");
  }
}

function mostrarClientes() {
  var lista = document.getElementById("id_cli");
  if (lista.classList.contains("cla_cli")) {
    lista.classList.remove("cla_cli");
  } else {
    lista.classList.add("cla_cli");
  }
}

