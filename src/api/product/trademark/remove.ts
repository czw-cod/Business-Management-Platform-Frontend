import real_request from "../../../utils/real_request";
enum API{
   TRADEMARK_REMOVE_URL='/admin/product/baseTrademark/remove'
}
const reqremovemark=(id:number)=>{return real_request.post(API.TRADEMARK_REMOVE_URL,{id})}
export default reqremovemark