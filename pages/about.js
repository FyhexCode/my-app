import { Card } from 'react-bootstrap';
import SiteDetails from '@/components/SiteDetails';
import PageHeader from '@/components/PageHeader';

const SITE_ID = '698d0c2ba43671c9f1a6b60d';

export async function getStaticProps() {
  const res = await fetch(`https://sites-api-zeta.vercel.app/api/sites/${SITE_ID}`);
  const data = await res.json();

  return {
    props: { site: data }
  };
}

export default function About(props) {
  return (
    <>
      <PageHeader text="About the Developer : Liyyu Satuhati" />
      <Card>
        <Card.Body>
          <p>
            Hello! My name is Liyyu Satuhati and I am a student at Seneca Polytechnic studying Computer
            Programming and Analysis. I am passionate about web development and creating user-friendly
            applications.
          </p>
          <p>
            For this assignment, I chose to feature the Victoria Memorial Museum Building as
            my highlighted National Historic Site. Located in Ottawa, this early 20th-century
            building is a stunning example of Scottish Baronial architecture. It has played a
            significant role in Canadas scientific and cultural development, originally
            housing the Geological Survey of Canada and later becoming home to national
            museums. The building represents an important part of Canadian heritage and
            reflects the countrys commitment to research, discovery, and preservation of
            history.
          </p>
        </Card.Body>
      </Card>
      <br />
      <SiteDetails site={props.site} siteId={SITE_ID} showFavouriteBtn={false} />
    </>
  );
}
