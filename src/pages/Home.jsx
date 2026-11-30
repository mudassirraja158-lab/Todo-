import { useEffect, useState } from "react";
import './Home.css';
import {
  db,
  collection,
  addDoc,
  onSnapshot,
  deleteDoc,
  doc,
  writeBatch,
  getDocs,
  updateDoc
} from "../config/firbaseconfig";

function Home() {

  const [todo, setTodo] = useState([]);
  const [value, setValue] = useState("");
  const [editId, setEditId] = useState(null);

  // Get Todos from Firebase
  useEffect(() => {

    const unsubscribe = onSnapshot(
      collection(db, "Upskill-db"),
      (snapshot) => {

        const todoList = snapshot.docs.map((element) => ({
          id: element.id,
          ...element.data()
        }));

        setTodo(todoList);
      }
    );

    return () => unsubscribe();

  }, []);


  // Add Todo
  const addTodo = async () => {

    if (!value.trim()) {
      console.log("Please enter a todo");
      return;
    }

    try {

      await addDoc(collection(db, "Upskill-db"), {
        text: value
      });

      setValue("");

      console.log("Todo Added Successfully");

    } catch (error) {
      console.log(error);
    }

  };


  // Edit Todo
  const editTodo = (item) => {

    setValue(item.text);
    setEditId(item.id);

  };


  // Update Todo
  const updateTodo = async () => {

    if (!value.trim()) {
      console.log("Please enter a todo");
      return;
    }

    try {

      await updateDoc(doc(db, "Upskill-db", editId), {
        text: value
      });

      setValue("");
      setEditId(null);

      console.log("Todo Updated Successfully");

    } catch (error) {
      console.log(error);
    }

  };


  // Delete Single Todo
  const deleteTodo = async (item) => {

    try {

      await deleteDoc(doc(db, "Upskill-db", item.id));

      console.log("Todo Deleted");

    } catch (error) {
      console.log(error);
    }

  };


  // Delete All Todos
 const deleteAll = async () => {
  if (todo.length === 0) {
    alert("No Todos Found");
    return;
  }

  try {
    const querySnapshot = await getDocs(
      collection(db, "Upskill-db")
    );

    const batch = writeBatch(db);

    querySnapshot.forEach((doc) => {
      batch.delete(doc.ref);
    });

    await batch.commit();

    console.log("All Todos Deleted Successfully");
    alert("All Todos Deleted Successfully!");

  } catch (error) {
    console.log(error);
  }
};


  return (

    <div>

      <h1>My Todo App</h1>

      {/* Input */}

      <input
        type="text"
        placeholder="Enter your Todo"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />


      {/* Add / Update Button */}

      {editId === null ? (

        <button onClick={addTodo}>
          Add Todo
        </button>

      ) : (

        <button onClick={updateTodo}>
          Update Todo
        </button>

      )}


      {/* Delete All Button */}

      <button onClick={deleteAll}>
        Delete All
      </button>


      {/* Todo List */}

      <ul>

        {todo.map((item) => (

          <li key={item.id}>

            {item.text}

            <button onClick={() => editTodo(item)}>
              Edit
            </button>

            <button onClick={() => deleteTodo(item)}>
              Delete
            </button>

          </li>

        ))}

      </ul>

    </div>

  );

}

export default Home;



