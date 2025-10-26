// admin/components/Dashboard.jsx
import React, { useEffect, useState } from 'react'
import { Box, H2, Text } from '@adminjs/design-system'

const Dashboard = () => {
  const [stats, setStats] = useState({
    users: 0,
    products: 0,
    orders: 0,
  })

  useEffect(() => {
    fetch('/api/stats')
      .then(res => res.json())
      .then(data => setStats(data))
      .catch(err => console.error(err))
  }, [])

  return (
    <Box variant="white" style={{ padding: '2rem' }}>
      <H2>📊 System Summary</H2>
      <Box style={{ display: 'flex', gap: '2rem', marginTop: '1.5rem' }}>
        <Box style={{ flex: 1, background: '#e3f2fd', padding: '1rem', borderRadius: '10px' }}>
          <Text variant="lg">👥 Users</Text>
          <H2>{stats.users}</H2>
        </Box>
        <Box style={{ flex: 1, background: '#fff3e0', padding: '1rem', borderRadius: '10px' }}>
          <Text variant="lg">🛒 Products</Text>
          <H2>{stats.products}</H2>
        </Box>
        <Box style={{ flex: 1, background: '#e8f5e9', padding: '1rem', borderRadius: '10px' }}>
          <Text variant="lg">📦 Orders</Text>
          <H2>{stats.orders}</H2>
        </Box>
      </Box>
    </Box>
  )
}

export default Dashboard
