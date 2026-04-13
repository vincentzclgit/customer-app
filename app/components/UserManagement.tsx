'use client'

import { useEffect, useState } from 'react'

interface User {
  id: number
  username: string
  role: string
  createdAt: string
  _count: {
    customers: number
  }
}

interface UserManagementProps {
  onClose: () => void
}

export default function UserManagement({ onClose }: UserManagementProps) {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [showAddForm, setShowAddForm] = useState(false)
  const [newUsername, setNewUsername] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [newRole, setNewRole] = useState('user')
  const [deleting, setDeleting] = useState<number | null>(null)

  const fetchUsers = async () => {
    try {
      const response = await fetch('/api/users')
      if (response.ok) {
        const data = await response.json()
        setUsers(data)
      }
    } catch (error) {
      console.error('获取用户列表失败:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  const handleAddUser = async (e: React.FormEvent) => {
    e.preventDefault()
    
    try {
      const response = await fetch('/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: newUsername,
          password: newPassword,
          role: newRole
        })
      })

      if (response.ok) {
        alert('用户创建成功')
        setNewUsername('')
        setNewPassword('')
        setNewRole('user')
        setShowAddForm(false)
        fetchUsers()
      } else {
        const data = await response.json()
        alert(data.error)
      }
    } catch (error) {
      alert('创建用户失败')
    }
  }

  const handleDeleteUser = async (id: number, username: string) => {
    if (!confirm(`确定要删除用户 "${username}" 吗？`)) return

    setDeleting(id)
    try {
      const response = await fetch(`/api/users?id=${id}`, {
        method: 'DELETE'
      })

      if (response.ok) {
        setUsers(prev => prev.filter(u => u.id !== id))
      } else {
        const data = await response.json()
        alert(data.error)
      }
    } catch (error) {
      alert('删除用户失败')
    } finally {
      setDeleting(null)
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-auto">
        <div className="p-6 border-b border-gray-200 flex justify-between items-center sticky top-0 bg-white">
          <h2 className="text-xl font-bold text-gray-800">用户管理</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            ×
          </button>
        </div>

        <div className="p-6">
          <div className="mb-4 flex justify-between items-center">
            <p className="text-sm text-gray-600">
              共 {users.length} 个用户
            </p>
            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 text-sm"
            >
              {showAddForm ? '取消添加' : '+ 添加用户'}
            </button>
          </div>

          {showAddForm && (
            <form onSubmit={handleAddUser} className="mb-6 p-4 bg-gray-50 rounded-md space-y-3">
              <h3 className="font-medium text-gray-700">添加新用户</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <input
                  type="text"
                  value={newUsername}
                  onChange={(e) => setNewUsername(e.target.value)}
                  placeholder="用户名"
                  required
                  className="px-3 py-2 border border-gray-300 rounded-md text-sm"
                />
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="密码"
                  required
                  className="px-3 py-2 border border-gray-300 rounded-md text-sm"
                />
                <select
                  value={newRole}
                  onChange={(e) => setNewRole(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-md text-sm"
                >
                  <option value="user">普通用户</option>
                  <option value="admin">管理员</option>
                </select>
              </div>
              <button
                type="submit"
                className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 text-sm"
              >
                创建用户
              </button>
            </form>
          )}

          {loading ? (
            <div className="text-center py-8">加载中...</div>
          ) : users.length === 0 ? (
            <div className="text-center py-8 text-gray-500">暂无用户</div>
          ) : (
            <table className="min-w-full divide-y divide-gray-200 text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left font-medium text-gray-700">用户名</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-700">角色</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-700">录入数量</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-700">注册时间</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-700">操作</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {users.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium">{user.username}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        user.role === 'admin' 
                          ? 'bg-purple-100 text-purple-800' 
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {user.role === 'admin' ? '管理员' : '普通用户'}
                      </span>
                    </td>
                    <td className="px-4 py-3">{user._count.customers}</td>
                    <td className="px-4 py-3">{user.createdAt.split('T')[0]}</td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => handleDeleteUser(user.id, user.username)}
                        disabled={deleting === user.id}
                        className="text-red-600 hover:text-red-800 disabled:text-gray-400 text-sm"
                      >
                        {deleting === user.id ? '...' : '删除'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  )
}
