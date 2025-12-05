import React, { useState } from 'react';
import { Container, Card, Form, Button, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import clientLogger from '../utils/clientLogger';

const Login = () => {
  const { t } = useTranslation();
  const { login } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: '',
      });
    }
    if (error) setError('');
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.email.trim()) {
      newErrors.email = t('login.emailRequired');
    }
    if (!formData.password) {
      newErrors.password = t('login.passwordRequired');
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    clientLogger.info('🔐 [Login Page] - Form submitted');
    clientLogger.debug(`Form data: ${JSON.stringify(formData)}`);
    
    if (!validate()) {
      clientLogger.error('❌ [Login Page] - Validation failed');
      return;
    }

    clientLogger.success('✅ [Login Page] - Validation passed');
    setLoading(true);
    setError('');
    
    clientLogger.info('📡 [Login Page] - Calling login function...');
    const result = await login(formData.email, formData.password);
    
    clientLogger.info('📨 [Login Page] - Login result received');
    clientLogger.debug(`Result: ${JSON.stringify(result)}`);
    
    setLoading(false);

    if (result.success) {
      clientLogger.success('✅ [Login Page] - Login successful, navigating to dashboard');
      navigate('/dashboard');
    } else {
      clientLogger.error(`❌ [Login Page] - Login failed: ${result.message}`);
      setError(result.message || t('login.error'));
    }
  };

  return (
    <>
      <Helmet>
        <title>{t('login.title')} - Ganga Aarti Events</title>
      </Helmet>

      <main className="d-flex align-items-center justify-content-center" style={{ minHeight: '80vh' }}>
        <Container style={{ maxWidth: '400px' }}>
          <Card>
            <Card.Body>
              <Card.Title className="text-center mb-4">
                <h2>{t('login.title')}</h2>
              </Card.Title>

              {error && (
                <Alert variant="danger" dismissible onClose={() => setError('')}>
                  {error}
                </Alert>
              )}

              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label>{t('login.email')}</Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    isInvalid={!!errors.email}
                    placeholder="admin@example.com"
                  />
                  <Form.Control.Feedback type="invalid">{errors.email}</Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>{t('login.password')}</Form.Label>
                  <Form.Control
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    isInvalid={!!errors.password}
                    placeholder="••••••••"
                  />
                  <Form.Control.Feedback type="invalid">{errors.password}</Form.Control.Feedback>
                </Form.Group>

                <Button variant="primary" type="submit" className="w-100" disabled={loading}>
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                      {t('login.loggingIn')}
                    </>
                  ) : (
                    t('login.login')
                  )}
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </Container>
      </main>
    </>
  );
};

export default Login;

