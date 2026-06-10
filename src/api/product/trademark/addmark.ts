import real_request from "../../../utils/real_request"
import type {addmark} from "../../../interface/trademark"
enum API{
   TRADEMARK_ADD_URL='/admin/product/baseTrademark/save'
}
const reqaddmark:any=(data:addmark)=>{return real_request.post(API.TRADEMARK_ADD_URL,data)}
export default reqaddmark