// eslint-disable-next-line @typescript-eslint/no-unused-vars
import React, { useContext } from "react";
import { Tag } from "../elements/tag/tag";
import { useMedia } from "react-use";
import ReactPlaceHolder from "react-placeholder";
/** @jsx jsx */
import { jsx } from "@emotion/core";

import { ReadMore } from "../elements/readMore";
import { formatDate } from "../../utils/date-functions";
import { Accordion } from "../elements/accordion/accordion";
import { AccordionPanel } from "../elements/accordion/accordion-panel";
import { Description } from "../elements/text/description";
import { ThemeContext } from "../../theme/provider/theme-provider";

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
  const { colors } = useContext(ThemeContext);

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
                      <Tag>{event.eventtype}</Tag>
                    </div>
                  </div>
                }
              >
                <div css={{ paddingTop: "1rem" }}>
                  <Description>
                    <ReadMore
                      text={event.description}
                      maxLength={isLarge ? 200 : 100}
                    />
                  </Description>

                  {event.artists && (
                    <Description
                      label={event.artists.includes(",") ? "Artists" : "Artist"}
                    >
                      {event.artists}
                    </Description>
                  )}

                  <Description label="Date">
                    {event.startDate && event.endDate
                      ? `${formatDate(
                          event.startDate,
                          "EEE, dd MMMM yyyy"
                        )} to ${formatDate(event.endDate, "EEE, dd MMMM yyyy")}`
                      : event.startDate
                      ? formatDate(event.startDate, "EEE, dd MMMM yyyy")
                      : "TBD"}
                  </Description>

                  {event.starttime && (
                    <Description label="Time">{event.starttime}</Description>
                  )}

                  <Description label="Entry">
                    <a
                      target="_blank"
                      rel="noopener noreferrer"
                      href={event.ticketingregistrationlink}
                      css={{ color: colors.link, textDecoration: "none" }}
                    >
                      {event.entryfee === "Paid"
                        ? new Intl.NumberFormat("en", {
                            style: "currency",
                            currency: event.currency || "INR",
                          }).format(event.howmuchdoesitcost)
                        : event.entryfee}
                    </a>
                  </Description>

                  <Description label="Venue">{event.venue}</Description>
                </div>
              </AccordionPanel>
            ))}
          </Accordion>
        </ReactPlaceHolder>
      </div>
    </div>
  );
};
