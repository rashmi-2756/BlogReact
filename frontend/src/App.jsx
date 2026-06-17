import React from 'react'

const App = () => {
  return (
    <div>AI BLOGS
    {/* create a list for AI BLOGS topic */}
    <ol>
      <li> AI in healthcare </li>
      <li> AI in finance </li>
      <li> AI in education</li>
      <li> AI in transportation </li>
    </ol>
    <form>
        <label htmlFor="username">Username:</label>
        <input type="text" id="username" name="username" required />
        <br />
        <br />

        <label htmlFor="email">Email:</label>
        <input type="email" id="email" name="email" required />
        <br />
        <br />

        <label htmlFor="contact">Contact No:</label>
        <input type="tel" id="contact" name="contact" pattern="[0-9]{10}" required />
        <br />
        <br />

        <label htmlFor="password">Password:</label>
        <input type="password" id="password" name="password" required />
        <br />
        <br />

        <input type="submit" value="Register" />
        <input type="reset" value="Reset" />
    </form>
    
    </div>
  )
}

export default App