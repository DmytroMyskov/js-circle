/* ------------------ Завдання 1: Коло ------------------ */
class Circle {
  constructor(radius) { this._radius = radius; }
  get radius() { return this._radius; }
  set radius(r) { r > 0 ? this._radius = r : alert("Радіус має бути більше 0!"); }
  get diameter() { return this._radius * 2; }
  getArea() { return Math.PI * this._radius ** 2; }
  getCircumference() { return 2 * Math.PI * this._radius; }
}

function demoCircle() {
  let c = new Circle(10);
  let out = `
    Радіус: ${c.radius}<br>
    Діаметр: ${c.diameter}<br>
    Площа: ${c.getArea().toFixed(2)}<br>
    Довжина кола: ${c.getCircumference().toFixed(2)}
  `;
  document.getElementById("circle-output").innerHTML = out;
}


/* ------------------ Завдання 2: Маркери ------------------ */
class Marker {
  constructor(color, ink = 100) { this.color = color; this.ink = ink; }
  print(text, containerId = "marker-output") {
    let output = "";
    for (let ch of text) {
      if (this.ink <= 0) break;
      if (ch !== " ") this.ink -= 0.5;
      output += ch;
    }
    document.getElementById(containerId).innerHTML += `<p style="color:${this.color}">${output}</p>`;
  }
}

class RefillableMarker extends Marker {
  refill() { this.ink = 100; }
}

function demoMarker() {
  document.getElementById("marker-output").innerHTML = "";
  let m = new Marker("blue", 10);
  m.print("Привіт, це текст з маркера!");
  let r = new RefillableMarker("green", 5);
  r.print("Мало чорнил, але...");
  r.refill();
  r.print("Тепер можна писати знову!");
}


/* ------------------ Завдання 3: Працівники ------------------ */
class Employee {
  constructor(name, position, salary) {
    this.name = name;
    this.position = position;
    this.salary = salary;
  }
}

class EmpTable {
  constructor(employees) { this.employees = employees; }
  getHtml() {
    let html = "<table><tr><th>Ім'я</th><th>Посада</th><th>Зарплата</th></tr>";
    for (let e of this.employees) {
      html += `<tr><td>${e.name}</td><td>${e.position}</td><td>${e.salary}</td></tr>`;
    }
    html += "</table>";
    return html;
  }
}

function demoTable() {
  let workers = [
    new Employee("Петро", "Касир", 12000),
    new Employee("Олена", "Менеджер", 20000),
    new Employee("Ігор", "Охоронець", 10000),
    new Employee("Марія", "Бухгалтер", 25000)
  ];
  let empTable = new EmpTable(workers);
  document.getElementById("table-container").innerHTML = empTable.getHtml();
}