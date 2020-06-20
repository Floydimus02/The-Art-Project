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
  Card,
  Grid,
} from "antd";

import "./event-results.scss";
import { CaretUpOutlined } from "@ant-design/icons";
import { ReadMore } from "../elements/readMore";
import { formatDate } from "../../utils/date-functions";
const style = require("./event-results.module.scss");

const { useBreakpoint } = Grid;

interface IEventResultsProps {
  events: any[];
  nofilters: boolean;
  loading: boolean;
}

export const EventResults = ({
  events,
  nofilters,
  loading,
}: IEventResultsProps) => {
  const { lg } = useBreakpoint();

  if (loading) {
    return (
      <Row>
        <Col
          xs={{ span: 24 }}
          md={{ span: 20, offset: 2 }}
          lg={{ span: 20, offset: 2 }}
        >
          <Card loading />
        </Col>
        <Col
          xs={{ span: 24 }}
          md={{ span: 20, offset: 2 }}
          lg={{ span: 20, offset: 2 }}
        >
          <Card loading />
        </Col>
      </Row>
    );
  }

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
          expandIcon={({ isActive }) => (
            <CaretUpOutlined rotate={isActive ? 180 : 0} />
          )}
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
                  <ReadMore
                    text={event.description}
                    maxLength={lg ? 200 : 100}
                  />
                </Typography.Paragraph>
                <Descriptions column={lg ? 2 : 1}>
                  <Descriptions.Item label="Artists">
                    {event.artists}
                  </Descriptions.Item>
                  <Descriptions.Item label="Date">
                    {event.startDate && event.endDate
                      ? `${formatDate(
                          event.startDate,
                          "EEE, dd MMMM yyyy"
                        )} to ${formatDate(event.endDate, "EEE, dd MMMM yyyy")}`
                      : formatDate(event.startDate, "EEE, dd MMMM yyyy")}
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
                      {new Intl.NumberFormat("en-IN", {
                        style: "currency",
                        currency: "INR",
                      }).format(event.howmuchdoesitcost)}
                    </Descriptions.Item>
                  )}
                </Descriptions>
                <Descriptions column={1}>
                  <Descriptions.Item label="Venue">
                    <Typography.Link>{event.venue}</Typography.Link>
                  </Descriptions.Item>
                  <Descriptions.Item>
                    <Typography.Link
                      target="_blank"
                      href={event.ticketingregistrationlink}
                    >
                      {event.entryfee === "Paid" ? "Tickets" : "Website"}
                    </Typography.Link>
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
