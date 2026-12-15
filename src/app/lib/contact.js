// Turns a displayed phone number ("547 2210") into a tel: link.
export const tel = (n) => `tel:+354${n.replace(/\s/g, "")}`;
