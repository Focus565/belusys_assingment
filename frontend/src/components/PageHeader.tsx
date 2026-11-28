import { Button, Col, Row, Typography } from "antd";

interface PageHeaderProps {
  title: string;
  description: string;
  actionLabel: string;
  onAction: () => void;
}

export default function PageHeader({
  title,
  description,
  actionLabel,
  onAction,
}: PageHeaderProps) {
  return (
    <Row justify="space-between" align="middle">
      <Col>
        <Typography.Title level={3} style={{ margin: 0 }}>
          {title}
        </Typography.Title>
        <Typography.Text type="secondary">{description}</Typography.Text>
      </Col>

      <Col>
        <Button type="primary" onClick={onAction}>
          {actionLabel}
        </Button>
      </Col>
    </Row>
  );
}
