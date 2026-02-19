import { useState } from "react";

function ProfileCard({ name, title, description, onDelete }) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div style={styles.card}>
      <div>
        <h2>{name}</h2>
        <h3>{title}</h3>
        <p>
          {isExpanded ? description : description.substring(0, 100) + "...."}
        </p>
      </div>
      <div>
        <button
          style={styles.Showbutton}
          onClick={() => setIsExpanded(!isExpanded)}
        >
          {isExpanded ? "Show Less" : "Show More"}
        </button>
        <button
          style={styles.Deletebutton}
          onClick={() => {
            if (window.confirm("You sure girl?")) {
              onDelete();
            }
          }}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

const styles = {
  card: {
    width: "350px",
    height: "300px",
    backgroundColor: "#fff7da", // cream/beige
    padding: "30px",
    borderRadius: "15px",
  },
  Showbutton: {
    backgroundColor: "#a81414", // maroon
    color: "#ffffff",
    marginTop: "10px",
    padding: "8px 12px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  Deletebutton: {
    backgroundColor: "#fff6f6", // maroon
    color: "#a81414",
    marginTop: "10px",
    marginLeft: "20px",
    padding: "8px 12px",
    border: "1px solid black",
    cursor: "pointer",
  },
};

export default ProfileCard;
