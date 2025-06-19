import * as  signalR from '@microsoft/signalr';
import { API } from '../api';

export interface IWsConnectionOptions {
    url: string;
    accessTokenFactory: any;
}

const opts: IWsConnectionOptions = { url: `${import.meta.env.VITE_WEBSOCKET_URL}`, accessTokenFactory: () => API.getAccessToken() };

class WsConnection {

    private static instance: WsConnection;
    private connection: signalR.HubConnection;

    private constructor() {

        this.connection = new signalR.HubConnectionBuilder()
            .configureLogging(signalR.LogLevel.Warning)
            .withAutomaticReconnect()
            .withUrl(opts.url, {
                accessTokenFactory: opts.accessTokenFactory,
                skipNegotiation: true,
                transport: signalR.HttpTransportType.WebSockets
            })
            .build();
    }

    // Always return the same instance
    public static getInstance() {

        if (!WsConnection.instance) {
            WsConnection.instance = new WsConnection();
        }

        return WsConnection.instance;

    }

    public getConnection(): signalR.HubConnection {
        console.log("SignalR-Connection", this.connection);
        return this.connection;
    }

    public static isConnected(): boolean {
        if (!this.instance) {
            return false;
        }
        return WsConnection.getInstance().getConnection().state === signalR.HubConnectionState.Connected;
    }

    public async start(connectedCallback: () => void) {
        try {
            console.log("Base-URL", opts);
            console.log("connection trying start", this.connection.state);
            if (this.connection.state !== signalR.HubConnectionState.Connected) {
                await this.connection.start();
            }
            if (this.connection.state === signalR.HubConnectionState.Connected) {
                connectedCallback();
            }
        } catch (err) {
            console.log("connection trying start - error", this.connection.state);
            console.assert(this.connection.state === signalR.HubConnectionState.Disconnected);
            console.log('error', err);
            setTimeout(() => this.start(connectedCallback), 5000);
        }
    };

    public async stop(disconnectedCallback: () => void) {
        try {
            await this.connection.stop();
            if (this.connection.state === signalR.HubConnectionState.Disconnected) {
                disconnectedCallback();
            }
        } catch (err) {
            console.log('error', err);
        }
    };

}

export { WsConnection as wsConnection };
