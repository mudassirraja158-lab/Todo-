import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';


function ProductNavbar({ categoryList, setCategory }) {

    console.log(categoryList);


    return (
        <Navbar expand="lg" className="bg-black">
            <Container>
                <Navbar.Brand href="#home">React-Bootstrap</Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="me-auto">

                        {
                            categoryList.map((item) => {
                                return (
                                    <Nav.Link key={item} onClick={() => setCategory(item)}>{item}</Nav.Link>
                                )
                            })
                        }

                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    )
}

export default ProductNavbar