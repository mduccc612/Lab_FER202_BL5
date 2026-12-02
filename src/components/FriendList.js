
import React from "react";
import friends from "../datas/friends";
import FriendItem from "./FriendItem";

function FriendList() {
    return (
        <div className="friend-list">

            <h2>My Friends</h2>

            <p>
                Total friends: <strong>{friends.length}</strong>
            </p>

            <div className="friends-container">
                {friends.map((friend) => (
                    <FriendItem
                        key={friend.id}
                        friend={friend}
                    />
                ))}
            </div>

        </div>
    );
}

export default FriendList;
