
import { useEffect, useRef, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { createSocket } from '../services/socket';

const Chat = () => {
  const { user, logout } = useAuth();

  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [content, setContent] = useState('');
  const [notification, setNotification] = useState('');
  const [error, setError] = useState('');
  const [connected, setConnected] = useState(false);

  const socketRef = useRef(null);
  const selectedUserRef = useRef(null);

  const currentUserId = user?._id || user?.id;

  // Keep the selected conversation available to the socket listener.
  useEffect(() => {
    selectedUserRef.current = selectedUser;
  }, [selectedUser]);

  // Load available users.
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await api.get('/users');
        setUsers(response.data.users);
      } catch (error) {
        setError('Failed to load users.');
      }
    };

    fetchUsers();
  }, []);

  // Establish one socket connection per authenticated user.
  useEffect(() => {
    const token = localStorage.getItem('token');

    if (!token) return;

    const socket = createSocket(token);
    socketRef.current = socket;

    socket.on('connect', () => {
      setConnected(true);
      setError('');
    });

    socket.on('disconnect', () => {
      setConnected(false);
    });

    socket.on('connect_error', (error) => {
      setConnected(false);
      setError(error.message);
    });

    // Listen for incoming and outgoing messages.
    socket.on('message:new', (message) => {
      const senderId =
        message.sender?.id || message.sender?._id;

      const recipientId =
        message.recipient?.id || message.recipient?._id;

      const otherUserId =
        senderId === currentUserId
          ? recipientId
          : senderId;

      if (otherUserId === selectedUserRef.current?._id) {
        setMessages((previous) => {
          // Prevent duplicate messages.
          if (previous.some((item) => item._id === message._id)) {
            return previous;
          }

          return [...previous, message];
        });
      }
    });

    // Listen for targeted notifications.
    socket.on('notification:new', (data) => {
      setNotification(data.message);

      setTimeout(() => setNotification(''), 4000);
    });

    return () => {
      socket.removeAllListeners();
      socket.disconnect();
      socketRef.current = null;
    };
  }, [currentUserId]);

  // Load conversation history whenever the selected user changes.
  useEffect(() => {
    if (!selectedUser) {
      setMessages([]);
      return;
    }

    const fetchMessages = async () => {
      try {
        setError('');
        setMessages([]);

        const response = await api.get(
          `/messages/${selectedUser._id}`
        );

        setMessages(response.data.messages);
      } catch (error) {
        setError('Failed to load conversation.');
      }
    };

    fetchMessages();
  }, [selectedUser]);

  // Send messages through Socket.io.
  const sendMessage = (e) => {
    e.preventDefault();

    if (!content.trim() || !selectedUser) return;

    if (!socketRef.current?.connected) {
      setError('Not connected to the messaging server.');
      return;
    }

    socketRef.current.emit(
      'message:send',
      {
        recipientId: selectedUser._id,
        content: content.trim(),
      },
      (response) => {
        if (!response.success) {
          setError(response.message);
          return;
        }

        setError('');
        setContent('');
      }
    );
  };

  return (
    <div className="chat-page">
      <aside className="sidebar">
        <div className="sidebar-header">
          <div>
            <h2>LiveChat</h2>
            <p>{user?.name}</p>
          </div>

          <button onClick={logout}>Logout</button>
        </div>

        <h3>People</h3>

        <div className="users-list">
          {users.map((person) => (
            <button
              key={person._id}
              className={
                selectedUser?._id === person._id
                  ? 'user-item active'
                  : 'user-item'
              }
              onClick={() => {
                setSelectedUser(person);
                setNotification('');
              }}
            >
              <span className="avatar">
                {person.name?.charAt(0).toUpperCase()}
              </span>

              <span>{person.name}</span>
            </button>
          ))}

          {users.length === 0 && (
            <p>No other users found.</p>
          )}
        </div>
      </aside>

      <main className="chat-main">
        <header className="chat-header">
          <div>
            <h3>
              {selectedUser
                ? selectedUser.name
                : 'Select someone to chat with'}
            </h3>

            <p className={connected ? 'online' : 'offline'}>
              {connected ? 'Connected' : 'Disconnected'}
            </p>
          </div>
        </header>

        {notification && (
          <div className="notification">
            {notification}
          </div>
        )}

        {error && (
          <div className="error-message">{error}</div>
        )}

        <section className="messages-area">
          {messages.map((message) => {
            const senderId =
              message.sender?.id || message.sender?._id;

            const isSender = senderId === currentUserId;

            return (
              <div
                key={message._id}
                className={
                  isSender
                    ? 'message sent'
                    : 'message received'
                }
              >
                <p>{message.content}</p>

                <small className="message-sender">
                  {isSender
                    ? 'You'
                    : message.sender?.name || 'Unknown user'}
                </small>

                <small>
                  {new Date(message.createdAt).toLocaleTimeString(
                    [],
                    {
                      hour: '2-digit',
                      minute: '2-digit',
                    }
                  )}
                </small>
              </div>
            );
          })}

          {selectedUser && messages.length === 0 && (
            <p className="empty-chat">
              No messages yet. Start the conversation!
            </p>
          )}
        </section>

        <form className="message-form" onSubmit={sendMessage}>
          <input
            type="text"
            placeholder={
              selectedUser
                ? 'Type your message...'
                : 'Select someone first'
            }
            value={content}
            onChange={(e) => setContent(e.target.value)}
            disabled={!selectedUser || !connected}
          />

          <button
            type="submit"
            disabled={
              !selectedUser ||
              !connected ||
              !content.trim()
            }
          >
            Send
          </button>
        </form>
      </main>
    </div>
  );
};

export default Chat;
