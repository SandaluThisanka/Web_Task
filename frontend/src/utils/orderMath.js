const toNum = (value) => {
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : 0
}

const round2 = (value) => Math.round(value * 100) / 100

export const buildComputedLine = (line) => {
  const quantity = toNum(line.quantity)
  const price = toNum(line.price)
  const taxRate = toNum(line.taxRate)

  const exclAmount = round2(quantity * price)
  const taxAmount = round2((exclAmount * taxRate) / 100)
  const inclAmount = round2(exclAmount + taxAmount)

  return {
    ...line,
    quantity,
    price,
    taxRate,
    exclAmount,
    taxAmount,
    inclAmount,
  }
}

export const computeTotals = (lines) => {
  const computed = lines.map((line) => buildComputedLine(line))
  return {
    lines: computed,
    totalExcl: round2(computed.reduce((sum, line) => sum + toNum(line.exclAmount), 0)),
    totalTax: round2(computed.reduce((sum, line) => sum + toNum(line.taxAmount), 0)),
    totalIncl: round2(computed.reduce((sum, line) => sum + toNum(line.inclAmount), 0)),
  }
}
