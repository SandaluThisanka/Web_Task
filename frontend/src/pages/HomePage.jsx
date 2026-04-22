import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { fetchOrders } from '../redux/slices/ordersSlice'

function HomePage() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { list, status } = useSelector((state) => state.orders)

  useEffect(() => {
    dispatch(fetchOrders())
  }, [dispatch])

  return (
    <main className="mx-auto my-6 w-[95%] max-w-6xl app-shell">
      <header className="panel-header px-4 py-2 text-center text-2xl font-semibold">Home</header>

      <div className="no-print border-b-2 border-(--line) p-3">
        <button
          type="button"
          onClick={() => navigate('/orders/new')}
          className="rounded-md border-2 border-(--line) bg-white px-5 py-1.5 text-base font-semibold hover:bg-slate-100"
        >
          Add New
        </button>
      </div>

      <section className="p-3">
        <div className="overflow-x-auto">
          <table className="grid-table w-full min-w-[900px] border-collapse bg-white">
            <thead className="bg-slate-200 text-left">
              <tr>
                <th className="px-2 py-2">Order Id</th>
                <th className="px-2 py-2">Invoice No</th>
                <th className="px-2 py-2">Invoice Date</th>
                <th className="px-2 py-2">Customer</th>
                <th className="px-2 py-2">Ref No</th>
                <th className="px-2 py-2">Total Tax</th>
                <th className="px-2 py-2">Total Incl</th>
              </tr>
            </thead>
            <tbody>
              {status === 'loading' && (
                <tr>
                  <td colSpan={7} className="px-2 py-8 text-center">
                    Loading orders...
                  </td>
                </tr>
              )}

              {status !== 'loading' && list.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-2 py-8 text-center">
                    No orders yet. Click Add New.
                  </td>
                </tr>
              )}

              {list.map((order) => (
                <tr
                  key={order.id}
                  onDoubleClick={() => navigate(`/orders/${order.id}`)}
                  className="cursor-pointer hover:bg-slate-100"
                >
                  <td className="px-2 py-2">{order.id}</td>
                  <td className="px-2 py-2">{order.invoiceNo}</td>
                  <td className="px-2 py-2">{new Date(order.invoiceDate).toLocaleDateString()}</td>
                  <td className="px-2 py-2">{order.customerName}</td>
                  <td className="px-2 py-2">{order.referenceNo}</td>
                  <td className="px-2 py-2 text-right">{order.totalTax?.toFixed(2)}</td>
                  <td className="px-2 py-2 text-right">{order.totalIncl?.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  )
}

export default HomePage
