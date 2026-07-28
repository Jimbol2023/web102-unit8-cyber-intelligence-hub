import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import CreatePost from './pages/CreatePost'
import EditPost from './pages/EditPost'
import HomeFeed from './pages/HomeFeed'
import NotFound from './pages/NotFound'
import PostDetail from './pages/PostDetail'
import './App.css'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomeFeed />} />
        <Route path="create" element={<CreatePost />} />
        <Route path="posts/:id" element={<PostDetail />} />
        <Route path="posts/:id/edit" element={<EditPost />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App
