import { useState } from 'react';
import { Button, Card, Container } from 'react-bootstrap';
import { useChatMessage } from '../hooks/useChatMessage';
import LiveChat from './LiveChat';
import Form from 'react-bootstrap/Form';

export default function ChatWrapper() {
    const [message, setMessage] = useState("");
    const [from, setFrom] = useState("");
    const { error, sendChatMessage } = useChatMessage();


    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        await sendChatMessage(message, from);
    }

    return (
        <Container fluid>
            <Card style={{ width: '100%' }}>
                <Card.Header>
                    <Card.Title>Example Chat Room</Card.Title>
                </Card.Header>
                <Card.Body>
                    <LiveChat></LiveChat>
                </Card.Body>
                <Card.Footer>
                    <Form onSubmit={handleSubmit}>
                        <Form.Group className="mb-3" controlId="formGroupEmail">
                            <Form.Label>Write a message...</Form.Label>
                            <Form.Control type="text" placeholder="Enter message" onChange={(e) => setMessage(e.target.value)} />
                        </Form.Group>
                        <Form.Group className="mb-3" controlId="formGroupEmail">
                            <Form.Label>From</Form.Label>
                            <Form.Select aria-label="Default select example" onChange={(e) => setFrom(e.target.value)}>
                                <option>Sender</option>
                                <option value="Marcelo Gallardo">Marcelo Gallardo</option>
                                <option value="Franco Armani">Franco Armani</option>
                                <option value="Borjita">Borjita</option>
                            </Form.Select>
                        </Form.Group>
                        <Button variant="primary" type='submit'>Click me</Button>
                    </Form>
                </Card.Footer>
            </Card>
        </Container>
    );
}