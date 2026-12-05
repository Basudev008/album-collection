export const ADD_ALBUMS = "ADD_ALBUMS";
export const UPDATE_ALBUM = "UPDATE_ALBUM";
export const DELETE_ALBUM = "DELETE_ALBUM";
export const CLEAR_MESSAGE = "CLEAR_MESSAGE";
export const ADD_NEW_ALBUM = "ADD_NEW_ALBUM";

export function addAlbumToState(albums) {
  return {
    type: ADD_ALBUMS,
    albums,
  };
}

// addAlbums method is used to load all albums into Home component and this further dispatches addAlbumToState function
export function addAlbums() {
  return function (dispatch) {
    fetch(" https://jsonplaceholder.typicode.com/albums")
      .then((response) => response.json())
      .then((album) => {
        console.log(album);

        dispatch(addAlbumToState(album));
      });
  };
}

export function updateAlbumToState(album) {
  return {
    type: UPDATE_ALBUM,
    album,
  };
}

// updateAlbum method updates Redux immediately and syncs with the API in the background
export function updateAlbum(id, title, userId) {
  const updatedAlbum = {
    id: Number(id),
    title,
    userId: Number(userId),
  };

  return function (dispatch) {
    dispatch(updateAlbumToState(updatedAlbum));

    fetch(`https://jsonplaceholder.typicode.com/albums/${id}`, {
      method: "PUT",
      body: JSON.stringify(updatedAlbum),
      headers: {
        "Content-type": "application/json; charset=UTF-8",
      },
    }).catch((err) => {
      console.error("Failed to sync album update:", err);
    });
  };
}

export function deleteAlbumInState(id) {
  return {
    type: DELETE_ALBUM,
    id,
  };
}

// deleteAlbum method removes the album in Redux immediately and syncs with the API
export function deleteAlbum(id) {
  return function (dispatch) {
    dispatch(deleteAlbumInState(id));

    fetch(`https://jsonplaceholder.typicode.com/albums/${id}`, {
      method: "DELETE",
    }).catch((err) => {
      console.error("Failed to sync album delete:", err);
    });
  };
}

export function addNewAlbumToState(album) {
  return {
    type: ADD_NEW_ALBUM,
    album,
  };
}

// addAlbum method is used to add album this further dispatches addNewAlbumToState function
export function addAlbum(title, userId) {
  return function (dispatch) {
    fetch("https://jsonplaceholder.typicode.com/albums", {
      method: "POST",
      body: JSON.stringify({
        title,
        userId,
      }),
      headers: {
        "Content-type": "application/json; charset=UTF-8",
      },
    })
      .then((response) => response.json())
      .then((json) => {
        console.log("JSON", json);
        dispatch(addNewAlbumToState(json));
      });
  };
}

// this function is called to clear message variable in state
export function clearMessage() {
  return {
    type: CLEAR_MESSAGE,
  };
}
