import { useState } from "react";
import ProfileCard from "./ProfileCard";

function App() {
  const [profiles, setProfiles] = useState([
    {
      id: 1,
      name: "Preethi 🎀",
      title: "Frontend Developer",
      description:
        "I am currently building my frontend foundations by working on small UI components using React. My focus is on understanding state management, reusable components, and clean design principles.",
    },
    {
      id: 2,
      name: "Kevin 🌟",
      title: "Chief Management Officer",
      description:
        "A strategic leader who turns vision into execution. As Chief Management Officer, he oversees operations, drives performance, and ensures that teams move with clarity and purpose.",
    },
  ]);

  const handleDelete = (id) => {
    setProfiles(profiles.filter((profile) => profile.id !== id));
  };

  return (
    <div style={styles.container}>
      {profiles.map((profile) => (
        <ProfileCard
          key={profile.id}
          name={profile.name}
          title={profile.title}
          description={profile.description}
          onDelete={() => handleDelete(profile.id)}
        />
      ))}
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    flexDirection: "row", // horizontal layout
    justifyContent: "center",
    alignItems: "center",
    gap: "30px", // spacing between cards
    minHeight: "100vh",
    padding: "50px",
    backgroundColor: "#ffffff",
    marginLeft: "300px",
    marginTop: "0px",
  },
};

export default App;
