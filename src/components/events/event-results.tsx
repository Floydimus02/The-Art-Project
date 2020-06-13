import React from "react";
import {
  Collapse,
  Row,
  Typography,
  Space,
  Descriptions,
  Empty,
  Col,
  Grid,
  Tag,
} from "antd";
const style = require("./event-results.module.scss");
interface IEventResultsProps {
  events: any[];
}

const { useBreakpoint } = Grid;

export const EventResults = ({ events }: IEventResultsProps) => {
  const screens = useBreakpoint();
  return (
    <Row>
      <Col
        xs={{ span: 22, offset: 1 }}
        md={{ span: 20, offset: 2 }}
        lg={{ span: 18, offset: 3 }}
      >
        <Typography.Title className={style.title} level={4}>
          Events
        </Typography.Title>
        <Collapse
          expandIconPosition={"right"}
          accordion
          style={{ background: "none", border: "none" }}
        >
          {events?.map((event: any) => (
            <Collapse.Panel
              key={event.id}
              {...(screens.lg && {
                extra: (
                  <Row>
                    <Tag color="blue">{event.city}</Tag>
                    <Tag color="purple">{event.eventtype}</Tag>
                  </Row>
                ),
              })}
              style={{
                marginBottom: "2rem",
                border: "1px solid #d9d9d9",
                background: "#fafafa",
              }}
              header={
                !screens.lg ? (
                  <Space direction="vertical">
                    <Row>{event.title}</Row>
                    <Row>
                      <Tag color="blue">{event.city}</Tag>
                      <Tag color="purple">{event.eventtype}</Tag>
                    </Row>
                  </Space>
                ) : (
                  event.title
                )
              }
            >
              <Space direction="vertical">
                <Typography.Link
                  strong
                  href={event.pleaseprovidesource}
                  target="_blank"
                >
                  {event.title}
                </Typography.Link>
                <Typography.Paragraph type="secondary">
                  {event.description}
                </Typography.Paragraph>
                <Typography.Link>Read more</Typography.Link>
                <Descriptions>
                  <Descriptions.Item label="Artists">
                    {event.artists}
                  </Descriptions.Item>
                </Descriptions>
                <Typography.Text>
                  {event.startdate && event.enddate
                    ? `${event.startdate} - ${event.enddate}`
                    : event.startdate}
                </Typography.Text>
                {event.starttime && (
                  <Typography.Text>{event.starttime}</Typography.Text>
                )}
                <Typography.Link>{event.venue}</Typography.Link>
              </Space>
            </Collapse.Panel>
          ))}
        </Collapse>
        {events?.length === 0 && <Empty />}
      </Col>
    </Row>
  );
};
