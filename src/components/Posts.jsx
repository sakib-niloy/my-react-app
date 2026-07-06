import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const Posts = () => {
    const [posts, setPosts] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const url = 'https://jsonplaceholder.typicode.com/posts'

        fetch(url)
            .then((response) => response.json())
            .then((data) => {
                setPosts(Array.isArray(data) ? data : [])
            })
            .catch((error) => {
                console.error('Error fetching posts:', error)
            })
            .finally(() => {
                setLoading(false)
            })
    }, [])

    if (loading) {
        return <p>Loading posts...</p>
    }

    return (
        <>
            <h2>Posts Page</h2>
            <div className="container">
                <table className="table table-bordered">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Title</th>
                            <th>Body</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {posts.map((post) => (
                            <tr key={post.id}>
                                <td>{post.id}</td>
                                <td>{post.title}</td>
                                <td>{post.body}</td>
                                <td>
                                    <Link to={`/posts/post-by-id/${post.id}`}>View Details</Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </>
    )
}

export default Posts