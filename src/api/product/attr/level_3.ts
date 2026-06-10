import real_request from "../../../utils/real_request";
enum API{
    LEVEL_3_URL='/admin/product/attr/list/'
}
const reqlevel_3:any=(categoryId:number)=>{return real_request.get(API.LEVEL_3_URL+`${categoryId}`)}
export default reqlevel_3