import "./App.css";
import { useState } from "react";
import Axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

import Swal from "sweetalert2";
//import withReactContent from "sweetalert2-react-content";

//const Noti = withReactContent(Swal);

function App() {
  const [nombre, setNombre] = useState("");
  const [edad, setEdad] = useState();
  const [pais, setPais] = useState("");
  const [cargo, setCargo] = useState("");
  const [anios, setAnios] = useState();

  const [editar, setEditar] = useState(false);
  const [nuevoUsuario, setNuevoUsuario] = useState(false);
  const [id, setId] = useState();

  const [empleadosList, setEmpleados] = useState([]);

  const add = () => {
    if (nombre && edad && pais && cargo && anios) {
      Axios.post("http://localhost:3001/create", {
        nombre: nombre,
        edad: edad,
        pais: pais,
        cargo: cargo,
        anios: anios,
      })
        .then(() => {
          limpiarCampos();
          Swal.fire({
            title: "<strong>Registro Exitoso!</strong>",
            html: "<i>Empleado: <strong>" + nombre + "</strong></i>",
            icon: "success",
            timer: 3000,
          });
        })
        .catch((error) => {
          Swal.fire({
            title: "<strong>Fallo en el servidor!</strong>",
            html: "<i>Error:[" + error + "]</i>",
            icon: "warning",
            timer: 3000,
          });
        });
    } else {
      Swal.fire({
        title: "<strong>Debe llenar todos los campos!</strong>",
        html: "<i>:[Aviso!]</i>",
        icon: "warning",
        timer: 3000,
      });
    }
  };

  const update = () => {
    Axios.put("http://localhost:3001/update", {
      id: id,
      nombre: nombre,
      edad: edad,
      pais: pais,
      cargo: cargo,
      anios: anios,
    })
      .then(() => {
        Swal.fire({
          title: "<strong>Empleado Actualizado!</strong>",
          html: "<i>Empleado: <strong>[" + id + "] " + nombre + "</strong></i>",
          icon: "success",
          timer: 2000,
        });
        getEmpleados();
        limpiarCampos();
      })
      .catch((error) => {
        Swal.fire({
          title: "<strong>Fallo en el servidor!</strong>",
          html: "<i>Error:[" + error + "]</i>",
          icon: "warning",
          timer: 3000,
        });
      });
  };

  const eliminar = (val) => {
    Swal.fire({
      title: "<strong>Confirme eliminacion!!</strong>",
      html:
        "<i>Empleado: <strong>["
        + val.id
        + "] "
        + val.nombre
        + "</strong>?</i>",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Si, eliminarlo!",
    })
      .then((result) => {
        if (result.isConfirmed) {
          Axios.delete(`http://localhost:3001/eliminar/${val.id}`)
            .then(() => {
              getEmpleados();
              limpiarCampos();
              Swal.fire({
                title: "<strong>Empleado eliminado con éxito!</strong>",
                html: "<i>Eliminado: [" + val.nombre + "]</i>",
                icon: "success",
                timer: 3000,
              });
            })
            .catch((error) => {
              Swal.fire({
                icon: "error",
                title: "Oops...",
                text: "No se logro eliminar",
                footer:
                  JSON.parse(JSON.stringify(error)).message === "Network Error"
                    ? "Intente más tarde"
                    : JSON.parse(JSON.stringify(error)).message,
                timer: 3000,
              });
            });
        }
      })
      .catch((error) => {
        Swal.fire({
          title: "<strong>Fallo en el servidor!</strong>",
          html: "<i>Error:[" + error + "]</i>",
          icon: "error",
          timer: 3000,
        });
      });
  };

  const limpiarCampos = () => {
    setNombre("");
    setEdad("");
    setPais("");
    setCargo("");
    setAnios("");
    setId("");
    setEditar(false);
    setNuevoUsuario(false);
    const myfrm = document.getElementById("myForm");
    myfrm.style.display = "none";
  };

  function cancelAdd() {
    setNuevoUsuario(false);
    const myfrm = document.getElementById("myForm");
    myfrm.style.display = "none";
  }

  function showInsert() {
    const myfrm = document.getElementById("myForm");
    setNuevoUsuario(true);
    setEditar(false);

    myfrm.style.display = "block";
  }

  const editarEmpleado = (val) => {
    const myfrm = document.getElementById("myForm");
    //cancelAdd();
    myfrm.style.display = "block";
    setEditar(true);

    setNombre(val.nombre);
    setEdad(val.edad);
    setPais(val.pais);
    setCargo(val.cargo);
    setAnios(val.anios);
    setId(val.id);
  };

  const getEmpleados = () => {
    Axios.get("http://localhost:3001/empleados")
      .then((response) => {
        setEmpleados(response.data);
      })
      .catch((error) => {
        /*Swal.fire({
          title: "<strong>Fallo en el servidor!</strong>",
          html: "<i>Error:[" + error + "]</i>",
          icon: "warning",
          timer: 3000,
        });*/
      });
  };

  getEmpleados();

  return (
    <div className="container">
      <div className="card text-center">
        <div className="card-header">Gestión de empleados</div>
        <div
          //className="card-body"
          className="collapse"
          id="myForm"
        >
          <div className="input-group mb-3">
            <span
              className="input-group-text"
              id="basic-addon1"
            >
              Nombre:
            </span>
            <input
              type="text"
              onChange={(event) => setNombre(event.target.value)}
              className="form-control"
              placeholder="Ingrese nombre"
              value={nombre}
              aria-label="Username"
              aria-describedby="basic-addon1"
            />
          </div>
          <div className="input-group mb-3">
            <span
              className="input-group-text"
              id="basic-addon1"
            >
              Edad:
            </span>
            <input
              onChange={(event) => setEdad(event.target.value)}
              type="number"
              className="form-control"
              placeholder="Ingrese Edad"
              value={edad}
              aria-label="Edad"
              aria-describedby="basic-addon1"
            />
          </div>

          <div className="input-group mb-3">
            <span
              className="input-group-text"
              id="basic-addon1"
            >
              País:
            </span>
            <input
              type="text"
              onChange={(event) => setPais(event.target.value)}
              className="form-control"
              placeholder="Ingrese Pais"
              value={pais}
              aria-label="Pais"
              aria-describedby="basic-addon1"
            />
          </div>

          <div className="input-group mb-3">
            <span
              className="input-group-text"
              id="basic-addon1"
            >
              Cargo:
            </span>
            <input
              type="text"
              onChange={(event) => setCargo(event.target.value)}
              className="form-control"
              placeholder="Ingrese Cargo"
              aria-label="Cargo"
              value={cargo}
              aria-describedby="basic-addon1"
            />
          </div>

          <div className="input-group mb-3">
            <span
              className="input-group-text"
              id="basic-addon1"
            >
              Experiencia:
            </span>
            <input
              onChange={(event) => setAnios(event.target.value)}
              type="number"
              className="form-control"
              placeholder="Ingrese Experiencia"
              aria-label="Experiencia"
              value={anios}
              aria-describedby="basic-addon1"
            />
          </div>
        </div>
        <div className="card-footer text-muted">
          {editar ? (
            <div>
              <button
                className="btn btn-info m-2 "
                onClick={update}
              >
                Actualizar Empleado
              </button>
              <button
                className="btn btn-warning m-2"
                onClick={limpiarCampos}
              >
                Cancelar
              </button>
            </div>
          ) : (
            <span></span>
          )}
          {nuevoUsuario ? (
            <div className="card-footer text-muted">
              <button
                className="btn btn-warning m-2"
                onClick={add}
              >
                Registrar Empleado
              </button>
              <button
                className="btn btn-warning m-2"
                onClick={cancelAdd}
              >
                Cancelar
              </button>
            </div>
          ) : (
            <span></span>
          )}
        </div>
      </div>
      <div className="card text-center">
        <div className="card-header">Listado de empleados</div>
        <div className="card-footer text-muted">
          <div className="text-end">
            {!nuevoUsuario ? (
              <button
                //data-toggle="collapse"
                //data-target="#myForm"
                className="btn btn-warning"
                onClick={showInsert}
              >
                Crear Nuevo Empleado
              </button>
            ) : (
              <span></span>
            )}
          </div>
        </div>

        <table className="table table-striped">
          <thead>
            <tr>
              <th scope="col">Id</th>
              <th scope="col">Nombre</th>
              <th scope="col">Edad</th>
              <th scope="col">País</th>
              <th scope="col">Cargo</th>
              <th scope="col">Experiencia</th>
              <th scope="col">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {empleadosList.map((val, key) => {
              return (
                <tr key={val.id}>
                  <td>{val.id}</td>
                  <td>{val.nombre}</td>
                  <td>{val.edad}</td>
                  <td>{val.pais}</td>
                  <td>{val.cargo}</td>
                  <td>{val.anios}</td>
                  <td>
                    <div
                      className="btn-group"
                      role="group"
                      aria-label="Basic example"
                    >
                      <button
                        type="button"
                        className="btn btn-info"
                        onClick={() => {
                          editarEmpleado(val);
                        }}
                      >
                        Editar
                      </button>
                      <button
                        type="button"
                        className="btn btn-danger"
                        onClick={() => {
                          eliminar(val);
                        }}
                      >
                        Eliminar
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;
