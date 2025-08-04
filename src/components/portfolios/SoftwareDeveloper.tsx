import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FaHome, FaGithub, FaLinkedin, FaEnvelope, FaReact, FaNodeJs, FaPython, FaDocker, FaAws } from 'react-icons/fa';
import { SiTypescript, SiMongodb, SiPostgresql, SiKubernetes } from 'react-icons/si';

const Container = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #0c0c0c 0%, #1a1a2e 50%, #16213e 100%);
  color: white;
`;

const Header = styled.header`
  position: fixed;
  top: 0;
  width: 100%;
  background: rgba(0, 0, 0, 0.9);
  backdrop-filter: blur(10px);
  z-index: 1000;
  padding: 1rem 2rem;
`;

const Nav = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
`;

const Logo = styled.h2`
  color: #00d4ff;
  font-weight: 700;
`;

const NavLinks = styled.div`
  display: flex;
  gap: 2rem;
  align-items: center;

  @media (max-width: 768px) {
    gap: 1rem;
  }
`;

const NavLink = styled.a`
  color: white;
  text-decoration: none;
  transition: color 0.3s ease;

  &:hover {
    color: #00d4ff;
  }
`;

const HomeButton = styled(Link)`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: #00d4ff;
  color: #0c0c0c;
  padding: 0.5rem 1rem;
  border-radius: 25px;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s ease;

  &:hover {
    background: #00b8e6;
    transform: scale(1.05);
  }
`;

const HeroSection = styled.section`
  padding: 8rem 2rem 4rem;
  text-align: center;
  max-width: 1200px;
  margin: 0 auto;
`;

const HeroTitle = styled(motion.h1)`
  font-size: 4rem;
  margin-bottom: 1rem;
  background: linear-gradient(45deg, #00d4ff, #0099cc);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;

  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
`;

const HeroSubtitle = styled(motion.p)`
  font-size: 1.5rem;
  margin-bottom: 2rem;
  color: #cccccc;

  @media (max-width: 768px) {
    font-size: 1.2rem;
  }
`;

const TechStack = styled(motion.div)`
  display: flex;
  justify-content: center;
  gap: 2rem;
  margin: 3rem 0;
  flex-wrap: wrap;
`;

const TechIcon = styled.div`
  font-size: 3rem;
  color: #00d4ff;
  transition: all 0.3s ease;

  &:hover {
    transform: scale(1.2) rotate(10deg);
    color: #00b8e6;
  }
`;

const Section = styled.section`
  padding: 4rem 2rem;
  max-width: 1200px;
  margin: 0 auto;
`;

const SectionTitle = styled.h2`
  font-size: 2.5rem;
  text-align: center;
  margin-bottom: 3rem;
  color: #00d4ff;
`;

const ProjectsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
`;

const ProjectCard = styled(motion.div)`
  background: rgba(255, 255, 255, 0.05);
  border-radius: 15px;
  padding: 2rem;
  border: 1px solid rgba(0, 212, 255, 0.2);
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-10px);
    border-color: #00d4ff;
    box-shadow: 0 20px 40px rgba(0, 212, 255, 0.1);
  }
`;

const ProjectTitle = styled.h3`
  font-size: 1.5rem;
  margin-bottom: 1rem;
  color: #00d4ff;
`;

const ProjectDescription = styled.p`
  color: #cccccc;
  line-height: 1.6;
  margin-bottom: 1.5rem;
`;

const ProjectTech = styled.div`
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
  margin-bottom: 1.5rem;
`;

const TechTag = styled.span`
  background: rgba(0, 212, 255, 0.2);
  color: #00d4ff;
  padding: 0.3rem 0.8rem;
  border-radius: 15px;
  font-size: 0.8rem;
`;

const ProjectLinks = styled.div`
  display: flex;
  gap: 1rem;
`;

const ProjectLink = styled.a`
  color: #00d4ff;
  text-decoration: none;
  font-weight: 600;
  transition: color 0.3s ease;

  &:hover {
    color: #00b8e6;
  }
`;

const ContactSection = styled.section`
  background: rgba(0, 212, 255, 0.1);
  padding: 4rem 2rem;
  text-align: center;
`;

const ContactLinks = styled.div`
  display: flex;
  justify-content: center;
  gap: 2rem;
  margin-top: 2rem;
`;

const ContactLink = styled.a`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #00d4ff;
  text-decoration: none;
  font-size: 1.2rem;
  transition: all 0.3s ease;

  &:hover {
    transform: scale(1.1);
    color: #00b8e6;
  }
`;

const projects = [
  {
    title: "E-Commerce Platform",
    description: "Full-stack e-commerce solution with React, Node.js, and MongoDB. Features include user authentication, payment processing, and admin dashboard.",
    tech: ["React", "Node.js", "MongoDB", "Stripe", "JWT"],
    github: "#",
    demo: "#"
  },
  {
    title: "Task Management App",
    description: "Collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features.",
    tech: ["React", "TypeScript", "Socket.io", "PostgreSQL", "Docker"],
    github: "#",
    demo: "#"
  },
  {
    title: "AI Chat Bot",
    description: "Intelligent chatbot using natural language processing to provide customer support and automated responses.",
    tech: ["Python", "TensorFlow", "Flask", "NLP", "AWS"],
    github: "#",
    demo: "#"
  },
  {
    title: "Data Visualization Dashboard",
    description: "Interactive dashboard for data visualization and analytics with real-time charts and customizable reports.",
    tech: ["React", "D3.js", "Node.js", "PostgreSQL", "Redis"],
    github: "#",
    demo: "#"
  }
];

const SoftwareDeveloper: React.FC = () => {
  return (
    <Container>
      <Header>
        <Nav>
          <Logo>Alex Johnson</Logo>
          <NavLinks>
            <NavLink href="#about">About</NavLink>
            <NavLink href="#projects">Projects</NavLink>
            <NavLink href="#contact">Contact</NavLink>
            <HomeButton to="/">
              <FaHome /> Home
            </HomeButton>
          </NavLinks>
        </Nav>
      </Header>

      <HeroSection>
        <HeroTitle
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          Full-Stack Developer
        </HeroTitle>
        <HeroSubtitle
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Building scalable web applications with modern technologies
        </HeroSubtitle>

        <TechStack
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <TechIcon><FaReact /></TechIcon>
          <TechIcon><SiTypescript /></TechIcon>
          <TechIcon><FaNodeJs /></TechIcon>
          <TechIcon><FaPython /></TechIcon>
          <TechIcon><SiMongodb /></TechIcon>
          <TechIcon><SiPostgresql /></TechIcon>
          <TechIcon><FaDocker /></TechIcon>
          <TechIcon><FaAws /></TechIcon>
        </TechStack>
      </HeroSection>

      <Section id="projects">
        <SectionTitle>Featured Projects</SectionTitle>
        <ProjectsGrid>
          {projects.map((project, index) => (
            <ProjectCard
              key={index}
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <ProjectTitle>{project.title}</ProjectTitle>
              <ProjectDescription>{project.description}</ProjectDescription>
              <ProjectTech>
                {project.tech.map((tech, i) => (
                  <TechTag key={i}>{tech}</TechTag>
                ))}
              </ProjectTech>
              <ProjectLinks>
                <ProjectLink href={project.github}>GitHub</ProjectLink>
                <ProjectLink href={project.demo}>Live Demo</ProjectLink>
              </ProjectLinks>
            </ProjectCard>
          ))}
        </ProjectsGrid>
      </Section>

      <ContactSection id="contact">
        <SectionTitle>Let's Connect</SectionTitle>
        <p>Interested in working together? Let's discuss your next project!</p>
        <ContactLinks>
          <ContactLink href="mailto:alex@example.com">
            <FaEnvelope /> Email
          </ContactLink>
          <ContactLink href="https://github.com" target="_blank">
            <FaGithub /> GitHub
          </ContactLink>
          <ContactLink href="https://linkedin.com" target="_blank">
            <FaLinkedin /> LinkedIn
          </ContactLink>
        </ContactLinks>
      </ContactSection>
    </Container>
  );
};

export default SoftwareDeveloper;
