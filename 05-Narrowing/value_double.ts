const doubleValue = (val: string | number): string | number => {
  if (typeof val === "string") {
    return val + val;
  } else {
    return val * 2;
  }
};

console.log(doubleValue("roll"));
console.log(doubleValue(3));
