import UserCard from "./UserCard"
import { useEffect, useState } from 'react'

const Users = () => {
    const [users, setUsers] = useState([])
    const [loading, setLoading] = useState(true)



    useEffect(() => {
        const url =
            'https://jsonplaceholder.typicode.com/users'

        fetch(url)
            .then((response) => response.json())
            .then((data) => {
                setUsers(data || [])
                setLoading(false)
            })
            .catch((error) => {
                console.error('Error fetching users:', error)
                setLoading(false)
            })
    }, [])

    if (loading) {
        return <p>Loading users...</p>
    }

    if (!users.length) {
        return <p>No users available.</p>
    }

    return (
        <>
            <UserCard users={users} />
        </>
    )
}

export default Users