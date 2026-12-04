import { Row, Dropdown, Col } from "react-bootstrap"



const FilterSection = () => {
  return (
    <section className="px-4 mt-3 mb-4">
      <Row className="mt-3">
        <Col className="d-flex align-items-center">
          <h2 className="mb-0 me-3 fw-bold">Tv Shows</h2>
          <Dropdown>
            <Dropdown.Toggle id="dropdown-basic" variant="secondary" data-bs-theme="dark" size="sm">
              Genres
            </Dropdown.Toggle>

            <Dropdown.Menu variant="dark">
              <Dropdown.Item href="#/action-1">Comedy</Dropdown.Item>
              <Dropdown.Item href="#/action-2">Drama</Dropdown.Item>
              <Dropdown.Item href="#/action-3">Thriller</Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
        </Col>
        <Col className="text-end">
          <i className="bi bi-grid-fill"></i>
          <i className="bi bi-grid-3x3-gap-fill ms-3"></i>
        </Col>
      </Row>
    </section>
  )
}

export default FilterSection