import { Controller, Get, Body, Logger, Param, Post } from '@nestjs/common';
import { ApiService } from './api.service.js';
import { ApiDto, HttpMethod } from './dto/api.dto.js';
@Controller('api')
export class ApiController {
    private readonly logger = new Logger(ApiController.name);
    private readonly apiService = new ApiService();
    private methods='';
    @Get('/execute') 
    checkGetApi(): string {
        return 'GET is working!' ;
    }
    // async checkApi(): Promise<string> {
    //     const dto:ApiDto={ 
    //         method: HttpMethod.GET, 
    //         url: 'https://jsonplaceholder.typicode.com/posts/1',
    //     };
    //     this.apiService.parseMethods(dto);
    //     this.apiService.requestApi();
    //     return 'API GET is working1!' ;
    // }
    @Post('/execute')
    getData(@Body() dto:string ): string {
        this.logger.log(`Received request: ${JSON.stringify(dto)}`);
        return 'Post is working!\n Body:' + JSON.stringify(dto);
    }
}
