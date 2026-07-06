import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

const PostById = () => {
  const { id } = useParams()
  const [post, setPost] = useState(null)
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const loadPostAndUser = async () => {
      setLoading(true)
      setError(null)

      try {
        const postResponse = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
        if (!postResponse.ok) {
          throw new Error('Post not found')
        }

        const postData = await postResponse.json()
        setPost(postData)

        const userResponse = await fetch(`https://jsonplaceholder.typicode.com/users/${postData.userId}`)
        if (!userResponse.ok) {
          throw new Error('User not found')
        }

        const userData = await userResponse.json()
        setUser(userData)
      } catch (err) {
        setError(err.message || 'Something went wrong')
      } finally {
        setLoading(false)
      }
    }

    if (id) {
      loadPostAndUser()
    }
  }, [id])

  if (loading) {
    return <p>Loading post...</p>
  }

  if (error) {
    return <p>{error}</p>
  }

  if (!post) {
    return <p>No post found.</p>
  }

  return (
    <div className="container mt-4">
      <h2>Post Details</h2>
      <h3>{post.title}</h3>
      <p>{post.body}</p>

      {user && (
        <div className="mt-3">
          <h4>Author</h4>
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Phone:</strong> {user.phone}</p>
        </div>
      )}
    </div>
  )
}

export default PostById