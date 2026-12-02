
import React, { useState } from "react";
import studentProfile from "../datas/student";

function StudentProfile() {
    const [isOnline, setIsOnline] = useState(
        studentProfile.isOnline
    );

    return (
        <div className="student-card">

            {/* Student Profile Card */}
            <div className="profile-header">
                <img
                    src={studentProfile.avatar}
                    alt="Student Avatar"
                    className="avatar"
                />

                <div className="profile-title">
                    <h2>{studentProfile.fullName}</h2>
                    <h3>Student Profile Card</h3>
                    <p>
                        Student ID: {studentProfile.studentId}
                    </p>
                </div>
            </div>

            {/* Information */}
            <div className="section">
                <h3>Information</h3>

                <p>
                    {studentProfile.fullName} (
                    {studentProfile.studentId}) - Class{" "}
                    {studentProfile.className} - Subject{" "}
                    {studentProfile.subject}
                </p>

                <p>
                    <strong>Class:</strong>{" "}
                    {studentProfile.className}
                </p>

                <p>
                    <strong>Subject:</strong>{" "}
                    {studentProfile.subject}
                </p>
            </div>

            {/* Hobbies */}
            <div className="section">
                <h3>Hobbies</h3>

                <div className="hobbies">
                    {studentProfile.hobbies.map((hobby, index) => (
                        <span key={index} className="hobby">
                            {hobby}
                        </span>
                    ))}
                </div>
            </div>

            {/* Student Status */}
            <div className="section">
                <h3>Current Student Status</h3>

                <p>
                    <span className={isOnline ? "online" : "offline"}>
                        {isOnline ? "Online" : "Offline"}
                    </span>

                  

                    {isOnline
                        ? " Student is available now"
                        : " Student is currently unavailable"}
                </p>

                <button
                    onClick={() => setIsOnline(!isOnline)}
                >
                    Switch to {isOnline ? "Offline" : "Online"}
                </button>
            </div>

        </div>
    );
}

export default StudentProfile;
