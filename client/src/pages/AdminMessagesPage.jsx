import { useCallback, useEffect, useState } from "react";
import {
  Mail,
  RefreshCw,
  AlertCircle,
  Check,
  Trash2,
  CalendarDays,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import API_BASE_URL from "../config/api";

function AdminMessagesPage() {
  const { token } = useAuth();

  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingMessageId, setUpdatingMessageId] = useState(null);
  const [deletingMessageId, setDeletingMessageId] = useState(null);

  // Fetch all customer messages from the admin API
  const fetchMessages = useCallback(async () => {
    try {
      setIsLoading(true);
      setError("");

      const response = await fetch(`${API_BASE_URL}/admin/messages`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch messages.");
      }

      // Ensure the API response contains a valid messages array.
      setMessages(Array.isArray(data.messages) ? data.messages : []);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setIsLoading(false);
    }
  }, [token]);

  useEffect(() => {
    if (!token) return;

    const loadMessages = async () => {
      await fetchMessages();
    };

    loadMessages();
  }, [token, fetchMessages]);

  // Toggle a message between read and unread
  const handleToggleRead = async (message) => {
    try {
      setUpdatingMessageId(message._id);
      setError("");

      const response = await fetch(
        `${API_BASE_URL}/admin/messages/${message._id}/read`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            isRead: !message.isRead,
          }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to update message.");
      }

      // Update the message in the UI without reloading the entire list
      setMessages((previousMessages) =>
        previousMessages.map((item) =>
          item._id === message._id ? data.contactMessage : item,
        ),
      );
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setUpdatingMessageId(null);
    }
  };

  // Delete a customer message after confirmation
  const handleDeleteMessage = async (message) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete the message from ${message.name}?`,
    );

    if (!confirmed) return;

    try {
      setDeletingMessageId(message._id);
      setError("");

      const response = await fetch(
        `${API_BASE_URL}/admin/messages/${message._id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete message.");
      }

      // Remove the deleted message from the displayed list
      setMessages((previousMessages) =>
        previousMessages.filter((item) => item._id !== message._id),
      );
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setDeletingMessageId(null);
    }
  };

  // Format the message submission date
  const formatDate = (date) => {
    return new Date(date).toLocaleString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });
  };

  return (
    <main className="admin-messages-page">
      <div className="admin-messages-header">
        <div>
          <span className="admin-section-label">ADMINISTRATION</span>
          <h1>Customer Messages</h1>
          <p>View and manage messages submitted through your contact form.</p>
        </div>

        <button
          type="button"
          className="admin-refresh-btn"
          onClick={fetchMessages}
          disabled={isLoading}
        >
          <RefreshCw size={17} />
          Refresh
        </button>
      </div>

      {error && (
        <div className="admin-messages-error">
          <AlertCircle size={20} />
          {error}
        </div>
      )}

      {isLoading ? (
        <p className="admin-messages-message">Loading messages...</p>
      ) : (
        <>
          <div className="admin-messages-summary">
            <Mail size={22} />
            <div>
              <strong>{messages.length}</strong>
              <span>Total Messages</span>
            </div>

            <div className="admin-messages-unread">
              <strong>
                {messages.filter((message) => !message.isRead).length}
              </strong>
              <span>Unread</span>
            </div>
          </div>

          <div className="admin-messages-list">
            {messages.length === 0 ? (
              <div className="admin-messages-empty">
                <Mail size={38} />
                <h3>No Messages Yet</h3>
                <p>Customer messages will appear here when submitted.</p>
              </div>
            ) : (
              messages.map((message) => (
                <article
                  className={`admin-message-card ${
                    message.isRead ? "is-read" : "is-unread"
                  }`}
                  key={message._id}
                >
                  <div className="admin-message-top">
                    <div className="admin-message-heading">
                      <span
                        className={`admin-message-status ${
                          message.isRead ? "read" : "unread"
                        }`}
                      >
                        {message.isRead ? "Read" : "Unread"}
                      </span>

                      <h3>{message.subject}</h3>
                    </div>

                    <span className="admin-message-date">
                      <CalendarDays size={15} />
                      {formatDate(message.createdAt)}
                    </span>
                  </div>

                  <div className="admin-message-sender">
                    <strong>{message.name}</strong>
                    <a href={`mailto:${message.email}`}>{message.email}</a>
                  </div>

                  <p className="admin-message-content">{message.message}</p>

                  <div className="admin-message-actions">
                    <button
                      type="button"
                      className="admin-message-read-btn"
                      onClick={() => handleToggleRead(message)}
                      disabled={
                        updatingMessageId !== null || deletingMessageId !== null
                      }
                    >
                      {message.isRead ? (
                        <>
                          <Mail size={16} />
                          {updatingMessageId === message._id
                            ? "Updating..."
                            : "Mark as Unread"}
                        </>
                      ) : (
                        <>
                          {updatingMessageId === message._id ? (
                            <RefreshCw size={16} />
                          ) : (
                            <Check size={16} />
                          )}
                          {updatingMessageId === message._id
                            ? "Updating..."
                            : "Mark as Read"}
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      className="admin-message-delete-btn"
                      onClick={() => handleDeleteMessage(message)}
                      disabled={
                        deletingMessageId !== null || updatingMessageId !== null
                      }
                    >
                      <Trash2 size={16} />
                      {deletingMessageId === message._id
                        ? "Deleting..."
                        : "Delete"}
                    </button>
                  </div>
                </article>
              ))
            )}
          </div>
        </>
      )}
    </main>
  );
}

export default AdminMessagesPage;
