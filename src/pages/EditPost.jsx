import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import LoadingMessage from '../components/LoadingMessage'
import PostForm from '../components/PostForm'
import { supabase } from '../lib/supabaseClient'

const initialValues = { title: '', content: '', imageUrl: '' }

function EditPost() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [values, setValues] = useState(initialValues)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    let ignore = false

    async function loadPost() {
      const { data, error: requestError } = await supabase
        .from('posts')
        .select('title, content, image_url')
        .eq('id', id)
        .single()

      if (ignore) return

      if (requestError) {
        setError('This post could not be loaded.')
      } else {
        setValues({
          title: data.title,
          content: data.content ?? '',
          imageUrl: data.image_url ?? '',
        })
      }
      setLoading(false)
    }

    loadPost()

    return () => {
      ignore = true
    }
  }, [id])

  function handleChange(event) {
    setValues((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setSubmitting(true)
    setError('')

    const { error: requestError } = await supabase
      .from('posts')
      .update({
        title: values.title.trim(),
        content: values.content.trim() || null,
        image_url: values.imageUrl.trim() || null,
      })
      .eq('id', id)

    if (requestError) {
      setError('The post could not be updated. Please try again.')
      setSubmitting(false)
      return
    }

    navigate(`/posts/${id}`)
  }

  return (
    <section className="page-narrow">
      <Link className="text-link" to={`/posts/${id}`}>← Back to post</Link>
      <p className="eyebrow">Post #{id}</p>
      <h1>Update post</h1>
      {loading && <LoadingMessage message="Loading post…" />}
      {error && <p className="error-message" role="alert">{error}</p>}
      {!loading && (
        <PostForm
          values={values}
          onChange={handleChange}
          onSubmit={handleSubmit}
          submitLabel={submitting ? 'Saving…' : 'Save changes'}
          disabled={submitting || Boolean(error)}
        />
      )}
    </section>
  )
}

export default EditPost
