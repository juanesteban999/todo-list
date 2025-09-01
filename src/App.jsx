import { useState } from "react";
import TodoItem from "./todoItem";

export default function App() {
  const [tarea, setTarea] = useState("");
  const [tareas, setTareas] = useState([]);

  // Maneja cambios en el input principal
  const handleChange = (e) => setTarea(e.target.value);

  // Agregar tarea
  const agregarTarea = () => {
    if (tarea.trim() === "") return;
    setTareas([...tareas, { texto: tarea, completada: false }]);
    setTarea("");
  };

  // Marcar como completada
  const toggleTarea = (index) => {
    const nuevasTareas = [...tareas];
    nuevasTareas[index].completada = !nuevasTareas[index].completada;
    setTareas(nuevasTareas);
  };

  // Eliminar tarea
  const eliminarTarea = (index) => {
    setTareas(tareas.filter((_, i) => i !== index));
  };

  // Editar tarea
  const editarTarea = (index, nuevoTexto) => {
    const nuevasTareas = [...tareas];
    nuevasTareas[index].texto = nuevoTexto;
    setTareas(nuevasTareas);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-start p-6 bg-gray-100">
      <h1 className="text-2xl font-bold mb-4">MI LISTA DE TAREAS REACT</h1>

      {/* Input y botón agregar */}
      <div className="flex mb-6">
        <input
          type="text"
          value={tarea}
          onChange={handleChange}
          placeholder="Escribe una tarea..."
          className="border p-2 rounded-l w-64"
        />
        <button
          onClick={agregarTarea}
          className="bg-blue-500 text-white px-4 rounded-r hover:bg-blue-600"
        >
          Agregar Tarea
        </button>
      </div>

      {/* Lista de tareas */}
      <div className="space-y-2 w-full max-w-md">
        {tareas.map((t, index) => (
          <TodoItem
            key={index}
            texto={t.texto}
            completada={t.completada}
            onToggle={() => toggleTarea(index)}
            onDelete={() => eliminarTarea(index)}
            onEdit={(nuevoTexto) => editarTarea(index, nuevoTexto)}
          />
        ))}
      </div>
    </div>
  );
}
