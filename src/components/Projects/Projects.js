import React from "react";
import { Container, Row, Col, Nav } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import { useState } from "react";

// Web Development Project Images
import restaurantManagement from "../../Assets/Projects/restaurant-management.png";
import campusnavigation from "../../Assets/Projects/campus-navigation.png";

function Projects() {
  const [activeTab, setActiveTab] = useState("web"); // Default to Web Development

  // Custom styles for tabs
  const tabStyles = {
    navLink: {
      color: 'white',
      background: 'transparent',
      border: '1px solid #c770f0',
      margin: '0 10px',
      borderRadius: '20px',
      padding: '10px 30px',
      transition: 'all 0.3s ease',
      cursor: 'pointer'
    },
    navLinkActive: {
      background: 'linear-gradient(45deg, #c770f0, #7c19fc)',
      borderColor: '#c770f0',
      color: 'white'
    },
    navLinkHover: {
      background: 'rgba(199, 112, 240, 0.2)',
      borderColor: '#c770f0'
    }
  };

  const webProjects = [
    {
      imgPath:campusnavigation, 
      title: "Campus-Navigation System",
      description: "Campus Navigation System - A full-stack web application designed to help students and visitors navigate university campuses efficiently. Features include interactive 3D maps with real‑time location tracking, smart search for buildings and departments, route optimization, and accessibility‑friendly navigation. Built with React.js, Node.js, and Mapbox APIs, the system also integrates live shuttle tracking and class‑schedule reminders.",
      techStack: ["React.js", "Node.js", "MongoDB", "Express.js", "JWT Auth"],
      ghLink: "",
      demoLink: "",
      category: "web"
    },
    {
      imgPath: restaurantManagement,
      title: "Restaurant Management System",
      description: "A comprehensive full-stack web application for restaurant operations management. Features include table booking, online ordering, inventory management, billing system, and admin dashboard with real-time analytics.",
      techStack: ["React.js", "Socket.io", "Node.js", "MongoDB","MongoDB","Express.js"],
      ghLink: "",
      demoLink: "",
      category: "web"
    }
  ];

  

  // Get current projects based on active tab
  const getCurrentProjects = () => {
    switch (activeTab) {
      case "web":
        return webProjects;
      default:
        return webProjects;
    }
  };

  const currentProjects = getCurrentProjects();

  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white", textAlign: "center", marginBottom: "2rem" }}>
          Here are the projects I've worked on, categorized by domain expertise.
        </p>

        {/* Category Navigation */}
        <Row className="justify-content-center mb-4">
          <Col md={8} className="text-center">
            <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap' }}>
              <button
                style={{
                  ...tabStyles.navLink,
                  ...(activeTab === "web" ? tabStyles.navLinkActive : {})
                }}
                onMouseEnter={(e) => {
                  if (activeTab !== "web") {
                    e.target.style.background = tabStyles.navLinkHover.background;
                  }
                }}
                onMouseLeave={(e) => {
                  if (activeTab !== "web") {
                    e.target.style.background = tabStyles.navLink.background;
                  }
                }}
                onClick={() => setActiveTab("web")}
              >
                Web Development
              </button>
            </div>
          </Col>
        </Row>

        {/* Projects Grid */}
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          {currentProjects.map((project, index) => (
            <Col md={4} className="project-card" key={index} style={{ marginBottom: '20px' }}>
              <ProjectCard
                imgPath={project.imgPath}
                isBlog={false}
                title={project.title}
                description={project.description}
                techStack={project.techStack}
                ghLink={project.ghLink}
                demoLink={project.demoLink}
                category={project.category}
              />
            </Col>
          ))}
        </Row>

        {/* Category Description */}
        <Row className="mt-5">
          <Col md={12} className="text-center">
            <div style={{
              background: 'rgba(255, 255, 255, 0.1)',
              padding: '20px',
              borderRadius: '10px',
              border: '1px solid rgba(199, 112, 240, 0.3)'
            }}>
              {activeTab === "web" ? (
                <>
                  <h4 style={{ color: '#c770f0' }}>Web Development Projects</h4>
                  <p style={{ color: "white" }}>
                    Full-stack applications built with modern technologies including React, Node.js, 
                    and various databases. Focus on responsive design, user experience, and scalable architecture.
                  </p>
                </>
              ) : activeTab === "ai" ? (
                <>
                  <h4 style={{ color: '#c770f0' }}>AI/ML Projects</h4>
                  <p style={{ color: "white" }}>
                    Machine Learning and Artificial Intelligence projects involving computer vision, 
                    natural language processing, and deep learning. Built with Python, TensorFlow, 
                    and deployed as practical applications.
                  </p>
                </>
              ) : (
                <>
                  <h4 style={{ color: '#c770f0' }}>Android Applications</h4>
                  <p style={{ color: "white" }}>
                    Native Android applications built with Java and Android Studio. Featuring modern 
                    mobile development practices, API integration, and innovative features like 
                    facial recognition and real-time tracking.
                  </p>
                </>
              )}
            </div>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;