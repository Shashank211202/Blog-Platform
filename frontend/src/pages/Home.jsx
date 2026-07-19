import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const { data } = await api.get('/posts');
        setPosts(data);
      } catch (err) {
        setError('Failed to load posts');
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  if (loading) return <p className="center-text">Loading posts...</p>;
  if (error) return <p className="error center-text">{error}</p>;

  return (
    <div className="container">
      <h2>All Posts</h2>
      {posts.length === 0 && <p>No posts yet. Be the first to write one!</p>}
      <div className="post-list">
        {posts.map((post) => (
          <div key={post._id} className="post-card">
            <h3><Link to={`/posts/${post._id}`}>{post.title}</Link></h3>
            <p className="meta">By {post.author?.name || 'Unknown'} on {new Date(post.createdAt).toLocaleDateString()}</p>
            <p>{post.content.substring(0, 150)}{post.content.length > 150 ? '...' : ''}</p>
            {post.tags?.length > 0 && (
              <div className="tags">
                {post.tags.map((tag, i) => <span key={i} className="tag">{tag}</span>)}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
