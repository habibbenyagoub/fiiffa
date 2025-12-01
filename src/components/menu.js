import React from 'react'
import "./menu.css"
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Container from 'react-bootstrap/Container';
import halland from "../sliderimages/halland"
import fifa from "../sliderimages/fifa+"
import Database from './database';
import Contentcreation  from './contentcreation';

const Menu = () => {
  return (
    <Container className='my-special-container'>
      <Row className='my-special-row'> 
        <Col xs={6}  className='my-special-col my-special-special-col'>
            
            <img  src={halland} alt="" className='myimg'/>
            <Container className='my-second-special-conatainer'>
                <img src={fifa} alt={fifa} className='anotherimg'/>

                <h1  className='important'>live!! </h1> 
            </Container>
            <h2 className='bang'> Man city vs Real madrid: wanna see how great players push for victory ? </h2>
            

            



        </Col>


        <Col   className='my-special-col' >
                      {Database.map( (el) =>  <Row key={el.id} className='myhand'><Contentcreation content={el}/></Row>)}



        
        </Col>

        <Col className='my-special-col'>
                                    {Database.map( (el) =>  <Row key={el.id} className='myhand'><Contentcreation content={el}/></Row>)}

        
        </Col>




      </Row>
    </Container>

    

    
  )
}

export default Menu