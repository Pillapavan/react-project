import { useState } from "react"
import "./style.css"
const Main = () => {
  const [username, setusername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [errorUserName, setErrorUserName] = useState("");
  const [errorEmail, setErrorEmail] = useState("");
  const [errorPassword, setErrorPassword] = useState("");
  const [errorConfrimPassword, setErrorConfirmPassword] = useState("");

  const [userColor, setUserColor] = useState("");
  const [emailColor, setEmailColor] = useState("");
  const [passwordColor, setPasswordColor] = useState("");
  const [confirmPasswordColor, setConfirmPasswordColor] = useState("");


 function validate(e) {
    e.preventDefault();

    if (username.length > 8) {
      setErrorUserName("");
      setUserColor("green");
    } else {
      setErrorUserName("Username must be 8 letters long.");
      setUserColor("red");
    }

    if (email.includes("@gmail")) {
      setErrorEmail("");
      setEmailColor("green");
    } else {
      setEmailColor("red");
      setErrorEmail("Email should have @gmail");
    }

    if (password.length > 8) {
      setErrorPassword("");
      setPasswordColor("green");
    } else {
      setErrorPassword("Password should be 8 letters long ");
      setPasswordColor("red");
    }

    if (password != "" && password == confirmPassword) {
      setErrorConfirmPassword("");
      setConfirmPasswordColor("green");
    } else {
      setErrorConfirmPassword("Passwords didn't matched.");
      setConfirmPasswordColor("red");
    }
  }

  return (
    <section className="card">
        <div className="card-image"></div>
        <form onSubmit={validate}>
            <input
             type="text"
             value={username}
             placeholder="Name"
             style={{backgroundColor:userColor}}
             onChange={(e) => setusername(e.target.value)}/>

            <p className="error">{errorUserName}</p>

            <input type="text"
            placeholder="Email"
            value={email}
            style={{backgroundColor:emailColor}} 
            onChange={(e) => setEmail(e.target.value)}/>

            <p className="error">{errorEmail}</p>

            <input type="text"
            value={password}
            placeholder="Password"
            style={{backgroundColor:passwordColor}} 
            onChange={(e) => setPassword(e.target.value)}/>

            <p className="error">{errorPassword}</p>
    
            <input type="text"
            value={confirmPassword}
            placeholder="ConfirmPassword"
            style={{backgroundColor:confirmPasswordColor}} 
            onChange={(e) => setConfirmPassword(e.target.value)}/>

            <p className="error">{errorConfrimPassword}</p>

            <button className="submit-btn" type="submit">Submit</button>
        </form>

    </section>
  )
}

export default Main