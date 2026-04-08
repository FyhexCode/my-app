/**********************************************************************************
*  WEB422 – Assignment 3
*
*  I declare that this assignment is my own work in accordance with Seneca's
*  Academic Integrity Policy:
*
*  https://www.senecapolytechnic.ca/about/policies/academic-integrity-policy.html
*
*  Name: Liyyu Satuhati    Student ID: 103621249    Date: 2026-04-07
*
*  Vercel App (Deployed) Link: _____________________________________________________
*
**********************************************************************************/

import { useRouter } from 'next/router';
import { useForm } from 'react-hook-form';
import { Form, Button, Row, Col } from 'react-bootstrap';
import PageHeader from '@/components/PageHeader';

export default function Home() {
  const router = useRouter();
  const { register, handleSubmit, formState: { errors } } = useForm();

  const submitForm = (data) => {
    router.push({
      pathname: '/sites',
      query: Object.fromEntries(Object.entries(data).filter(([key, value]) => value !== ''))
    });
  };

  return (
    <>
      <PageHeader text="National Historic Sites" subtext="Search for a site by entering criteria below" />
      <Form onSubmit={handleSubmit(submitForm)}>
        <Row className="mb-3">
          <Col md={6}>
            <Form.Group controlId="name">
              <Form.Label>Site Name (required)</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter site name"
                className={errors.name ? 'is-invalid' : ''}
                {...register('name', { required: 'Name is required' })}
              />
              {errors.name && <Form.Text className="text-danger">{errors.name.message}</Form.Text>}
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group controlId="description">
              <Form.Label>Description</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter description keyword"
                {...register('description')}
              />
            </Form.Group>
          </Col>
        </Row>
        <Row className="mb-3">
          <Col md={4}>
            <Form.Group controlId="year">
              <Form.Label>Year</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter year"
                {...register('year')}
              />
            </Form.Group>
          </Col>
          <Col md={4}>
            <Form.Group controlId="town">
              <Form.Label>Town</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter town"
                {...register('town')}
              />
            </Form.Group>
          </Col>
          <Col md={4}>
            <Form.Group controlId="provinceOrTerritoryCode">
              <Form.Label>Province or Territory Code</Form.Label>
              <Form.Control
                type="text"
                placeholder="e.g. ON, BC, QC"
                {...register('provinceOrTerritoryCode')}
              />
            </Form.Group>
          </Col>
        </Row>
        <Button variant="primary" type="submit">Search</Button>
      </Form>
    </>
  );
}
