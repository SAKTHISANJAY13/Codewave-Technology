import styled from "styled-components";
import Section from "../components/Section";
import Footer from "../components/Footer";

const Wrap = styled.div`
  background: #0b0f17;
  color: #eaf2ff;
  padding: 110px 28px 120px;
  max-width: 1150px;
  margin: auto;
`;

const Title = styled.h1`
  font-size: 48px;
  font-weight: 900;
  text-align: center;
  margin-bottom: 50px;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 26px;
  margin-top: 40px;
`;

const Card = styled.div`
  background: rgba(255,255,255,0.07);
  border: 1px solid rgba(255,255,255,0.12);
  border-radius: 18px;
  overflow: hidden;
  text-align: center;

  img {
    width: 100%;
    height: 180px;
    object-fit: cover;
  }

  p {
    padding: 14px;
    font-size: 15px;
    color: #cbd5e1;
  }
`;

export default function Gallery() {
  return (
    <>
      <Wrap>
        <Section>

          <Title>Gallery</Title>

          <Grid>
            {/* Replace placeholder images anytime */}
            <Card>
              <img src="https://via.placeholder.com/400x180" />
              <p>Tech meetups hosted by our team</p>
            </Card>

            <Card>
              <img src="https://via.placeholder.com/400x180" />
              <p>Product launch events & client showcases</p>
            </Card>

            <Card>
              <img src="https://via.placeholder.com/400x180" />
              <p>Sprint planning sessions</p>
            </Card>

            <Card>
              <img src="https://via.placeholder.com/400x180" />
              <p>Developer workshops & training</p>
            </Card>

            <Card>
              <img src="https://via.placeholder.com/400x180" />
              <p>Milestone celebrations</p>
            </Card>

            <Card>
              <img src="https://via.placeholder.com/400x180" />
              <p>UI/UX review sessions</p>
            </Card>
          </Grid>

        </Section>
      </Wrap>

      <Footer />
    </>
  );
}
