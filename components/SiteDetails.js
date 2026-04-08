import { Container, Row, Col, Button } from 'react-bootstrap';
import { useAtom } from 'jotai';
import { useState, useEffect } from 'react';
import { favouritesAtom } from '@/store';
import { addToFavourites, removeFromFavourites } from '@/lib/userData';

export default function SiteDetails({ site, siteId, showFavouriteBtn = true }) {
  const [favouritesList, setFavouritesList] = useAtom(favouritesAtom);
  const [showAdded, setShowAdded] = useState(false);

  useEffect(() => {
    setShowAdded(favouritesList?.includes(siteId));
  }, [favouritesList]);

  const favouritesClicked = async () => {
    if (showAdded) {
      setFavouritesList(await removeFromFavourites(siteId));
    } else {
      setFavouritesList(await addToFavourites(siteId));
    }
  };

  return (
    <Container>
      <Row>
        <Col lg={5}>
          <img
            onError={(event) => {
              event.target.onerror = null;
              event.target.src = "https://placehold.co/400x600?text=Cover+Not+Available";
            }}
            className="img-fluid w-100"
            src={site.image}
            alt="Site Image"
          />
          <br />
          <br />
        </Col>
        <Col lg={7}>
          <h3>{site.siteName}</h3>
          <p>{site.description}</p>
          <hr />
          <h5>Dates</h5>
          <ul>
            {site.dates && site.dates.map((date, index) => (
              <li key={index}>{date.year} ({date.type})</li>
            ))}
          </ul>
          <br />
          <h5>Designated</h5>
          {site.designated}
          <br /><br />
          <h5>GPS Coordinates</h5>
          {site.location?.latitude}, {site.location?.longitude}
          <br /><br />
          <h5>Location</h5>
          {site.location?.town}, {site.provinceOrTerritory?.name}
          <br /><br />
          <h5>Region</h5>
          {site.provinceOrTerritory?.region}
          <br /><br />
          {showFavouriteBtn && (
            <Button
              variant={showAdded ? 'primary' : 'outline-primary'}
              onClick={favouritesClicked}
            >
              {showAdded ? '+ Favourite (added)' : '+ Favourite'}
            </Button>
          )}
        </Col>
      </Row>
    </Container>
  );
}
