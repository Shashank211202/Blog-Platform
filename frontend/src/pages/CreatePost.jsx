import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

const CreatePost = () => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tags, setTags] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const tagArray = tags.split(',').map((t) => t.trim()).filter(Boolean);
      const { data } = await api.post('/posts', { title, content, tags: tagArray });
      navigate(`/posts/${data._id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create post');
    }
  };

  return (
    <div className="form-container">
      <h2>Create New Post</h2>
      {error && <p className="error">{error}</p>}
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Title" value={title}
          onChange={(e) => setTitle(e.target.value)} required />
        <textarea placeholder="Write your post..." rows={10} value={content}
          onChange={(e) => setContent(e.target.value)} required />
        <input type="text" placeholder="Tags (comma separated)" value={tags}
          onChange={(e) => setTags(e.target.value)} />
        <button type="submit">Publish</button>
      </form>
    </div>
  );
};

export default CreatePost;
