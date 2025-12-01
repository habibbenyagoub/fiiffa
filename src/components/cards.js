import React from 'react'
import players from "./datacenter"
import  Cardcreation from "./cardcreation"

import "./cards.css";
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

function Cards() {
    

    
return (
    <div className='my-container1'>
    <div className='my-container2'>
    
      <Row className="row">
          {players.map((el)=><Col className='col'><Cardcreation player={el}/></Col>)}

      </Row>
    
    </div>
    </div>
  )
}

export default Cards