function LoadingMessage({ message = 'Loading…' }) {
  return <p className="status-message" role="status">{message}</p>
}

export default LoadingMessage
