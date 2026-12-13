// Post: 2026-07-17-class-typescript-private-abstract-implements — mục 3 (parameter properties + DI)
// Node port (types stripped) to confirm console.log(object) quoting — post claims: { id: 'u1', name: 'An' }
// Run: node typescript-classes/parameter-properties.node.js
// Expected: { id: 'u1', name: 'An' }

class InMemoryUserRepo {
  users = new Map();
  save(user) {
    this.users.set(user.id, user);
  }
  findById(id) {
    return this.users.get(id);
  }
}

class UserService {
  constructor(repo) {
    this.repo = repo;
  }

  register(id, name) {
    this.repo.save({ id, name });
    return this.repo.findById(id);
  }
}

const service = new UserService(new InMemoryUserRepo());
console.log(service.register("u1", "An"));
