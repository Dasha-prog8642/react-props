import React from 'react';
import { Card as MuiCard, CardContent, CardMedia, Typography, Button, CardActions, Box } from '@mui/material';
import styled from 'styled-components';

const CyberCardWrapper = styled(Box)`
  position: relative;
  height: 100%;
  
  /* Cyber Glitch Box Shadow Effect on Wrapper */
  &::before {
    content: '';
    position: absolute;
    top: -2px; left: -2px; right: -2px; bottom: -2px;
    background: linear-gradient(45deg, #66fcf1, #ff007f, #45a29e);
    z-index: -1;
    opacity: 0;
    transition: opacity 0.3s ease-in-out;
  }

  &:hover::before {
    opacity: 1;
    animation: neon-pulse 1.5s infinite alternate;
  }

  @keyframes neon-pulse {
    0% { filter: blur(4px); opacity: 0.8; }
    100% { filter: blur(8px); opacity: 1; }
  }
`;

const StyledCard = styled(MuiCard)`
  transition: transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out !important;
  height: 100%;
  display: flex;
  flex-direction: column;
  position: relative;
  z-index: 1;

  clip-path: polygon(
    0 0, 
    100% 0, 
    100% calc(100% - 20px), 
    calc(100% - 20px) 100%, 
    0 100%
  );

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0px 10px 30px rgba(102, 252, 241, 0.4) !important;
  }
`;

const ImageOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 140px;
  background: linear-gradient(180deg, rgba(31, 40, 51, 0) 0%, rgba(31, 40, 51, 0.8) 100%);
  pointer-events: none;
`;

interface CardProps {
  title: string;
  description: string;
  image: string;
}

const Card: React.FC<CardProps> = ({ title, description, image }) => {
  const handleLearnMore = () => {
    alert(`[SYSTEM ALERT] \n\n>>> INITIALIZING PROTOCOL: ${title.toUpperCase()}\n>>> ACCESS GRANTED.`);
  };

  return (
    <CyberCardWrapper>
      <StyledCard>
        <div style={{ position: 'relative' }}>
          <CardMedia
            component="img"
            height="140"
            image={image}
            alt={title}
            style={{ filter: 'contrast(1.2) saturate(1.2) sepia(0.3) hue-rotate(-15deg)' }}
          />
          <ImageOverlay />
        </div>
        <CardContent style={{ flexGrow: 1, borderTop: '2px solid #66fcf1' }}>
          <Typography gutterBottom variant="h6" component="div">
            {title}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {description}
          </Typography>
        </CardContent>
        <CardActions sx={{ padding: '16px' }}>
          <Button size="small" variant="outlined" color="primary" onClick={handleLearnMore} fullWidth>
            Дізнатися більше
          </Button>
        </CardActions>
      </StyledCard>
    </CyberCardWrapper>
  );
};

export default Card;
