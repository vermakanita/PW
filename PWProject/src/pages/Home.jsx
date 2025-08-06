import React from "react";
import Card from "../components/Card";
import { FaLaptopCode, FaCode } from "react-icons/fa";
import Header from "../components/Header";

const Home = () => {
  return (
    <>
      <style>
        {`
          @keyframes fadeSlideDown {
            0% { opacity: 0; transform: translateY(-30px); }
            100% { opacity: 1; transform: translateY(0); }
          }
          .fade-slide-down {
            animation: fadeSlideDown 0.8s cubic-bezier(0.4,0,0.2,1) both;
            color: #5f38e9;
            text-shadow: 0 2px 8px rgba(95,56,233,0.08);
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 12px;
          }
          @keyframes cardEntrance {
            0% { opacity: 0; transform: scale(0.85) translateY(30px); }
            100% { opacity: 1; transform: scale(1) translateY(0); }
          }
          .card-animate {
            animation: cardEntrance 0.7s cubic-bezier(0.4,0,0.2,1) both;
          }
          .card-animate.stagger-1 { animation-delay: 0.15s; }
          .card-animate.stagger-2 { animation-delay: 0.3s; }
          .container {
            background: linear-gradient(135deg, #e0e7ff 0%, #f8fafc 100%);
            min-height: 100vh;
            padding: 40px 0 0 0;
          }
          .grid {
            display: flex;
            gap: 32px;
            justify-content: center;
            margin-top: 32px;
          }
          .card-bg1 {
            background: linear-gradient(120deg, #a1c4fd 0%, #c2e9fb 100%);
            border-radius: 18px;
            box-shadow: 0 4px 16px rgba(161,196,253,0.15);
            padding: 0;
          }
          .card-bg2 {
            background: linear-gradient(120deg, #fbc2eb 0%, #a6c1ee 100%);
            border-radius: 18px;
            box-shadow: 0 4px 16px rgba(251,194,235,0.15);
            padding: 0;
          }
        `}
      </style>
      <Header title="Home" showBackButton={false} />
      <div className="container">
        <h2 className="fade-slide-down">Select the category you want...</h2>
        <div className="grid">
          <div className="card-bg1">
            <Card
              title="Web Development"
              description="Learn full-stack web development with modern technologies"
              to="/web-development"
              Icon={FaLaptopCode}
              className="card-animate stagger-1"
            />
          </div>
          <div className="card-bg2">
            <Card
              title="Programming Languages"
              description="Master programming languages and core concepts"
              to="/programming-languages"
              Icon={FaCode}
              className="card-animate stagger-2"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
