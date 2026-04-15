import AddTodo from "./components/AddTodo";
import TodoList from "./components/TodoList";

const App = () => {
  return (
    <div className="h-screen">
      <main>
        <AddTodo />
        <TodoList />
      </main>
    </div>
  );
};

export default App;
