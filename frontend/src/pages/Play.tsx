import React from 'react'
import { Card, Form, Select, Button, Typography } from 'antd'

const CLANS = ['ALPHA', 'BETA', 'GAMMA'] as const
const DIFFICULTIES = [
  { label: 'Easy', value: 1 },
  { label: 'Hard', value: 2 },
] as const

export const Play: React.FC = () => {
  const [form] = Form.useForm()

  const handleStartRaid = () => {
    const values = form.getFieldsValue()
    const clanId = values.clanId as string
    const difficulty = values.difficulty as number

    // TODO: Replace with real mini-game and on-chain submitRun call
    console.log('Start raid clicked', { clanId, difficulty })
  }

  return (
    <Card title="Start a Raid">
      <Typography.Paragraph>
        Choose your clan and raid difficulty. Higher difficulty means higher on-chain reward
        if you win.
      </Typography.Paragraph>
      <Form
        form={form}
        layout="vertical"
        initialValues={{ clanId: CLANS[0], difficulty: DIFFICULTIES[0].value }}
        style={{ maxWidth: 360 }}
        onFinish={handleStartRaid}
      >
        <Form.Item name="clanId" label="Clan" rules={[{ required: true }]}> 
          <Select>
            {CLANS.map((clan) => (
              <Select.Option key={clan} value={clan}>
                {clan}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>

        <Form.Item
          name="difficulty"
          label="Difficulty (Risk / Reward)"
          rules={[{ required: true }]}
        >
          <Select>
            {DIFFICULTIES.map((d) => (
              <Select.Option key={d.value} value={d.value}>
                {d.label}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit">
            Start Raid (stub)
          </Button>
        </Form.Item>
      </Form>
    </Card>
  )
}
