import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { clearMessage } from "../actions";

const NOTIFICATION_DURATION_MS = 3000;

/**
 * Displays transient status notifications from Redux state and auto-dismisses them.
 */
function Notification() {
  const dispatch = useDispatch();
  const message = useSelector((state) => state.message);

  useEffect(() => {
    if (!message) {
      return undefined;
    }

    const timerId = setTimeout(() => {
      dispatch(clearMessage());
    }, NOTIFICATION_DURATION_MS);

    return () => clearTimeout(timerId);
  }, [message, dispatch]);

  if (!message) {
    return null;
  }

  return (
    <div className="notification" role="status" aria-live="polite">
      <span>{message}</span>
      <button
        type="button"
        className="notification-close"
        aria-label="Dismiss notification"
        onClick={() => dispatch(clearMessage())}
      >
        ×
      </button>
    </div>
  );
}

export default Notification;
