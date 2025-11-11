import TodoList from "./components/TodoList.tsx";
import Header from "./components/Header.tsx";
import "./styles/App.css";
function App() {
  return (
    <div className="App">
      <Header />
      <TodoList />
    </div>
  );
}

export default App;
