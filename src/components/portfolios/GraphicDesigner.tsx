import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FaHome, FaInstagram, FaBehance, FaDribbble, FaEnvelope, FaPalette, FaPen, FaImage } from 'react-icons/fa';

const Container = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #ff9a9e 0%, #fecfef 50%, #fecfef 100%);
  color: #333;
`;

const Header = styled.header`
  position: fixed;
  top: 0;
  width: 100%;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  z-index: 1000;
  padding: 1rem 2rem;
  box-shadow: 0 2px 20px rgba(0, 0, 0, 0.1);
`;

const Nav = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
`;

const Logo = styled.h2`
  color: #ff6b6b;
  font-weight: 700;
  font-family: 'Georgia', serif;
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
  color: #333;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.3s ease;

  &:hover {
    color: #ff6b6b;
  }
`;

const HomeButton = styled(Link)`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: #ff6b6b;
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 25px;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s ease;

  &:hover {
    background: #ff5252;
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
  background: linear-gradient(45deg, #ff6b6b, #ff8e53);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  font-family: 'Georgia', serif;

  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
`;

const HeroSubtitle = styled(motion.p)`
  font-size: 1.5rem;
  margin-bottom: 2rem;
  color: #666;

  @media (max-width: 768px) {
    font-size: 1.2rem;
  }
`;

const SkillsSection = styled(motion.div)`
  display: flex;
  justify-content: center;
  gap: 3rem;
  margin: 3rem 0;
  flex-wrap: wrap;
`;

const SkillCard = styled.div`
  background: rgba(255, 255, 255, 0.8);
  padding: 2rem;
  border-radius: 20px;
  text-align: center;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
  }
`;

const SkillIcon = styled.div`
  font-size: 3rem;
  color: #ff6b6b;
  margin-bottom: 1rem;
`;

const SkillTitle = styled.h3`
  color: #333;
  margin-bottom: 0.5rem;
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
  color: #ff6b6b;
  font-family: 'Georgia', serif;
`;

const PortfolioGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
`;

const PortfolioItem = styled(motion.div)`
  background: white;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
  }
`;

const PortfolioImage = styled.div`
  height: 250px;
  background: linear-gradient(45deg, #ff9a9e, #fecfef);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 4rem;
  color: white;
`;

const PortfolioContent = styled.div`
  padding: 1.5rem;
`;

const PortfolioTitle = styled.h3`
  font-size: 1.3rem;
  margin-bottom: 0.5rem;
  color: #333;
`;

const PortfolioCategory = styled.span`
  color: #ff6b6b;
  font-size: 0.9rem;
  font-weight: 600;
`;

const PortfolioDescription = styled.p`
  color: #666;
  line-height: 1.6;
  margin-top: 1rem;
`;

const ContactSection = styled.section`
  background: rgba(255, 255, 255, 0.8);
  padding: 4rem 2rem;
  text-align: center;
`;

const ContactLinks = styled.div`
  display: flex;
  justify-content: center;
  gap: 2rem;
  margin-top: 2rem;
  flex-wrap: wrap;
`;

const ContactLink = styled.a`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #ff6b6b;
  text-decoration: none;
  font-size: 1.2rem;
  font-weight: 600;
  transition: all 0.3s ease;

  &:hover {
    transform: scale(1.1);
    color: #ff5252;
  }
`;

const portfolioItems = [
  {
    title: "Brand Identity Design",
    category: "Branding",
    description: "Complete brand identity package including logo, color palette, and brand guidelines for a tech startup.",
    icon: "🎨"
  },
  {
    title: "Website UI/UX Design",
    category: "Web Design",
    description: "Modern and responsive website design for an e-commerce platform with focus on user experience.",
    icon: "💻"
  },
  {
    title: "Print Advertisement",
    category: "Print Design",
    description: "Creative print advertisements for fashion brand campaign featuring bold typography and imagery.",
    icon: "📰"
  },
  {
    title: "Mobile App Interface",
    category: "App Design",
    description: "Intuitive mobile app interface design for a fitness tracking application with clean aesthetics.",
    icon: "📱"
  },
  {
    title: "Packaging Design",
    category: "Product Design",
    description: "Eco-friendly packaging design for organic food products with sustainable materials focus.",
    icon: "📦"
  },
  {
    title: "Social Media Graphics",
    category: "Digital Marketing",
    description: "Engaging social media graphics and templates for various platforms and marketing campaigns.",
    icon: "📸"
  }
];

const skills = [
  {
    icon: <FaPalette />,
    title: "Visual Design",
    description: "Creative concepts"
  },
  {
    icon: <FaPen />,
    title: "Typography",
    description: "Font mastery"
  },
  {
    icon: <FaImage />,
    title: "Digital Art",
    description: "Illustration skills"
  }
];

const GraphicDesigner: React.FC = () => {
  return (
    <Container>
      <Header>
        <Nav>
          <Logo>Emma Creative</Logo>
          <NavLinks>
            <NavLink href="#portfolio">Portfolio</NavLink>
            <NavLink href="#about">About</NavLink>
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
          Graphic Designer
        </HeroTitle>
        <HeroSubtitle
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Creating visual stories that inspire and engage
        </HeroSubtitle>

        <SkillsSection
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {skills.map((skill, index) => (
            <SkillCard key={index}>
              <SkillIcon>{skill.icon}</SkillIcon>
              <SkillTitle>{skill.title}</SkillTitle>
              <p>{skill.description}</p>
            </SkillCard>
          ))}
        </SkillsSection>
      </HeroSection>

      <Section id="portfolio">
        <SectionTitle>Creative Portfolio</SectionTitle>
        <PortfolioGrid>
          {portfolioItems.map((item, index) => (
            <PortfolioItem
              key={index}
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <PortfolioImage>
                <span style={{ fontSize: '4rem' }}>{item.icon}</span>
              </PortfolioImage>
              <PortfolioContent>
                <PortfolioTitle>{item.title}</PortfolioTitle>
                <PortfolioCategory>{item.category}</PortfolioCategory>
                <PortfolioDescription>{item.description}</PortfolioDescription>
              </PortfolioContent>
            </PortfolioItem>
          ))}
        </PortfolioGrid>
      </Section>

      <ContactSection id="contact">
        <SectionTitle>Let's Create Together</SectionTitle>
        <p>Ready to bring your vision to life? Let's discuss your creative project!</p>
        <ContactLinks>
          <ContactLink href="mailto:emma@example.com">
            <FaEnvelope /> Email
          </ContactLink>
          <ContactLink href="https://instagram.com" target="_blank">
            <FaInstagram /> Instagram
          </ContactLink>
          <ContactLink href="https://behance.net" target="_blank">
            <FaBehance /> Behance
          </ContactLink>
          <ContactLink href="https://dribbble.com" target="_blank">
            <FaDribbble /> Dribbble
          </ContactLink>
        </ContactLinks>
      </ContactSection>
    </Container>
  );
};

export default GraphicDesigner;
