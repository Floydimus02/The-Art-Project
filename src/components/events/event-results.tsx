// eslint-disable-next-line @typescript-eslint/no-unused-vars
import React from "react";
import { Tag } from "../elements/tag/tag";
import { useMedia } from "react-use";
import ReactPlaceHolder from "react-placeholder";
/** @jsx jsx */
import { jsx } from "@emotion/core";

import "./event-results.scss";
import { ReadMore } from "../elements/readMore";
import { formatDate } from "../../utils/date-functions";
import { Accordion } from "../elements/accordion/accordion";
import { AccordionPanel } from "../elements/accordion/accordion-panel";
import { Description } from "../elements/text/description";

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
  const isLarge = useMedia("min-width:768px");

  return (
    <div className="row">
      <div className="col-xs-12 col-md-8 col-md-offset-2 col-lg-10 col-lg-offset-1">
        <ReactPlaceHolder
          ready={!loading}
          showLoadingAnimation
          type="text"
          rows={6}
        >
          <Accordion>
            {events?.map((event: any, index) => (
              <AccordionPanel
                key={index}
                id={index}
                header={
                  <div>
                    <div>
                      <h3 css={{ margin: "0.5rem 0" }}>{event.title}</h3>
                    </div>
                    <div>
                      <Tag color="#00bfa6">{event.eventtype}</Tag>
                    </div>
                  </div>
                }
              >
                <div css={{ paddingTop: "1rem" }}>
                  <Description secondary>
                    <ReadMore
                      text={event.description}
                      maxLength={isLarge ? 200 : 100}
                    />
                  </Description>

                  <Description label="Artists">{event.artists}</Description>

                  <Description label="Date">
                    {event.startDate && event.endDate
                      ? `${formatDate(
                          event.startDate,
                          "EEE, dd MMMM yyyy"
                        )} to ${formatDate(event.endDate, "EEE, dd MMMM yyyy")}`
                      : formatDate(event.startDate, "EEE, dd MMMM yyyy")}
                  </Description>

                  {event.starttime && (
                    <Description label="Time">{event.starttime}</Description>
                  )}

                  <Description label="Entry">{event.entryfee}</Description>

                  {event.entryfee === "Paid" && (
                    <Description label="Ticket Price">
                      {new Intl.NumberFormat("en-IN", {
                        style: "currency",
                        currency: "INR",
                      }).format(event.howmuchdoesitcost)}
                    </Description>
                  )}

                  <Description label="Venue">
                    <a
                      target="_blank"
                      rel="noopener noreferrer"
                      href={event.ticketingregistrationlink}
                      css={{ color: "#0074D9", textDecoration: "none" }}
                    >
                      {event.entryfee === "Paid" ? "Tickets" : "Website"}
                    </a>
                  </Description>
                </div>
              </AccordionPanel>
            ))}
          </Accordion>
        </ReactPlaceHolder>
      </div>
    </div>
  );
};
