import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";


export const DashboardItem: React.FC = () => {
    const { id } = useParams();
    const [todos, setTodos] = useState<Array<{ title: string, completed: boolean }>>([])


    useEffect(() => {
        const fetchData = async () => {
            const todos = await fetch(`https://jsonplaceholder.typicode.com/user/${id}/todos`).then(r => r.json())
            setTodos(todos)
        }
        fetchData()
    }, [id])

    if (!todos) return null;

    return <>
        <h1>Dashboard Item {id}</h1>
        <ul>
            {todos.map(todo => {
                return <li style={{ color: todo.completed ? 'grey' : "white" }}>{todo.title}</li>
            })}
        </ul>
    </>
}