import BaseService from "../../services/baseService";

class UserService extends BaseService {

  constructor() {
    super("/users");
  }
}

export default new UserService();