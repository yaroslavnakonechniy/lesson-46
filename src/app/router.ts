import { createBrowserRouter } from 'react-router-dom'
import { HomePage } from '../pages/HomePage'
import { PostsPage } from '../pages/PostsPage'
import { PostPage } from '../pages/PostPage'

export const router = createBrowserRouter([
    {
        path: '/',
        Component: HomePage

    },
    {
        path: '/posts',
        //element: <PostsPage />,
        Component: PostsPage
    },
    {
        path: '/posts/:id',
        //element: <PostPage />,
        Component: PostPage
    },
])