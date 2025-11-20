import { useState } from "react";
import api from "../api/axios";
import { ChatMessage } from "./types";

export function useChatMessage() {
    const [chatMessage, setChatMessage] = useState<ChatMessage | null>(null);
    const [error, setError] = useState<string | null>(null);
    const ENDPOINT_PATH: string = "/chat/send";

    const sendChatMessage = async (messageSent: string, sender: string): Promise<void> => {
        setError(null);
        try {
            const data: ChatMessage = { message: messageSent, from: sender };
            await api.post<ChatMessage>(ENDPOINT_PATH, data);
        } catch (err: any) {
            setError(err)
            console.error(err);
        }
        finally {
            setError(null); setChatMessage(null);
        }
    }

    return { error, sendChatMessage };
} 