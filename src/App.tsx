import TodoList from "./components/TodoList.tsx";
import "./styles/App.css";
function App() {
  return (
    <div className="App">
      <h1 className="header">My Todo List</h1>
      <TodoList />
    </div>
  );
}

export default App;
