import { useEffect, useRef } from "react";
import { io } from "socket.io-client";

export const useWorkflowSocket = ({
  token,
  workflowId,
  onUpdate,
}) => {
  const callbackRef = useRef(onUpdate);

  useEffect(() => {
    callbackRef.current = onUpdate;
  }, [onUpdate]);

  useEffect(() => {
    const apiUrl = import.meta.env.VITE_API_URL || "";
    const socketUrl =
      import.meta.env.VITE_SOCKET_URL ||
      apiUrl.replace(/\/api\/v\d+\/?$/, "");

    if (!token || !workflowId || !socketUrl) {
      return;
    }

    const socket = io(
      socketUrl,
      {
        auth: {
          token,
        },

        transports: ["websocket", "polling"],

        reconnection: true,
        reconnectionAttempts: 10,
        reconnectionDelay: 1000,
      }
    );

    socket.on("connect", () => {
      console.log("Workflow socket connected");

      // The REST API is the source of truth.
      // Refresh state after connecting or reconnecting.
      callbackRef.current?.({
        type: "reconnected",
        workflowId,
      });
    });

    socket.on("workflow:update", (payload) => {
      if (payload.workflowId !== String(workflowId)) {
        return;
      }

      callbackRef.current?.({
        type: "workflow_update",
        data: payload,
      });
    });

    socket.on("connect_error", (error) => {
      console.error(
        "Workflow socket connection failed:",
        error.message
      );
    });

    return () => {
      socket.disconnect();
    };
  }, [token, workflowId]);
};