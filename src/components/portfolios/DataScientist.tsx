import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FaHome, FaGithub, FaLinkedin, FaEnvelope, FaChartBar, FaBrain, FaDatabase, FaRobot } from 'react-icons/fa';
import { SiPython, SiR, SiTensorflow, SiJupyter, SiTableau, SiApachespark } from 'react-icons/si';

const Container = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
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
  color: #4fc3f7;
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
    color: #4fc3f7;
  }
`;

const HomeButton = styled(Link)`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: #4fc3f7;
  color: #1e3c72;
  padding: 0.5rem 1rem;
  border-radius: 25px;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s ease;

  &:hover {
    background: #29b6f6;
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
  background: linear-gradient(45deg, #4fc3f7, #29b6f6);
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
  color: #b3e5fc;

  @media (max-width: 768px) {
    font-size: 1.2rem;
  }
`;

const SkillsSection = styled(motion.div)`
  display: flex;
  justify-content: center;
  gap: 2rem;
  margin: 3rem 0;
  flex-wrap: wrap;
`;

const SkillIcon = styled.div`
  font-size: 3rem;
  color: #4fc3f7;
  transition: all 0.3s ease;

  &:hover {
    transform: scale(1.2) rotate(10deg);
    color: #29b6f6;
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
  color: #4fc3f7;
`;

const ExpertiseGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
`;

const ExpertiseCard = styled(motion.div)`
  background: rgba(255, 255, 255, 0.05);
  border-radius: 15px;
  padding: 2rem;
  border: 1px solid rgba(79, 195, 247, 0.2);
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-10px);
    border-color: #4fc3f7;
    box-shadow: 0 20px 40px rgba(79, 195, 247, 0.1);
  }
`;

const ExpertiseIcon = styled.div`
  font-size: 3rem;
  color: #4fc3f7;
  margin-bottom: 1rem;
`;

const ExpertiseTitle = styled.h3`
  font-size: 1.5rem;
  margin-bottom: 1rem;
  color: #4fc3f7;
`;

const ExpertiseDescription = styled.p`
  color: #b3e5fc;
  line-height: 1.6;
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
  border: 1px solid rgba(79, 195, 247, 0.2);
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-10px);
    border-color: #4fc3f7;
    box-shadow: 0 20px 40px rgba(79, 195, 247, 0.1);
  }
`;

const ProjectTitle = styled.h3`
  font-size: 1.5rem;
  margin-bottom: 1rem;
  color: #4fc3f7;
`;

const ProjectDescription = styled.p`
  color: #b3e5fc;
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
  background: rgba(79, 195, 247, 0.2);
  color: #4fc3f7;
  padding: 0.3rem 0.8rem;
  border-radius: 15px;
  font-size: 0.8rem;
`;

const ProjectLinks = styled.div`
  display: flex;
  gap: 1rem;
`;

const ProjectLink = styled.a`
  color: #4fc3f7;
  text-decoration: none;
  font-weight: 600;
  transition: color 0.3s ease;

  &:hover {
    color: #29b6f6;
  }
`;

const StatsSection = styled.section`
  background: rgba(79, 195, 247, 0.1);
  padding: 4rem 2rem;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
  max-width: 1000px;
  margin: 0 auto;
`;

const StatCard = styled(motion.div)`
  text-align: center;
  background: rgba(255, 255, 255, 0.1);
  padding: 2rem;
  border-radius: 15px;
  border: 1px solid rgba(79, 195, 247, 0.3);
`;

const StatNumber = styled.h3`
  font-size: 2.5rem;
  color: #4fc3f7;
  margin-bottom: 0.5rem;
`;

const StatLabel = styled.p`
  color: #b3e5fc;
`;

const ContactSection = styled.section`
  background: rgba(0, 0, 0, 0.3);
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
  color: #4fc3f7;
  text-decoration: none;
  font-size: 1.2rem;
  transition: all 0.3s ease;

  &:hover {
    transform: scale(1.1);
    color: #29b6f6;
  }
`;

const expertise = [
  {
    icon: <FaBrain />,
    title: "Machine Learning",
    description: "Building predictive models and algorithms to solve complex business problems using supervised and unsupervised learning techniques."
  },
  {
    icon: <FaChartBar />,
    title: "Data Visualization",
    description: "Creating compelling visual narratives from data using advanced visualization tools and statistical analysis."
  },
  {
    icon: <FaDatabase />,
    title: "Big Data Analytics",
    description: "Processing and analyzing large-scale datasets using distributed computing frameworks and cloud technologies."
  },
  {
    icon: <FaRobot />,
    title: "AI Solutions",
    description: "Developing artificial intelligence solutions including natural language processing and computer vision applications."
  }
];

const projects = [
  {
    title: "Customer Churn Prediction",
    description: "Developed a machine learning model to predict customer churn with 92% accuracy, helping reduce customer attrition by 25%.",
    tech: ["Python", "Scikit-learn", "Pandas", "XGBoost"],
    github: "#",
    demo: "#"
  },
  {
    title: "Sales Forecasting Dashboard",
    description: "Built an interactive dashboard for sales forecasting using time series analysis and real-time data visualization.",
    tech: ["R", "Shiny", "Tableau", "SQL"],
    github: "#",
    demo: "#"
  },
  {
    title: "Sentiment Analysis Tool",
    description: "Created a natural language processing tool to analyze customer sentiment from social media and reviews.",
    tech: ["Python", "NLTK", "TensorFlow", "Flask"],
    github: "#",
    demo: "#"
  },
  {
    title: "Recommendation Engine",
    description: "Implemented a collaborative filtering recommendation system that increased user engagement by 40%.",
    tech: ["Python", "Apache Spark", "MLlib", "MongoDB"],
    github: "#",
    demo: "#"
  }
];

const stats = [
  { number: "50+", label: "ML Models Deployed" },
  { number: "1M+", label: "Data Points Analyzed" },
  { number: "95%", label: "Model Accuracy" },
  { number: "30%", label: "Business Impact" }
];

const DataScientist: React.FC = () => {
  return (
    <Container>
      <Header>
        <Nav>
          <Logo>Dr. Lisa Chen</Logo>
          <NavLinks>
            <NavLink href="#expertise">Expertise</NavLink>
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
          Data Scientist
        </HeroTitle>
        <HeroSubtitle
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Transforming data into actionable insights and intelligent solutions
        </HeroSubtitle>

        <SkillsSection
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <SkillIcon><SiPython /></SkillIcon>
          <SkillIcon><SiR /></SkillIcon>
          <SkillIcon><SiTensorflow /></SkillIcon>
          <SkillIcon><SiJupyter /></SkillIcon>
          <SkillIcon><SiTableau /></SkillIcon>
          <SkillIcon><SiApachespark /></SkillIcon>
        </SkillsSection>
      </HeroSection>

      <Section id="expertise">
        <SectionTitle>Areas of Expertise</SectionTitle>
        <ExpertiseGrid>
          {expertise.map((item, index) => (
            <ExpertiseCard
              key={index}
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <ExpertiseIcon>{item.icon}</ExpertiseIcon>
              <ExpertiseTitle>{item.title}</ExpertiseTitle>
              <ExpertiseDescription>{item.description}</ExpertiseDescription>
            </ExpertiseCard>
          ))}
        </ExpertiseGrid>
      </Section>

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
                <ProjectLink href={project.demo}>View Results</ProjectLink>
              </ProjectLinks>
            </ProjectCard>
          ))}
        </ProjectsGrid>
      </Section>

      <StatsSection>
        <SectionTitle>Impact & Results</SectionTitle>
        <StatsGrid>
          {stats.map((stat, index) => (
            <StatCard
              key={index}
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <StatNumber>{stat.number}</StatNumber>
              <StatLabel>{stat.label}</StatLabel>
            </StatCard>
          ))}
        </StatsGrid>
      </StatsSection>

      <ContactSection id="contact">
        <SectionTitle>Let's Collaborate</SectionTitle>
        <p>Interested in leveraging data science for your business? Let's discuss your data challenges!</p>
        <ContactLinks>
          <ContactLink href="mailto:lisa@example.com">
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

export default DataScientist;
