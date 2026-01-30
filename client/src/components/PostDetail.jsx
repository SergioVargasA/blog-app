function PostDetail({ post, onBack, onEdit, onDelete }) {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="post-detail">
      <button className="btn btn-secondary back-btn" onClick={onBack}>
        Back to Posts
      </button>
      <h1>{post.title}</h1>
      <div className="meta">
        <span>By {post.author}</span>
        <span>{formatDate(post.date)}</span>
      </div>
      <div className="content">{post.content}</div>
      <div className="actions">
        <button className="btn btn-primary" onClick={onEdit}>
          Edit Post
        </button>
        <button className="btn btn-danger" onClick={onDelete}>
          Delete Post
        </button>
      </div>
    </div>
  );
}

export default PostDetail;
