const UserCard = ({ users }) => {
    return (
        <>
            {users.map((user) => (
                <div key={user.id} className="container float-left my-3">
                    <div className="card" style={{ width: '18rem' }}>
                        <ul className="list-group list-group-flush">
                            <li className="list-group-item">{user.id}</li>
                            <li className="list-group-item">{user.name}</li>
                            <li className="list-group-item">{user.email}</li>
                            <li className="list-group-item">{user.phone}</li>
                        </ul>
                    </div>
                </div>
            ))}
        </>
    )
}

export default UserCard