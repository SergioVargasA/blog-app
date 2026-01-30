import { useState, useEffect } from "react";
import PostList from "./components/PostList";
import PostDetail from "./components/PostDetail";
import PostForm from "./components/PostForm";

function App() {
  const [posts, setPosts] = useState([]);
  const [selectedPost, setSelectedPost] = useState(null);
  const [isCreating, setIsCreating] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchPosts = async () => {
    try {
      const response = await fetch("/posts");
      const data = await response.json();
      setPosts(data);
    } catch (error) {
      console.error("Error fetching posts:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleSelectPost = async (id) => {
    try {
      const response = await fetch(`/posts/${id}`);
      const data = await response.json();
      setSelectedPost(data);
      setIsEditing(false);
    } catch (error) {
      console.error("Error fetching post:", error);
    }
  };

  const handleCreatePost = async (postData) => {
    try {
      const response = await fetch("/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(postData),
      });
      if (response.ok) {
        await fetchPosts();
        setIsCreating(false);
      }
    } catch (error) {
      console.error("Error creating post:", error);
    }
  };

  const handleUpdatePost = async (postData) => {
    try {
      const response = await fetch(`/posts/${selectedPost.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(postData),
      });
      if (response.ok) {
        const updatedPost = await response.json();
        setSelectedPost(updatedPost);
        await fetchPosts();
        setIsEditing(false);
      }
    } catch (error) {
      console.error("Error updating post:", error);
    }
  };

  const handleDeletePost = async (id) => {
    if (!window.confirm("Are you sure you want to delete this post?")) return;

    try {
      const response = await fetch(`/posts/${id}`, { method: "DELETE" });
      if (response.ok) {
        await fetchPosts();
        if (selectedPost?.id === id) {
          setSelectedPost(null);
        }
      }
    } catch (error) {
      console.error("Error deleting post:", error);
    }
  };

  const handleBack = () => {
    setSelectedPost(null);
    setIsEditing(false);
    setIsCreating(false);
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="app">
      <header className="header">
        <h1>Blog Posts</h1>
        {!isCreating && !selectedPost && (
          <button className="btn btn-primary" onClick={() => setIsCreating(true)}>
            New Post
          </button>
        )}
      </header>

      <main className="main">
        {isCreating ? (
          <PostForm onSubmit={handleCreatePost} onCancel={handleBack} />
        ) : selectedPost ? (
          isEditing ? (
            <PostForm
              post={selectedPost}
              onSubmit={handleUpdatePost}
              onCancel={() => setIsEditing(false)}
            />
          ) : (
            <PostDetail
              post={selectedPost}
              onBack={handleBack}
              onEdit={() => setIsEditing(true)}
              onDelete={() => handleDeletePost(selectedPost.id)}
            />
          )
        ) : (
          <PostList
            posts={posts}
            onSelect={handleSelectPost}
            onDelete={handleDeletePost}
          />
        )}
      </main>
    </div>
  );
}

export default App;
