export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount)
}

export const convertToINR = (usdAmount) => {
  // Mock conversion rate (1 USD = 83 INR)
  return Math.round(usdAmount * 83)
}