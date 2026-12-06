import { Injectable , Logger} from '@nestjs/common';
import { ApiDto } from './dto/api.dto.js';

@Injectable()
export class ApiService {
    private methods: string;
    private url: string = '';
    private param: { [key: string]: string } = {};
    private headers: { [key: string]: string } = {};
    private auth: { [key: string]: string } = {};
    private body: { [key: string]: string } = {};
    private readonly logger= new Logger(ApiService.name);
    parseMethods(dto:ApiDto):void{
        this.logger.log(`Parsing API request with method: ${dto.method} and URL: ${dto.url}`);
        this.setMethods(dto.method);
        this.setUrl(dto.url);
        if(dto.param){
            this.setParam(dto.param);
        }
        if(dto.headers){
            this.setHeaders(dto.headers);
        }
        if(dto.auth){
            this.setAuth(dto.auth);
        }
        if(dto.body){
            this.setBody(dto.body);
        }
    }
    setMethods(method: string): void {
        this.methods = method.toUpperCase();
    }

    setUrl(url: string): void {
        this.url = url;
    }

    setParam(param: { [key: string]: string }): void {
        this.param = param;
    }

    setHeaders(headers: { [key: string]: string }): void {
        this.headers = headers;
    }
    setAuth(auth: { [key: string]: string }): void {
        this.auth = auth;
    }
    setBody(body: { [key: string]: string }): void {
        this.body = body;
    }
    requestApi():void{
        if(this.methods==='GET'){
            // Do something for GET requests
            this.logger.log(`GET request received for method: ${this.methods}`);
            this.logger.log(`URL: ${this.url}`);
        }
        else if(this.methods==='POST'){
            // Do something for POST requests
            this.logger.log(`POST request received for method: ${this.methods}`);
        }
        else if(this.methods==='PUT'){
            // Do something for PUT requests
            this.logger.log(`PUT request received for method: ${this.methods}`);
        }
        else if(this.methods==='PATCH'){
            // Do something for PATCH requests
            this.logger.log(`PATCH request received for method: ${this.methods}`);
        }
        else if(this.methods==='DELETE'){
            // Do something for DELETE requests
            this.logger.log(`DELETE request received for method: ${this.methods}`);
        }
        else{
            this.logger.log(`Unknown request method: ${this.methods}`);
        }

    }
}
