import React from "react";
import { render, screen, fireEvent, waitFor, within } from "@testing-library/react";
import { Provider } from "react-redux";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { applyMiddleware, createStore } from "redux";
import thunk from "redux-thunk";

import Home from "./Home";
import UpdateAlbum from "./UpdateAlbum";
import Notification from "./Notification";
import albumCollection from "../reducers";
import { addAlbumToState } from "../actions";

function createTestAlbums(count) {
  return Array.from({ length: count }, (_, idx) => ({
    id: idx + 1,
    userId: 1,
    title: `Album ${idx + 1}`,
  }));
}

function renderHomeWithStore(preloadedState) {
  const store = createStore(
    albumCollection,
    preloadedState,
    applyMiddleware(thunk)
  );
  return {
    store,
    ...render(
      <Provider store={store}>
        <MemoryRouter>
          <Home />
        </MemoryRouter>
      </Provider>
    ),
  };
}

describe("albumCollection reducer sorting", () => {
  test("sorts ADD_ALBUMS by latest ID first and clears loading", () => {
    const initialState = { albums: [], message: null, isLoading: true };
    const nextState = albumCollection(
      initialState,
      addAlbumToState([
        { id: 1, userId: 1, title: "First" },
        { id: 3, userId: 1, title: "Third" },
        { id: 2, userId: 1, title: "Second" },
      ])
    );

    expect(nextState.isLoading).toBe(false);
    expect(nextState.albums.map((a) => a.id)).toEqual([3, 2, 1]);
  });
});

describe("Home sorting and pagination", () => {
  let originalFetch;

  beforeEach(() => {
    originalFetch = global.fetch;
    global.fetch = jest.fn(() =>
      Promise.resolve({
        json: () => Promise.resolve(createTestAlbums(25)),
      })
    );
  });

  afterEach(() => {
    global.fetch = originalFetch;
    jest.restoreAllMocks();
  });

  test("renders albums sorted by latest ID first with 10 per page", async () => {
    renderHomeWithStore();

    await waitFor(() => {
      expect(screen.getByText("Album 25")).toBeInTheDocument();
    });

    expect(screen.getByText("Album 16")).toBeInTheDocument();
    expect(screen.queryByText("Album 15")).not.toBeInTheDocument();
    expect(screen.getByText("Showing 1–10 of 25")).toBeInTheDocument();

    const rows = screen.getAllByRole("row").slice(1); // exclude header
    expect(rows).toHaveLength(10);
    expect(rows[0]).toHaveTextContent("25");
    expect(rows[9]).toHaveTextContent("16");
  });

  test("navigates across pages and changes items per page", async () => {
    renderHomeWithStore();

    await waitFor(() => {
      expect(screen.getByText("Album 25")).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole("button", { name: "2" }));
    expect(screen.getByText("Showing 11–20 of 25")).toBeInTheDocument();
    expect(screen.getByText("Album 15")).toBeInTheDocument();
    expect(screen.getByText("Album 6")).toBeInTheDocument();
    expect(screen.queryByText("Album 25")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    expect(screen.getByText("Showing 21–25 of 25")).toBeInTheDocument();
    expect(screen.getByText("Album 5")).toBeInTheDocument();
    expect(screen.getByText("Album 1")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Next" })).toBeDisabled();

    fireEvent.change(screen.getByLabelText("Albums per page"), {
      target: { value: "20" },
    });
    expect(screen.getByText("Showing 1–20 of 25")).toBeInTheDocument();
    expect(screen.getByText("Album 25")).toBeInTheDocument();
    expect(screen.getByText("Album 6")).toBeInTheDocument();
  });

  test("confirms delete via modal, clamps page, and shows delete notification", async () => {
    global.fetch = jest.fn((url, options) => {
      if (options?.method === "DELETE") {
        return Promise.resolve({ json: () => Promise.resolve({}) });
      }
      return Promise.resolve({
        json: () => Promise.resolve(createTestAlbums(11)),
      });
    });

    const store = createStore(albumCollection, undefined, applyMiddleware(thunk));
    render(
      <Provider store={store}>
        <MemoryRouter>
          <Notification />
          <Home />
        </MemoryRouter>
      </Provider>
    );

    await waitFor(() => {
      expect(screen.getByText("Album 11")).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole("button", { name: "2" }));
    expect(screen.getByText("Showing 11–11 of 11")).toBeInTheDocument();
    expect(screen.getByText("Album 1")).toBeInTheDocument();

    // Clicking Delete opens modal dialog without deleting immediately
    fireEvent.click(screen.getByRole("button", { name: "Delete" }));
    const dialog = screen.getByRole("dialog");
    expect(dialog).toBeInTheDocument();
    expect(dialog).toHaveTextContent('Are you sure you want to delete "Album 1"?');

    // Cancel keeps the album
    fireEvent.click(within(dialog).getByRole("button", { name: "Cancel" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.getByText("Album 1")).toBeInTheDocument();

    // Confirming delete removes the album, clamps page, and displays notification
    fireEvent.click(screen.getByRole("button", { name: "Delete" }));
    const confirmDialog = screen.getByRole("dialog");
    fireEvent.click(within(confirmDialog).getByRole("button", { name: "Delete" }));

    await waitFor(() => {
      expect(screen.getByText("Showing 1–10 of 10")).toBeInTheDocument();
    });
    expect(screen.getByRole("status")).toHaveTextContent("Album deleted successfully");
    expect(screen.getByText("Album 11")).toBeInTheDocument();
    expect(screen.getByText("Album 2")).toBeInTheDocument();
  });

  test("updates album immediately and shows update notification", async () => {
    global.fetch = jest.fn((url, options) => {
      if (options?.method === "PUT") {
        // Simulate a slow network response to verify optimistic immediate update
        return new Promise(() => {});
      }
      return Promise.resolve({
        json: () => Promise.resolve(createTestAlbums(5)),
      });
    });

    const store = createStore(albumCollection, undefined, applyMiddleware(thunk));
    render(
      <Provider store={store}>
        <MemoryRouter initialEntries={["/"]}>
          <Notification />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/update" element={<UpdateAlbum />} />
          </Routes>
        </MemoryRouter>
      </Provider>
    );

    await waitFor(() => {
      expect(screen.getByText("Album 5")).toBeInTheDocument();
    });

    // Click Update on the first row (Album 5)
    fireEvent.click(screen.getAllByRole("button", { name: "Update" })[0]);
    expect(screen.getByRole("heading", { name: "Update Album" })).toBeInTheDocument();

    const titleInput = screen.getByDisplayValue("Album 5");
    fireEvent.change(titleInput, { target: { value: "Album 5 Edited" } });
    fireEvent.click(screen.getByRole("button", { name: "Update Album" }));

    // Navigates back immediately with updated title and notification
    expect(screen.getByText("Album 5 Edited")).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("Album updated successfully");
  });

  test("shows ellipsis for large page counts and navigates around middle pages", async () => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        json: () => Promise.resolve(createTestAlbums(100)),
      })
    );

    renderHomeWithStore();

    await waitFor(() => {
      expect(screen.getByText("Album 100")).toBeInTheDocument();
    });

    expect(screen.getByText("Showing 1–10 of 100")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "10" })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "4" }));
    fireEvent.click(screen.getByRole("button", { name: "5" }));

    expect(screen.getByText("Showing 41–50 of 100")).toBeInTheDocument();
    expect(screen.getAllByText("...")).toHaveLength(2);
    expect(screen.getByRole("button", { name: "5" })).toHaveAttribute(
      "aria-current",
      "page"
    );
  });

  test("shows empty state when loaded with zero albums", async () => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        json: () => Promise.resolve([]),
      })
    );

    renderHomeWithStore();

    await waitFor(() => {
      expect(screen.getByText("No Albums Found")).toBeInTheDocument();
    });
  });
});
