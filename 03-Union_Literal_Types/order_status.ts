const getTrackingMessage = (
  orderId: string | number,
  status: "pending" | "shipped" | "delivered",
): string => {
  if (status === "delivered") {
    return `Order ${orderId} has arrived!`;
  }
  return `Order ${orderId} is currently ${status}.`;
};

console.log(getTrackingMessage(23, "shipped"));
