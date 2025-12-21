router.post("/verify", async (req, res) => {
  const { ticketId, hash } = req.body;

  const ticket = await Ticket.findById(ticketId);
  if (!ticket) return res.status(404).json({ valid: false });

  if (ticket.hash !== hash)
    return res.status(400).json({ valid: false, reason: "Tampered QR" });

  if (ticket.isUsed)
    return res.status(400).json({ valid: false, reason: "Already used" });

  ticket.isUsed = true;
  await ticket.save();

  res.json({ valid: true, message: "Ticket verified" });
});
