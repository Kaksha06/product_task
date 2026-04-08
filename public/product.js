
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

const sizes = ["XS", "S", "M", "L", "XL"];
const colors = ["red", "yellow", "green", "white", "black"];

// Select first row dropdowns
const firstSize = document.querySelector(".size");
const firstColor = document.querySelector(".color");

// Fill size
sizes.forEach((sz) => {
  const option = document.createElement("option");
  option.innerHTML = sz;
  firstSize.appendChild(option);
});

// Fill color
colors.forEach((cs) => {
  const option = document.createElement("option");
  option.innerHTML = cs;
  firstColor.appendChild(option);
});

function addrow() {
  const table = document
    .getElementById("container")
    .getElementsByTagName("tbody")[0];
  const newrow = table.insertRow(-1);
  newrow.innerHTML = `<td><input type="text" id="sku" name="sku" /></td>
              <td><select class="size" name="size"></select></td>
              <td><select class="color" name="color"></select></td>
              <td><input type="number" id="price" name="price" /></td>
              <td><input type="number" id="discount" name="discount" /></td>
              <td><input type="number" name="stock" /></td>
              <td><button type="button" onclick="removerow(this)">Remove</button></td>`;


  const sizeSelect = newrow.querySelector(".size");
  const colorSelect = newrow.querySelector(".color");

  // Add options dynamically
  const sizes = ["XS", "S", "M", "L", "XL"];
  sizes.forEach((sz) => {
    const option = document.createElement("option");
    option.textContent = sz;
    sizeSelect.appendChild(option);
  });

  const colors = ["red", "yellow", "green", "white", "black"];
  colors.forEach((cs) => {
    const option = document.createElement("option");
    option.textContent = cs;
    colorSelect.appendChild(option);
  });
}

// function removerow(btn){
//   console.log(btn);
  
//   const row = btn.closest("tr");
  
//   const tbody = btn.closest("tbody");

//   if(tbody.rows.length===1){
//     alert("one row needed");
//     return;
//   }
//   row.remove();
// }
function removerow(btn){
  const row = btn.closest("tr");
  const tbody = btn.closest("tbody");

  if (tbody.rows.length === 1) {
    alert("one row needed");
    return;
  }

  row.remove();
}