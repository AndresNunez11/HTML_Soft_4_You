function btn_ingresar()
{
    window.location.href="";
}

function mostrarPlanilla() {
    var lista = document.getElementById("id_pago");
    if (lista.classList.contains("cla_pago")) {
      lista.classList.remove("cla_pago");
      document.getElementById("div_feriados").classList.remove("contacto");
      document.getElementById("div_Releases").classList.remove("contacto");
      document.getElementById("div_feriados").classList.add("contactohide");
      document.getElementById("div_Releases").classList.add("contactohide");
    } else {
      lista.classList.add("cla_pago");
      document.getElementById("div_feriados").classList.remove("contactohide");
      document.getElementById("div_Releases").classList.remove("contactohide");
      document.getElementById("div_feriados").classList.add("contacto");
      document.getElementById("div_Releases").classList.add("contacto");
    }
  }
  
  function mostrarFeriados() {
    var lista = document.getElementById("id_Feriado");

    if (lista.classList.contains("cla_Feriado")) {
      lista.classList.remove("cla_Feriado");
      document.getElementById("div_planilla").classList.remove("contacto");
      document.getElementById("div_Releases").classList.remove("contacto");
      document.getElementById("div_planilla").classList.add("contactohide");
      document.getElementById("div_Releases").classList.add("contactohide");
    } else {
      lista.classList.add("cla_Feriado");
      document.getElementById("div_planilla").classList.remove("contactohide");
      document.getElementById("div_Releases").classList.remove("contactohide");
      document.getElementById("div_planilla").classList.add("contacto");
      document.getElementById("div_Releases").classList.add("contacto");

    }
  }
  
  function mostrarReleases() {
    var lista = document.getElementById("id_Releases");
    if (lista.classList.contains("cla_Releases")) {
      lista.classList.remove("cla_Releases");
      document.getElementById("div_planilla").classList.remove("contacto");
      document.getElementById("div_feriados").classList.remove("contacto");
      document.getElementById("div_planilla").classList.add("contactohide");
      document.getElementById("div_feriados").classList.add("contactohide");
    } else {
      lista.classList.add("cla_Releases");
      document.getElementById("div_planilla").classList.remove("contactohide");
      document.getElementById("div_feriados").classList.remove("contactohide");
      document.getElementById("div_planilla").classList.add("contacto");
      document.getElementById("div_feriados").classList.add("contacto");
    }
  }