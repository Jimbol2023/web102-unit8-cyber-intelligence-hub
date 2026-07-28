import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import LoadingMessage from '../components/LoadingMessage'
import PostCard from '../components/PostCard'
import { supabase } from '../lib/supabaseClient'

function HomeFeed() {
  const [posts, setPosts] = useState([])
  const [search, setSearch] = useState('')
  const [sortBy, setSortBy] = useState('newest')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let ignore = false

    async function loadPosts() {
      setLoading(true)
      setError('')

      const { data, error: requestError } = await supabase
        .from('posts')
        .select('id, created_at, title, upvotes')

      if (ignore) return

      if (requestError) {
        setError('Posts could not be loaded. Please try again.')
      } else {
        setPosts(data ?? [])
      }
      setLoading(false)
    }

    loadPosts()

    return () => {
      ignore = true
    }
  }, [])

  const visiblePosts = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase()
    const filteredPosts = normalizedSearch
      ? posts.filter((post) => post.title.toLowerCase().includes(normalizedSearch))
      : posts

    return [...filteredPosts].sort((first, second) => {
      if (sortBy === 'upvotes') {
        return second.upvotes - first.upvotes || new Date(second.created_at) - new Date(first.created_at)
      }
      return new Date(second.created_at) - new Date(first.created_at)
    })
  }, [posts, search, sortBy])

  return (
    <section>
      <div className="hero">
        <p className="eyebrow">Community-powered defense</p>
        <h1>Share threats. Learn defenses. Build resilience.</h1>
        <p>Exchange safe, educational insights about security tools, blue team practices, and threat intelligence.</p>
        <Link className="button button-primary" to="/create">Create a post</Link>
      </div>

      <div className="feed-toolbar" aria-label="Feed controls">
        <label className="search-field" htmlFor="search">
          <span>Search by title</span>
          <input
            id="search"
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search posts…"
          />
        </label>
        <div className="sort-buttons" aria-label="Sort posts">
          <button
            className={`button button-secondary ${sortBy === 'newest' ? 'button-selected' : ''}`}
            type="button"
            onClick={() => setSortBy('newest')}
            aria-pressed={sortBy === 'newest'}
          >
            Newest
          </button>
          <button
            className={`button button-secondary ${sortBy === 'upvotes' ? 'button-selected' : ''}`}
            type="button"
            onClick={() => setSortBy('upvotes')}
            aria-pressed={sortBy === 'upvotes'}
          >
            Most upvoted
          </button>
        </div>
      </div>

      {loading && <LoadingMessage message="Loading community posts…" />}
      {error && <p className="error-message" role="alert">{error}</p>}
      {!loading && !error && visiblePosts.length === 0 && (
        <p className="empty-message">
          {search.trim() ? 'No posts match that title.' : 'No posts yet. Create the first one!'}
        </p>
      )}
      {!loading && !error && visiblePosts.length > 0 && (
        <div className="feed-grid">
          {visiblePosts.map((post) => <PostCard key={post.id} post={post} />)}
        </div>
      )}
    </section>
  )
}

export default HomeFeed
