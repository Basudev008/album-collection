import React, { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import Album from "./Album";
import Pagination from "./Pagination";
import { addAlbums } from "../actions";

const DEFAULT_ITEMS_PER_PAGE = 10;

function Home() {
  const dispatch = useDispatch();
  const albums = useSelector((state) => state.albums);
  const isLoadingState = useSelector((state) => state.isLoading);
  const isLoading = Boolean(isLoadingState) && albums.length === 0;

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(DEFAULT_ITEMS_PER_PAGE);

  useEffect(() => {
    dispatch(addAlbums());
  }, [dispatch]);

  const sortedAlbums = useMemo(
    () => [...albums].sort((a, b) => Number(b.id) - Number(a.id)),
    [albums]
  );

  const totalPages = Math.max(1, Math.ceil(sortedAlbums.length / itemsPerPage));
  const safeCurrentPage = Math.min(currentPage, totalPages);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const paginatedAlbums = useMemo(() => {
    const startIndex = (safeCurrentPage - 1) * itemsPerPage;
    return sortedAlbums.slice(startIndex, startIndex + itemsPerPage);
  }, [sortedAlbums, safeCurrentPage, itemsPerPage]);

  const handleItemsPerPageChange = (newSize) => {
    setItemsPerPage(newSize);
    setCurrentPage(1);
  };

  return (
    <div className="main-content">
      <table className="album-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>User ID</th>
            <th>Title</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {isLoading ? (
            <tr>
              <td colSpan={4} className="loading-container">
                <div className="loading-spinner"></div>
              </td>
            </tr>
          ) : sortedAlbums.length === 0 ? (
            <tr>
              <td colSpan={4} className="empty-state">
                <h2>No Albums Found</h2>
                <p>Click the "Add Album" button above to add your first album.</p>
              </td>
            </tr>
          ) : (
            paginatedAlbums.map((album, index) => (
              <Album album={album} key={`album-${album.id}-${index}`} />
            ))
          )}
        </tbody>
      </table>

      {!isLoading && sortedAlbums.length > 0 && (
        <Pagination
          currentPage={safeCurrentPage}
          totalItems={sortedAlbums.length}
          itemsPerPage={itemsPerPage}
          onPageChange={setCurrentPage}
          onItemsPerPageChange={handleItemsPerPageChange}
        />
      )}
    </div>
  );
}

export default Home;
