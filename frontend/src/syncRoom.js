import axios from "axios";

// Socket.IO broadcasts are instance-local. Reconcile visible rooms with Neon
// after reconnects and while another instance is serving the sender.
export function syncRoom(socket, path, token, setMessages) {
  const controller = new AbortController();
  let busy = false;
  async function refresh() {
    if (busy || document.hidden) return;
    busy = true;
    try {
      const { data } = await axios.get(path, {
        headers: { Authorization: `Bearer ${token}` },
        signal: controller.signal,
      });
      if (Array.isArray(data)) {
        setMessages(old => JSON.stringify(old) === JSON.stringify(data) ? old : data);
      }
    } catch {
      // Keep the last successful history during network interruptions.
    } finally {
      busy = false;
    }
  }
  const timer = setInterval(refresh, 5000);
  socket.on("connect", refresh);
  document.addEventListener("visibilitychange", refresh);
  return () => {
    clearInterval(timer);
    controller.abort();
    socket.off("connect", refresh);
    document.removeEventListener("visibilitychange", refresh);
  };
}
