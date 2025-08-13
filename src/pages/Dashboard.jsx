import { useNavigate } from "react-router-dom";

export const Dashboard = ({ logout }) => {
  const navigate = useNavigate();

  const savedUser = JSON.parse(localStorage.getItem("signupDetails"));

  const decodedName = savedUser?.name ? atob(savedUser.name) : "User";

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div style={styles.container}>
      <h1>Hey, {decodedName}</h1>
      <p>Welcome to your dashboard!</p>
      <button style={styles.button} onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
};

const styles = {
  container: {
    textAlign: "center",
    marginTop: "50px",
  },
  button: {
    padding: "10px 20px",
    marginTop: "20px",
    backgroundColor: "#e74c3c",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};
