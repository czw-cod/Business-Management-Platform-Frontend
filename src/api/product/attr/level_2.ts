import real_request from "../../../utils/real_request";
enum API{
     LEVEL_2_URL='/admin/product/category/list/'
}
const reqlevel_2:any=(parentId:number)=>{return real_request.get(API.LEVEL_2_URL+`${parentId}`)}
export default reqlevel_2