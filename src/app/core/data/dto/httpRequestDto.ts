export class HttpRequestDto {
    url: string
    parameters: Record<string, any> | null
    body: Record<string, any> | null

    constructor(
        url: string,
        parameters: Record<string, any> | null,
        body: Record<string, any> | null,
    ) {
        this.url = url;
        this.parameters = parameters
        this.body = body;
    }
}

// export class HttpResponseDto {
//     body: Record<string, any> | null
//     status: number

//     constructor(
//         body: Record<string, any> | null,
//         status: number
//     ) {
//         this.body = body
//         this.status = status
//     }
// }
export class HttpResponseDto<T> {
    body: T | null
    status: number

    constructor(
        body: T | null,
        status: number
    ) {
        this.body = body
        this.status = status
    }
}