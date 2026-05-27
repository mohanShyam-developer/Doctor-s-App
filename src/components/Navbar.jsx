import "./styles.css";

function Navbar() {
  return (
    <nav>

      <h1 className="logo">
        Doctor App
      </h1>

      <div className="navlinks">
        <div>Home</div>
        <div>Add Doctor</div>
      </div>

    </nav>
  );
}

export default Navbar;