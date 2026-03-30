console.log("hiii");

const bname = document.getElementById("bname");
const category = document.getElementById("category");
const scategory = document.getElementById("scategory");
const status = document.getElementById("status");

const b_name = ["Brand1", "Brand2", "Brand3"];
const c_name = ["Category1", "Category2", "Category3"];
const sc_name = ["Sub-Category1", "Sub-Category2", "Sub-Category3"];
const s_name = ["Active", "InActive"];

b_name.forEach((b) => {
  const option = document.createElement("option");
  option.innerHTML = b;
  bname.appendChild(option);
});

c_name.forEach((c) => {
  const option = document.createElement("option");
  option.innerHTML = c;
  category.appendChild(option);
});

sc_name.forEach((sc) => {
  const option = document.createElement("option");
  option.innerHTML = sc;
  scategory.appendChild(option);
});

s_name.forEach((s) => {
  const option = document.createElement("option");
  option.innerHTML = s;
  status.appendChild(option);
});

function dynamicvalues1() {
  const size = document.getElementById("size");
  const sizes = ["XS", "S", "M", "L", "XL"];
  sizes.forEach((sz) => {
    const option = document.createElement("option");
    option.innerHTML = sz;
    size.appendChild(option);
  });
}

function dynamicvalues2() {
  const color = document.getElementById("color");
  const colors = ["red", "yellow", "green", "white", "black"];
  colors.forEach((cs) => {
    const option = document.createElement("option");
    option.innerHTML = cs;
    color.appendChild(option);
  });
}

function addrow() {
  const table = document
    .getElementById("container")
    .getElementsByTagName("tbody")[0];
  const newrow = table.insertRow(-1);
  newrow.innerHTML = `<td><input type="text" id="sku" name="sku" /></td>
              <td><select id="size" name="size"></select></td>
              <td><select id="color" name="color"></select></td>
              <td><input type="number" id="price" name="price" /></td>
              <td><input type="number" id="discount" name="discount" /></td>
              <td><input type="number" name="stock" /></td>
              <td><button type="button" onclick="removerow(this)">Remove</button></td>`;
}
