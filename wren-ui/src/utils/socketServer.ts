import { Server } from 'socket.io';

export const getIO = (): Server | null => global.__socketIO ?? null;

export {};
