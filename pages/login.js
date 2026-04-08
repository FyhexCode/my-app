import { useState } from 'react';
import { useRouter } from 'next/router';
import { Form, Button, Alert } from 'react-bootstrap';
import { authenticateUser } from '@/lib/authenticate';
import { getFavourites } from '@/lib/userData';
import { useAtom } from 'jotai';
import { favouritesAtom } from '@/store';

export default function Login() {
    const [user, setUser] = useState('');
    const [password, setPassword] = useState('');
    const [warning, setWarning] = useState('');
    const [favouritesList, setFavouritesList] = useAtom(favouritesAtom);
    const router = useRouter();

    async function updateAtom() {
        setFavouritesList(await getFavourites());
    }

    async function handleSubmit(e) {
        e.preventDefault();
        try {
            await authenticateUser(user, password);
            await updateAtom();
            router.push('/');
        } catch (err) {
            setWarning(err.message);
        }
    }

    return (
        <>
            <h2>Login</h2>
            <hr />
            <h4>Enter your login information below:</h4>
            <br />
            {warning && <Alert variant="danger">{warning}</Alert>}
            <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                    <Form.Label>User:</Form.Label>
                    <Form.Control
                        type="text"
                        value={user}
                        id="userName"
                        name="userName"
                        onChange={e => setUser(e.target.value)}
                    />
                </Form.Group>
                <Form.Group className="mb-3">
                    <Form.Label>Password:</Form.Label>
                    <Form.Control
                        type="password"
                        value={password}
                        id="password"
                        name="password"
                        onChange={e => setPassword(e.target.value)}
                    />
                </Form.Group>
                <Button variant="primary" className="pull-right" type="submit">Login</Button>
            </Form>
        </>
    );
}
