import {
  ADD_ALBUMS,
  UPDATE_ALBUM,
  CLEAR_MESSAGE,
  DELETE_ALBUM,
  ADD_NEW_ALBUM,
} from "../actions";

//contains albums array, loading flag, and message variable for notification
const initialState = {
  albums: [],
  message: null,
  isLoading: true,
};

export default function albumCollection(state = initialState, action) {
  switch (action.type) {
    case ADD_ALBUMS:
      // if albums have already been loaded do not update state,
      if (state.albums.length !== 0) {
        return state.isLoading ? { ...state, isLoading: false } : state;
      }
      // if it is not loaded, add albums sorted by latest ID first
      return {
        ...state,
        albums: [...action.albums].sort((a, b) => Number(b.id) - Number(a.id)),
        isLoading: false,
      };
    case UPDATE_ALBUM:
      const updatedAlbum = state.albums.map((album) => {
        if (Number(album.id) === Number(action.album.id)) {
          return action.album;
        }
        return album;
      });
      return {
        ...state,
        albums: updatedAlbum,
        message: "Album updated successfully",
      };
    case CLEAR_MESSAGE:
      return {
        ...state,
        message: null,
      };
    case DELETE_ALBUM:
      const newAlbum = state.albums.filter((album) => album.id !== action.id);
      return {
        ...state,
        albums: newAlbum,
        message: "Album deleted successfully",
      };
    case ADD_NEW_ALBUM:
      return {
        ...state,
        albums: [action.album, ...state.albums],
        message: "Album added successfully",
      };
    default:
      return state;
  }
}
