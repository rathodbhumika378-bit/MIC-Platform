import React, { useState } from "react"

function AdminLogin({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter email and password.");
      return;
    }

    onLogin();
  };

  return (
    <div style={styles.container}>
      <div style={styles.loginCard}>
        <div style={styles.logo}>MIC<span>.</span></div>
        <p style={styles.subtitle}>MY INDIAN CLUB</p>

        <div style={styles.icon}>♙</div>

        <h2 style={styles.heading}>Admin Login</h2>
        <p style={styles.description}>
          Sign in to manage your MIC platform
        </p>

        <form onSubmit={handleLogin}>
          <label style={styles.label}>Email Address</label>
          <input
            type="email"
            placeholder="Enter admin email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={styles.input}
          />

          <label style={styles.label}>Password</label>
          <div style={styles.passwordBox}>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={styles.passwordInput}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              style={styles.showButton}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          <button type="submit" style={styles.loginButton}>
            Login to Dashboard
          </button>
        </form>

        <p style={styles.footer}>
          MIC – My Indian Club
          <br />
          Har Hunar Ki Pehchaan, Har Worker Ko Samman.
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "#FFFFFF",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
    fontFamily: "Arial, sans-serif",
  },
  loginCard: {
    width: "100%",
    maxWidth: "420px",
    background: "#FFFFFF",
    padding: "40px 35px",
    borderRadius: "16px",
    boxShadow: "0 8px 30px rgba(55,37,40,0.10)",
  },
  logo: {
    textAlign: "center",
    fontSize: "34px",
    fontWeight: "bold",
    color: "#372528",
  },
  subtitle: {
    textAlign: "center",
    color: "#8A777A",
    fontSize: "11px",
    letterSpacing: "3px",
    marginTop: "4px",
  },
  icon: {
    width: "65px",
    height: "65px",
    borderRadius: "50%",
    background: "#F1EBEB",
    color: "#372528",
    display: "grid",
    placeItems: "center",
    fontSize: "30px",
    margin: "30px auto 15px",
  },
  heading: {
    textAlign: "center",
    color: "#372528",
    marginBottom: "8px",
  },
  description: {
    textAlign: "center",
    color: "#8A777A",
    fontSize: "13px",
    marginBottom: "30px",
  },
  label: {
    display: "block",
    color: "#372528",
    fontSize: "13px",
    fontWeight: "bold",
    marginBottom: "8px",
    marginTop: "18px",
  },
  input: {
    width: "100%",
    padding: "13px",
    border: "1px solid #E5E0E0",
    borderRadius: "8px",
    outline: "none",
    fontSize: "14px",
  },
  passwordBox: {
    display: "flex",
    border: "1px solid #E5E0E0",
    borderRadius: "8px",
    overflow: "hidden",
  },
  passwordInput: {
    flex: 1,
    minWidth: 0,
    padding: "13px",
    border: "none",
    outline: "none",
    fontSize: "14px",
  },
  showButton: {
    border: "none",
    background: "white",
    color: "#372528",
    padding: "0 12px",
    cursor: "pointer",
  },
  loginButton: {
    width: "100%",
    padding: "14px",
    marginTop: "28px",
    border: "none",
    borderRadius: "8px",
    background: "#372528",
    color: "white",
    fontSize: "15px",
    fontWeight: "bold",
    cursor: "pointer",
  },
  footer: {
    textAlign: "center",
    color: "#8A777A",
    fontSize: "11px",
    lineHeight: "1.8",
    marginTop: "28px",
  },
};

export default AdminLogin;