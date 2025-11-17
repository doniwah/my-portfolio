const NavbarView = () => {
  return (
    <div>
      <nav className="navbar">
        <ul className="nav-list">
          <li className="left">
            <h1>Portfolio</h1>
          </li>
          <div className="right">
            <li>
              <a href="">Home</a>
            </li>
            <li>
              <a href="">Work</a>
            </li>
            <li>
              <a href="">Contact</a>
            </li>
            <li>
              <a href="">Gallery</a>
            </li>
          </div>
        </ul>
      </nav>
    </div>
  );
};
export default NavbarView;
