import real_request from "../../../utils/real_request";
enum API{
      TRADEMARK_URL='/admin/product/baseTrademark/'
}
const reqTrademark=(page:number,limit:number)=>{return real_request.get(API.TRADEMARK_URL+`${page}/${limit}`)}
export default reqTrademark