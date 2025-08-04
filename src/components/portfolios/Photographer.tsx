import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FaHome, FaInstagram, FaFlickr, FaEnvelope, FaCamera, FaHeart, FaEye, FaAward } from 'react-icons/fa';

const Container = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #2c3e50 0%, #34495e 100%);
  color: white;
`;

const Header = styled.header`
  position: fixed;
  top: 0;
  width: 100%;
  background: rgba(0, 0, 0, 0.8);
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
  color: #e74c3c;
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
  color: white;
  text-decoration: none;
  transition: color 0.3s ease;

  &:hover {
    color: #e74c3c;
  }
`;

const HomeButton = styled(Link)`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: #e74c3c;
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 25px;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s ease;

  &:hover {
    background: #c0392b;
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
  background: linear-gradient(45deg, #e74c3c, #f39c12);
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
  color: #bdc3c7;

  @media (max-width: 768px) {
    font-size: 1.2rem;
  }
`;

const SpecialtiesSection = styled(motion.div)`
  display: flex;
  justify-content: center;
  gap: 3rem;
  margin: 3rem 0;
  flex-wrap: wrap;
`;

const SpecialtyCard = styled.div`
  background: rgba(255, 255, 255, 0.1);
  padding: 2rem;
  border-radius: 15px;
  text-align: center;
  border: 1px solid rgba(231, 76, 60, 0.3);
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-10px);
    border-color: #e74c3c;
    box-shadow: 0 20px 40px rgba(231, 76, 60, 0.2);
  }
`;

const SpecialtyIcon = styled.div`
  font-size: 3rem;
  color: #e74c3c;
  margin-bottom: 1rem;
`;

const SpecialtyTitle = styled.h3`
  color: white;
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
  color: #e74c3c;
  font-family: 'Georgia', serif;
`;

const GalleryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
  margin-top: 2rem;
`;

const GalleryItem = styled(motion.div)`
  position: relative;
  height: 300px;
  border-radius: 15px;
  overflow: hidden;
  cursor: pointer;
  background: linear-gradient(45deg, #2c3e50, #34495e);
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover .overlay {
    opacity: 1;
  }
`;

const GalleryOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
`;

const GalleryTitle = styled.h3`
  color: white;
  margin-bottom: 0.5rem;
  font-size: 1.3rem;
`;

const GalleryCategory = styled.span`
  color: #e74c3c;
  font-size: 0.9rem;
  font-weight: 600;
`;

const GalleryPlaceholder = styled.div`
  font-size: 4rem;
  color: #e74c3c;
`;

const ServicesSection = styled.section`
  background: rgba(231, 76, 60, 0.1);
  padding: 4rem 2rem;
`;

const ServicesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  max-width: 1000px;
  margin: 0 auto;
`;

const ServiceCard = styled(motion.div)`
  background: rgba(255, 255, 255, 0.1);
  padding: 2rem;
  border-radius: 15px;
  text-align: center;
  border: 1px solid rgba(231, 76, 60, 0.3);
`;

const ServiceTitle = styled.h3`
  color: #e74c3c;
  margin-bottom: 1rem;
`;

const ServicePrice = styled.div`
  font-size: 2rem;
  color: white;
  font-weight: 600;
  margin-bottom: 1rem;
`;

const ServiceFeatures = styled.ul`
  list-style: none;
  color: #bdc3c7;

  li {
    margin-bottom: 0.5rem;

    &:before {
      content: "✓";
      color: #e74c3c;
      margin-right: 0.5rem;
    }
  }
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
  color: #e74c3c;
  text-decoration: none;
  font-size: 1.2rem;
  transition: all 0.3s ease;

  &:hover {
    transform: scale(1.1);
    color: #c0392b;
  }
`;

const specialties = [
  {
    icon: <FaHeart />,
    title: "Wedding Photography",
    description: "Romantic moments"
  },
  {
    icon: <FaEye />,
    title: "Portrait Photography",
    description: "Capturing personalities"
  },
  {
    icon: <FaAward />,
    title: "Event Photography",
    description: "Special occasions"
  }
];

const galleryItems = [
  {
    title: "Golden Hour Portrait",
    category: "Portrait",
    icon: "👤"
  },
  {
    title: "Wedding Ceremony",
    category: "Wedding",
    icon: "💒"
  },
  {
    title: "Corporate Event",
    category: "Event",
    icon: "🏢"
  },
  {
    title: "Nature Landscape",
    category: "Landscape",
    icon: "🌄"
  },
  {
    title: "Fashion Shoot",
    category: "Fashion",
    icon: "👗"
  },
  {
    title: "Family Portrait",
    category: "Family",
    icon: "👨‍👩‍👧‍👦"
  }
];

const services = [
  {
    title: "Portrait Session",
    price: "$200",
    features: ["1-2 hour session", "20+ edited photos", "Online gallery", "Print release"]
  },
  {
    title: "Wedding Package",
    price: "$1500",
    features: ["8 hour coverage", "500+ edited photos", "Online gallery", "USB drive", "Engagement session"]
  },
  {
    title: "Event Coverage",
    price: "$800",
    features: ["4 hour coverage", "100+ edited photos", "Online gallery", "Same day preview"]
  }
];

const Photographer: React.FC = () => {
  return (
    <Container>
      <Header>
        <Nav>
          <Logo>Mike Photography</Logo>
          <NavLinks>
            <NavLink href="#gallery">Gallery</NavLink>
            <NavLink href="#services">Services</NavLink>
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
          Photographer
        </HeroTitle>
        <HeroSubtitle
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Capturing life's precious moments through the lens
        </HeroSubtitle>

        <SpecialtiesSection
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {specialties.map((specialty, index) => (
            <SpecialtyCard key={index}>
              <SpecialtyIcon>{specialty.icon}</SpecialtyIcon>
              <SpecialtyTitle>{specialty.title}</SpecialtyTitle>
              <p>{specialty.description}</p>
            </SpecialtyCard>
          ))}
        </SpecialtiesSection>
      </HeroSection>

      <Section id="gallery">
        <SectionTitle>Photo Gallery</SectionTitle>
        <GalleryGrid>
          {galleryItems.map((item, index) => (
            <GalleryItem
              key={index}
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <GalleryPlaceholder>{item.icon}</GalleryPlaceholder>
              <GalleryOverlay className="overlay">
                <GalleryTitle>{item.title}</GalleryTitle>
                <GalleryCategory>{item.category}</GalleryCategory>
              </GalleryOverlay>
            </GalleryItem>
          ))}
        </GalleryGrid>
      </Section>

      <ServicesSection id="services">
        <SectionTitle>Photography Services</SectionTitle>
        <ServicesGrid>
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <ServiceTitle>{service.title}</ServiceTitle>
              <ServicePrice>{service.price}</ServicePrice>
              <ServiceFeatures>
                {service.features.map((feature, i) => (
                  <li key={i}>{feature}</li>
                ))}
              </ServiceFeatures>
            </ServiceCard>
          ))}
        </ServicesGrid>
      </ServicesSection>

      <ContactSection id="contact">
        <SectionTitle>Let's Create Memories</SectionTitle>
        <p>Ready to capture your special moments? Let's discuss your photography needs!</p>
        <ContactLinks>
          <ContactLink href="mailto:mike@example.com">
            <FaEnvelope /> Email
          </ContactLink>
          <ContactLink href="https://instagram.com" target="_blank">
            <FaInstagram /> Instagram
          </ContactLink>
          <ContactLink href="https://flickr.com" target="_blank">
            <FaFlickr /> Flickr
          </ContactLink>
        </ContactLinks>
      </ContactSection>
    </Container>
  );
};

export default Photographer;
