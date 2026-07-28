function PostForm({ values, onChange, onSubmit, submitLabel, disabled = false }) {
  return (
    <form className="panel form-stack" onSubmit={onSubmit}>
      <label htmlFor="title">
        Title <span aria-hidden="true">*</span>
      </label>
      <input
        id="title"
        name="title"
        type="text"
        value={values.title}
        onChange={onChange}
        placeholder="What would you like the community to know?"
        required
        maxLength="200"
        disabled={disabled}
      />

      <label htmlFor="content">Content <span className="optional">Optional</span></label>
      <textarea
        id="content"
        name="content"
        rows="8"
        value={values.content}
        onChange={onChange}
        placeholder="Share a safe, educational explanation…"
        disabled={disabled}
      />

      <label htmlFor="imageUrl">External image URL <span className="optional">Optional</span></label>
      <input
        id="imageUrl"
        name="imageUrl"
        type="url"
        value={values.imageUrl}
        onChange={onChange}
        placeholder="https://example.com/image.jpg"
        disabled={disabled}
      />

      <button className="button button-primary" type="submit" disabled={disabled}>
        {submitLabel}
      </button>
    </form>
  )
}

export default PostForm
