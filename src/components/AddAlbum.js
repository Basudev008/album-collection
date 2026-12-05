import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addAlbum } from "../actions";

function AddAlbum() {
  const [title, setTitle] = useState("");
  const [userId, setUserId] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(addAlbum(title, userId));
    navigate("/");
  };

  return (
    <div className="main-content">
      <div className="middle-box">
        <h2>Add New Album</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>User ID</label>
            <input
              type="number"
              placeholder="Enter user ID"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>Title</label>
            <input
              type="text"
              placeholder="Enter album title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>
          <div className="form-actions">
            <button type="submit" className="primary-btn">Add Album</button>
            <button type="button" className="cancel-btn" onClick={() => navigate("/")}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddAlbum;