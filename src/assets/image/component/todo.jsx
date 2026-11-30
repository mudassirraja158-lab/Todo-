import { blue } from "@mui/material/colors"
import { useState } from "react"
import Swal from "sweetalert2"
import "./todo.css"

function Todo() {

    const [value, setValue] = useState("")
    const [todos, setTodos] = useState([
        {
            value: "kashaf",
            disabled: true
        },
        {
            value: "Muzammil",
            disabled: true
        },



    ])
    const addTodo = () => {
        // console.log('skofsiufu');
        if (!value) {
            // alert("please enter todo...")

             Swal.fire({
                position: "center",
                icon: "error",
                title: "please enter todo...",
                showConfirmButton: false,
                timer: 2000})
        } else {
            const oldTodo = [...todos, { value, disabled: true }]
            setTodos(oldTodo)
            setValue("")
        }

    }
    const deleteAll = () => {
        setTodos([])
                 Swal.fire({
            position: "center",
            icon: "error",
            title: "All todos have been deleted!",
            showConfirmButton: false,
            timer: 2000
        });
    }
    const deleteTodo = (i) => {
        console.log(i);

        const oldTodo = [...todos]
        oldTodo.splice(i, 1)
        setTodos(oldTodo)

    }
    const editTodo = (i) => {
        // console.log(i);
        const oldTodo = [...todos]
        oldTodo.splice(i, 1, { ...value, disabled: false })
        setTodos(oldTodo)
        setValue("")

    }


















    return (
        <div>
            <h2 >Todo App!</h2>
            <input value={value} type="text"  placeholder="Enter todo...." onChange={(e) => setValue(e.target.value)} />
            <button onClick={addTodo}  >Add Todo</button>
            <button onClick={() => deleteAll()} >Delete All</button>

            <ul >
                {
                    todos.map((v, i) => {
                        return (
                            <li key={i}>
                                <input type="text" disabled={v.disabled} value={v.value} onChange={(e) => v.value = e.target.value} />
                                {



                                    v.disabled ? (
                                        <button onClick={() => editTodo(i)} >Edit</button>

                                    ) : (
                                        <button  onClick={() => {
                                            v.disabled = true
                                            setTodos([...todos])
                                             Swal.fire({
                                                position: "center",
                                                icon: "success",
                                                title: "your todo has been updated!",
                                                showConfirmButton: false,
                                                timer: 2000
                                            });
                                        }}>Update</button>
                                    )

                                }





                                <button onClick={() => deleteTodo(i)} >Delete</button>
                            </li>
                        )
                    })
                }

            </ul>

        </div>
    )
}

export default Todo