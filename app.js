class Tarea {
    constructor(nombre) {
        this.id = Date.now();
        this.nombre = nombre;
        this.completada = false;
    }

    editar(nuevoNombre) {
        this.nombre = nuevoNombre;
    }
}

class GestorDeTareas {
    constructor() {
        this.tareas = JSON.parse(localStorage.getItem("tareas")) || [];
    }

    agregar(nombre) {
        this.tareas.push(new Tarea(nombre));
        this.guardar();
    }

    eliminar(id) {
        this.tareas = this.tareas.filter(t => t.id !== id);
        this.guardar();
    }

    editar(id, nuevoNombre) {
        this.tareas.forEach(t => {
            if (t.id === id) {
                t.editar(nuevoNombre);
            }
        });
        this.guardar();
    }

    guardar() {
        localStorage.setItem("tareas", JSON.stringify(this.tareas));
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const gestor = new GestorDeTareas();
    const lista = document.getElementById("listaTareas");
    const input = document.getElementById("tareaInput");
    const boton = document.getElementById("agregarBtn");
    const error = document.getElementById("error");

    const render = () => {
        lista.innerHTML = "";

        gestor.tareas.forEach(tarea => {
            const li = document.createElement("li");
            li.textContent = tarea.nombre;

            const btnEditar = document.createElement("button");
            btnEditar.textContent = "Editar";
            btnEditar.addEventListener("click", () => {
                const nuevo = prompt("Editar tarea:", tarea.nombre);
                if (nuevo && nuevo.trim() !== "") {
                    gestor.editar(tarea.id, nuevo.trim());
                    render();
                }
            });

            const btnEliminar = document.createElement("button");
            btnEliminar.textContent = "Eliminar";
            btnEliminar.addEventListener("click", () => {
                gestor.eliminar(tarea.id);
                render();
            });

            li.appendChild(btnEditar);
            li.appendChild(btnEliminar);
            lista.appendChild(li);
        });
    };

    boton.addEventListener("click", () => {
        const texto = input.value.trim();

        if (texto === "") {
            error.textContent = "No puedes agregar tareas vacías.";
            return;
        }

        error.textContent = "";
        gestor.agregar(texto);
        input.value = "";
        render();
    });

    render();
});
