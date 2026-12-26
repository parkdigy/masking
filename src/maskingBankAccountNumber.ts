export const maskingBankAccountNumber = (v: string) => {
  const digitCount = (v.match(/[0-9]/g) || []).length;
  const visibleCount = Math.floor(digitCount / 3);
  const visibleStart = Math.ceil(visibleCount / 2);
  const visibleEnd = Math.floor(visibleCount / 2);
  let digitIndex = 0;

  return v.replace(/[0-9]/g, (digit) => {
    const index = digitIndex;
    digitIndex += 1;
    return index < visibleStart || index >= digitCount - visibleEnd ? digit : '*';
  });
};

export default maskingBankAccountNumber;
