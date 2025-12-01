import React from 'react'
import { Container } from 'react-bootstrap'
import "./contentcreation.css"


const Contentcreation = ({content}) => {
  return (
    <>
        <Container className='opp'>
            <h1 className='mytext'>{content.description}</h1>
            <h4 className='mytextt'>{content.type}</h4>

        </Container>
        <Container className='kkk'>
            <img src={content.img} alt="" className='yourimage'/>

        </Container>
        
    
    
    </>
  )
}

export default Contentcreation
