import React from 'react';

function Home({ isLoggedIn }) {
  return (
    <section id="home">
      <h2>Home</h2>
      <p>Welcome to the home page!</p>
      {isLoggedIn ? <h1>Welcome Back</h1> : <h1>Please log in</h1>}
    </section>
  );
}

export default Home;