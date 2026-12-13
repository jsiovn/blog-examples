// Post: 2026-06-10-refactor-es5-sang-es6-destructuring-spread-map-set — mục 6
// Property shorthand + method shorthand + computed property key ([field]).
// Run:  node es6-features/object-shorthand.js
// Expected:
//   user: { name: 'Alice', role: 'admin', greet: [Function: greet] }
//   greet: Alice (admin)
//   filter: { status: 'active' }

function createUser(name, role) {
  return {
    name, // shorthand thay name: name
    role,
    greet() {
      // method shorthand thay greet: function () {}
      return `${this.name} (${this.role})`;
    },
  };
}

const u = createUser("Alice", "admin");
console.log("user:", u);
console.log("greet:", u.greet()); // Alice (admin)

// computed property: build key động thay "tạo object rỗng rồi bracket-assign"
function buildFilter(field, value) {
  return { [field]: value };
}
console.log("filter:", buildFilter("status", "active")); // { status: 'active' }
