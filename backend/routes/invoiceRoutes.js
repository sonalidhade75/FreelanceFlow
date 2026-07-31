const express = require("express");
const router = express.Router();

const {
  createInvoice,
  getInvoices,
  markInvoiceAsPaid,
} = require("../controllers/invoiceController");

router.post("/", createInvoice);

router.get("/", getInvoices);

router.put("/:id/pay", markInvoiceAsPaid);

module.exports = router;