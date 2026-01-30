function PostCard({ post, onSelect, onDelete }) {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    onDelete(post.id);
  };

  return (
    <div className="post-card" onClick={() => onSelect(post.id)}>
      <h2>{post.title}</h2>
      <p className="excerpt">{post.content}</p>
      <div className="meta">
        <span>{post.author}</span>
        <span>{formatDate(post.date)}</span>
      </div>
      <div className="actions">
        <button className="btn btn-danger" onClick={handleDelete}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default PostCard;
