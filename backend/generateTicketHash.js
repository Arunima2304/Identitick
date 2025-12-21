import CryptoJS from "crypto-js";

export const generateTicketHash = (userId, eventId, ticketId) => {
  const rawData = `${userId}-${eventId}-${ticketId}`;
  return CryptoJS.SHA256(rawData).toString();
};
