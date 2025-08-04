import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FaHome, FaLinkedin, FaTwitter, FaEnvelope, FaChartLine, FaBullhorn, FaUsers, FaRocket, FaTrophy } from 'react-icons/fa';

const Container = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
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
  color: #ffd700;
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
    color: #ffd700;
  }
`;

const HomeButton = styled(Link)`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: #ffd700;
  color: #333;
  padding: 0.5rem 1rem;
  border-radius: 25px;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s ease;

  &:hover {
    background: #ffed4e;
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
  background: linear-gradient(45deg, #ffd700, #ffed4e);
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

const StatsSection = styled(motion.div)`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
  margin: 3rem 0;
`;

const StatCard = styled.div`
  background: rgba(255, 255, 255, 0.1);
  padding: 2rem;
  border-radius: 15px;
  text-align: center;
  border: 1px solid rgba(255, 215, 0, 0.3);
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-10px);
    border-color: #ffd700;
    box-shadow: 0 20px 40px rgba(255, 215, 0, 0.2);
  }
`;

const StatNumber = styled.h3`
  font-size: 2.5rem;
  color: #ffd700;
  margin-bottom: 0.5rem;
`;

const StatLabel = styled.p`
  color: #cccccc;
  font-size: 1rem;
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
  color: #ffd700;
`;

const ServicesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
`;

const ServiceCard = styled(motion.div)`
  background: rgba(255, 255, 255, 0.05);
  border-radius: 15px;
  padding: 2rem;
  border: 1px solid rgba(255, 215, 0, 0.2);
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-10px);
    border-color: #ffd700;
    box-shadow: 0 20px 40px rgba(255, 215, 0, 0.1);
  }
`;

const ServiceIcon = styled.div`
  font-size: 3rem;
  color: #ffd700;
  margin-bottom: 1rem;
`;

const ServiceTitle = styled.h3`
  font-size: 1.5rem;
  margin-bottom: 1rem;
  color: #ffd700;
`;

const ServiceDescription = styled.p`
  color: #cccccc;
  line-height: 1.6;
`;

const CaseStudiesSection = styled.section`
  background: rgba(255, 215, 0, 0.1);
  padding: 4rem 2rem;
`;

const CaseStudyGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
`;

const CaseStudyCard = styled(motion.div)`
  background: rgba(255, 255, 255, 0.1);
  border-radius: 15px;
  padding: 2rem;
  border: 1px solid rgba(255, 215, 0, 0.3);
`;

const CaseStudyTitle = styled.h3`
  font-size: 1.5rem;
  margin-bottom: 1rem;
  color: #ffd700;
`;

const CaseStudyMetric = styled.div`
  display: flex;
  justify-content: space-between;
  margin: 1rem 0;
  padding: 1rem;
  background: rgba(255, 215, 0, 0.1);
  border-radius: 10px;
`;

const MetricLabel = styled.span`
  color: #cccccc;
`;

const MetricValue = styled.span`
  color: #ffd700;
  font-weight: 600;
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
  color: #ffd700;
  text-decoration: none;
  font-size: 1.2rem;
  transition: all 0.3s ease;

  &:hover {
    transform: scale(1.1);
    color: #ffed4e;
  }
`;

const stats = [
  { number: "150+", label: "Campaigns Launched" },
  { number: "300%", label: "Average ROI Increase" },
  { number: "50M+", label: "Impressions Generated" },
  { number: "95%", label: "Client Retention Rate" }
];

const services = [
  {
    icon: <FaChartLine />,
    title: "Digital Marketing Strategy",
    description: "Comprehensive digital marketing strategies tailored to your business goals and target audience."
  },
  {
    icon: <FaBullhorn />,
    title: "Social Media Marketing",
    description: "Engaging social media campaigns that build brand awareness and drive customer engagement."
  },
  {
    icon: <FaUsers />,
    title: "Content Marketing",
    description: "Strategic content creation and distribution to attract and retain your ideal customers."
  },
  {
    icon: <FaRocket />,
    title: "Growth Hacking",
    description: "Innovative growth strategies to rapidly scale your business and increase market share."
  }
];

const caseStudies = [
  {
    title: "E-commerce Growth Campaign",
    metrics: [
      { label: "Revenue Increase", value: "+250%" },
      { label: "Conversion Rate", value: "+180%" },
      { label: "Customer Acquisition", value: "+320%" }
    ]
  },
  {
    title: "B2B Lead Generation",
    metrics: [
      { label: "Qualified Leads", value: "+400%" },
      { label: "Cost per Lead", value: "-60%" },
      { label: "Sales Cycle", value: "-30%" }
    ]
  },
  {
    title: "Brand Awareness Campaign",
    metrics: [
      { label: "Brand Recognition", value: "+200%" },
      { label: "Social Engagement", value: "+350%" },
      { label: "Website Traffic", value: "+280%" }
    ]
  }
];

const MarketingSpecialist: React.FC = () => {
  return (
    <Container>
      <Header>
        <Nav>
          <Logo>Sarah Marketing</Logo>
          <NavLinks>
            <NavLink href="#services">Services</NavLink>
            <NavLink href="#results">Results</NavLink>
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
          Marketing Specialist
        </HeroTitle>
        <HeroSubtitle
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Driving growth through data-driven marketing strategies
        </HeroSubtitle>

        <StatsSection
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {stats.map((stat, index) => (
            <StatCard key={index}>
              <StatNumber>{stat.number}</StatNumber>
              <StatLabel>{stat.label}</StatLabel>
            </StatCard>
          ))}
        </StatsSection>
      </HeroSection>

      <Section id="services">
        <SectionTitle>Marketing Services</SectionTitle>
        <ServicesGrid>
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <ServiceIcon>{service.icon}</ServiceIcon>
              <ServiceTitle>{service.title}</ServiceTitle>
              <ServiceDescription>{service.description}</ServiceDescription>
            </ServiceCard>
          ))}
        </ServicesGrid>
      </Section>

      <CaseStudiesSection id="results">
        <SectionTitle>Success Stories</SectionTitle>
        <CaseStudyGrid>
          {caseStudies.map((study, index) => (
            <CaseStudyCard
              key={index}
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <CaseStudyTitle>{study.title}</CaseStudyTitle>
              {study.metrics.map((metric, i) => (
                <CaseStudyMetric key={i}>
                  <MetricLabel>{metric.label}</MetricLabel>
                  <MetricValue>{metric.value}</MetricValue>
                </CaseStudyMetric>
              ))}
            </CaseStudyCard>
          ))}
        </CaseStudyGrid>
      </CaseStudiesSection>

      <ContactSection id="contact">
        <SectionTitle>Let's Grow Your Business</SectionTitle>
        <p>Ready to take your marketing to the next level? Let's discuss your goals!</p>
        <ContactLinks>
          <ContactLink href="mailto:sarah@example.com">
            <FaEnvelope /> Email
          </ContactLink>
          <ContactLink href="https://linkedin.com" target="_blank">
            <FaLinkedin /> LinkedIn
          </ContactLink>
          <ContactLink href="https://twitter.com" target="_blank">
            <FaTwitter /> Twitter
          </ContactLink>
        </ContactLinks>
      </ContactSection>
    </Container>
  );
};

export default MarketingSpecialist;
