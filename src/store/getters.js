const getters = {
  sidebar: state => state.app.sidebar,
  device: state => state.app.device,
  token: state => state.user.token,
  avatar: state => state.user.avatar,
  roles: state => state.user.roles,
  menus: state => state.user.menus,
  menuList: state => state.permission.menuList,
  roleMenuList: state => state.permission.roleMenuList,
  status: state => state.user.status,
  userId: state => state.user.userId,
  userName: state => state.user.userName,
  nickName: state => state.user.nickName,
  userOrgName: state => state.user.userOrgName,
  userOrgId: state => state.user.userOrgId,
  nowRoleId: state => state.user.nowRoleId,
  roleGrade:state => state.user.roleGrade,
  phone: state => state.user.phone,
  account: state => state.user.account,
  permission_routes: state => state.permission.routes,
  permissionButtons: state => state.permission.permissionButtons,
  routes: state => state.permission.routes,
  currentMenuList: state => state.permission.currentMenuList,
  currentMenus: state => state.permission.currentMenus,
  isRefresh: state => state.permission.isRefresh,


}
export default getters
