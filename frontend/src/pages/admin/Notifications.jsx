
import { useMemo, useState } from "react";
import {
  Bell,
  CheckCheck,
  Trash2,
  Search,
  Plus,
  X,
  AlertTriangle,
  CalendarDays,
  BookOpen,
  Info,
  CheckCircle,
} from "lucide-react";
import "../../styles/notifications.css";

const initialNotifications = [
  {
    id: 1,
    title: "Low Attendance Warning",
    message: "Abebe Kebede has fallen below the required 75% attendance.",
    type: "warning",
    audience: "Students",
    date: "2027-01-01",
    read: false,
  },
  {
    id: 2,
    title: "New Semester Announcement",
    message: "The new semester registration period is now open.",
    type: "announcement",
    audience: "Everyone",
    date: "2027-01-01",
    read: false,
  },
  {
    id: 3,
    title: "Attendance Report Available",
    message: "The latest monthly attendance report is ready.",
    type: "info",
    audience: "Teachers",
    date: "2026-12-30",
    read: true,
  },
  {
    id: 4,
    title: "Course Schedule Updated",
    message: "The Software Engineering course schedule has been updated.",
    type: "success",
    audience: "Students",
    date: "2026-12-28",
    read: true,
  },
  {
    id: 5,
    title: "Attendance Reminder",
    message: "Please submit your class attendance records.",
    type: "warning",
    audience: "Teachers",
    date: "2026-12-27",
    read: false,
  },
];

const typeIcons = {
  warning: AlertTriangle,
  announcement: Bell,
  info: Info,
  success: CheckCircle,
};

function Notifications() {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    title: "",
    message: "",
    type: "announcement",
    audience: "Everyone",
  });

  const unreadCount = notifications.filter(item => !item.read).length;

  const filteredNotifications = useMemo(() => {
    return notifications.filter(item => {
      const matchesFilter =
        filter === "All" ||
        (filter === "Unread" && !item.read) ||
        (filter === "Read" && item.read);

      const term = search.toLowerCase();

      const matchesSearch =
        item.title.toLowerCase().includes(term) ||
        item.message.toLowerCase().includes(term);

      return matchesFilter && matchesSearch;
    });
  }, [notifications, filter, search]);

  const markAsRead = id => {
    setNotifications(current =>
      current.map(item =>
        item.id === id ? { ...item, read: true } : item
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(current =>
      current.map(item => ({ ...item, read: true }))
    );
  };

  const deleteNotification = id => {
    setNotifications(current =>
      current.filter(item => item.id !== id)
    );
  };

  const createNotification = event => {
    event.preventDefault();

    if (!form.title.trim() || !form.message.trim()) return;

    const newNotification = {
      id: Date.now(),
      ...form,
      date: new Date().toISOString().slice(0, 10),
      read: false,
    };

    setNotifications(current => [
      newNotification,
      ...current,
    ]);

    setForm({
      title: "",
      message: "",
      type: "announcement",
      audience: "Everyone",
    });

    setShowModal(false);
    setFilter("All");
    setSearch("");
  };

  const formatDate = date =>
    new Date(`${date}T00:00:00`).toLocaleDateString("en", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });

  return (
    <div className="notifications-page">
      <div className="notifications-header">
        <div>
          <h1>Notifications</h1>
          <p>Manage announcements and important system updates.</p>
        </div>

        <button
          className="notification-create-btn"
          onClick={() => setShowModal(true)}
        >
          <Plus size={18} />
          Create Notification
        </button>
      </div>

      <div className="notification-summary">
        <div className="notification-summary-icon">
          <Bell size={23} />
        </div>
        <div>
          <h2>{unreadCount} Unread Notifications</h2>
          <p>You have {notifications.length} notifications in total.</p>
        </div>
        <button
          onClick={markAllAsRead}
          disabled={unreadCount === 0}
        >
          <CheckCheck size={17} />
          Mark all as read
        </button>
      </div>

      <div className="notification-toolbar">
        <div className="notification-tabs">
          {["All", "Unread", "Read"].map(item => (
            <button
              key={item}
              className={filter === item ? "active" : ""}
              onClick={() => setFilter(item)}
            >
              {item}
              {item === "Unread" && unreadCount > 0 && (
                <span>{unreadCount}</span>
              )}
            </button>
          ))}
        </div>

        <div className="notification-search">
          <Search size={18} />
          <input
            placeholder="Search notifications..."
            value={search}
            onChange={event => setSearch(event.target.value)}
          />
        </div>
      </div>

      <div className="notification-list">
        {filteredNotifications.map(item => {
          const Icon = typeIcons[item.type];

          return (
            <div
              className={`notification-item ${item.read ? "read" : "unread"}`}
              key={item.id}
            >
              <div className={`notification-icon ${item.type}`}>
                <Icon size={20} />
              </div>

              <div className="notification-content">
                <div className="notification-title-row">
                  <h3>{item.title}</h3>
                  {!item.read && <span className="unread-dot" />}
                </div>

                <p>{item.message}</p>

                <div className="notification-meta">
                  <span>
                    <CalendarDays size={13} />
                    {formatDate(item.date)}
                  </span>
                  <span>
                    <BookOpen size={13} />
                    {item.audience}
                  </span>
                  <span className={`notification-type ${item.type}`}>
                    {item.type}
                  </span>
                </div>
              </div>

              <div className="notification-actions">
                {!item.read && (
                  <button
                    title="Mark as read"
                    onClick={() => markAsRead(item.id)}
                  >
                    <CheckCheck size={17} />
                  </button>
                )}

                <button
                  title="Delete notification"
                  className="delete-notification"
                  onClick={() => deleteNotification(item.id)}
                >
                  <Trash2 size={17} />
                </button>
              </div>
            </div>
          );
        })}

        {filteredNotifications.length === 0 && (
          <div className="notification-empty">
            <Bell size={35} />
            <h3>No notifications found</h3>
            <p>Try another filter or search term.</p>
          </div>
        )}
      </div>

      {showModal && (
        <div
          className="notification-modal-overlay"
          onClick={() => setShowModal(false)}
        >
          <form
            className="notification-modal"
            onSubmit={createNotification}
            onClick={event => event.stopPropagation()}
          >
            <div className="notification-modal-header">
              <div>
                <h2>Create Notification</h2>
                <p>Send an announcement to system users.</p>
              </div>

              <button
                type="button"
                onClick={() => setShowModal(false)}
              >
                <X size={20} />
              </button>
            </div>

            <label>Notification Title</label>
            <input
              required
              value={form.title}
              onChange={event =>
                setForm({ ...form, title: event.target.value })
              }
              placeholder="Enter notification title"
            />

            <label>Message</label>
            <textarea
              required
              rows="4"
              value={form.message}
              onChange={event =>
                setForm({ ...form, message: event.target.value })
              }
              placeholder="Write your announcement..."
            />

            <label>Notification Type</label>
            <select
              value={form.type}
              onChange={event =>
                setForm({ ...form, type: event.target.value })
              }
            >
              <option value="announcement">Announcement</option>
              <option value="warning">Warning</option>
              <option value="info">Information</option>
              <option value="success">Success</option>
            </select>

            <label>Send To</label>
            <select
              value={form.audience}
              onChange={event =>
                setForm({ ...form, audience: event.target.value })
              }
            >
              <option value="Everyone">Everyone</option>
              <option value="Students">Students</option>
              <option value="Teachers">Teachers</option>
              <option value="Administrators">Administrators</option>
            </select>

            <div className="notification-modal-actions">
              <button
                type="button"
                className="notification-cancel-btn"
                onClick={() => setShowModal(false)}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="notification-submit-btn"
              >
                <Plus size={17} />
                Create Notification
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default Notifications;
