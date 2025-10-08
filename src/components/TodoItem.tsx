import React from 'react';
import { Trash2 } from 'lucide-react';
import { Todo } from '../types';

interface TodoItemProps {
  todo: Todo;
  onToggleComplete: (id: string) => void;
  onDelete: (id: string) => void;
}

const TodoItem: React.FC<TodoItemProps> = ({ todo, onToggleComplete, onDelete }) => {
  return (
    <div className="flex items-center justify-between p-4 bg-white rounded-lg shadow-sm mb-3 last:mb-0 transition-all duration-200 hover:shadow-md border border-gray-100">
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          className="form-checkbox h-5 w-5 text-blue-600 rounded focus:ring-blue-500 cursor-pointer transition-colors duration-200"
          checked={todo.completed}
          onChange={() => onToggleComplete(todo.id)}
          aria-label={`Mark task "${todo.text}" as ${todo.completed ? 'incomplete' : 'complete'}`}
        />
        <span className={`text-lg ${todo.completed ? 'line-through text-gray-500' : 'text-gray-800'} break-words max-w-[calc(100%-60px)]`}>
          {todo.text}
        </span>
      </div>
      <button
        onClick={() => onDelete(todo.id)}
        className="text-red-500 hover:text-red-700 p-2 rounded-full hover:bg-red-50 transition-all duration-200 active:scale-95 focus:outline-none focus:ring-2 focus:ring-red-500"
        aria-label={`Delete task: ${todo.text}`}
      >
        <Trash2 size={20} />
      </button>
    </div>
  );
};

export default TodoItem;
