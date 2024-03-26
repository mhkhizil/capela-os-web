import { HttpRequestDto, HttpResponseDto } from "../core/data/dto/httpRequestDto";


export class HttpClient {
    get(httpDto: HttpRequestDto): HttpResponseDto {
        return new HttpResponseDto(null, 500);
    }

    post(httpDto: HttpRequestDto) {
        return new HttpResponseDto(null, 500);
    }

    put(httpDto: HttpRequestDto) {
        return new HttpResponseDto(null, 500);
    }
}