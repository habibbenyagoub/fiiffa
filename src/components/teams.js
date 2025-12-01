import React from 'react'
import "./teams.css"
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import chilsea from "../images/chilsea.png";
import mancity from "../images/mancity";
import bayern from "../images/bayern"
import barca from "../images/barca"
import real from "../images/real"
import psg from "../images/psg"
import muni from "../images/muni"
import atm from "../images/atm"
import tot from "../images/tot"
import liv from "../images/liv"
import ligue1 from "../images/ligue1"

import laligua from "../images/laligua"
import pleague from "../images/pleague"
import chamleague from "../images/chamleague"
import calc from "../images/calc"
import bund from "../images/bund"
import ea from "../images/ea"
import wcup from "../images/wcup"

const Teams = () => {
  return (
    <Container  fluid className="me-container">
      <Row className='row'>
        <Col className='col'><img src={chilsea} alt="" className='chilsea'/> </Col>
        <Col className='col'><img src={bayern} alt="" className='bayern' /></Col>
        <Col className='col'><img src={mancity} alt="" className='mancity' /></Col>
        <Col className='col'> <img src={barca} alt=""  className='barca' /></Col>
        <Col className='col'><img src={real} alt="" className='real'  /> </Col>
        <Col xs={2} className='ea'><img src={ea} alt=""className='eaa' /> </Col>
        <Col><img src={psg} alt="" className='psg'/></Col>
        <Col><img src={muni} alt=""className='muni' /></Col>
        <Col><img src={atm} alt=""className='atm' /></Col>
        <Col><img src={tot} alt=""className='icontrol' /></Col>
        <Col><img src={liv} alt="" className='liv'/></Col>
      </Row>
      <Row className='roww'>
        <Col><img src={ligue1} alt="" className='control '/></Col>
        <Col><img src={laligua} alt=""className='control' /></Col>
        <Col><img src={pleague} alt="" className='control ' /></Col>
        <Col xs={2} className='EA'><img src={wcup} alt="" className='wcup' /></Col>
        <Col><img src={chamleague} alt="" className='control ' /></Col>
        <Col><img src={calc} alt="" className='control ' /></Col>
        <Col><img src={bund} alt="" className='control ' /></Col>
      </Row>
    </Container>
  )
}

export default Teams