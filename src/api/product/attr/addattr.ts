import real_request from "../../../utils/real_request";
import type { addmarkattr } from "../../../interface/markattr";
enum API{
    ADDATTR_URL='/admin/product/attr/save'
}
const reqaddattr=(data:addmarkattr)=>{return real_request.post(API.ADDATTR_URL,data)}
export default reqaddattr