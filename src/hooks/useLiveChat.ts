import { useState, useEffect } from "react";
import api from "../api/axios";
import { ChatMessage } from "./types";

export function useLiveChat() {
    const [error, setError] = useState("");
    const [messages, setMessages] = useState<ChatMessage[]>([]);

    useEffect(() => {
        const es = new EventSource("http://localhost:8080/api/v1/chat/messages");

        es.onmessage = (event) => {
            try {
                const msg: ChatMessage = JSON.parse(event.data);
                setMessages(prev => [...prev, msg]);
            } catch (e) {
                console.error("Failed to parse SSE message", e);
            }
        };

        es.onerror = (err) => {
            console.error("SSE error", err);
            setError("Connection lost");
            es.close();
        };

        return () => {
            es.close();
        };
    }, []);

    return { messages, error };
}