// import React from 'react'

// const Login_Modal = () => {
//   return (
//     <div>Login_Modal</div>
//   )
// }

// export default Login_Modal
import * as React from 'react';
import Box from '@mui/material/Box';
import Modal from '@mui/material/Modal';
import Button from '@mui/material/Button';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  borderRadius: '8px',
  boxShadow: 24,
  p: 4,
};

export default function Login_Modal({ open, handleClose }) {
  return (
    <Modal open={open} onClose={handleClose}>
      <Box sx={style}>
        <h2 id="login-modal-title" className="text-xl font-bold mb-2">
          Sign In
        </h2>
        <p id="login-modal-description" className="mb-4 text-gray-600">
          Welcome back! Please login to your account.
        </p>
        <div className="flex flex-col gap-3">
          <input
            type="text"
            placeholder="Email"
            className="border px-3 py-2 rounded outline-none"
          />
          <input
            type="password"
            placeholder="Password"
            className="border px-3 py-2 rounded outline-none"
          />
          <Button variant="contained" color="primary" onClick={handleClose}>
            Sign In
          </Button>
        </div>
      </Box>
    </Modal>
  );
}
