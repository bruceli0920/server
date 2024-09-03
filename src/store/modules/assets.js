const state = {
  assertsList: [],
  assetStatusList: [
    { value: 0, label: "闲置" },
    { value: 1, label: "在用" },
    { value: 2, label: "借用中" },
    { value: 3, label: "报废" },
    { value: 4, label: "维修中" },
  ],
}

const mutations = {
  CHECKEDASSET(state, val) {
    state.assertsList = val
  }
}

const actions = {
  checkedAsset({ commit }, val) {
    commit("CHECKEDASSET", val)
  }
}

export default {
  namespaced: true,
  state,
  mutations,
  actions
}