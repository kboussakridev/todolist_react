import { Trash } from "lucide-react";

export type Status = "Urgente" | "Moyenne" | "Basse";

export type Todo = {
  id: number;
  text: string;
  status: Status;
};

type Props = {
  todo: Todo;
  onDelete: () => void;
  isSelected: boolean;
  onToggleSelect: (id: number) => void;
};

const TodoItem = ({ todo, onDelete, isSelected, onToggleSelect }: Props) => {
  return (
    <li className=" p-3">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={isSelected}
            onChange={() => onToggleSelect(todo.id)}
            className="checkbox checkbox-primary checkbox-sm"
          />
          <span className="font-bold">
            <span>{todo.text}</span>
          </span>
          <span
            className={`badge badge-soft 
              ${
                todo.status === "Urgente"
                  ? "badge-error"
                  : todo.status === "Moyenne"
                    ? "badge-warning"
                    : "badge-success"
              }`}
          >
            {todo.status}
          </span>
        </div>
        <button className="p-1" onClick={onDelete}>
          <Trash
            className="text-red-400 hover:text-red-600 transition-colors"
            size={18}
          />
        </button>
      </div>
    </li>
  );
};

export default TodoItem;
