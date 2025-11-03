import { io } from "socket.io-client";
import { CompanyComponent } from "./company/company.component";

export class WebSocket {
    private socket: any;
    private list;

    constructor(private compCom: CompanyComponent){
        this.list = compCom.showCase
    }

    connect(){
        this.socket = io('http://localhost:3000') // Not confirmed yet!
    }

    onDelete(){
        this.socket.on('deleteItem', (data: any) => {
            this.remove(data);
        })
    }

    remove(itemId: number){
       return this.list = this.list.filter((strain) => strain.id !== itemId);
    }

    getList(){
        return this.list;
    }
}