const Contact = require("../model/Contactmodel");

// CREATE
exports.createContact = async (req, res) => {
  try {
    const { name, contactNo } = req.body;

    const newContact = new Contact({ name, contactNo });
    await newContact.save();

    res.status(201).json({
      message: "Contact created successfully",
      contact: newContact
    });

  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// GET ALL
exports.getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });

    res.status(200).json(contacts);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// UPDATE
exports.updateContact = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, contactNo } = req.body;

    const updatedContact = await Contact.findByIdAndUpdate(
      id,
      { name, contactNo },
      { new: true }
    );

    if (!updatedContact) {
      return res.status(404).json({ message: "Contact not found" });
    }

    res.status(200).json({
      message: "Contact updated successfully",
      contact: updatedContact
    });

  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// DELETE
exports.deleteContact = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedContact = await Contact.findByIdAndDelete(id);

    if (!deletedContact) {
      return res.status(404).json({ message: "Contact not found" });
    }

    res.status(200).json({
      message: "Contact deleted successfully"
    });

  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};