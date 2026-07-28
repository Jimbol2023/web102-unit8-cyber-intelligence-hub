import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import CommentForm from '../components/CommentForm'
import CommentList from '../components/CommentList'
import LoadingMessage from '../components/LoadingMessage'
import { supabase } from '../lib/supabaseClient'

function PostDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [post, setPost] = useState(null)
  const [comments, setComments] = useState([])
  const [loading, setLoading] = useState(true)
  const [upvoting, setUpvoting] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    let ignore = false

    async function loadPost() {
      setLoading(true)
      setError('')

      const [postResult, commentsResult] = await Promise.all([
        supabase
          .from('posts')
          .select('id, created_at, title, content, image_url, upvotes')
          .eq('id', id)
          .single(),
        supabase
          .from('comments')
          .select('id, created_at, content')
          .eq('post_id', id)
          .order('created_at', { ascending: true }),
      ])

      if (ignore) return

      if (postResult.error) {
        setError('This post could not be found.')
      } else if (commentsResult.error) {
        setError('The discussion could not be loaded.')
        setPost(postResult.data)
      } else {
        setPost(postResult.data)
        setComments(commentsResult.data ?? [])
      }
      setLoading(false)
    }

    loadPost()

    return () => {
      ignore = true
    }
  }, [id])

  async function handleUpvote() {
    setUpvoting(true)
    setError('')

    const { data, error: requestError } = await supabase
      .from('posts')
      .update({ upvotes: post.upvotes + 1 })
      .eq('id', post.id)
      .select('upvotes')
      .single()

    if (requestError) {
      setError('The upvote could not be saved. Please try again.')
    } else {
      setPost((current) => ({ ...current, upvotes: data.upvotes }))
    }
    setUpvoting(false)
  }

  async function handleDelete() {
    const confirmed = window.confirm('Delete this post and all of its comments?')
    if (!confirmed) return

    setDeleting(true)
    setError('')

    const { error: requestError } = await supabase
      .from('posts')
      .delete()
      .eq('id', post.id)

    if (requestError) {
      setError('The post could not be deleted. Please try again.')
      setDeleting(false)
      return
    }

    navigate('/')
  }

  function handleCommentAdded(comment) {
    setComments((current) => [...current, comment])
  }

  if (loading) {
    return <LoadingMessage message="Loading post…" />
  }

  if (!post) {
    return (
      <section className="empty-page">
        <p className="error-message" role="alert">{error}</p>
        <Link className="button button-primary" to="/">Return to feed</Link>
      </section>
    )
  }

  const createdAt = new Intl.DateTimeFormat(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(post.created_at))

  return (
    <section className="page-narrow">
      <Link className="text-link" to="/">← Back to feed</Link>
      <article className="panel detail-panel">
        <p className="eyebrow">{createdAt}</p>
        <h1>{post.title}</h1>
        {post.content && <p className="post-content">{post.content}</p>}
        {post.image_url && (
          <img className="post-image" src={post.image_url} alt={`Shared with “${post.title}”`} />
        )}
        {error && <p className="error-message" role="alert">{error}</p>}
        <div className="action-row">
          <button
            className="button button-primary"
            type="button"
            onClick={handleUpvote}
            disabled={upvoting || deleting}
          >
            ▲ {upvoting ? 'Saving…' : `${post.upvotes} upvotes`}
          </button>
          <Link className="button button-secondary" to={`/posts/${id}/edit`}>Edit post</Link>
          <button
            className="button button-danger"
            type="button"
            onClick={handleDelete}
            disabled={deleting || upvoting}
          >
            {deleting ? 'Deleting…' : 'Delete post'}
          </button>
        </div>
      </article>

      <section className="panel comments-panel" aria-labelledby="comments-heading">
        <h2 id="comments-heading">Discussion</h2>
        <CommentList comments={comments} />
        <CommentForm postId={post.id} onCommentAdded={handleCommentAdded} />
      </section>
    </section>
  )
}

export default PostDetail
