import * as React from 'react';
import { Navbar } from 'react-bootstrap';


function Header() {
  return (
    <div>
      <Navbar className='bg-primary text-light justify-content-center alighn-items-center text-center' style={{height:'70px'}}>
        <img src="https://www.pngmart.com/files/7/Discount-PNG-Clipart.png" width={'50px'}  alt=""/>
        <h4>DISCOUNT CALCULATOR</h4>
      </Navbar>
    </div>
  )
}

export default Header
