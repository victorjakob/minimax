// Turns a displayed phone number ("547 2210", "+354 547 2210") into a tel: link.
export const tel = (n) => {
  const digits = n.replace(/[^\d+]/g, "");
  return `tel:${digits.startsWith("+") ? digits : `+354${digits}`}`;
};
