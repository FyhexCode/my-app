import useSWR from 'swr';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { Pagination, Table } from 'react-bootstrap';
import PageHeader from '@/components/PageHeader';

export default function Sites() {
  const [page, setPage] = useState(1);
  const [pageData, setPageData] = useState([]);
  const router = useRouter();

  const queryString = new URLSearchParams(router.query).toString();

  const { data, error } = useSWR(
    `${process.env.NEXT_PUBLIC_API_URL}/sites?page=${page}&perPage=10&${queryString}`
  );

  useEffect(() => {
    if (data) {
      setPageData(data);
    }
  }, [data]);

  const previous = () => {
    if (page > 1) {
      setPage(page - 1);
    }
  };

  const next = () => {
    setPage(page + 1);
  };

  const subtextParts = Object.keys(router.query).map(
    (key) => `${key}: ${router.query[key]}`
  );
  const subtext = subtextParts.length > 0 ? subtextParts.join(', ') : null;

  return (
    <>
      <PageHeader text="Search Results" subtext={subtext} />
      <Table striped hover>
        <thead>
          <tr>
            <th>Site Name</th>
            <th>Location</th>
          </tr>
        </thead>
        <tbody>
          {pageData.map((site) => (
            <tr key={site._id} onClick={() => router.push(`/sites/${site._id}`)}>
              <td>{site.siteName}</td>
              <td>{site.location?.town}, {site.provinceOrTerritory?.code}</td>
            </tr>
          ))}
        </tbody>
      </Table>
      <Pagination>
        <Pagination.Prev onClick={previous} />
        <Pagination.Item>{page}</Pagination.Item>
        <Pagination.Next onClick={next} />
      </Pagination>
    </>
  );
}
