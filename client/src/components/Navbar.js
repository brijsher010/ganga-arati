import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Navbar as BootstrapNavbar, Nav, NavDropdown, Button } from 'react-bootstrap';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <BootstrapNavbar bg="dark" variant="dark" expand="lg" className="px-4">
      <BootstrapNavbar.Brand as={Link} to="/">
        <i className="bi bi-flower1 me-2"></i>
        Ganga Aarti Events
      </BootstrapNavbar.Brand>
      <BootstrapNavbar.Toggle aria-controls="basic-navbar-nav" />
      <BootstrapNavbar.Collapse id="basic-navbar-nav">
        <Nav className="me-auto">
          <Nav.Link as={Link} to="/">
            {t('nav.home')}
          </Nav.Link>
          <Nav.Link as={Link} to="/gallery">
            {t('nav.gallery')}
          </Nav.Link>
        </Nav>
        <Nav>
          <NavDropdown title={i18n.language === 'en' ? 'English' : 'हिंदी'} id="language-dropdown">
            <NavDropdown.Item onClick={() => changeLanguage('en')}>
              English
            </NavDropdown.Item>
            <NavDropdown.Item onClick={() => changeLanguage('hi')}>
              हिंदी
            </NavDropdown.Item>
          </NavDropdown>
          {user ? (
            <>
              <Nav.Link as={Link} to="/dashboard">
                {t('nav.dashboard')}
              </Nav.Link>
              <Button variant="outline-light" onClick={handleLogout} className="ms-2">
                {t('nav.logout')}
              </Button>
            </>
          ) : (
            <Nav.Link as={Link} to="/login">
              {t('nav.login')}
            </Nav.Link>
          )}
        </Nav>
      </BootstrapNavbar.Collapse>
    </BootstrapNavbar>
  );
};

export default Navbar;

