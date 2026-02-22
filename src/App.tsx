import { useState, useEffect } from 'react'
import { useMsal, useIsAuthenticated } from '@azure/msal-react'
import { loginRequest } from './auth.config'
import { InteractionStatus } from '@azure/msal-browser'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'

function Login() {
  const { instance, inProgress } = useMsal()
  const isAuthenticated = useIsAuthenticated()

  const handleLogin = () => {
    instance.loginRedirect(loginRequest)
  }

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />
  }

  return (
    <div style={{ padding: '4rem', textAlign: 'center' }}>
      <h1>SSO Test with Microsoft Entra ID</h1>
      <button 
        onClick={handleLogin} 
        disabled={inProgress !== InteractionStatus.None}
      >
        Sign in with Microsoft
      </button>
      {inProgress !== InteractionStatus.None && <p>Logging in...</p>}
    </div>
  )
}

function Dashboard() {
  const { instance, accounts } = useMsal()
  const [userInfo, setUserInfo] = useState<any>(null)

  useEffect(() => {
    if (accounts.length > 0) {
      // Get ID token claims or call Graph API for more info
      const account = accounts[0]
      setUserInfo({
        name: account.name,
        username: account.username,
        tenantId: account.tenantId,
        homeAccountId: account.homeAccountId,
        // You can acquire token silently and call Graph /me endpoint for more
      })

      // Optional: Call Microsoft Graph to get full profile
      instance.acquireTokenSilent({
        scopes: ["User.Read"],
        account,
      }).then(response => {
        fetch("https://graph.microsoft.com/v1.0/me", {
          headers: { Authorization: `Bearer ${response.accessToken}` }
        })
        .then(res => res.json())
        .then(data => setUserInfo((prev: any) => ({ ...prev, graph: data })))
        .catch(err => console.error("Graph call failed", err))
      })
    }
  }, [accounts, instance])

  const handleLogout = () => {
    instance.logoutRedirect()
  }

  if (accounts.length === 0) {
    return <Navigate to="/" replace />
  }

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Welcome, {userInfo?.name || userInfo?.username}</h1>
      <pre style={{ background: '#f0f0f0', padding: '1rem', borderRadius: '8px', overflow: 'auto' }}>
        {JSON.stringify(userInfo, null, 2)}
      </pre>
      <button onClick={handleLogout}>Logout</button>
    </div>
  )
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </Router>
  )
}

export default App