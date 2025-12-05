import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { useTranslation } from 'react-i18next';

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="footer mt-auto">
      <Container>
        <Row>
          <Col md={6}>
            <h5>Ganga Aarti Events</h5>
            <p className="text-muted">
              Experience divine events and cultural celebrations with us.
            </p>
          </Col>
          <Col md={6} className="text-md-end">
            <p className="text-muted mb-0">
              &copy; {new Date().getFullYear()} Ganga Aarti Events. All rights reserved.
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;

