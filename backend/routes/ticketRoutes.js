import { generateTicketHash } from "../utils/generateTicketHash.js";

router.post("/create", protect, async (req, res) => {
  const ticket = await Ticket.create({
    user: req.user,
    event: req.body.eventId
  });

  ticket.hash = generateTicketHash(
    req.user,
    req.body.eventId,
    ticket._id
  );

  await ticket.save();
  res.json(ticket);
});
