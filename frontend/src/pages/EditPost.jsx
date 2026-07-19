import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';

const EditPost = () => {
  const { id } = useParams();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tags, setTags] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const { data } = await api.get(`/posts/${id}`);
        setTitle(data.title);
        setContent(data.content);
        setTags((data.tags || []).join(', '));
      } catch (err) {
        setError('Failed to load post');
      }
    };
    fetchPost();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const tagArray = tags.split(',').map((t) => t.trim()).filter(Boolean);
      await api.put(`/posts/${id}`, { title, content, tags: tagArray });
      navigate(`/posts/${id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update post');
    }
  };

  return (
    <div className="form-container">
      <h2>Edit Post</h2>
      {error && <p className="error">{error}</p>}
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Title" value={title}
          onChange={(e) => setTitle(e.target.value)} required />
        <textarea placeholder="Write your post..." rows={10} value={content}
          onChange={(e) => setContent(e.target.value)} required />
        <input type="text" placeholder="Tags (comma separated)" value={tags}
          onChange={(e) => setTags(e.target.value)} />
        <button type="submit">Update</button>
      </form>
    </div>
  );
};

export default EditPost;
