export default {
  namespaced: true,
  state: () => ({
    auth: false,
    username: null,
    loading: false,
    error: null,
  }),
  mutations: {
    SET_AUTHENTICATED(state, auth) {
      state.auth = auth;
    },
    SET_USERNAME(state, username) {
      state.username = username;
    },
    SET_LOADING(state, loading) {
      state.loading = loading;
    },
    SET_ERROR(state, error) {
      state.error = error;
    },
  },
  actions: {
    async login({ commit }, { username, password }) {
      try {
        commit('SET_LOADING', true);
        commit('SET_ERROR', null);
        // VALIDAR CAMPOS OBLIGATORIOS
        if (!username || !password) {
          throw new Error('Usuario y contraseña son obligatorios');
        }
        // VALIDAR CREDENCIALES
        if (username === 'admin' && password === 'admin') {
          commit('SET_AUTHENTICATED', true);
          commit('SET_USERNAME', username);
        } else {
          throw new Error('Credenciales inválidas');
        }
      } catch (error) {
        console.error('Error al iniciar sesión:', error);
        commit('SET_ERROR', error);
      } finally {
        commit('SET_LOADING', false);
      }
    },
    async logout({ commit }) {
      commit('SET_AUTHENTICATED', false);
      commit('SET_USERNAME', null);
    },
  },
  getters: {
    isAuthenticated: (state) => state.auth,
  },
};
