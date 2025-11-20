import { Button, Card, Container } from 'react-bootstrap';
import { useLiveChat } from '../hooks/useLiveChat';
import { useEffect } from "react";

export default function LiveChat() {
    const { messages, error } = useLiveChat();

    // SIDE EFFECT: log messages when they change
    useEffect(() => {
        messages.forEach(m => {
            console.log(m.from + ": " + m.message);
        });
    }, [messages]);

    return (
        <>
            {messages.map((m, index) => (
                <Card
                    bg="white"
                    key={index}
                    text="dark"
                    style={{ width: '18rem' }}
                    className="mb-2"
                >
                    <Card.Header>{m.from}</Card.Header>

                    <Card.Body>
                        <Card.Title>Message</Card.Title>
                        <Card.Text>
                            {m.message}
                        </Card.Text>
                    </Card.Body>
                </Card>
            ))}
        </>
    );
}