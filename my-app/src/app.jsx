import React from "react";
import Home from "./component/home.jsx";
import About from "./component/about.jsx";
import Contact from "./component/contact.jsx";

class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
    console.log("constructor phase");
  }

  componentDidMount() {
    console.log("componentDidMount phase");
  }

  render() {
    return (
      <div>
        <nav>
          <a href="#home">Home</a> | <a href="#about">About</a> | <a href="#contact">Contact</a>
        </nav>

        <Home />
        <About />
        <Contact />

        <h1>App Component</h1>
        <p>Count: {this.state.count}</p>
        <button onClick={() => this.setState(prev => ({ count: prev.count + 1 }))}>
          Increment Count
        </button>
      </div>
    );
  }
}

export default App;