// eslint-disable-next-line @typescript-eslint/no-unused-vars
import React, { useContext } from "react";
import { Tag } from "../elements/tag/tag";
import { useMedia } from "react-use";
import ReactPlaceHolder from "react-placeholder";
/** @jsx jsx */
import { jsx, css } from "@emotion/core";

import { ReadMore } from "../elements/readMore";
import { formatDate } from "../../utils/date-functions";
import { Accordion } from "../elements/accordion/accordion";
import { AccordionPanel } from "../elements/accordion/accordion-panel";
import { Description } from "../elements/text/description";
import { ThemeContext } from "../../theme/provider/theme-provider";
import { MapIcon } from "../elements/icons/map";

interface IEventResultsProps {
  events: any[];
  nofilters: boolean;
  loading: boolean;
}

const headerStyle = css`
  margin: 0.5rem 0;
`;

const cardBodyStyle = css`
  padding-top: 1rem;
`;

const linkStyle = css`
  text-decoration: none;
`;

const containerStyle = css`
  @media screen and (max-width: 480px) {
    font-size: 90%;
  }
`;

const getAmount = (amounts: number | number[], currency: string) => {
  if (!Array.isArray(amounts)) {
    amounts = [amounts];
  }

  return amounts
    .map(
      (amount) =>
        `${new Intl.NumberFormat(undefined, {
          minimumFractionDigits: 2,
        }).format(amount)} ${currency}`
    )
    .join(", ");
};

export const EventResults = ({
  events,
  nofilters,
  loading,
}: IEventResultsProps) => {
  const isLarge = useMedia("min-width:768px");
  const { colors } = useContext(ThemeContext);

  return (
    <div className="row">
      <div
        className="col-xs-12 col-md-8 col-md-offset-2 col-lg-10 col-lg-offset-1"
        css={containerStyle}
      >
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
                      <h3 css={headerStyle}>{event.title}</h3>
                    </div>
                    <div>
                      <Tag color={colors.primary}>{event.eventtype}</Tag>
                      <Tag
                        color={
                          event.entryfee === "Paid"
                            ? colors.primaryLight
                            : colors.white
                        }
                        borderColor={
                          event.entryfee === "Paid"
                            ? undefined
                            : colors.primaryLight
                        }
                        fontColor={
                          event.entryfee !== "Paid" ? colors.primary : undefined
                        }
                      >
                        {event.entryfee}
                      </Tag>
                    </div>
                  </div>
                }
              >
                <div css={cardBodyStyle}>
                  <Description>
                    <ReadMore
                      text={event.description}
                      maxLength={isLarge ? 200 : 100}
                    />
                  </Description>

                  <Description
                    label={event.artists?.length > 1 ? "Artists" : "Artist"}
                  >
                    {event.artists?.join(", ")}
                  </Description>

                  <Description
                    label={event.startDate && event.endDate ? "Dates" : "Date"}
                  >
                    {event.startDate && event.endDate
                      ? `${formatDate(
                          event.startDate,
                          "EEE, dd MMMM yyyy"
                        )} to ${formatDate(event.endDate, "EEE, dd MMMM yyyy")}`
                      : event.startDate
                      ? formatDate(event.startDate, "EEE, dd MMMM yyyy")
                      : undefined}
                  </Description>

                  <Description label="Time">
                    {event.starttime && event.endtime
                      ? `${event.starttime} - ${event.endtime}`
                      : event.starttime}
                  </Description>

                  <Description label="Entry">
                    <a
                      target="_blank"
                      title={`Go to ${event.ticketingregistrationlink}`}
                      rel="noopener noreferrer"
                      href={event.ticketingregistrationlink}
                      css={[
                        linkStyle,
                        {
                          color: colors.link,
                          "&:hover,&:active": {
                            color: colors.primaryDark,
                          },
                        },
                      ]}
                    >
                      {event.entryfee === "Paid"
                        ? getAmount(event.ticketprice, event.currency)
                        : event.entryfee}
                    </a>
                  </Description>

                  <Description label="Venue">
                    <MapIcon
                      style={{ verticalAlign: "bottom" }}
                      color={"#888"}
                    />
                    <a
                      target="_blank"
                      rel="noopener noreferrer"
                      title={`Go to google maps`}
                      css={[
                        linkStyle,
                        {
                          color: colors.link,
                          "&:hover,&:active": {
                            color: colors.primaryDark,
                          },
                        },
                      ]}
                      href={`https://www.google.com/maps/search/?api=1&query=${event.venue}`}
                    >
                      {event.venue}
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
