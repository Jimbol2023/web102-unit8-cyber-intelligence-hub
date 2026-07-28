function CommentList({ comments = [] }) {
  if (comments.length === 0) {
    return <p className="empty-message">No comments to display yet.</p>
  }

  return (
    <ul className="comment-list">
      {comments.map((comment) => (
        <li key={comment.id}>
          <p>{comment.content}</p>
          <time dateTime={comment.created_at}>
            {new Intl.DateTimeFormat(undefined, {
              dateStyle: 'medium',
              timeStyle: 'short',
            }).format(new Date(comment.created_at))}
          </time>
        </li>
      ))}
    </ul>
  )
}

export default CommentList
