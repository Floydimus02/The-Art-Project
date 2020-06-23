// eslint-disable-next-line @typescript-eslint/no-unused-vars
import React from "react";
import { Tag } from "../elements/tag/tag";
import { useMedia } from "react-use";
/** @jsx jsx */
import { jsx } from "@emotion/core";

import "./event-results.scss";
import { ReadMore } from "../elements/readMore";
import { formatDate } from "../../utils/date-functions";
import { Accordion } from "../elements/accordion/accordion";
import { AccordionPanel } from "../elements/accordion/accordion-panel";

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
  const isLarge = useMedia("min-width:1024px");

  if (loading) {
    return <div>loading...</div>;
  }

  return (
    <div className="row">
      <div className="col-xs-12 col-md-10 col-md-offset-1">
        <Accordion>
          {events?.map((event: any, index) => (
            <AccordionPanel
              key={index}
              id={index}
              header={
                <div>
                  <div>
                    <h3 css={{ color: "inherit" }}>{event.title}</h3>
                  </div>
                  <div>
                    <Tag color="#00bfa6">{event.eventtype}</Tag>
                  </div>
                </div>
              }
            >
              <div css={{ paddingTop: "1rem" }}>
                <ReadMore
                  text={event.description}
                  maxLength={isLarge ? 200 : 100}
                />

                <div className="row">
                  <div
                    className="col-xs-12 col-md-6"
                    css={{ paddingBottom: "1rem" }}
                  >
                    <span>Artists: </span>
                    <span>{event.artists}</span>
                  </div>
                  <div
                    className="col-xs-12 col-md-6"
                    css={{ paddingBottom: "1rem" }}
                  >
                    <span>Date: </span>
                    <span>
                      {event.startDate && event.endDate
                        ? `${formatDate(
                            event.startDate,
                            "EEE, dd MMMM yyyy"
                          )} to ${formatDate(
                            event.endDate,
                            "EEE, dd MMMM yyyy"
                          )}`
                        : formatDate(event.startDate, "EEE, dd MMMM yyyy")}
                    </span>
                  </div>

                  {event.starttime && (
                    <div
                      className="col-xs-12 col-md-6"
                      css={{ paddingBottom: "1rem" }}
                    >
                      <span>Time: </span>
                      <span>{event.starttime}</span>
                    </div>
                  )}
                  <div
                    className="col-xs-12 col-md-6"
                    css={{ paddingBottom: "1rem" }}
                  >
                    <span>Entry: </span>
                    <span>{event.entryfee}</span>
                  </div>
                  {event.entryfee === "Paid" && (
                    <div
                      className="col-xs-12 col-md-6"
                      css={{ paddingBottom: "1rem" }}
                    >
                      <span>Ticket Price: </span>
                      <span>
                        {new Intl.NumberFormat("en-IN", {
                          style: "currency",
                          currency: "INR",
                        }).format(event.howmuchdoesitcost)}
                      </span>
                    </div>
                  )}
                </div>
                <div className="row">
                  <div className="col-xs-12" css={{ paddingBottom: "1rem" }}>
                    <span>Venue: </span>
                    <span>{event.venue}</span>
                  </div>
                  <div className="col-xs-12" css={{ paddingBottom: "1rem" }}>
                    <a
                      target="_blank"
                      rel="noopener noreferrer"
                      href={event.ticketingregistrationlink}
                    >
                      {event.entryfee === "Paid" ? "Tickets" : "Website"}
                    </a>
                  </div>
                </div>
              </div>
            </AccordionPanel>
          ))}
        </Accordion>
      </div>
    </div>
  );
};
