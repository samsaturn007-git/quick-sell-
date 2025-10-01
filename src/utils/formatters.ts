// Formatting functions for customer data
export const formatPhoneNumber = (phone: string): string => {
  // Format phone number with country code
  return phone;
};

export const formatDateTime = (date: Date): string => {
  // Format: "July 12, 2024, 12:45 PM"
  return date.toLocaleString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  });
};

export const formatCustomerCount = (count: number): string => {
  return count.toString();
};