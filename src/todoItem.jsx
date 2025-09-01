import { useState } from "react";
import { TrashIcon, PencilSquareIcon } from "@heroicons/react/24/solid";

export default function TodoItem({ texto, completada, onToggle, onDelete, onEdit }) {
  const [editando, setEditando] = useState(false);
  const [nuevoTexto, setNuevoTexto] = useState(texto);

  const handleEdit = () => {
    if (editando && nuevoTexto.trim() !== "") {
      onEdit(nuevoTexto);
    }
    setEditando(!editando);
  };

  return (
    <div className="flex items-center justify-between p-3 bg-white shadow-sm rounded">
      {editando ? (
        <input
          type="text"
          value={nuevoTexto}
          onChange={(e) => setNuevoTexto(e.target.value)}
          className="border p-1 rounded w-full mr-2"
        />
      ) : (
        <span className={completada ? "line-through text-gray-500" : ""}>
          {texto}
        </span>
      )}

      <div className="flex items-center gap-2">
        {/* Checkbox */}
        <input
          type="checkbox"
          checked={completada}
          onChange={onToggle}
          className="w-4 h-4"
        />

        {/* Botón editar */}
        <button onClick={handleEdit}>
          <PencilSquareIcon className="w-5 h-5 text-gray-500 hover:text-blue-600" />
        </button>

        {/* Botón eliminar */}
        <button onClick={onDelete}>
          <TrashIcon className="w-5 h-5 text-gray-500 hover:text-red-800" />
        </button>
      </div>
    </div>
  );
}
