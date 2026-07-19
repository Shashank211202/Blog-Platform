import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';
import { AuthContext } from '../context/AuthContext';

const PostDetail = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [error, setError] = useState('');
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const { data } = await api.get(`/posts/${id}`);
        setPost(data);
      } catch (err) {
        setError('Post not found');
      }
    };
    fetchPost();
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm('Delete this post?')) return;
    try {
      await api.delete(`/posts/${id}`);
      navigate('/');
    } catch (err) {
      setError('Failed to delete post');
    }
  };

  if (error) return <p className="error center-text">{error}</p>;
  if (!post) return <p className="center-text">Loading...</p>;

  const isOwner = user && post.author?._id === user._id;

  return (
    <div className="container">
      <h2>{post.title}</h2>
      <p className="meta">By {post.author?.name} on {new Date(post.createdAt).toLocaleDateString()}</p>
      <p className="post-content">{post.content}</p>
      {post.tags?.length > 0 && (
        <div className="tags">
          {post.tags.map((tag, i) => <span key={i} className="tag">{tag}</span>)}
        </div>
      )}
      {isOwner && (
        <div className="actions">
          <Link to={`/edit/${post._id}`}><button>Edit</button></Link>
          <button onClick={handleDelete} className="btn-danger">Delete</button>
        </div>
      )}
    </div>
  );
};

export default PostDetail;
