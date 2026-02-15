import { useNavigate, Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useGetPostsQuery } from '../services/postsApi'

export const PostsPage = () => {
  const { data, isLoading, error } = useGetPostsQuery()
  const navigate = useNavigate()

  if (isLoading) return <p>Loading...</p>

  if (error) {
    toast.error('Failed to load posts')
    return <p>Error</p>
  }

  if(data) {
    toast.success(' The POSTS have been loaded ')
  }

  return (
    <ul> 
      <Link to="/">← Back on HomePage</Link>
      {data?.slice(0, 10).map(post => (
        <li key={post.id}>
          <h3>{post.title}</h3>
          <p>{post.body}</p>

          <button onClick={() => navigate(`/posts/${post.id}`)}>
            Open Post
          </button>
        </li>
      ))}
    </ul>
  )
}