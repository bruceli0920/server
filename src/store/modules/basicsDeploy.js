const state = {
  dictionaries: {}
}

const mutations = {
  TRANSMITID(state, val) {
    state.dictionaries = val
  }
}

const actions = {
  transmitId({ commit }, val) {
    commit("TRANSMITID", val)
  }
}

export default {
  namespaced: true,
  state,
  mutations,
  actions
}