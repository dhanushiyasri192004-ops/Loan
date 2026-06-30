const express = require('express');
const router = express.Router();
const { authenticate, authorize } = require('../middleware/auth');
const {
  applyLoan,
  getAllApplications,
  getMyApplications,
  approveLoan,
  rejectLoan,
  getLoanStats,
  getMyActiveLoans,
  getLoanEMIs,
  payEMI,
  getMyPayments,
} = require('../controllers/loan.controller');

// Borrower routes
router.post('/apply', authenticate, authorize('borrower'), applyLoan);
router.get('/my', authenticate, authorize('borrower'), getMyApplications);
router.get('/my-active', authenticate, authorize('borrower'), getMyActiveLoans);
router.get('/payments/my', authenticate, authorize('borrower'), getMyPayments);
router.post('/emis/:id/pay', authenticate, authorize('borrower'), payEMI);

// Shared / admin / staff routes
router.get('/', authenticate, authorize('super-admin', 'admin', 'staff'), getAllApplications);
router.get('/stats', authenticate, authorize('super-admin', 'admin', 'staff'), getLoanStats);
router.get('/:id/emis', authenticate, getLoanEMIs);
router.put('/:id/approve', authenticate, authorize('super-admin', 'admin'), approveLoan);
router.put('/:id/reject', authenticate, authorize('super-admin', 'admin'), rejectLoan);

module.exports = router;
