/** @jsx jsx */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { useContext, Fragment } from "react";
import { Tag } from "../elements/tag/tag";
import { useMedia } from "react-use";
import ReactPlaceHolder from "react-placeholder";
import { jsx, css } from "@emotion/core";

import { ReadMore } from "../elements/readMore";
import { formatDate } from "../../utils/date-functions";
import { Accordion } from "../elements/accordion/accordion";
import { AccordionPanel } from "../elements/accordion/accordion-panel";
import { Description } from "../elements/text/description";
import { ThemeContext } from "../../theme/provider/theme-provider";
import { Link } from "../elements/text/Link";
import { LinkIcon } from "../elements/icons/link";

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

const getVenue = (event: any, color: string) => {
  if (event.city?.id !== "online") {
    return (
      <Fragment>
        <LinkIcon style={{ verticalAlign: "bottom" }} color={color} />
        <Link
          title={`Go to google maps`}
          href={`https://www.google.com/maps/search/?api=1&query=${event.venue}`}
        >
          {event.venue}
        </Link>
      </Fragment>
    );
  }

  return event.venue;
};

export const EventResults = ({
  events,
  nofilters,
  loading,
}: IEventResultsProps) => {
  const isLarge = useMedia("min-width:768px");
  const {
    theme: { colors },
  } = useContext(ThemeContext);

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
                    <LinkIcon
                      style={{ verticalAlign: "bottom" }}
                      color={colors.primary}
                    />
                    <Link
                      title={`Go to ${event.ticketingregistrationlink}`}
                      href={event.ticketingregistrationlink}
                      subject={event.title}
                    >
                      {event.entryfee === "Paid"
                        ? getAmount(event.ticketprice, event.currency)
                        : event.entryfee}
                    </Link>
                  </Description>

                  <Description label="Venue">
                    {getVenue(event, colors.primary)}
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
