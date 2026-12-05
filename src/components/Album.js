import React, { useState } from "react";
import { connect } from "react-redux";
import { useNavigate } from "react-router-dom";
import { deleteAlbum } from "../actions";
import ConfirmModal from "./ConfirmModal";

function Album({ album, dispatch }) {
  const navigate = useNavigate();
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const handleConfirmDelete = () => {
    dispatch(deleteAlbum(album.id));
    setIsDeleteModalOpen(false);
  };

  const handleUpdate = () => {
    navigate("/update", { state: { album } });
  };

  return (
    <tr className="album-table-row">
      <td>{album.id}</td>
      <td>{album.userId}</td>
      <td>{album.title}</td>
      <td className="album-actions">
        <button className="update" onClick={handleUpdate}>Update</button>
        <button className="delete" onClick={() => setIsDeleteModalOpen(true)}>
          Delete
        </button>
        <ConfirmModal
          isOpen={isDeleteModalOpen}
          title="Delete Album"
          message={`Are you sure you want to delete "${album.title}"?`}
          confirmLabel="Delete"
          cancelLabel="Cancel"
          onConfirm={handleConfirmDelete}
          onCancel={() => setIsDeleteModalOpen(false)}
        />
      </td>
    </tr>
  );
}

export default connect()(Album);
