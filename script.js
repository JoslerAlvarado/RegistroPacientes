let pacientes = [];
let indiceEditar = -1;

function registrarPaciente() {
  const nombre = document.getElementById('nombre').value.trim();
  const dni = document.getElementById('dni').value.trim();
  const telefono = document.getElementById('telefono').value.trim();
  const fechaNacimiento = document.getElementById('fechaNacimiento').value;
  const edad = document.getElementById('edad').value;
  const genero = document.getElementById('genero').value;
  const motivo = document.getElementById('motivo').value.trim();

  if (!nombre || !dni || !telefono || !fechaNacimiento || !edad || !genero || !motivo) {
    alert("Por favor, complete todos los campos.");
    return;
  }

  if (dni.length !== 8 || isNaN(dni)) {
    alert("El DNI debe tener 8 dígitos numéricos.");
    return;
  }

  if (telefono.length !== 9 || isNaN(telefono)) {
    alert("El teléfono debe tener 9 dígitos.");
    return;
  }

  const paciente = { nombre, dni, telefono, fechaNacimiento, edad, genero, motivo };

  if (indiceEditar === -1) {
    if (pacientes.some(p => p.dni === dni)) {
      alert("Ya existe un paciente con ese DNI.");
      return;
    }
    pacientes.push(paciente);
  } else {
    pacientes[indiceEditar] = paciente;
    indiceEditar = -1;
    document.getElementById('cancelarBtn').classList.add('d-none');
  }

  limpiarFormulario();
  mostrarPacientes();
}

function mostrarPacientes() {
  const tabla = document.getElementById('tablaPacientes');
  tabla.innerHTML = '';
  pacientes.forEach((p, i) => {
    tabla.innerHTML += `
      <tr>
        <td>${p.nombre}</td>
        <td>${p.dni}</td>
        <td>${p.telefono}</td>
        <td>${p.fechaNacimiento}</td>
        <td>${p.edad}</td>
        <td>${p.genero}</td>
        <td>${p.motivo}</td>
        <td>
          <button class="btn btn-warning btn-sm" onclick="editarPaciente(${i})">Editar</button>
          <button class="btn btn-danger btn-sm" onclick="eliminarPaciente(${i})">Eliminar</button>
        </td>
      </tr>`;
  });
}

function editarPaciente(i) {
  const p = pacientes[i];
  document.getElementById('nombre').value = p.nombre;
  document.getElementById('dni').value = p.dni;
  document.getElementById('telefono').value = p.telefono;
  document.getElementById('fechaNacimiento').value = p.fechaNacimiento;
  document.getElementById('edad').value = p.edad;
  document.getElementById('genero').value = p.genero;
  document.getElementById('motivo').value = p.motivo;
  indiceEditar = i;
  document.getElementById('cancelarBtn').classList.remove('d-none');
}

function eliminarPaciente(i) {
  if (confirm("¿Deseas eliminar este registro?")) {
    pacientes.splice(i, 1);
    mostrarPacientes();
  }
}

function cancelarEdicion() {
  limpiarFormulario();
  indiceEditar = -1;
  document.getElementById('cancelarBtn').classList.add('d-none');
}

function limpiarFormulario() {
  document.getElementById('formularioPaciente').reset();
  document.getElementById('edad').value = '';
  document.getElementById('nombre').focus();
}

function calcularEdad() {
  const fechaNacimiento = document.getElementById('fechaNacimiento').value;
  if (!fechaNacimiento) return;

  const hoy = new Date();
  const nacimiento = new Date(fechaNacimiento);
  let edad = hoy.getFullYear() - nacimiento.getFullYear();
  const mes = hoy.getMonth() - nacimiento.getMonth();

  if (mes < 0 || (mes === 0 && hoy.getDate() < nacimiento.getDate())) {
    edad--;
  }

  document.getElementById('edad').value = edad;
}

mostrarPacientes();
