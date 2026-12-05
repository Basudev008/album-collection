import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { updateAlbum } from "../actions";

function UpdateAlbum() {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const album = location.state?.album;

  const [id, setId] = useState(album?.id || "");
  const [title, setTitle] = useState(album?.title || "");
  const [userId, setUserId] = useState(album?.userId || "");

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(updateAlbum(id, title, userId));
    navigate("/");
  };

  return (
    <div className="main-content">
      <div className="middle-box">
        <h2>Update Album</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>ID</label>
            <input
              type="number"
              value={id}
              onChange={(e) => setId(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>User ID</label>
            <input
              type="number"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              required
            />
          </div>
          <div className="form-actions">
            <button type="submit" className="primary-btn">Update Album</button>
            <button type="button" className="cancel-btn" onClick={() => navigate("/")}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default UpdateAlbum;