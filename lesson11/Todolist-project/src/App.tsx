import React, { useState,type  KeyboardEvent } from 'react';
import './App.css';

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

const App: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [input, setInput] = useState<string>('');
  const [editingId, setEditingId] = useState<number | null>(null)
  const [editText, setEditText] = useState<string>('')

  const addTodo = (): void => {
    if (input.trim()) {
      const newTodo: Todo = {
        id: Date.now(),
        text: input,
        completed: false
      };
      setTodos([...todos, newTodo]);
      setInput('');
    }
  };

  const deleteTodo = (id: number): void => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const handleKeyPress = (e: KeyboardEvent<HTMLInputElement>): void => {
    if (e.key === 'Enter') {
      addTodo();
    }
  };

  const toggleComplete = (id: number): void => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  }

  const startEditing = (id: number, currentText: string): void => {
    setEditingId(id);
    setEditText(currentText);
  }

  const saveEdit = (id: number): void => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, text: editText } : todo
    ));
    setEditingId(null);
    setEditText('');
  }

  return (
    <div className="glass-card">
      <h2>Todolist-project</h2>
      <div className="input-group">
        <input 
          type="text" 
          placeholder="New task..." 
          value={input}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setInput(e.target.value)}
          onKeyDown={handleKeyPress}
        />
        <button onClick={addTodo}>Add</button>
      </div>

      <div className="todo-list">
        {todos.length === 0 ? (
          <p style={{ textAlign: 'center', opacity: 0.6 }}>No tasks yet.</p>
        ) : (
          todos.map(todo => (
            <div key={todo.id} className={`todo-item ${todo.completed ? "complete" : ""}`}>
              { editingId === todo.id ? (
                <div className='edit-mode'>
                  <input 
                    type="text" 
                    value={editText}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditText(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && saveEdit(todo.id)}
                  />
                  <button onClick={() => saveEdit(todo.id)}>Save</button>
                </div>
              ) : (
                <>
                <div className="text-section" onClick={() => toggleComplete(todo.id)}>
                  <span className="checkbox">{todo.completed ? '●' : '○'}</span>
                  <span className="todo-text">{todo.text}</span>
                </div>
                <div className="item-actions">
                  <button onClick={() => startEditing(todo.id,todo.text)} className="edit-btn">Edit</button>
                  <button onClick={() => deleteTodo(todo.id)} className="delete-btn">✕</button>
                </div>
                </>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default App;