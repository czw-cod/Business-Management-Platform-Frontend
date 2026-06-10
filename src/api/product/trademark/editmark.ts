import real_request from "../../../utils/real_request";
import type{ edit } from "../../../interface/trademark";
enum API{
     TRADEMARK_EDIT_URL='/admin/product/baseTrademark/update'
}
const reqeditmark:any=(data:edit)=>{return real_request.post(API.TRADEMARK_EDIT_URL,data)}
export default reqeditmark