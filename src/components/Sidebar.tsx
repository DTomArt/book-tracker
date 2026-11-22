import "./Sidebar.css";

function Sidebar() {
  return (
    <aside className="sidebar">
      <h2 className="sidebar-logo">Book Tracker</h2>

      <nav className="sidebar-nav">
        <a href="#">Goals</a>
        <a href="#">Statistics</a>
        <a href="#">Search</a>
        <a href="#">Profile</a>
      </nav>
    </aside>
  );
}

export default Sidebar;