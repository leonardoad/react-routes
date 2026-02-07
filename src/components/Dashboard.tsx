import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

type Users = Array<{ name: string, id: number }>;

export const Dashboard: React.FC = () => {
    const [users, setUsers] = useState<Users>([])

    useEffect(() => {
        const fetchUsers = async () => {

            const users = await fetch('https://jsonplaceholder.typicode.com/users').then(res => res.json())
            setUsers(users)


        }
        fetchUsers()
    }, [])

    return <>
        <h1>Dashboard</h1>
        <ul>
            {users.map(user => {
                return <li key={user.id}>
                    <Link to={`/dashboard/${user.id}`}>{user.name}</Link>
                </li>;
            })}
        </ul>
    </>
}