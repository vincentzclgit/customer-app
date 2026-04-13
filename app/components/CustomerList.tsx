'use client'

import { useEffect, useState } from 'react'

interface Customer {
  id: number
  project: string
  year: number
  settlementDate: string
  sales: string
  totalQuantity: number
  totalAmount: number
  processingFee: number
  careFee: number
  installationFee: number
  auxiliaryFee: number
  transportFee: number
  grandTotal: number
  createdAt: string
  user: {
    username: string
  }
}

interface CustomerListProps {
  isAdmin: boolean
}

export default function CustomerList({ isAdmin }: CustomerListProps) {
  const [customers, setCustomers] = useState<Customer[]>([])
  const [loading, setLoading] = useState(true)
  const [deleting, setDeleting] = useState<number | null>(null)

  const fetchCustomers = async () => {
    try {
      const response = await fetch('/api/customs')
      if (response.ok) {
        const data = await response.json()
        setCustomers(data)
      } else if (response.status === 401) {
        // 未登录，跳转到登录页
        window.location.reload()
      }
    } catch (error) {
      console.error('获取数据失败:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCustomers()
  }, [])

  const handleDelete = async (id: number) => {
    if (!confirm('确定要删除这条记录吗？')) return

    setDeleting(id)
    try {
      const response = await fetch(`/api/customs?id=${id}`, {
        method: 'DELETE'
      })
      
      if (response.ok) {
        setCustomers(prev => prev.filter(c => c.id !== id))
      } else {
        const data = await response.json()
        alert(data.error || '删除失败')
      }
    } catch (error) {
      alert('删除失败')
    } finally {
      setDeleting(null)
    }
  }

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('zh-CN', {
      style: 'currency',
      currency: 'CNY'
    }).format(value)
  }

  if (loading) {
    return <div className="text-center py-8">加载中...</div>
  }

  if (customers.length === 0) {
    return <div className="text-center py-8 text-gray-500">暂无客户记录</div>
  }

  return (
    <div className="overflow-x-auto">
      <h2 className="text-xl font-bold text-gray-800 mb-4">客户列表 ({customers.length}条)</h2>
      <table className="min-w-full divide-y divide-gray-200 text-sm">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-3 py-2 text-left font-medium text-gray-700">客户项目</th>
            <th className="px-3 py-2 text-left font-medium text-gray-700">年份</th>
            <th className="px-3 py-2 text-left font-medium text-gray-700">结算日期</th>
            <th className="px-3 py-2 text-left font-medium text-gray-700">销售</th>
            <th className="px-3 py-2 text-left font-medium text-gray-700">录入人</th>
            <th className="px-3 py-2 text-right font-medium text-gray-700">板材数量</th>
            <th className="px-3 py-2 text-right font-medium text-gray-700">板材总额</th>
            <th className="px-3 py-2 text-right font-medium text-gray-700">加工费</th>
            <th className="px-3 py-2 text-right font-medium text-gray-700">护理费</th>
            <th className="px-3 py-2 text-right font-medium text-gray-700">安装费</th>
            <th className="px-3 py-2 text-right font-medium text-gray-700">辅材费</th>
            <th className="px-3 py-2 text-right font-medium text-gray-700">运输费</th>
            <th className="px-3 py-2 text-right font-medium text-gray-700 bg-blue-50">总金额</th>
            {isAdmin && <th className="px-3 py-2 text-left font-medium text-gray-700">操作</th>}
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {customers.map((customer) => (
            <tr key={customer.id} className="hover:bg-gray-50">
              <td className="px-3 py-2 font-medium">{customer.project}</td>
              <td className="px-3 py-2">{customer.year}</td>
              <td className="px-3 py-2">{customer.settlementDate.split('T')[0]}</td>
              <td className="px-3 py-2">{customer.sales}</td>
              <td className="px-3 py-2 text-gray-600">{customer.user.username}</td>
              <td className="px-3 py-2 text-right">{customer.totalQuantity}</td>
              <td className="px-3 py-2 text-right">{formatCurrency(customer.totalAmount)}</td>
              <td className="px-3 py-2 text-right">{formatCurrency(customer.processingFee)}</td>
              <td className="px-3 py-2 text-right">{formatCurrency(customer.careFee)}</td>
              <td className="px-3 py-2 text-right">{formatCurrency(customer.installationFee)}</td>
              <td className="px-3 py-2 text-right">{formatCurrency(customer.auxiliaryFee)}</td>
              <td className="px-3 py-2 text-right">{formatCurrency(customer.transportFee)}</td>
              <td className="px-3 py-2 text-right font-bold bg-blue-50">{formatCurrency(customer.grandTotal)}</td>
              {isAdmin && (
                <td className="px-3 py-2">
                  <button
                    onClick={() => handleDelete(customer.id)}
                    disabled={deleting === customer.id}
                    className="text-red-600 hover:text-red-800 disabled:text-gray-400"
                  >
                    {deleting === customer.id ? '...' : '删除'}
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
