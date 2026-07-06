import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

const PostById = () => {
  const { id } = useParams()
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const loadPost = async () => {
      setLoading(true)
      setError(null)

      try {
        const postResponse = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
        if (!postResponse.ok) {
          throw new Error('Post not found')
        }

        const postData = await postResponse.json()
        setPost(postData)
      } catch (err) {
        setError(err.message || 'Unable to load post')
      } finally {
        setLoading(false)
      }
    }

    if (id) {
      loadPost()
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
      <h2>{post.userId}</h2>
      <h2>{post.id}</h2>
      <h3>{post.title}</h3>
      <p>{post.body}</p>
    </div>
  )
}

export default PostById