
import React, { useState, useEffect } from "react";
import ProfileCard from "./components/ProfileCard";
import "./App.css";

function App() {
  const [theme, setTheme] = useState("light");
  const [search, setSearch] = useState("");

  const [profiles, setProfiles] = useState([
    {
      id: 1,
      name: "Ali Khan",
      bio: "Frontend Developer",
      avatar: "https://i.pravatar.cc/150?img=3",
      isFollowing: false,
    },
    {
      id: 2,
      name: "Sana Malik",
      bio: "UI/UX Designer",
      avatar: "https://i.pravatar.cc/150?img=5",
      isFollowing: false,
    },
    {
      id: 3,
      name: "Ahmed Raza",
      bio: "Backend Developer",
      avatar: "https://i.pravatar.cc/150?img=8",
      isFollowing: false,
    },
  ]);

  // change follow/unfollow
  const handleFollow = (id) => {
    setProfiles(
      profiles.map((p) =>
        p.id === id ? { ...p, isFollowing: !p.isFollowing } : p
      )
    );
  };

  // log changes
  useEffect(() => {
    console.log("Follow changes:", profiles);
  }, [profiles]);

  // search users
  const filteredProfiles = profiles.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className={`app ${theme}`}>
      <h1>Profile Card App</h1>

      <div className="controls">
        <input
          type="text"
          placeholder="Search user..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
          Change Theme
        </button>
      </div>

      <div className="card-container">
        {filteredProfiles.map((profile) => (
          <ProfileCard
            key={profile.id}
            name={profile.name}
            bio={profile.bio}
            avatar={profile.avatar}
            isFollowing={profile.isFollowing}
            onFollow={() => handleFollow(profile.id)}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
