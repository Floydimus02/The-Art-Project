import React from "react";
import {
  Collapse,
  Row,
  Typography,
  Space,
  Descriptions,
  Empty,
  Col,
  Tag,
} from "antd";

import "./event-results.scss";
const style = require("./event-results.module.scss");

interface IEventResultsProps {
  events: any[];
  nofilters: boolean;
}

export const EventResults = ({ events, nofilters }: IEventResultsProps) => {
  return (
    <Row>
      <Col
        xs={{ span: 24 }}
        md={{ span: 20, offset: 2 }}
        lg={{ span: 20, offset: 2 }}
      >
        <Collapse
          expandIconPosition={"right"}
          accordion
          className={style.collapse}
        >
          {events?.map((event: any) => (
            <Collapse.Panel
              key={event.id}
              className={style.panel}
              header={
                <Space direction="vertical">
                  <Row>{event.title}</Row>
                  <Row>
                    <Tag color="#00bfa6">{event.eventtype}</Tag>
                  </Row>
                </Space>
              }
            >
              <Space direction="vertical">
                <Typography.Paragraph type="secondary">
                  {event.description}
                </Typography.Paragraph>
                <Typography.Link>Read more</Typography.Link>
                <Descriptions>
                  <Descriptions.Item label="Artists">
                    {event.artists}
                  </Descriptions.Item>
                  <Descriptions.Item label="Date">
                    {event.startdate && event.enddate
                      ? `${event.startdate} - ${event.enddate}`
                      : event.startdate}
                  </Descriptions.Item>
                  {event.starttime && (
                    <Descriptions.Item label="Time">
                      {event.starttime}
                    </Descriptions.Item>
                  )}
                  <Descriptions.Item label="Entry">
                    {event.entryfee}
                  </Descriptions.Item>
                  {event.entryfee === "Paid" && (
                    <Descriptions.Item label="Ticket price">
                      {event.howmuchdoesitcost}
                    </Descriptions.Item>
                  )}
                </Descriptions>
                <Descriptions>
                  <Descriptions.Item label="Venue">
                    <Typography.Link>{event.venue}</Typography.Link>
                  </Descriptions.Item>
                </Descriptions>
              </Space>
            </Collapse.Panel>
          ))}
        </Collapse>
        {events?.length === 0 && !nofilters && <Empty />}
      </Col>
    </Row>
  );
};
