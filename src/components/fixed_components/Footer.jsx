
import { Container, Row, Col, ListGroup, Button } from "react-bootstrap";
import "./Footer.css";




const Footer = () => {
  const footerLink = [['Audio and Subtitles', 'Media Center', 'Privacy', 'Contact us'], ['Audio Description', 'Investor Relations', 'Legal Notices'], ['Help Center', 'Jobs', 'Cookie Preferences'], ['Gift Cards', 'Terms of Use', 'Corporate Information']]

  const dateNow = () => {
    const actualYear = new Date().getFullYear();
    return actualYear
  }

  return (
    <Container className="mt-5 pb-4 text-secondary small myFooter">
      {/* inizio prima row */}
      <Row className="mb-3">
        <Col>
          <i className="bi bi-facebook me-3"></i>
          <i className="bi bi-instagram me-3"></i>
          <i className="bi bi-twitter me-3"></i>
          <i className="bi bi-youtube me-3"></i>
        </Col>
      </Row>
      {/* fine prima row */}
      {/* Inizio seconda row */}
      <Row className="mb-3">
        {footerLink.map((groupLink, i) => (
          <Col key={i}>
            <ListGroup>
              {groupLink.map((link, j) => (
                <ListGroup.Item key={j} className="bg-transparent text-secondary border-0 px-0 py-1 footer-link">{link}</ListGroup.Item>
              ))}
            </ListGroup>
          </Col>
        ))}

      </Row>
      {/* fine seconda row */}
      <Row className="mb-3">
        <Col>
          <Button size="sm" variant="outline-secondary" className="rounded-0 mt-3 mb-3">Service Code</Button>
        </Col>
      </Row>
      <Row>
        <Col className="small">© 1997-{dateNow()} Netflix, Inc.</Col>
      </Row>
    </Container>
  )
}

export default Footer