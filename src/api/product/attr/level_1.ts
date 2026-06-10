import real_request from "../../../utils/real_request";
enum API{
    LEVEL_1_URL='/admin/product/category/list/tree'
}
const reqlevel_1:any=()=>{return real_request.get(API.LEVEL_1_URL)}
export default reqlevel_1