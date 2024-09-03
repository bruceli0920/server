const state = {
  repairStatus: false
}

const mutations = {
  SUREREPAIR(state, val) {
    state.repairStatus = val
  }
}

const actions = {
  sureRepair({ commit }, val) {
    commit("SUREREPAIR", val)
  }
}

export default {
  namespaced: true,
  state,
  mutations,
  actions
}