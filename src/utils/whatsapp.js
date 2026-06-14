const phoneNumber = "6281234567890";

export function createWhatsAppLink(message) {
  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
}

export function createQuoteSummary(formData) {
  return [
    "Hello TransNusa Logistics, I want to request a quote.",
    "",
    `Name: ${formData.fullName}`,
    `Company: ${formData.companyName}`,
    `Service: ${formData.serviceNeeded}`,
    `Pickup: ${formData.pickupLocation}`,
    `Destination: ${formData.destination}`,
    `Message: ${formData.message}`,
  ].join("\n");
}
