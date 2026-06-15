import { Col, Container, Row } from "react-bootstrap"
import { Link } from "react-router-dom";
import { useEffect } from "react";

const UsersListing = () => {
    // useEffect(fetch('https://jsonplaceholder.typicode.com/users'), [])
    return (
        <>
            <section className="user-lisitng py-5">
                <Container>
                    <Row>
                        <Col>
                            <h2>User page</h2>
                        </Col>
                    </Row>
                </Container>
            </section>
        </>
    )
}
export default UsersListing