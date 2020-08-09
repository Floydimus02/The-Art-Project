import React, { useContext, useEffect, useState } from "react";
import styled from "@emotion/styled";
import { PATH } from "../../constants/constants";
import { Link } from "../elements/text/Link";
import { ThemeContext, Theme } from "../../theme/provider/theme-provider";
import Loader from "react-loader-spinner";

const SectioList = styled.div``;

const Section = styled.section`
  display: flex;
  justify-content: center;
  margin-bottom: 1rem;

  & > div {
    flex: 1;
    max-width: 50%;
  }

  &:nth-of-type(2n) {
    flex-direction: row-reverse;
  }

  @media screen and (max-width: 768px) {
    flex-direction: column;
    align-items: center;

    & > div {
      max-width: 70%;

      &:last-of-type {
        max-width: 100%;
      }
    }

    &:nth-of-type(2n) {
      flex-direction: column;
    }
  }
`;

const ResposiveImage = styled.img`
  width: 100%;
  max-width: 100%;
`;
const Container = styled.div`
  padding: 1rem;

  & > p {
    margin: 1.8em 0;
  }

  & > ul {
    margin-top: 1.5em;
    padding-left: 20px;

    & > li {
      margin: 1em 0;
    }
  }

  @media screen and (max-width: 480px) {
    > p {
      margin: 1em 0;
    }
  }
`;

const StyledSectionHeader = styled.h2`
  margin: 0;
  font-weight: 400;
`;

const StyledLink = styled(Link)`
  font-size: 70%;
`;

const Seperator = styled.div<Theme>`
  height: 1px;
  background-color: #ccc;
  width: 90%;
  margin: 0 auto;
  margin-bottom: 1.5rem;
`;

const StyledLoader = styled(Loader)`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
`;

const ImageWrapper = ({
  src,
  ...rest
}: React.DetailedHTMLProps<
  React.ImgHTMLAttributes<HTMLImageElement>,
  HTMLImageElement
>) => {
  const [loaded, setLoaded] = useState(false);
  const { theme } = useContext(ThemeContext);

  useEffect(() => {
    const image = new Image();
    image.src = src || "";
    image.onload = () => {
      setLoaded(true);
    };
  }, [src]);

  if (!loaded) {
    return (
      <StyledLoader
        type="ThreeDots"
        width={40}
        height={40}
        color={theme.colors.primary}
      />
    );
  }

  return <ResposiveImage src={src} {...rest} />;
};

export interface SectionListProps {}
export const SectionList = (props: SectionListProps) => {
  const { theme } = useContext(ThemeContext);
  return (
    <SectioList>
      <Section>
        <Container>
          <ImageWrapper
            src={`${PATH.images}/backstage/undraw_counting_stars_rrnl.svg`}
            alt="a man counting starts"
          />
        </Container>
        <Container>
          <StyledSectionHeader>Our Vision</StyledSectionHeader>
          <p>
            Since the invention of fire and wheel, evolution has changed its
            course. Industrial revolution replaced horses with mechanical
            muscles. Now it's time for computers to replace human minds.
          </p>
          <p>
            All of it to make human life more comfortable. But at what cost? We
            are lazier than our ancestors, both physically and mentally. Losing
            our tail was just one aspect of it, creativity is something which we
            cannot afford to lose, or can we?
          </p>
          <p>
            We cling to music, to poems, to quotes, to writing, to Art because
            we desperately do not want to be alone. We want to know we are not
            going crazy and someone else out there knows exactly how we are
            feeling. We want someone to explain the things we cannot.
          </p>
          <p>
            At TAP, we believe that being happy is one of the most important
            things in life and that happiness can be achieved through great
            experiences.
          </p>
          <p>
            Art provides that great experience by enhancing expression and
            enabling freedom.
          </p>
          <p>
            TAP - The Art Project! A vision to build a world of ideas,
            creativity, and art without borders and boundaries.
          </p>
          <p>
            What's better than attending an Art event around you! Socialising
            has always have been the best way to unwind and relax. We are here
            to just make it better.
          </p>
          <p>
            TAP is an experimental project, where we list all the fun and
            happening events in town and you can attend one near you. We are a
            community curated platform who collaborate with artist to provide a
            wide coverage and cater to you some kickass life experiences.
          </p>
          <p style={{ whiteSpace: "pre-line", lineHeight: "2rem" }}>
            {`Bored? Just TAP and find a gig to attend.
            Found a fun event? TAP and submit it with us.
            Want to hangout or meet new people? TAP and plan something fun. 
            Feeling lost? TAP and see what's happening in town.
           `}
          </p>
          <p style={{ whiteSpace: "pre-line", lineHeight: "2rem" }}>
            {` And a lot more could be achieved together. We are the next verb you need. 
            So, let's TAP it :)`}
          </p>
        </Container>
      </Section>
      <Seperator {...theme} />
      <Section>
        <Container>
          <ImageWrapper
            src={`${PATH.images}/backstage/undraw_content_team_3epn.svg`}
            alt="Minions building something"
          />
        </Container>
        <Container>
          <StyledSectionHeader>About Us</StyledSectionHeader>
          <p>
            We love art, local cultures, tasty food, nice people, and good
            vibes.
          </p>
          <p>
            We are not Unicorns, we are bunch of wild horses working
            passionately towards a cause and achieving our vision.
          </p>
          <p>
            We are using technology as a medium to change how we, humans,
            interact with art improving overall human social behaviour.
          </p>
          <p>
            Note that, all of us working on this have our respective day jobs
            and this is our side project to learn and grow by pushing ourselves
            to new heights.
          </p>
          <p>
            And lastly, just like you, we don't like ads either. So, here's our
            team saying Hi!
          </p>
        </Container>
      </Section>
      <Seperator {...theme} />
      <Section>
        <Container>
          <ImageWrapper
            src={`${PATH.images}/backstage/undraw_game_day_ucx9.svg`}
            alt="Game day"
          />
        </Container>
        <Container>
          <StyledSectionHeader>Credit where credit's due</StyledSectionHeader>
          <h3>
            A super thank you to <Link href="https://undraw.co">unDraw.co</Link>{" "}
            for all these Illustrations.
          </h3>
        </Container>
      </Section>
      <Seperator {...theme} />
      <Section>
        <Container>
          <ImageWrapper
            src={`${PATH.images}/backstage/undraw_to_do_list_a49b.svg`}
            alt="Game day"
          />
        </Container>
        <Container>
          <StyledSectionHeader>House Rules</StyledSectionHeader>
          <ul>
            <li>
              We are a standalone product and are not associated with any
              artist(s), organiser(s), ticketing partner(s), or any other entity
              in any way.
            </li>

            <li>
              We will not be responsible for any event cancellation,
              rescheduling or any mishap during the event at venue.
            </li>

            <li>
              We respect your privacy and hate spam so rest assured that your
              details would remain safe with us. Because we are busy and focused
              on doing good than playing shady tricks.
            </li>

            <li>
              Please carry a valid identity proof along with you when you attend
              a show.
            </li>

            <li>
              Security procedures, including frisking remain the right of the
              management at the venue.
            </li>

            <li>
              No dangerous or potentially hazardous objects including but not
              limited to weapons, knives, guns, fireworks, helmets, laser
              devices, bottles, musical instruments will be allowed in the venue
              and may be ejected with or without the owner from the venue.
            </li>

            <li>People in an inebriated state may not be allowed entry.</li>

            <li>
              Please follow social distancing, personal hygiene, and standard
              COVID-19 regulations.
            </li>

            <li>Venue and other house rules apply.</li>

            <li>
              Lastly, don’t forget to have fun{" "}
              <span role="img" aria-label="laughing smiley">
                😄
              </span>
            </li>
          </ul>
        </Container>
      </Section>
      <Seperator {...theme} />
      {/* <Section>
        <Container>
          <ImageWrapper
            src={`${PATH.images}/backstage/undraw_connected_world_wuay.svg`}
            alt="World map"
          />
        </Container>
        <Container>
          <StyledSectionHeader>Our Presence</StyledSectionHeader>
          <ul>
            <li>Amsterdam, Athens, Auckland</li>

            <li>
              Barcelona, Bengaluru, Berlin, Bogota, Brussels, Buenos Aires
            </li>

            <li>Chennai, Chicago, Christchurch</li>

            <li>Delhi, Dubai, Dublin</li>

            <li>Edinburgh</li>

            <li>Frankfurt</li>

            <li>Goa</li>

            <li>Houston, Hyderabad</li>

            <li>Istanbul</li>

            <li>Kolkata, Kuala Lumpur</li>

            <li>Las Vegas, London, Los Angeles</li>

            <li>Madrid, Mexico City, Milan, Moscow, Mumbai</li>

            <li>New York City</li>

            <li>Paris</li>

            <li>Rio De Janeiro, Rome</li>

            <li>Seoul, Seville, Singapore, Sydney</li>

            <li>Tokyo, Toronto</li>

            <li>Venice, Vienna</li>
          </ul>
          <p>
            Events for some cities might not be available for now, due COVID-19
            Pandemic situation, as many states are still under lockdown.
          </p>
          <p>
            Until life is back to normal, stay indoors and checkout some online
            shows.
          </p>
        </Container>
      </Section> */}
      <Seperator {...theme} />
      <Section>
        <Container>
          <ImageWrapper
            src={`${PATH.images}/backstage/undraw_experience_design_eq3j.svg`}
            alt="Designing minions"
          />
        </Container>
        <Container>
          <StyledSectionHeader>Join the Backstage crew</StyledSectionHeader>
          <p>Do you find TAP interesting? Volunteer with us.</p>
          <p>
            We are a high performing team and our office is based out of an IM
            Chat group. Here's how you can join us to build a kickass product.
          </p>
          <ul>
            <li>Become our local partner</li>

            <li>You can be our regional representative</li>

            <li>Build and lead the local TAP community</li>

            <li>Curate events for your city</li>

            <li>Help us find new sources</li>

            <li>Onboard Artists</li>

            <li>List cool venues and hidden gems</li>

            <li>Participate in overall Product development</li>
          </ul>
          <p>
            So, if you believe in being part of something bigger than yourself,
            TAP us{" "}
            <Link href="https://docs.google.com/forms/d/e/1FAIpQLSf3SDeymLFxr8Zzfhlgcus2s-DDSHru6FdEPUpG5CDdBWimwQ/viewform">
              here
            </Link>
            .
          </p>
          <StyledLink href="https://www.youtube.com/watch?v=dQw4w9WgXcQ">
            Psst! a free ticket...
          </StyledLink>
        </Container>
      </Section>
    </SectioList>
  );
};
