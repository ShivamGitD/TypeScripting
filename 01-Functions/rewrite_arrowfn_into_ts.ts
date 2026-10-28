const calculateTotal = (
  price: number,
  taxRate: number,
  discount?: number,
): number => {
  let total: number = price + (price + taxRate);

  if (discount) {
    return total - discount;
  }
  return total;
};
console.log(calculateTotal(240, 2, 20));
