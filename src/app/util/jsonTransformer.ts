

export function TransformJson(data:any){
    const transformedData = JSON.parse(JSON.stringify(data));
    return transformedData?.data;
}