import { useEffect, useState } from "react"


function Users()
{
    const [users , SetUsers] = useState([]);
    
    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/users')
        .then(res => res.json())
        .then(data => SetUsers(data));
    } , [])

    return (
        <>
            <h2>User List</h2>
            {users.map(u => <p key={u.id}>{u.email}</p>)}

        </>
    )
}

export default Users