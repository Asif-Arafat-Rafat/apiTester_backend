
import {
    IsUrl,
    IsEnum,
    IsOptional,
    IsObject,
    IsString,
} from 'class-validator';

export enum HttpMethod {
    GET = 'GET',
    POST = 'POST',
    PUT = 'PUT',
    PATCH = 'PATCH',
    DELETE = 'DELETE',
    HEAD = 'HEAD',
    OPTIONS = 'OPTIONS',
    TRACE = 'TRACE',
    CONNECT = 'CONNECT',
}

export class ApiDto {
    @IsUrl()
    url: string;

    @IsEnum(HttpMethod)
    method: HttpMethod;

    @IsOptional()
    @IsObject()
    param?: Record<string, string> | null;

    @IsOptional()
    @IsObject()
    headers?: Record<string, string> | null;

    @IsOptional()
    @IsObject()
    auth?: Record<string, string> | null;

    @IsOptional()
    @IsObject()
    body?: Record<string, string> | null;
}
