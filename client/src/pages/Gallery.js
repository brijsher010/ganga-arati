import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Spinner, ButtonGroup, Badge } from 'react-bootstrap';
import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';
import api from '../utils/api';

const Gallery = () => {
  const { t } = useTranslation();
  const [galleryItems, setGalleryItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    fetchGallery();
  }, [filter, page]);

  const fetchGallery = async () => {
    try {
      setLoading(true);
      const params = {
        page,
        limit: 12,
        ...(filter !== 'all' && { mediaType: filter }),
      };
      const response = await api.get('/gallery', { params });
      if (response.data.success) {
        if (page === 1) {
          setGalleryItems(response.data.data);
        } else {
          setGalleryItems((prev) => [...prev, ...response.data.data]);
        }
        setHasMore(response.data.pagination.pages > page);
      }
    } catch (error) {
      console.error('Error fetching gallery:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const getMediaUrl = (url) => {
    if (url.startsWith('http')) return url;
    // Use the same API URL from utils/api.js
    const apiBaseUrl = process.env.REACT_APP_API_URL || 'http://localhost:5001';
    return `${apiBaseUrl}${url}`;
  };

  if (loading && page === 1) {
    return (
      <Container className="loading-spinner">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">{t('common.loading')}</span>
        </Spinner>
      </Container>
    );
  }

  return (
    <>
      <Helmet>
        <title>{t('gallery.title')} - Ganga Aarti Events</title>
        <meta name="description" content={t('gallery.subtitle')} />
        <meta property="og:title" content={t('gallery.title')} />
        <meta property="og:description" content={t('gallery.subtitle')} />
      </Helmet>

      <main className="gallery-grid">
        <Container>
          <div className="text-center mb-5">
            <h1 className="display-4">{t('gallery.title')}</h1>
            <p className="lead">{t('gallery.subtitle')}</p>
          </div>

          <div className="d-flex justify-content-center mb-4">
            <ButtonGroup>
              <Button
                variant={filter === 'all' ? 'primary' : 'outline-primary'}
                onClick={() => {
                  setFilter('all');
                  setPage(1);
                }}
              >
                {t('gallery.all')}
              </Button>
              <Button
                variant={filter === 'image' ? 'primary' : 'outline-primary'}
                onClick={() => {
                  setFilter('image');
                  setPage(1);
                }}
              >
                {t('gallery.images')}
              </Button>
              <Button
                variant={filter === 'video' ? 'primary' : 'outline-primary'}
                onClick={() => {
                  setFilter('video');
                  setPage(1);
                }}
              >
                {t('gallery.videos')}
              </Button>
            </ButtonGroup>
          </div>

          {galleryItems.length === 0 ? (
            <div className="text-center py-5">
              <p className="text-muted">{t('gallery.noItems')}</p>
            </div>
          ) : (
            <>
              <Row>
                {galleryItems.map((item) => (
                  <Col key={item._id} md={4} lg={3} className="mb-4">
                    <Card className="gallery-card h-100">
                      {item.mediaType === 'image' ? (
                        <Card.Img
                          variant="top"
                          src={getMediaUrl(item.mediaUrl)}
                          alt={item.title}
                          className="gallery-image"
                        />
                      ) : (
                        <video
                          src={getMediaUrl(item.mediaUrl)}
                          className="gallery-video"
                          controls
                          preload="metadata"
                        />
                      )}
                      <Card.Body>
                        <Card.Title>{item.title}</Card.Title>
                        <Card.Text className="text-muted small">
                          <Badge bg="secondary" className="me-2">
                            {formatDate(item.eventDate)}
                          </Badge>
                        </Card.Text>
                        {item.description && (
                          <Card.Text className="small">{item.description}</Card.Text>
                        )}
                      </Card.Body>
                    </Card>
                  </Col>
                ))}
              </Row>

              {hasMore && (
                <div className="text-center mt-4">
                  <Button
                    variant="outline-primary"
                    onClick={() => setPage((prev) => prev + 1)}
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <Spinner animation="border" size="sm" className="me-2" />
                        {t('common.loading')}
                      </>
                    ) : (
                      'Load More'
                    )}
                  </Button>
                </div>
              )}
            </>
          )}
        </Container>
      </main>
    </>
  );
};

export default Gallery;

