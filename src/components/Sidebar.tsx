import "./Sidebar.css";

function Sidebar() {
  return (
    <aside className="sidebar">
      <h1 className="sidebar-logo">Book Tracker</h1>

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