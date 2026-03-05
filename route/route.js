const express = require("express");
const { register } = require("../controller/registercontroller");
const { login } = require("../controller/logincontroller");
const { createContact, getContacts, updateContact, deleteContact } = require("../controller/contact");
const router = express.Router();


router.post("/register", register);

router.post('/login',login);
router.post("/addcontact", createContact);
router.get("/contact", getContacts);
router.put("/contact/:id", updateContact);
router.delete("/contact/:id", deleteContact);
module.exports = router;