import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FaCode, FaPalette, FaBullhorn, FaCamera, FaChartBar } from 'react-icons/fa';

const HomeContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 2rem;
`;

const Title = styled(motion.h1)`
  font-size: 3.5rem;
  color: white;
  text-align: center;
  margin-bottom: 1rem;
  font-weight: 700;

  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
`;

const Subtitle = styled(motion.p)`
  font-size: 1.2rem;
  color: rgba(255, 255, 255, 0.8);
  text-align: center;
  margin-bottom: 3rem;
  max-width: 600px;
`;

const PortfolioGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  max-width: 1200px;
  width: 100%;
`;

const PortfolioCard = styled(motion.div)`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  padding: 2rem;
  text-align: center;
  border: 1px solid rgba(255, 255, 255, 0.2);
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-10px);
    background: rgba(255, 255, 255, 0.15);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
  }
`;

const IconWrapper = styled.div`
  font-size: 3rem;
  color: white;
  margin-bottom: 1rem;
`;

const CardTitle = styled.h3`
  font-size: 1.5rem;
  color: white;
  margin-bottom: 1rem;
  font-weight: 600;
`;

const CardDescription = styled.p`
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: 1.5rem;
  line-height: 1.6;
`;

const ViewButton = styled(Link)`
  display: inline-block;
  background: linear-gradient(45deg, #ff6b6b, #ee5a24);
  color: white;
  padding: 0.8rem 2rem;
  border-radius: 50px;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s ease;

  &:hover {
    transform: scale(1.05);
    box-shadow: 0 10px 20px rgba(255, 107, 107, 0.3);
  }
`;

interface Portfolio {
  id: string;
  title: string;
  description: string;
  icon: React.ReactElement;
  path: string;
}

const portfolios: Portfolio[] = [
  {
    id: 'software-developer',
    title: 'Software Developer',
    description: 'Full-stack development with modern technologies, clean code, and innovative solutions.',
    icon: <FaCode />,
    path: '/software-developer'
  },
  {
    id: 'graphic-designer',
    title: 'Graphic Designer',
    description: 'Creative visual designs, branding, and digital art that tells compelling stories.',
    icon: <FaPalette />,
    path: '/graphic-designer'
  },
  {
    id: 'marketing-specialist',
    title: 'Marketing Specialist',
    description: 'Strategic marketing campaigns, brand growth, and data-driven results.',
    icon: <FaBullhorn />,
    path: '/marketing-specialist'
  },
  {
    id: 'photographer',
    title: 'Photographer',
    description: 'Capturing moments, emotions, and stories through the lens of creativity.',
    icon: <FaCamera />,
    path: '/photographer'
  },
  {
    id: 'data-scientist',
    title: 'Data Scientist',
    description: 'Transforming data into insights, predictions, and actionable intelligence.',
    icon: <FaChartBar />,
    path: '/data-scientist'
  }
];

const HomePage: React.FC = () => {
  return (
    <HomeContainer>
      <Title
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        Professional Portfolios
      </Title>

      <Subtitle
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        Explore diverse professional portfolios showcasing expertise across different fields
      </Subtitle>

      <PortfolioGrid>
        {portfolios.map((portfolio, index) => (
          <PortfolioCard
            key={portfolio.id}
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            whileHover={{ scale: 1.02 }}
          >
            <IconWrapper>{portfolio.icon}</IconWrapper>
            <CardTitle>{portfolio.title}</CardTitle>
            <CardDescription>{portfolio.description}</CardDescription>
            <ViewButton to={portfolio.path}>View Portfolio</ViewButton>
          </PortfolioCard>
        ))}
      </PortfolioGrid>
    </HomeContainer>
  );
};

export default HomePage;
