import { useState, useEffect } from 'react';
import './App.css';

const API_URL = "https://todoproject-mvcl.onrender.com";

function App() {
  const [description, setDescription] = useState('');
  const [todos, setTodos] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState('');

  const getTodos = async () => {
    const response = await fetch(`${API_URL}/todos`);
    setTodos(await response.json());
  };

  const onSubmitForm = async (e) => {
    e.preventDefault();
    await fetch(`${API_URL}/todos`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ description })
    });
    setDescription("");
    getTodos();
  };

  const deleteTodo = async (id) => {
    await fetch(`${API_URL}/todos/${id}`, { method: "DELETE" });
    setTodos(todos.filter(todo => todo.todo_id !== id));
  };

  const updateTodo = async (e, id) => {
    e.preventDefault();
    await fetch(`${API_URL}/todos/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ description: editText })
    });
    setEditId(null);
    getTodos();
  };

  useEffect(() => { getTodos(); }, []);

  return (
    <div style={{ padding: '2rem', maxWidth: '600px', margin: 'auto', fontFamily: 'sans-serif' }}>
      <h1 style={{ textAlign: 'center', lineHeight: '1.5', marginBottom: '30px' }}>Todo List</h1>
      
      <form onSubmit={onSubmitForm} style={{ display: 'flex', gap: '10px', marginBottom: '30px' }}>
        <input 
          type="text" value={description} onChange={e => setDescription(e.target.value)}
          placeholder="Nhập công việc..." required style={{ flex: 1, padding: '10px' }}
        />
        <button type="submit" style={{ padding: '10px 20px', background: '#4CAF50', color: '#fff', border: 'none' }}>Thêm</button>
      </form>

      <ul style={{ listStyleType: 'none', padding: 0 }}>
        {todos.map(todo => (
          <li key={todo.todo_id} style={{ padding: '15px', borderBottom: '1px solid #ccc', display: 'flex', justifyContent: 'space-between' }}>
            {editId === todo.todo_id ? (
              <form onSubmit={(e) => updateTodo(e, todo.todo_id)} style={{ display: 'flex', flex: 1, gap: '10px' }}>
                <input type="text" value={editText} onChange={(e) => setEditText(e.target.value)} style={{ flex: 1 }} autoFocus/>
                <button type="submit">Lưu</button>
                <button type="button" onClick={() => setEditId(null)}>Hủy</button>
              </form>
            ) : (
              <>
                <span>{todo.description}</span>
                <div style={{ gap: '10px', display: 'flex' }}>
                  <button onClick={() => { setEditId(todo.todo_id); setEditText(todo.description); }}>Sửa</button>
                  <button onClick={() => deleteTodo(todo.todo_id)}>Xóa</button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;