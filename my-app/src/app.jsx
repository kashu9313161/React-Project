import React from "react";
import { Link , NavLink} from "react-router-dom";
import {BrowserRouter, Routes, Route} from react-router-dom;
import Home from "./component/home.jsx";
import About from "./component/about.jsx";
import Contact from "./component/contact.jsx";

function App() {
  return(
    <BrowserRouter> 
      <NavBar>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </NavBar>
    </BrowserRouter>
  )
}

// function NavBar()  {
//   return(
//     <nav>
//       <Link to="/">Home</Link>
//       <Link to="/about">About</Link>
//       <Link to="/contact">Contact</Link>
//       <NavLink to='/dashboard'
//       style={({isActive })} ></NavLink>
//     </nav>
//   )
// }

class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = { page: "home", count: 0, isLoggedIn: false };
  }

  setPage = (p) => this.setState({ page: p });

  render() {
    return (
      <div>
        <nav>
          <button onClick={() => this.setPage("home")}>Home</button>
          <button onClick={() => this.setPage("about")}>About</button>
          <button onClick={() => this.setPage("contact")}>Contact</button>
        </nav>

        {this.state.page === "home" && <Home isLoggedIn={this.state.isLoggedIn} />}
        {this.state.page === "about" && <About />}
        {this.state.page === "contact" && <Contact />}
      </div>
    );
  }
}

export default App;