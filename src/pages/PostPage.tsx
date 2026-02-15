import { useParams, Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useGetPostByIdQuery } from '../services/postsApi'

export const PostPage = () => {
  const { id } = useParams()

  const {
    data: post,
    isLoading,
    error,
  } = useGetPostByIdQuery(Number(id))

  if (isLoading) return <p>Loading post...</p>

  if (error) return <p>Error</p>

  if (post) {
    toast.success(`The post "${post.id}" `)
  }

  return (
    <>
      <Link to="/posts">← Back on PostsPage</Link>

      <h2>{post?.title}</h2>
      <p>{post?.body}</p>
    </>
  )
}