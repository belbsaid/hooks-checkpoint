import React, { useState } from 'react';

export default function AddMovie({ onAddMovie }) {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    posterURL: '',
    rating: 5
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'rating' ? parseFloat(value) : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.title || !formData.description || !formData.posterURL) {
      alert('Please fill in all fields');
      return;
    }

    const newMovie = {
      id: Date.now(),
      ...formData
    };

    onAddMovie(newMovie);
    
    // Reset form
    setFormData({
      title: '',
      description: '',
      posterURL: '',
      rating: 5
    });
    
    setIsOpen(false);
  };

  return (
    <div className="add-movie-container">
      {!isOpen ? (
        <button 
          className="add-movie-btn"
          onClick={() => setIsOpen(true)}
        >
          <span className="btn-icon">+</span>
          Add New Movie
        </button>
      ) : (
        <div className="add-movie-form-wrapper">
          <div className="form-header">
            <h3>Add New Movie</h3>
            <button 
              className="close-btn"
              onClick={() => setIsOpen(false)}
            >
              ✕
            </button>
          </div>
          
          <form onSubmit={handleSubmit} className="add-movie-form">
            <div className="form-group">
              <label htmlFor="title">Title</label>
              <input
                id="title"
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Enter movie title"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="description">Description</label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Enter movie description"
                rows="3"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="posterURL">Poster URL</label>
              <input
                id="posterURL"
                type="url"
                name="posterURL"
                value={formData.posterURL}
                onChange={handleChange}
                placeholder="https://example.com/poster.jpg"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="rating">
                Rating: {formData.rating.toFixed(1)}
              </label>
              <input
                id="rating"
                type="range"
                name="rating"
                min="0"
                max="10"
                step="0.1"
                value={formData.rating}
                onChange={handleChange}
              />
              <div className="rating-labels">
                <span>0</span>
                <span>5</span>
                <span>10</span>
              </div>
            </div>

            <div className="form-actions">
              <button type="button" onClick={() => setIsOpen(false)} className="cancel-btn">
                Cancel
              </button>
              <button type="submit" className="submit-btn">
                Add Movie
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
