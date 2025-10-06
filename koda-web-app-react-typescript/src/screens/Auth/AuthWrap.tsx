import { Col, Container, Row } from "react-bootstrap"

export default function AuthWrap(
  {
    children,
    headingElements,
    type
  }
    :
    {
      children: React.ReactNode | React.ReactNode[],
      headingElements?: React.ReactNode | React.ReactNode[],
      type?: 'default' | 'uplod-your-first-document-screen'
    }
) {

  return <div className="auth-wrap">
    {
      headingElements !== undefined ?
        headingElements :
        null
    }
    <section className={`section-form-auth ${type}`}>
      <Container>
        <Row>
          <Col lg={12}>

            {children}

          </Col>
        </Row>
      </Container>
    </section>
  </div>

}