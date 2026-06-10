import real_request from "../../../utils/real_request";
import { type removeattr } from "../../../interface/markattr";
enum API{
    REMOVEATTR_UPL='/admin/product/attr/remove'
}
const reqremoveattr=(data:removeattr)=>{return real_request.post(API.REMOVEATTR_UPL,data)}
export default reqremoveattr