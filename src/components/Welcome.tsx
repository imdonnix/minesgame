import React from "react";
import { useParams } from "react-router-dom";
// import "../styles/Welcome.scss";
import CourseTitleInput from "./sample";
import EditFocusComponent from "./buttonComponent";
import MinesGame from "./MinesGame";

const Welcome: React.FC = () => {
  const { name } = useParams<{ name: string }>();

  return (
    <div className="welcome-container">
      <h1>Welcome, {name}!</h1>
      {/* <CourseTitleInput />
      <EditFocusComponent /> */}
      <MinesGame />
    </div>
  );
};

export default Welcome;
