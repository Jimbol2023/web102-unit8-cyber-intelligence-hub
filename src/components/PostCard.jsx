import { Link } from 'react-router-dom'

function PostCard({ post }) {
  const createdAt = new Intl.DateTimeFormat(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(post.created_at))

  return (
    <article className="post-card">
      <p className="eyebrow">{createdAt}</p>
      <h2><Link to={`/posts/${post.id}`}>{post.title}</Link></h2>
      <div className="post-card-footer">
        <span aria-label={`${post.upvotes} upvotes`}>▲ {post.upvotes} upvotes</span>
        <Link className="text-link" to={`/posts/${post.id}`}>View post →</Link>
      </div>
    </article>
  )
}

export default PostCard
