

import React from 'react';
import { Spinner, Container } from 'react-bootstrap';

interface LoaderProps {
  message?: string; // Optional loading message
}

const Loader: React.FC<LoaderProps> = ({ message = 'Loading...' }) => {
  return (
    <Container className="d-flex flex-column justify-content-center align-items-center" style={{ height: '50vh' }}>
      <Spinner animation="border" role="status" />
      <span className="mt-2">{message}</span>
    </Container>
  );
};

export default Loader;      