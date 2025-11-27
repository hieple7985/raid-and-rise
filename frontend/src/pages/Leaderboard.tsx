import React from 'react'
import { Card, Row, Col, List, Typography } from 'antd'

const mockUsers = [
  { address: '0x1234...abcd', score: 120 },
  { address: '0x5678...efgh', score: 95 },
]

const mockClans = [
  { clanId: 'ALPHA', score: 210 },
  { clanId: 'BETA', score: 140 },
]

export const Leaderboard: React.FC = () => {
  return (
    <section>
      <Typography.Title level={3}>Leaderboards (mock)</Typography.Title>
      <Row gutter={[16, 16]}>
        <Col xs={24} md={12}>
          <Card title="User Leaderboard">
            <List
              dataSource={mockUsers}
              renderItem={(u) => (
                <List.Item>
                  <Typography.Text>
                    {u.address} – {u.score}
                  </Typography.Text>
                </List.Item>
              )}
            />
          </Card>
        </Col>
        <Col xs={24} md={12}>
          <Card title="Clan Leaderboard">
            <List
              dataSource={mockClans}
              renderItem={(c) => (
                <List.Item>
                  <Typography.Text>
                    {c.clanId} – {c.score}
                  </Typography.Text>
                </List.Item>
              )}
            />
          </Card>
        </Col>
      </Row>
    </section>
  )
}
