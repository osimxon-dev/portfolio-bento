/** 184000 → "184 000 so'm" — one money format for every preview. */
export function formatSum(amount: number) {
  return `${amount.toLocaleString("en-US").replace(/,/g, " ")} so'm`;
}
