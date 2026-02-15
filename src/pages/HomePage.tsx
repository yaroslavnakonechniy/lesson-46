import { Link } from 'react-router-dom'

export const HomePage = () => {
  return (
    <Link to="/posts">
      <button>Show Posts</button>
    </Link>
  )
}