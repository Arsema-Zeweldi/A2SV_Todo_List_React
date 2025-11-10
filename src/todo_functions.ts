import type TodoListItem from "./todo_interface";

const LOCAL_STORAGE_KEY = "todoListItems";

const TodoListFunctions = {
  allItems(): TodoListItem[] {
    const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (stored) {
      return (JSON.parse(stored) as TodoListItem[]).filter(
        (item) => !item.completed
      );
    }
    return [];
  },

  addItem(item: TodoListItem): void {
    const items = this.allItems();
    items.push(item);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(items));
  },

  updateItem(updatedItem: TodoListItem): void {
    const items = this.allItems().map((item) =>
      item.id === updatedItem.id ? updatedItem : item
    );
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(items));
  },

  deleteItem(id: number): void {
    const items = this.allItems().filter((item) => item.id !== id);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(items));
  },
};
export default TodoListFunctions;
