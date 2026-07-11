function Navbar() {
  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      padding: "15px",
      background: "#1976d2",
      color: "white"
    }}>
      <h2>Live Auction Platform</h2>

      <div>
        <button>Login</button>
        <button style={{marginLeft:"10px"}}>Register</button>
      </div>
    </nav>
  );
}

export default Navbar;