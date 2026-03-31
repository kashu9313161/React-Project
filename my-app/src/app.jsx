import React from "react";
import Home from "./component/home.jsx";
import About from "./component/about.jsx";
import Contact from "./component/contact.jsx";

function Navbar({ currentPage, onChangePage }) {
  return (
    <nav>
      <button
        type="button"
        onClick={() => onChangePage("home")}
        style={{ fontWeight: currentPage === "home" ? "bold" : "normal" }}
      >
        Home
      </button>
      <button
        type="button"
        onClick={() => onChangePage("about")}
        style={{ fontWeight: currentPage === "about" ? "bold" : "normal" }}
      >
        About
      </button>
      <button
        type="button"
        onClick={() => onChangePage("contact")}
        style={{ fontWeight: currentPage === "contact" ? "bold" : "normal" }}
      >
        Contact
      </button>
    </nav>
  );
}

class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = { page: "home", isLoggedIn: false };
  }

  setPage = (page) => {
    this.setState({ page });
  };

  render() {
    const { page, isLoggedIn } = this.state;

    return (
      <div>
        <Navbar currentPage={page} onChangePage={this.setPage} />

        {page === "home" && <Home isLoggedIn={isLoggedIn} />}
        {page === "about" && <About />}
        {page === "contact" && <Contact />}
      </div>
    );
  }
}

export default App;