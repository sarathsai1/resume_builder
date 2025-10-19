import { useEffect } from "react";
import { useResume } from "../context/ResumeContext";

export function useResumeWebSocket(userId) {
  const { dispatch } = useResume();

  useEffect(() => {
    if (!userId) return;

    const ws = new WebSocket(`ws://localhost:8080?userId=${userId}`);

    ws.onmessage = event => {
      const message = JSON.parse(event.data);
      if (message.type === "resumeUpdate") {
        dispatch({ type: "SET_RESUME", payload: message.data });
      }
    };

    ws.onerror = e => {
      console.error("WebSocket error", e);
    };

    return () => ws.close();
  }, [userId, dispatch]);
}
