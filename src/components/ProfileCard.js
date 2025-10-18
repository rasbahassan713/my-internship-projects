import React from "react";

function ProfileCard({ name, bio, avatar, isFollowing, onFollow }) {
  return (
    <div className="profile-card">
      <img src={avatar} alt={name} className="avatar" />
      <h3>{name}</h3>
      <p>{bio}</p>
      <button
        className={isFollowing ? "unfollow" : "follow"}
        onClick={onFollow}
      >
        {isFollowing ? "Unfollow" : "Follow"}
      </button>
    </div>
  );
}

export default ProfileCard;
