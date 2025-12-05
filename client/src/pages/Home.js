import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Button, Row, Col } from 'react-bootstrap';
import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';
import ContactModal from '../components/ContactModal';
import api from '../utils/api';

const Home = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [showContactModal, setShowContactModal] = useState(false);
  const timerRef = useRef(null);
  const hasShownModalRef = useRef(false);

  useEffect(() => {
    // Track visitor
    const trackVisitor = async () => {
      try {
        await api.post('/visitors');
      } catch (error) {
        console.error('Visitor tracking failed:', error);
      }
    };

    trackVisitor();

    // Check if modal was already shown in this session
    const modalShown = sessionStorage.getItem('contactModalShown');
    
    // Show contact modal after 30 seconds (only once per session)
    if (!modalShown && !hasShownModalRef.current && !timerRef.current) {
      timerRef.current = setTimeout(() => {
        setShowContactModal(true);
        hasShownModalRef.current = true;
        sessionStorage.setItem('contactModalShown', 'true');
      }, 30000); // 30 seconds
    }

    // Cleanup function
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, []); // Empty dependency array - run only once on mount

  return (
    <>
      <Helmet>
        <title>{t('home.title')} - Ganga Aarti Events</title>
        <meta name="description" content={t('home.description')} />
        <meta property="og:title" content={t('home.title')} />
        <meta property="og:description" content={t('home.description')} />
      </Helmet>

      <main>
        <section className="hero-section">
          <Container>
            <h1>{t('home.title')}</h1>
            <p className="lead">{t('home.subtitle')}</p>
            <p>{t('home.description')}</p>
            <div className="mt-4">
              <Button
                variant="light"
                size="lg"
                className="me-3"
                onClick={() => navigate('/gallery')}
              >
                {t('home.viewGallery')}
              </Button>
              <Button
                variant="outline-light"
                size="lg"
                onClick={() => setShowContactModal(true)}
              >
                {t('home.learnMore')}
              </Button>
            </div>
          </Container>
        </section>

        <section className="py-5">
          <Container>
            <Row>
              <Col md={4} className="text-center mb-4">
                <i className="bi bi-calendar-event" style={{ fontSize: '3rem', color: '#667eea' }}></i>
                <h3 className="mt-3">Event Management</h3>
                <p>Professional event planning and management services</p>
              </Col>
              <Col md={4} className="text-center mb-4">
                <i className="bi bi-camera-reels" style={{ fontSize: '3rem', color: '#667eea' }}></i>
                <h3 className="mt-3">Gallery</h3>
                <p>Browse our collection of memorable events and celebrations</p>
              </Col>
              <Col md={4} className="text-center mb-4">
                <i className="bi bi-people" style={{ fontSize: '3rem', color: '#667eea' }}></i>
                <h3 className="mt-3">Community</h3>
                <p>Join our community of devotees and event enthusiasts</p>
              </Col>
            </Row>
          </Container>
        </section>
      </main>

      <ContactModal show={showContactModal} onHide={() => setShowContactModal(false)} />
    </>
  );
};

export default Home;

