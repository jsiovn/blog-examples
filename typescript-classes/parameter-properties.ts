// Post: 2026-07-17-class-typescript-private-abstract-implements — mục 3 (parameter properties + DI)
// Run: bun typescript-classes/parameter-properties.ts
// Expected: { id: 'u1', name: 'An' }

type User = { id: string; name: string };

class InMemoryUserRepo {
  private users = new Map<string, User>();
  save(user: User) {
    this.users.set(user.id, user);
  }
  findById(id: string): User | undefined {
    return this.users.get(id);
  }
}

class UserService {
  // parameter property: khai báo + gán field repo chỉ trong một dòng
  constructor(private readonly repo: InMemoryUserRepo) {}

  register(id: string, name: string): User | undefined {
    this.repo.save({ id, name });
    return this.repo.findById(id);
  }
}

const service = new UserService(new InMemoryUserRepo());
console.log(service.register("u1", "An"));

export {};
