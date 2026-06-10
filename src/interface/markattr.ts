export interface addmarkattr{
    categoryId:number,
    attrName:string,
    attrValueList:string[]
}
export interface removeattr{
    categoryId:number,
    index:number
}
export interface editattr{
    categoryId:number,
    index:number
    attrName:string,
    attrValueList:string[]
}