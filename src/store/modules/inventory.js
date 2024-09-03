
const state = {
  assetData: []
}

const mutations = {
  SAVEASSET(state, val) {
    state.assetData = val
  }
}

const actions = {
  saveAsset({ commit }, val) {
    commit("SAVEASSET", val)
  }
}

export default {
  namespaced: true,
  state,
  mutations,
  actions
}