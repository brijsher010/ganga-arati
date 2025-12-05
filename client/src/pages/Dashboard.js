import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Table, Button, Modal, Form, Alert, Spinner, Badge } from 'react-bootstrap';
import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const isSuperAdmin = user?.role === 'superadmin';
  const [stats, setStats] = useState(null);
  const [galleryItems, setGalleryItems] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [uploadFormData, setUploadFormData] = useState({
    title: '',
    description: '',
    eventDate: '',
    mediaType: 'image',
  });
  const [uploadFile, setUploadFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [alert, setAlert] = useState({ show: false, variant: '', message: '' });
  const [showContactModal, setShowContactModal] = useState(false);
  const [selectedContact, setSelectedContact] = useState(null);
  const [showUserModal, setShowUserModal] = useState(false);
  const [showUserList, setShowUserList] = useState(false);
  const [users, setUsers] = useState([]);
  const [userFormData, setUserFormData] = useState({
    name: '',
    email: '',
    password: '',
    generatePassword: true,
  });
  const [userFormErrors, setUserFormErrors] = useState({});
  const [uploadFormErrors, setUploadFormErrors] = useState({});
  const [createdUserCredentials, setCreatedUserCredentials] = useState(null);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [showEditUserModal, setShowEditUserModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [editUserFormData, setEditUserFormData] = useState({
    name: '',
    email: '',
    password: '',
    changePassword: false,
  });
  const [editUserErrors, setEditUserErrors] = useState({});

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [statsRes, galleryRes, contactsRes] = await Promise.all([
        api.get('/admin/dashboard'),
        api.get('/gallery?limit=5'),
        api.get('/contact?limit=5'),
      ]);

      if (statsRes.data.success) {
        setStats(statsRes.data.data.statistics);
        setGalleryItems(statsRes.data.data.recentGallery);
        setContacts(statsRes.data.data.recentContacts);
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchUsers = async () => {
    if (!isSuperAdmin) return;
    try {
      setLoadingUsers(true);
      const response = await api.get('/admin/users');
      if (response.data.success) {
        setUsers(response.data.data);
      }
    } catch (error) {
      console.error('Error fetching users:', error);
      setAlert({
        show: true,
        variant: 'danger',
        message: 'Failed to fetch users',
      });
    } finally {
      setLoadingUsers(false);
    }
  };

  const generatePassword = () => {
    const length = 12;
    const charset = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*';
    let password = '';
    for (let i = 0; i < length; i++) {
      password += charset.charAt(Math.floor(Math.random() * charset.length));
    }
    return password;
  };

  const validateCreateUser = () => {
    const errors = {};
    if (!userFormData.name.trim()) {
      errors.name = 'Name is required';
    }
    if (!userFormData.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(userFormData.email)) {
      errors.email = 'Please enter a valid email';
    }
    if (!userFormData.generatePassword) {
      if (!userFormData.password) {
        errors.password = 'Password is required';
      } else if (userFormData.password.length < 6) {
        errors.password = 'Password must be at least 6 characters';
      }
    }
    setUserFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleCreateUser = async (e) => {
    e.preventDefault();
    if (!isSuperAdmin) return;

    if (!validateCreateUser()) {
      return;
    }

    try {
      let password = userFormData.password;
      if (userFormData.generatePassword) {
        password = generatePassword();
      }

      const response = await api.post('/admin/users', {
        name: userFormData.name,
        email: userFormData.email,
        password: password,
      });

      if (response.data.success) {
        setCreatedUserCredentials({
          email: userFormData.email,
          password: password,
        });
        setAlert({
          show: true,
          variant: 'success',
          message: 'Admin user created successfully!',
        });
        setUserFormData({ name: '', email: '', password: '', generatePassword: true });
        setUserFormErrors({});
        fetchUsers();
        setTimeout(() => {
          setShowUserModal(false);
          setCreatedUserCredentials(null);
        }, 5000);
      }
    } catch (error) {
      setAlert({
        show: true,
        variant: 'danger',
        message: error.response?.data?.message || 'Failed to create user',
      });
    }
  };

  const handleDeleteUser = async (userId, userEmail) => {
    if (!isSuperAdmin) return;
    if (window.confirm(`Are you sure you want to delete user: ${userEmail}?`)) {
      try {
        const response = await api.delete(`/admin/users/${userId}`);
        if (response.data.success) {
          setAlert({
            show: true,
            variant: 'success',
            message: 'User deleted successfully!',
          });
          fetchUsers();
        }
      } catch (error) {
        setAlert({
          show: true,
          variant: 'danger',
          message: error.response?.data?.message || 'Failed to delete user',
        });
      }
    }
  };

  const handleEditUser = (user) => {
    setEditingUser(user);
    setEditUserFormData({
      name: user.name,
      email: user.email,
      password: '',
      changePassword: false,
    });
    setEditUserErrors({});
    setShowEditUserModal(true);
  };

  const validateEditUser = () => {
    const errors = {};
    if (!editUserFormData.name.trim()) {
      errors.name = 'Name is required';
    }
    if (!editUserFormData.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(editUserFormData.email)) {
      errors.email = 'Please enter a valid email';
    }
    if (editUserFormData.changePassword && !editUserFormData.password) {
      errors.password = 'Password is required';
    } else if (editUserFormData.changePassword && editUserFormData.password.length < 6) {
      errors.password = 'Password must be at least 6 characters';
    }
    setEditUserErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleUpdateUser = async (e) => {
    e.preventDefault();
    if (!validateEditUser()) return;

    try {
      const updateData = {
        name: editUserFormData.name,
        email: editUserFormData.email,
      };
      if (editUserFormData.changePassword) {
        updateData.password = editUserFormData.password;
      }

      const response = await api.put(`/admin/users/${editingUser.id || editingUser._id}`, updateData);
      if (response.data.success) {
        setAlert({
          show: true,
          variant: 'success',
          message: 'User updated successfully!',
        });
        setShowEditUserModal(false);
        setEditingUser(null);
        fetchUsers();
      }
    } catch (error) {
      setAlert({
        show: true,
        variant: 'danger',
        message: error.response?.data?.message || 'Failed to update user',
      });
    }
  };

  const handleFileChange = (e) => {
    setUploadFile(e.target.files[0]);
    if (e.target.files[0]) {
      const fileType = e.target.files[0].type.startsWith('image/') ? 'image' : 'video';
      setUploadFormData({ ...uploadFormData, mediaType: fileType });
    }
  };

  const validateUpload = () => {
    const errors = {};
    if (!uploadFormData.title.trim()) {
      errors.title = 'Title is required';
    }
    if (!uploadFormData.eventDate) {
      errors.eventDate = 'Event date is required';
    }
    if (!uploadFile) {
      errors.file = 'Please select a media file';
    }
    setUploadFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    
    if (!validateUpload()) {
      return;
    }

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('media', uploadFile);
      formData.append('title', uploadFormData.title);
      formData.append('description', uploadFormData.description);
      formData.append('eventDate', uploadFormData.eventDate);
      formData.append('mediaType', uploadFormData.mediaType);

      const response = await api.post('/gallery', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (response.data.success) {
        setAlert({ show: true, variant: 'success', message: 'Gallery item uploaded successfully!' });
        setShowUploadModal(false);
        setUploadFormData({ title: '', description: '', eventDate: '', mediaType: 'image' });
        setUploadFormErrors({});
        setUploadFile(null);
        fetchDashboardData();
      }
    } catch (error) {
      setAlert({
        show: true,
        variant: 'danger',
        message: error.response?.data?.message || 'Upload failed',
      });
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      try {
        const response = await api.delete(`/gallery/${id}`);
        if (response.data.success) {
          setAlert({ show: true, variant: 'success', message: 'Item deleted successfully!' });
          fetchDashboardData();
        }
      } catch (error) {
        setAlert({
          show: true,
          variant: 'danger',
          message: error.response?.data?.message || 'Delete failed',
        });
      }
    }
  };

  if (loading) {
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
        <title>{t('dashboard.title')} - Ganga Aarti Events</title>
      </Helmet>

      <main className="py-5">
        <Container>
          {alert.show && (
            <Alert
              variant={alert.variant}
              dismissible
              onClose={() => setAlert({ show: false })}
              className="mb-4"
            >
              {alert.message}
            </Alert>
          )}

          <div className="d-flex justify-content-between align-items-center mb-4">
            <h1>{t('dashboard.title')}</h1>
            <div>
              {isSuperAdmin && (
                <Button
                  variant="success"
                  className="me-2"
                  onClick={() => {
                    setShowUserList(true);
                    fetchUsers();
                  }}
                >
                  <i className="bi bi-people me-2"></i>
                  Manage Users
                </Button>
              )}
              <Button variant="primary" onClick={() => setShowUploadModal(true)}>
                <i className="bi bi-plus-circle me-2"></i>
                {t('dashboard.upload')}
              </Button>
            </div>
          </div>

          <Row className="mb-4">
            <Col md={3}>
              <Card className="text-center">
                <Card.Body>
                  <h3>{stats?.totalGalleryItems || 0}</h3>
                  <p className="text-muted mb-0">{t('dashboard.totalGallery')}</p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3}>
              <Card className="text-center">
                <Card.Body>
                  <h3>{stats?.totalContacts || 0}</h3>
                  <p className="text-muted mb-0">{t('dashboard.totalContacts')}</p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3}>
              <Card className="text-center">
                <Card.Body>
                  <h3>{stats?.totalVisitors || 0}</h3>
                  <p className="text-muted mb-0">{t('dashboard.totalVisitors')}</p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3}>
              <Card className="text-center">
                <Card.Body>
                  <h3>{stats?.newContacts || 0}</h3>
                  <p className="text-muted mb-0">{t('dashboard.newContacts')}</p>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          <Row>
            <Col md={6}>
              <Card>
                <Card.Header>
                  <h5>{t('dashboard.recentGallery')}</h5>
                </Card.Header>
                <Card.Body>
                  {galleryItems.length === 0 ? (
                    <p className="text-muted">{t('dashboard.noItems')}</p>
                  ) : (
                    <Table striped hover>
                      <thead>
                        <tr>
                          <th>Title</th>
                          <th>Type</th>
                          <th>Date</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {galleryItems.map((item) => (
                          <tr key={item._id}>
                            <td>{item.title}</td>
                            <td>
                              <span className="badge bg-secondary">{item.mediaType}</span>
                            </td>
                            <td>{new Date(item.eventDate).toLocaleDateString()}</td>
                            <td>
                              <Button
                                variant="danger"
                                size="sm"
                                onClick={() => handleDelete(item._id)}
                              >
                                {t('dashboard.delete')}
                              </Button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </Table>
                  )}
                </Card.Body>
              </Card>
            </Col>
            <Col md={6}>
              <Card>
                <Card.Header>
                  <h5>{t('dashboard.recentContacts')}</h5>
                </Card.Header>
                <Card.Body>
                  {contacts.length === 0 ? (
                    <p className="text-muted">{t('dashboard.noItems')}</p>
                  ) : (
                    <Table striped hover>
                      <thead>
                        <tr>
                          <th>Name</th>
                          <th>Email</th>
                          <th>Phone</th>
                          <th>Date</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {contacts.map((contact) => (
                          <tr key={contact._id}>
                            <td>{contact.name}</td>
                            <td>{contact.email}</td>
                            <td>{contact.phone}</td>
                            <td>{new Date(contact.createdAt).toLocaleDateString()}</td>
                            <td>
                              <Button
                                variant="info"
                                size="sm"
                                onClick={() => {
                                  setSelectedContact(contact);
                                  setShowContactModal(true);
                                }}
                              >
                                <i className="bi bi-eye me-1"></i>
                                View Details
                              </Button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </Table>
                  )}
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </main>

      {/* Upload Modal */}
      <Modal show={showUploadModal} onHide={() => setShowUploadModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>{t('dashboard.upload')}</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleUpload}>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>Title *</Form.Label>
              <Form.Control
                type="text"
                value={uploadFormData.title}
                onChange={(e) => {
                  setUploadFormData({ ...uploadFormData, title: e.target.value });
                  if (uploadFormErrors.title) setUploadFormErrors({ ...uploadFormErrors, title: '' });
                }}
                isInvalid={!!uploadFormErrors.title}
                required
              />
              <Form.Control.Feedback type="invalid">{uploadFormErrors.title}</Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                value={uploadFormData.description}
                onChange={(e) =>
                  setUploadFormData({ ...uploadFormData, description: e.target.value })
                }
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Event Date *</Form.Label>
              <Form.Control
                type="date"
                value={uploadFormData.eventDate}
                onChange={(e) => {
                  setUploadFormData({ ...uploadFormData, eventDate: e.target.value });
                  if (uploadFormErrors.eventDate) setUploadFormErrors({ ...uploadFormErrors, eventDate: '' });
                }}
                isInvalid={!!uploadFormErrors.eventDate}
                required
              />
              <Form.Control.Feedback type="invalid">{uploadFormErrors.eventDate}</Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Media File *</Form.Label>
              <Form.Control
                type="file"
                onChange={(e) => {
                  handleFileChange(e);
                  if (uploadFormErrors.file) setUploadFormErrors({ ...uploadFormErrors, file: '' });
                }}
                accept="image/*,video/*"
                isInvalid={!!uploadFormErrors.file}
                required
              />
              <Form.Control.Feedback type="invalid">{uploadFormErrors.file}</Form.Control.Feedback>
              <Form.Text className="text-muted">
                Supported formats: Images (JPG, PNG, GIF) and Videos (MP4, MOV, AVI)
              </Form.Text>
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowUploadModal(false)}>
              {t('common.cancel')}
            </Button>
            <Button variant="primary" type="submit" disabled={uploading}>
              {uploading ? (
                <>
                  <Spinner animation="border" size="sm" className="me-2" />
                  Uploading...
                </>
              ) : (
                t('common.save')
              )}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>

      {/* Contact Details Modal */}
      <Modal show={showContactModal} onHide={() => setShowContactModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Contact Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedContact && (
            <div>
              <Row className="mb-3">
                <Col md={4}>
                  <strong>Name:</strong>
                </Col>
                <Col md={8}>
                  {selectedContact.name}
                </Col>
              </Row>
              <Row className="mb-3">
                <Col md={4}>
                  <strong>Email:</strong>
                </Col>
                <Col md={8}>
                  <a href={`mailto:${selectedContact.email}`}>{selectedContact.email}</a>
                </Col>
              </Row>
              <Row className="mb-3">
                <Col md={4}>
                  <strong>Phone:</strong>
                </Col>
                <Col md={8}>
                  <a href={`tel:${selectedContact.phone}`}>{selectedContact.phone}</a>
                </Col>
              </Row>
              <Row className="mb-3">
                <Col md={4}>
                  <strong>Date:</strong>
                </Col>
                <Col md={8}>
                  {new Date(selectedContact.createdAt).toLocaleString()}
                </Col>
              </Row>
              <Row className="mb-3">
                <Col md={4}>
                  <strong>Status:</strong>
                </Col>
                <Col md={8}>
                  <span className={`badge ${
                    selectedContact.status === 'new' ? 'bg-warning' :
                    selectedContact.status === 'contacted' ? 'bg-info' :
                    'bg-success'
                  }`}>
                    {selectedContact.status || 'new'}
                  </span>
                </Col>
              </Row>
              <hr />
              <Row>
                <Col>
                  <strong>Message:</strong>
                  <div className="mt-2 p-3 bg-light rounded" style={{ whiteSpace: 'pre-wrap', minHeight: '100px' }}>
                    {selectedContact.message}
                  </div>
                </Col>
              </Row>
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowContactModal(false)}>
            Close
          </Button>
          {selectedContact && (
            <>
              <Button
                variant="primary"
                onClick={() => {
                  window.location.href = `mailto:${selectedContact.email}?subject=Re: Your Inquiry&body=Dear ${selectedContact.name},%0D%0A%0D%0A`;
                }}
              >
                <i className="bi bi-envelope me-1"></i>
                Reply via Email
              </Button>
              <Button
                variant="success"
                onClick={() => {
                  window.location.href = `tel:${selectedContact.phone}`;
                }}
              >
                <i className="bi bi-telephone me-1"></i>
                Call
              </Button>
            </>
          )}
        </Modal.Footer>
      </Modal>

      {/* User Management Modal (Super Admin Only) */}
      {isSuperAdmin && (
        <Modal show={showUserList} onHide={() => setShowUserList(false)} size="lg">
          <Modal.Header closeButton>
            <Modal.Title>
              <i className="bi bi-people me-2"></i>
              User Management
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5>All Users</h5>
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  setShowUserModal(true);
                  setCreatedUserCredentials(null);
                }}
              >
                <i className="bi bi-plus-circle me-1"></i>
                Create New Admin
              </Button>
            </div>

            {loadingUsers ? (
              <div className="text-center py-4">
                <Spinner animation="border" />
              </div>
            ) : (
              <Table striped hover responsive>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Created</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="text-center text-muted">
                        No users found
                      </td>
                    </tr>
                  ) : (
                    users.map((u) => (
                      <tr key={u.id || u._id}>
                        <td>{u.name}</td>
                        <td>{u.email}</td>
                        <td>
                          <Badge bg={u.role === 'superadmin' ? 'danger' : 'primary'}>
                            {u.role}
                          </Badge>
                        </td>
                        <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                        <td>
                          {u.role !== 'superadmin' && (
                            <>
                              <Button
                                variant="info"
                                size="sm"
                                className="me-2"
                                onClick={() => handleEditUser(u)}
                              >
                                <i className="bi bi-pencil me-1"></i>
                                Edit
                              </Button>
                              <Button
                                variant="danger"
                                size="sm"
                                onClick={() => handleDeleteUser(u.id || u._id, u.email)}
                              >
                                <i className="bi bi-trash me-1"></i>
                                Delete
                              </Button>
                            </>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </Table>
            )}
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowUserList(false)}>
              Close
            </Button>
          </Modal.Footer>
        </Modal>
      )}

      {/* Create User Modal (Super Admin Only) */}
      {isSuperAdmin && (
        <Modal show={showUserModal} onHide={() => setShowUserModal(false)}>
          <Modal.Header closeButton>
            <Modal.Title>Create New Admin User</Modal.Title>
          </Modal.Header>
          <Form onSubmit={handleCreateUser}>
            <Modal.Body>
              {createdUserCredentials && (
                <Alert variant="success" className="mb-3">
                  <Alert.Heading>User Created Successfully!</Alert.Heading>
                  <hr />
                  <p className="mb-2"><strong>Email:</strong> {createdUserCredentials.email}</p>
                  <p className="mb-2"><strong>Password:</strong> <code>{createdUserCredentials.password}</code></p>
                  <p className="mb-0 small text-muted">
                    <strong>⚠️ Important:</strong> Copy these credentials and share them with the admin. 
                    Password cannot be retrieved later!
                  </p>
                </Alert>
              )}

              <Form.Group className="mb-3">
                <Form.Label>Name *</Form.Label>
                <Form.Control
                  type="text"
                  value={userFormData.name}
                  onChange={(e) => {
                    setUserFormData({ ...userFormData, name: e.target.value });
                    if (userFormErrors.name) setUserFormErrors({ ...userFormErrors, name: '' });
                  }}
                  isInvalid={!!userFormErrors.name}
                  required
                  placeholder="Enter admin name"
                />
                <Form.Control.Feedback type="invalid">{userFormErrors.name}</Form.Control.Feedback>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Email *</Form.Label>
                <Form.Control
                  type="email"
                  value={userFormData.email}
                  onChange={(e) => {
                    setUserFormData({ ...userFormData, email: e.target.value });
                    if (userFormErrors.email) setUserFormErrors({ ...userFormErrors, email: '' });
                  }}
                  isInvalid={!!userFormErrors.email}
                  required
                  placeholder="admin@example.com"
                />
                <Form.Control.Feedback type="invalid">{userFormErrors.email}</Form.Control.Feedback>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Check
                  type="checkbox"
                  label="Generate random password"
                  checked={userFormData.generatePassword}
                  onChange={(e) => {
                    setUserFormData({
                      ...userFormData,
                      generatePassword: e.target.checked,
                      password: e.target.checked ? '' : userFormData.password,
                    });
                    if (userFormErrors.password) setUserFormErrors({ ...userFormErrors, password: '' });
                  }}
                />
              </Form.Group>

              {!userFormData.generatePassword && (
                <Form.Group className="mb-3">
                  <Form.Label>Password * (Minimum 6 characters)</Form.Label>
                  <Form.Control
                    type="password"
                    value={userFormData.password}
                    onChange={(e) => {
                      setUserFormData({ ...userFormData, password: e.target.value });
                      if (userFormErrors.password) setUserFormErrors({ ...userFormErrors, password: '' });
                    }}
                    isInvalid={!!userFormErrors.password}
                    required={!userFormData.generatePassword}
                    minLength={6}
                    placeholder="Enter password"
                  />
                  <Form.Control.Feedback type="invalid">{userFormErrors.password}</Form.Control.Feedback>
                </Form.Group>
              )}
            </Modal.Body>
            <Modal.Footer>
              <Button variant="secondary" onClick={() => setShowUserModal(false)}>
                Cancel
              </Button>
              <Button variant="primary" type="submit">
                Create Admin
              </Button>
            </Modal.Footer>
          </Form>
        </Modal>
      )}

      {/* Edit User Modal (Super Admin Only) */}
      {isSuperAdmin && (
        <Modal show={showEditUserModal} onHide={() => setShowEditUserModal(false)}>
          <Modal.Header closeButton>
            <Modal.Title>Edit Admin User</Modal.Title>
          </Modal.Header>
          <Form onSubmit={handleUpdateUser}>
            <Modal.Body>
              {editingUser && (
                <>
                  <Form.Group className="mb-3">
                    <Form.Label>Name *</Form.Label>
                    <Form.Control
                      type="text"
                      value={editUserFormData.name}
                      onChange={(e) => {
                        setEditUserFormData({ ...editUserFormData, name: e.target.value });
                        if (editUserErrors.name) setEditUserErrors({ ...editUserErrors, name: '' });
                      }}
                      isInvalid={!!editUserErrors.name}
                      required
                      placeholder="Enter admin name"
                    />
                    <Form.Control.Feedback type="invalid">{editUserErrors.name}</Form.Control.Feedback>
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Email *</Form.Label>
                    <Form.Control
                      type="email"
                      value={editUserFormData.email}
                      onChange={(e) => {
                        setEditUserFormData({ ...editUserFormData, email: e.target.value });
                        if (editUserErrors.email) setEditUserErrors({ ...editUserErrors, email: '' });
                      }}
                      isInvalid={!!editUserErrors.email}
                      required
                      placeholder="admin@example.com"
                    />
                    <Form.Control.Feedback type="invalid">{editUserErrors.email}</Form.Control.Feedback>
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Check
                      type="checkbox"
                      label="Change password"
                      checked={editUserFormData.changePassword}
                      onChange={(e) => {
                        setEditUserFormData({
                          ...editUserFormData,
                          changePassword: e.target.checked,
                          password: e.target.checked ? '' : editUserFormData.password,
                        });
                        if (editUserErrors.password) setEditUserErrors({ ...editUserErrors, password: '' });
                      }}
                    />
                  </Form.Group>

                  {editUserFormData.changePassword && (
                    <Form.Group className="mb-3">
                      <Form.Label>New Password * (Minimum 6 characters)</Form.Label>
                      <Form.Control
                        type="password"
                        value={editUserFormData.password}
                        onChange={(e) => {
                          setEditUserFormData({ ...editUserFormData, password: e.target.value });
                          if (editUserErrors.password) setEditUserErrors({ ...editUserErrors, password: '' });
                        }}
                        isInvalid={!!editUserErrors.password}
                        required={editUserFormData.changePassword}
                        minLength={6}
                        placeholder="Enter new password"
                      />
                      <Form.Control.Feedback type="invalid">{editUserErrors.password}</Form.Control.Feedback>
                    </Form.Group>
                  )}
                </>
              )}
            </Modal.Body>
            <Modal.Footer>
              <Button variant="secondary" onClick={() => setShowEditUserModal(false)}>
                Cancel
              </Button>
              <Button variant="primary" type="submit">
                Update User
              </Button>
            </Modal.Footer>
          </Form>
        </Modal>
      )}
    </>
  );
};

export default Dashboard;

