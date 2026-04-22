import { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom'
import { fetchMasterData } from '../redux/slices/masterSlice'
import { clearCurrentOrder, fetchOrderById, saveOrder } from '../redux/slices/ordersSlice'
import { buildComputedLine, computeTotals } from '../utils/orderMath'

const emptyLine = {
  id: 0,
  itemId: 0,
  itemCode: '',
  description: '',
  note: '',
  quantity: 0,
  price: 0,
  taxRate: 0,
  exclAmount: 0,
  taxAmount: 0,
  inclAmount: 0,
}

const newOrderTemplate = {
  id: null,
  clientId: 0,
  customerName: '',
  invoiceNo: '',
  invoiceDate: new Date().toISOString().split('T')[0],
  referenceNo: '',
  note: '',
  address1: '',
  address2: '',
  address3: '',
  suburb: '',
  state: '',
  postCode: '',
  lines: [
    { ...emptyLine },
    { ...emptyLine },
    { ...emptyLine },
    { ...emptyLine },
  ],
}

function SalesOrderPage() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { id } = useParams()
  const isEdit = Boolean(id)

  const { clients, items } = useSelector((state) => state.master)
  const { currentOrder, saveStatus, error } = useSelector((state) => state.orders)

  const [form, setForm] = useState(newOrderTemplate)

  useEffect(() => {
    dispatch(fetchMasterData())
    if (isEdit) {
      dispatch(fetchOrderById(id))
    } else {
      dispatch(clearCurrentOrder())
    }
  }, [dispatch, isEdit, id])

  useEffect(() => {
    if (currentOrder && isEdit) {
      setForm({
        ...currentOrder,
        invoiceDate: new Date(currentOrder.invoiceDate).toISOString().split('T')[0],
        lines: currentOrder.lines.length ? currentOrder.lines : [{ ...emptyLine }],
      })
    }
  }, [currentOrder, isEdit])

  const totals = useMemo(() => computeTotals(form.lines), [form.lines])

  const updateField = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const onSelectClient = (clientId) => {
    const selected = clients.find((client) => client.id === Number(clientId))
    if (!selected) {
      updateField('clientId', 0)
      return
    }

    setForm((prev) => ({
      ...prev,
      clientId: selected.id,
      customerName: selected.name,
      address1: selected.address1,
      address2: selected.address2,
      address3: selected.address3,
      suburb: selected.suburb,
      state: selected.state,
      postCode: selected.postCode,
    }))
  }

  const updateLine = (index, field, value) => {
    setForm((prev) => {
      const nextLines = [...prev.lines]
      const nextLine = { ...nextLines[index], [field]: value }

      if (field === 'itemId') {
        const item = items.find((x) => x.id === Number(value))
        if (item) {
          nextLine.itemId = item.id
          nextLine.itemCode = item.itemCode
          nextLine.description = item.description
          nextLine.price = item.unitPrice
        }
      }

      if (field === 'itemCode') {
        const item = items.find((x) => x.itemCode === value)
        if (item) {
          nextLine.itemId = item.id
          nextLine.itemCode = item.itemCode
          nextLine.description = item.description
          nextLine.price = item.unitPrice
        }
      }

      if (field === 'description') {
        const item = items.find((x) => x.description === value)
        if (item) {
          nextLine.itemId = item.id
          nextLine.itemCode = item.itemCode
          nextLine.description = item.description
          nextLine.price = item.unitPrice
        }
      }

      nextLines[index] = buildComputedLine(nextLine)
      return {
        ...prev,
        lines: nextLines,
      }
    })
  }

  const addLine = () => {
    setForm((prev) => ({
      ...prev,
      lines: [...prev.lines, { ...emptyLine }],
    }))
  }

  const onSave = async () => {
    const payload = {
      ...form,
      id: form.id || null,
      invoiceDate: form.invoiceDate,
      lines: totals.lines,
    }

    const resultAction = await dispatch(saveOrder(payload))
    if (saveOrder.fulfilled.match(resultAction)) {
      navigate('/')
    }
  }

  return (
    <main className="mx-auto my-6 w-[95%] max-w-6xl app-shell">
      <header className="panel-header px-4 py-2 text-center text-2xl font-semibold">Sales Order</header>

      <div className="no-print flex flex-wrap items-center gap-2 border-b-2 border-(--line) p-3">
        <button
          type="button"
          onClick={onSave}
          disabled={saveStatus === 'loading'}
          className="rounded-md border-2 border-(--line) bg-white px-5 py-1.5 text-base font-semibold hover:bg-slate-100 disabled:opacity-60"
        >
          {saveStatus === 'loading' ? 'Saving...' : 'Save Order'}
        </button>
        <button
          type="button"
          onClick={() => window.print()}
          className="rounded-md border-2 border-(--line) bg-white px-5 py-1.5 text-base font-semibold hover:bg-slate-100"
        >
          Print
        </button>
        <button
          type="button"
          onClick={() => navigate('/')}
          className="rounded-md border-2 border-(--line) bg-white px-5 py-1.5 text-base font-semibold hover:bg-slate-100"
        >
          Back Home
        </button>
      </div>

      {error && <p className="px-4 pt-3 text-sm text-red-700">{error}</p>}

      <section className="grid gap-6 p-4 md:grid-cols-2">
        <div className="space-y-2">
          <label className="grid grid-cols-[130px_1fr] items-center gap-2">
            <span>Customer Name</span>
            <select
              value={form.clientId}
              onChange={(event) => onSelectClient(event.target.value)}
              className="border-2 border-(--line) bg-white px-2 py-1"
            >
              <option value={0}>Select customer</option>
              {clients.map((client) => (
                <option key={client.id} value={client.id}>
                  {client.name}
                </option>
              ))}
            </select>
          </label>

          {['address1', 'address2', 'address3', 'suburb', 'state', 'postCode'].map((field) => (
            <label key={field} className="grid grid-cols-[130px_1fr] items-center gap-2">
              <span>{field.replace(/\b\w/g, (char) => char.toUpperCase())}</span>
              <input
                value={form[field]}
                onChange={(event) => updateField(field, event.target.value)}
                className="border-2 border-(--line) bg-white px-2 py-1"
              />
            </label>
          ))}
        </div>

        <div className="space-y-2">
          <label className="grid grid-cols-[130px_1fr] items-center gap-2">
            <span>Invoice No.</span>
            <input
              value={form.invoiceNo}
              onChange={(event) => updateField('invoiceNo', event.target.value)}
              className="border-2 border-(--line) bg-white px-2 py-1"
            />
          </label>
          <label className="grid grid-cols-[130px_1fr] items-center gap-2">
            <span>Invoice Date</span>
            <input
              type="date"
              value={form.invoiceDate}
              onChange={(event) => updateField('invoiceDate', event.target.value)}
              className="border-2 border-(--line) bg-white px-2 py-1"
            />
          </label>
          <label className="grid grid-cols-[130px_1fr] items-center gap-2">
            <span>Reference No</span>
            <input
              value={form.referenceNo}
              onChange={(event) => updateField('referenceNo', event.target.value)}
              className="border-2 border-(--line) bg-white px-2 py-1"
            />
          </label>
          <label className="grid grid-cols-[130px_1fr] items-start gap-2">
            <span>Note</span>
            <textarea
              value={form.note}
              onChange={(event) => updateField('note', event.target.value)}
              rows={5}
              className="border-2 border-(--line) bg-white px-2 py-1"
            />
          </label>
        </div>
      </section>

      <section className="space-y-3 p-4 pt-0">
        <div className="overflow-x-auto">
          <table className="grid-table w-full min-w-[1000px] border-collapse bg-white">
            <thead className="bg-slate-200 text-left">
              <tr>
                <th className="px-2 py-2">Item Code</th>
                <th className="px-2 py-2">Description</th>
                <th className="px-2 py-2">Note</th>
                <th className="px-2 py-2">Quantity</th>
                <th className="px-2 py-2">Price</th>
                <th className="px-2 py-2">Tax</th>
                <th className="px-2 py-2">Excl Amount</th>
                <th className="px-2 py-2">Tax Amount</th>
                <th className="px-2 py-2">Incl Amount</th>
              </tr>
            </thead>
            <tbody>
              {form.lines.map((line, index) => (
                <tr key={`${index}-${line.id}`}>
                  <td className="px-2 py-1">
                    <select
                      value={line.itemCode}
                      onChange={(event) => updateLine(index, 'itemCode', event.target.value)}
                      className="w-full border border-(--line) px-1 py-1"
                    >
                      <option value="">Select</option>
                      {items.map((item) => (
                        <option key={item.id} value={item.itemCode}>
                          {item.itemCode}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="px-2 py-1">
                    <select
                      value={line.description}
                      onChange={(event) => updateLine(index, 'description', event.target.value)}
                      className="w-full border border-(--line) px-1 py-1"
                    >
                      <option value="">Select</option>
                      {items.map((item) => (
                        <option key={item.id} value={item.description}>
                          {item.description}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="px-2 py-1">
                    <input
                      value={line.note}
                      onChange={(event) => updateLine(index, 'note', event.target.value)}
                      className="w-full border border-(--line) px-1 py-1"
                    />
                  </td>
                  <td className="px-2 py-1">
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={line.quantity}
                      onChange={(event) => updateLine(index, 'quantity', event.target.value)}
                      className="w-full border border-(--line) px-1 py-1 text-right"
                    />
                  </td>
                  <td className="px-2 py-1">
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={line.price}
                      onChange={(event) => updateLine(index, 'price', event.target.value)}
                      className="w-full border border-(--line) px-1 py-1 text-right"
                    />
                  </td>
                  <td className="px-2 py-1">
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={line.taxRate}
                      onChange={(event) => updateLine(index, 'taxRate', event.target.value)}
                      className="w-full border border-(--line) px-1 py-1 text-right"
                    />
                  </td>
                  <td className="px-2 py-1 text-right">{line.exclAmount.toFixed(2)}</td>
                  <td className="px-2 py-1 text-right">{line.taxAmount.toFixed(2)}</td>
                  <td className="px-2 py-1 text-right">{line.inclAmount.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="no-print">
          <button
            type="button"
            onClick={addLine}
            className="rounded-md border-2 border-(--line) bg-white px-4 py-1.5 text-sm font-semibold hover:bg-slate-100"
          >
            Add Item Line
          </button>
        </div>

        <div className="ml-auto grid w-full max-w-sm grid-cols-[120px_1fr] gap-2 text-right">
          <span className="self-center text-left">Total Excl</span>
          <input value={totals.totalExcl.toFixed(2)} readOnly className="border-2 border-(--line) bg-white px-2 py-1 text-right" />
          <span className="self-center text-left">Total Tax</span>
          <input value={totals.totalTax.toFixed(2)} readOnly className="border-2 border-(--line) bg-white px-2 py-1 text-right" />
          <span className="self-center text-left">Total Incl</span>
          <input value={totals.totalIncl.toFixed(2)} readOnly className="border-2 border-(--line) bg-white px-2 py-1 text-right" />
        </div>
      </section>
    </main>
  )
}

export default SalesOrderPage