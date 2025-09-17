import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Home.scss";
import "../styles.scss";

const Home: React.FC = () => {
  const [name, setName] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/welcome/${name}`);
  };

  return (
    <div className="home-container">
      <section className="card">
        <div className="div-main title">
          <h1>WELCOME!</h1>
        </div>
        <form className="answers" onSubmit={handleSubmit}>
          <div>
            <div className="div-enteryourname">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              <div className="label-box">
                <label>Enter Your Name</label>
              </div>
            </div>
            <div className="div-buttonenter">
              <button className="click-btn btn-style1" type="submit">
                Enter
              </button>
            </div>
          </div>
        </form>
      </section>

      {/* <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
        />
        <button className="click-btn btn-style1" type="submit">
          Enter
        </button>
      </form> */}
    </div>
  );
};

export default Home;
