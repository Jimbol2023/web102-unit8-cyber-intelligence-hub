import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PostForm from '../components/PostForm'
import { supabase } from '../lib/supabaseClient'

const initialValues = { title: '', content: '', imageUrl: '' }

function CreatePost() {
  const navigate = useNavigate()
  const [values, setValues] = useState(initialValues)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  function handleChange(event) {
    setValues((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setSubmitting(true)
    setError('')

    const { data, error: requestError } = await supabase
      .from('posts')
      .insert({
        title: values.title.trim(),
        content: values.content.trim() || null,
        image_url: values.imageUrl.trim() || null,
      })
      .select('id')
      .single()

    if (requestError) {
      setError('The post could not be created. Please try again.')
      setSubmitting(false)
      return
    }

    navigate(`/posts/${data.id}`)
  }

  return (
    <section className="page-narrow">
      <p className="eyebrow">Share intelligence</p>
      <h1>Create a new post</h1>
      <p className="page-intro">Keep posts fictional, educational, and focused on responsible defense.</p>
      {error && <p className="error-message" role="alert">{error}</p>}
      <PostForm
        values={values}
        onChange={handleChange}
        onSubmit={handleSubmit}
        submitLabel={submitting ? 'Creating…' : 'Create post'}
        disabled={submitting}
      />
    </section>
  )
}

export default CreatePost
