'use client'

export default function TestNetwork() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-md p-8 max-w-2xl w-full">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">网络测试页面</h1>
        
        <div className="space-y-4">
          <div className="bg-green-100 border border-green-400 text-green-800 px-4 py-3 rounded">
            ✅ 如果你能看到这个页面，说明网络连通正常！
          </div>
          
          <div className="bg-blue-50 border border-blue-400 text-blue-800 px-4 py-3 rounded">
            <h2 className="font-bold mb-2">服务器信息：</h2>
            <ul className="list-disc list-inside space-y-1 text-sm">
              <li>服务器 IP: 10.0.224.177</li>
              <li>端口：3000</li>
              <li>访问地址：http://10.0.224.177:3000</li>
            </ul>
          </div>
          
          <div className="bg-yellow-50 border border-yellow-400 text-yellow-800 px-4 py-3 rounded">
            <h2 className="font-bold mb-2">如果其他设备无法访问，请检查：</h2>
            <ol className="list-decimal list-inside space-y-1 text-sm">
              <li>两台设备是否在<strong>同一个 WiFi/局域网</strong>？</li>
              <li>是否使用了正确的 IP 地址 <strong>10.0.224.177</strong>？</li>
              <li>如果是云服务器，检查<strong>安全组</strong>是否开放 3000 端口</li>
              <li>尝试在手机浏览器访问：<strong>http://10.0.224.177:3000/test-network</strong></li>
            </ol>
          </div>
          
          <div className="bg-gray-50 border border-gray-400 px-4 py-3 rounded">
            <h2 className="font-bold mb-2">快速测试：</h2>
            <p className="text-sm mb-2">用手机扫描以下二维码（如果支持）或直接输入网址：</p>
            <code className="bg-gray-200 px-3 py-1 rounded text-lg block text-center">
              http://10.0.224.177:3000
            </code>
          </div>
          
          <div className="flex gap-2">
            <a 
              href="/"
              className="flex-1 bg-blue-600 text-white text-center py-2 px-4 rounded hover:bg-blue-700"
            >
              返回主页
            </a>
            <button
              onClick={() => window.location.reload()}
              className="flex-1 bg-gray-600 text-white py-2 px-4 rounded hover:bg-gray-700"
            >
              刷新页面
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
