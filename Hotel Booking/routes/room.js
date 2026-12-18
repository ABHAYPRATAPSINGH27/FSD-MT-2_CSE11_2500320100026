const express = require("express");
const Room = require("../models/room");
const router = express.Router();

// POST /api/rooms - Add a new room
router.post("/", async (req, res, next) => {
  try {
    const room = await Room.create(req.body);
    res.status(201).json(room);
  } catch (err) {
    next(err);
  }
});

// GET /api/rooms - Retrieve all rooms
router.get("/", async (req, res, next) => {
  try {
    res.json(await Room.find());
  } catch (err) {
    next(err);
  }
});

// GET /api/rooms/:id - Retrieve room by ID
router.get("/:id", async (req, res, next) => {
  try {
    const room = await Room.findById(req.params.id);
    if (!room) return res.status(404).json({ message: "Room not found" });
    res.json(room);
  } catch (err) {
    next(err);
  }
});

// PUT /api/rooms/:id - Update room details
router.put("/:id", async (req, res, next) => {
  try {
    const room = await Room.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!room) return res.status(404).json({ message: "Room not found" });
    res.json(room);
  } catch (err) {
    next(err);
  }
});

// DELETE /api/rooms/:id - Delete a room
router.delete("/:id", async (req, res, next) => {
  try {
    const room = await Room.findByIdAndDelete(req.params.id);
    if (!room) return res.status(404).json({ message: "Room not found" });
    res.json({ message: "Room deleted" });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
