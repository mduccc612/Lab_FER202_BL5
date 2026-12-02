
import React, { useState } from "react";

function FriendItem({ friend }) {
    const [isFollowing, setIsFollowing] = useState(
        friend.isFollowing
    );

    return (
        <div className="friend-item">

            <span className="friend-name">
                {friend.name}
            </span>

            <span>{friend.age}</span>

            <span>{friend.address}</span>

            <button
                className={isFollowing ? "unfollow-btn" : "follow-btn"}
                onClick={() => setIsFollowing(!isFollowing)}
            >
                {isFollowing ? "Unfollow" : "Follow"}
            </button>

        </div>
    );
}

export default FriendItem;
