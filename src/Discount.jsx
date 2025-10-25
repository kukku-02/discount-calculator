

import { Box, TextField, Button, Card } from '@mui/material';
import React, { useState } from 'react';

function Discount() {
  const [amount, setAmount] = useState('');
  const [discount, setDiscount] = useState('');

  const discountAmount = (amount * discount) / 100;
  const finalPrice = amount - discountAmount;

  const Reset = () => {
    setAmount('');
    setDiscount('');
  };

  return (
    <div className="container-fluid" style={{ padding: '50px ' }}>
      <div className="row">
        <div className="col-md-6 d-flex align-items-center justify-content-center">
          <img
            src="https://img.freepik.com/premium-vector/cartoon-illustration-cashier-cashier-counter-supermarket-shop-store-small-business-concept-white_126608-1114.jpg"
            alt=""
            style={{ width: '80%' }}
          />
        </div>
        <div className="col-md-6 d-flex align-items-center justify-content-center">
          <Card
            sx={{
              width: '80%',
              boxShadow: 5,
              borderRadius: 4,
              boxShadow: 10,
              padding: '10px'
            }}
          >


            <Box sx={{ padding: '20px' }}>
              <TextField
                fullWidth
                label="Enter Amount"
                variant="outlined"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                sx={{ mb: 3 }}
              />
              <TextField
                fullWidth
                label="Enter Discount %"
                variant="outlined"
                value={discount}
                onChange={(e) => setDiscount(e.target.value)}
                sx={{ mb: 3 }}
              />

              <Box
                sx={{
                  backgroundColor: '#e9f5f8ff',
                  padding: '20px',
                  borderRadius: 3,
                  textAlign: 'center',
                  mb: 3,
                  boxShadow: 2,
                }}
              >
                <div >
                  <h4><strong>Discount Amount:</strong> Rs {discountAmount}/-</h4>
                </div>
                <div className='text-danger'>
                  <h4> <strong>Final Price:</strong> Rs {finalPrice}/-</h4>
                </div>


              </Box>
              <div className='text-center'>
                <Button
                  variant="contained"
                  onClick={Reset}
                  className='btn btn-primary'
                >
                  Reset
                </Button>
              </div>
            </Box>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default Discount;

