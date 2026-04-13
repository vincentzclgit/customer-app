'use client'

import { useState } from 'react'

interface FormData {
  project: string
  year: string
  settlementDate: string
  sales: string
  totalQuantity: string
  totalAmount: string
  processingFee: string
  careFee: string
  installationFee: string
  auxiliaryFee: string
  transportFee: string
}

interface CustomerFormProps {
  onSuccess: () => void
}

export default function CustomerForm({ onSuccess }: CustomerFormProps) {
  const [formData, setFormData] = useState<FormData>({
    project: '',
    year: new Date().getFullYear().toString(),
    settlementDate: new Date().toISOString().split('T')[0],
    sales: '',
    totalQuantity: '',
    totalAmount: '',
    processingFee: '',
    careFee: '',
    installationFee: '',
    auxiliaryFee: '',
    transportFee: ''
  })

  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setMessage(null)

    try {
      const response = await fetch('/api/customs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      if (response.ok) {
        setMessage({ type: 'success', text: '✓ 客户信息录入成功！' })
        setFormData({
          project: '',
          year: new Date().getFullYear().toString(),
          settlementDate: new Date().toISOString().split('T')[0],
          sales: '',
          totalQuantity: '',
          totalAmount: '',
          processingFee: '',
          careFee: '',
          installationFee: '',
          auxiliaryFee: '',
          transportFee: ''
        })
        onSuccess()
      } else {
        const data = await response.json()
        setMessage({ type: 'error', text: `✗ ${data.error}` })
      }
    } catch (error) {
      setMessage({ type: 'error', text: '✗ 网络错误，请稍后重试' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h2 className="text-xl font-bold text-gray-800 mb-4">客户信息录入</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">客户项目</label>
          <input
            type="text"
            name="project"
            value={formData.project}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="请输入项目名称"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">年份</label>
          <input
            type="number"
            name="year"
            value={formData.year}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">结算日期</label>
          <input
            type="date"
            name="settlementDate"
            value={formData.settlementDate}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">销售</label>
          <input
            type="text"
            name="sales"
            value={formData.sales}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="销售姓名"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">板材总数量</label>
          <input
            type="number"
            name="totalQuantity"
            value={formData.totalQuantity}
            onChange={handleChange}
            required
            step="0.01"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="0.00"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">板材总额 (元)</label>
          <input
            type="number"
            name="totalAmount"
            value={formData.totalAmount}
            onChange={handleChange}
            required
            step="0.01"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="0.00"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">加工费 (元)</label>
          <input
            type="number"
            name="processingFee"
            value={formData.processingFee}
            onChange={handleChange}
            required
            step="0.01"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="0.00"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">护理费 (元)</label>
          <input
            type="number"
            name="careFee"
            value={formData.careFee}
            onChange={handleChange}
            required
            step="0.01"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="0.00"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">安装费 (元)</label>
          <input
            type="number"
            name="installationFee"
            value={formData.installationFee}
            onChange={handleChange}
            required
            step="0.01"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="0.00"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">辅材费 (元)</label>
          <input
            type="number"
            name="auxiliaryFee"
            value={formData.auxiliaryFee}
            onChange={handleChange}
            required
            step="0.01"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="0.00"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">运输费 (元)</label>
          <input
            type="number"
            name="transportFee"
            value={formData.transportFee}
            onChange={handleChange}
            required
            step="0.01"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="0.00"
          />
        </div>
      </div>

      {message && (
        <div className={`p-3 rounded-md ${message.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
          {message.text}
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 disabled:bg-gray-400 transition-colors font-medium"
      >
        {loading ? '提交中...' : '提交客户信息'}
      </button>
    </form>
  )
}
