import { Container, Navbar, Nav,Form,Col,Row } from "react-bootstrap";
import logoNetflix from '../../assets/logo_netflix.svg';
import './Header.css';
import "bootstrap-icons/font/bootstrap-icons.css";



const Header = () => {
  return (
    <Navbar expand="lg" className="header py-2" data-bs-theme="dark">
      <Container fluid className="px-4">
        <Navbar.Brand href="#home"><img src=
          {logoNetflix} alt="logo-Netflix" className="header-logo" /></Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto small">
            <Nav.Link href="#home">Home</Nav.Link>
            <Nav.Link  active href="#link">TV Shows</Nav.Link>
            <Nav.Link href="#link">Movies</Nav.Link>
            <Nav.Link href="#link">Recently Added</Nav.Link>
            <Nav.Link href="#link">My List</Nav.Link>
          </Nav>
           <Form>
              <Row className="align-items-center gx-3">
                <Col xs="auto">
                  <Form.Control
                    type="text"
                    placeholder="Cerca e premi invio"
                    className="me-2"
                  />
                </Col>
                 <Col xs="auto">
                 <p className="mb-0 text-light">KIDS</p>
                </Col>
                 <Col xs="auto" className="text-light">
                <i className="bi bi-bell-fill"></i>
                </Col>
                <Col xs="auto" className="text-light">
                <i className="bi bi-person-fill"></i> 
                </Col>
              </Row>
            </Form>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default Header