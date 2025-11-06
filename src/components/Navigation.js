import React from 'react';
import { Navbar, Container, Button, Nav } from 'react-bootstrap';

const Navigation = () => {
  return (
   <Navbar expand="lg" style={{backgroundColor:"#000080"}}>
      <Container>
        <Navbar.Brand href="#home" style={{color:"white"}}>React Auth</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link href="#home" style={{color:"white"}}>Login</Nav.Link>
            <Nav.Link href="#link" style={{color:"white"}}>Profile</Nav.Link>
             <Button variant="outline-light">Logout</Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default Navigation
