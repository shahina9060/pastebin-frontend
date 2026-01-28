import React from 'react'
import { Link } from "react-router-dom";
const Header = () => {
  return (
    <header style={{ padding: "1rem", background: "#282c34", color: "white" }}>
      <h1>Pastebin Clone</h1>
      <nav>
        <Link to="/" style={{ color: "white", marginRight: "1rem" }}>Home</Link>
      </nav>
    </header>
  )
}

export default Header