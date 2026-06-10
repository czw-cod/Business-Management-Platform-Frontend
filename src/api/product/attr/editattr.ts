import real_request from "../../../utils/real_request";
import { type editattr } from "../../../interface/markattr";
enum API{
    EDITATTR_URL='/admin/product/attr/update'
}
const reqeditattr=(data:editattr)=>{return real_request.post(API.EDITATTR_URL,data)}
export default reqeditattr