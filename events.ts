import type { Server as SocketIOServer } from "socket.io";
type GlobalWithIO = typeof globalThis & { io?: SocketIOServer };
export function publish(event:string,payload:unknown,room?:string){
 const io=(globalThis as GlobalWithIO).io;
 if(!io)return;
 if(room)io.to(room).emit(event,payload); else io.emit(event,payload);
}
