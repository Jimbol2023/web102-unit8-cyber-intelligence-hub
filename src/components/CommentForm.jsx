import { useState } from 'react'
import { supabase } from '../lib/supabaseClient'

function CommentForm({ postId, onCommentAdded }) {
  const [content, setContent] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    setSubmitting(true)
    setError('')

    const { data, error: requestError } = await supabase
      .from('comments')
      .insert({ post_id: postId, content: content.trim() })
      .select('id, created_at, content')
      .single()

    if (requestError) {
      setError('The comment could not be added. Please try again.')
      setSubmitting(false)
      return
    }

    onCommentAdded(data)
    setContent('')
    setSubmitting(false)
  }

  return (
    <form className="comment-form" onSubmit={handleSubmit}>
      <label htmlFor="comment">Add to the discussion</label>
      <textarea
        id="comment"
        rows="4"
        value={content}
        onChange={(event) => setContent(event.target.value)}
        placeholder="Share a safe, constructive response…"
        required
        disabled={submitting}
      />
      {error && <p className="error-message" role="alert">{error}</p>}
      <button className="button button-primary" type="submit" disabled={submitting || !content.trim()}>
        {submitting ? 'Adding…' : 'Add comment'}
      </button>
    </form>
  )
}

export default CommentForm
