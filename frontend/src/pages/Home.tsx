import React from 'react'
import { Card, Typography, Button, Space } from 'antd'

const { Title, Paragraph } = Typography

export const Home: React.FC = () => {
  const handleConnect = () => {
    // TODO: Wire real OneWallet connect here
    console.log('Connect OneWallet clicked')
  }

  return (
    <Card>
      <Space direction="vertical" size="middle" style={{ width: '100%' }}>
        <Title level={3}>Raid &amp; Rise – OneChain GameFi MVP</Title>
        <Paragraph>
          Raid &amp; Rise is a skill-based clan raid game built for the OneHack 2.0 GameFi track
          on OneChain.
        </Paragraph>
        <Paragraph>
          Connect OneWallet, join a clan, choose your raid difficulty, and contribute to your
          Clan Vault.
        </Paragraph>
        <Button type="primary" onClick={handleConnect}>
          Connect OneWallet (stub)
        </Button>
      </Space>
    </Card>
  )
}
