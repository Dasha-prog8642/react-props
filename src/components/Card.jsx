import React from 'react';
import { Card as MuiCard, CardContent, CardMedia, Typography, Button, CardActions } from '@mui/material';
import styled from 'styled-components';

const StyledCard = styled(MuiCard)`
  transition: transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out !important;
  height: 100%;
  display: flex;
  flex-direction: column;

  &:hover {
    transform: scale(1.05);
    box-shadow: 0px 10px 20px rgba(0, 0, 0, 0.3) !important;
  }
`;

const Card = ({ title, description, image }) => {
  const handleLearnMore = () => {
    alert(title);
  };

  return (
    <StyledCard>
      <CardMedia
        component="img"
        height="140"
        image={image}
        alt={title}
      />
      <CardContent style={{ flexGrow: 1 }}>
        <Typography gutterBottom variant="h6" component="div">
          {title}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {description}
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="small" color="primary" onClick={handleLearnMore}>
          Дізнатися більше
        </Button>
      </CardActions>
    </StyledCard>
  );
};

export default Card;
