import React from 'react'
import { Route, Routes, Link, useLocation } from 'react-router-dom'
import { Layout, Menu, Typography } from 'antd'
import { HomeOutlined, PlayCircleOutlined, TrophyOutlined } from '@ant-design/icons'
import { Home } from './pages/Home'
import { Play } from './pages/Play'
import { Leaderboard } from './pages/Leaderboard'

const { Header, Content } = Layout
const { Title } = Typography

const App: React.FC = () => {
  const location = useLocation()

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ display: 'flex', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', marginRight: '2rem' }}>
          <Title level={4} style={{ color: '#fff', margin: 0 }}>
            Raid &amp; Rise
          </Title>
        </div>
        <Menu
          theme="dark"
          mode="horizontal"
          selectedKeys={[location.pathname]}
          items={[
            {
              key: '/',
              icon: <HomeOutlined />,
              label: <Link to="/">Home</Link>,
            },
            {
              key: '/play',
              icon: <PlayCircleOutlined />,
              label: <Link to="/play">Play</Link>,
            },
            {
              key: '/leaderboard',
              icon: <TrophyOutlined />,
              label: <Link to="/leaderboard">Leaderboard</Link>,
            },
          ]}
        />
      </Header>
      <Content style={{ padding: '24px', maxWidth: 960, margin: '0 auto' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/play" element={<Play />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
        </Routes>
      </Content>
    </Layout>
  )
}

export default App
