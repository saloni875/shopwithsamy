const paymentConfig = {
  upiId: process.env.UPI_ID || "",
  qrCodeUrl: process.env.UPI_QR_URL || "",
  receiverName: process.env.UPI_RECEIVER_NAME || "SAUMYA KUMARI",
};

export default paymentConfig;