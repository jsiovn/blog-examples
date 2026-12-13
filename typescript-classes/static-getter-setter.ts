// Post: 2026-07-17-class-typescript-private-abstract-implements — mục 6.1 (static block + getter/setter)
// Run: bun typescript-classes/static-getter-setter.ts
// Expected: Config module loaded — version 1.0.0   rồi   timeout = 5000

class Config {
  static readonly version = "1.0.0";
  private _timeout = 3000;

  static {
    // chạy một lần khi class được nạp
    console.log(`Config module loaded — version ${Config.version}`);
  }

  get timeout(): number {
    return this._timeout;
  }

  set timeout(ms: number) {
    if (ms < 0) throw new Error("timeout không được âm");
    this._timeout = ms;
  }
}

const c = new Config();
c.timeout = 5000; // đi qua setter, được validate
console.log("timeout =", c.timeout); // đi qua getter

export {};
