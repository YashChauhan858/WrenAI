import { Server } from 'socket.io';

const SocketHandler = (_req: any, res: any) => {
  if (res.socket.server.io) {
    console.log('Socket is already running');
  } else {
    console.log('Socket is initializing');
    const io = new Server(res.socket.server);
    res.socket.server.io = io;
    global.__socketIO = io;

    io.on('connection', (socket) => {
      socket.on('subscribe_ask_task', ({ queryId }: { queryId: string }) => {
        socket.join(queryId);
      });
      socket.on('unsubscribe_ask_task', ({ queryId }: { queryId: string }) => {
        socket.leave(queryId);
      });
    });
  }
  res.end();
};

export default SocketHandler;
