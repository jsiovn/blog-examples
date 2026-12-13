// Post: 2026-07-17-class-typescript-private-abstract-implements — mục 5 (implements nhiều interface)
// Run: bun typescript-classes/implements-interface.ts
// Expected: {"entries":["user login","user logout"]}

interface Logger {
  log(msg: string): void;
}

interface Serializable {
  toJSON(): object;
}

class AuditLog implements Logger, Serializable {
  private entries: string[] = [];

  log(msg: string) {
    this.entries.push(msg);
  }

  toJSON() {
    return { entries: this.entries };
  }
}

const audit = new AuditLog();
audit.log("user login");
audit.log("user logout");
console.log(JSON.stringify(audit));

export {};
