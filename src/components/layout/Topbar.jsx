import {
  Menu,
  Search,
  Bell,
  ChevronDown,
} from "lucide-react";

function Topbar({ openSidebar }) {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="menu-toggle" onClick={openSidebar}>
          <Menu size={23} />
        </button>

        <div className="topbar-search">
          <Search size={18} />
          <input type="text" placeholder="Search anything..." />
          <span>Ctrl K</span>
        </div>
      </div>

      <div className="topbar-right">
        <button className="notification-button">
          <Bell size={21} />
          <span className="notification-dot"></span>
        </button>

        <div className="topbar-user">
          <div className="profile-avatar">AD</div>
          <div className="topbar-user-info">
            <strong>Administrator</strong>
            <span>Admin</span>
          </div>
          <ChevronDown size={17} />
        </div>
      </div>
    </header>
  );
}

export default Topbar;