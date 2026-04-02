const STORAGE = {
  projects: "proj",
  materials: "mat",
  suppliers: "sup",
  quotes: "quote"
};

// 选项卡切换
document.querySelectorAll(".tab-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".tab-content").forEach(c => c.classList.remove("show"));
    btn.classList.add("active");
    document.getElementById(btn.dataset.tab).classList.add("show");
    refreshAllSelect();
  });
});

// 本地存储工具
function get(key) {
  return JSON.parse(localStorage.getItem(key) || "[]");
}
function set(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

// 刷新下拉框
function refreshAllSelect() {
  const p = get(STORAGE.projects);
  const m = get(STORAGE.materials);
  const s = get(STORAGE.suppliers);

  document.getElementById("materialProject").innerHTML = p.map(i => `<option value="${i.id}">${i.name}</option>`).join("");
  document.getElementById("quoteProject").innerHTML = p.map(i => `<option value="${i.id}">${i.name}</option>`).join("");
  document.getElementById("quoteMaterial").innerHTML = m.map(i => `<option value="${i.id}">${i.name} ${i.spec}</option>`).join("");
  document.getElementById("quoteSupplier").innerHTML = s.map(i => `<option value="${i.id}">${i.name}</option>`).join("");
}

// -------------- 项目 --------------
function addProject() {
  const name = document.getElementById("projectName").value;
  const expo = document.getElementById("projectExpo").value;
  if (!name) return alert("请填写项目名称");
  const list = get(STORAGE.projects);
  list.push({ id: Date.now(), name, expo });
  set(STORAGE.projects, list);
  document.getElementById("projectName").value = "";
  document.getElementById("projectExpo").value = "";
  renderProject();
  refreshAllSelect();
}
function renderProject() {
  const list = get(STORAGE.projects);
  const el = document.getElementById("projectList");
  el.innerHTML = list.map(i => `<div class="item">${i.name} | ${i.expo}</div>`).join("");
}

// -------------- 材料 --------------
function addMaterial() {
  const pid = document.getElementById("materialProject").value;
  const name = document.getElementById("materialName").value;
  const spec = document.getElementById("materialSpec").value;
  if (!pid || !name) return alert("请选择项目并填写材料");
  const p = get(STORAGE.projects).find(x => x.id == pid);
  const list = get(STORAGE.materials);
  list.push({ id: Date.now(), pid, pname: p.name, name, spec });
  set(STORAGE.materials, list);
  document.getElementById("materialName").value = "";
  document.getElementById("materialSpec").value = "";
  renderMaterial();
  refreshAllSelect();
}
function renderMaterial() {
  const list = get(STORAGE.materials);
  const el = document.getElementById("materialList");
  el.innerHTML = list.map(i => `<div class="item">${i.pname} | ${i.name} ${i.spec}</div>`).join("");
}

// -------------- 供应商 --------------
function addSupplier() {
  const name = document.getElementById("supplierName").value;
  const contact = document.getElementById("supplierContact").value;
  const goods = document.getElementById("supplierGoods").value;
  if (!name) return alert("请填写供应商名称");
  const list = get(STORAGE.suppliers);
  list.push({ id: Date.now(), name, contact, goods });
  set(STORAGE.suppliers, list);
  document.getElementById("supplierName").value = "";
  document.getElementById("supplierContact").value = "";
  document.getElementById("supplierGoods").value = "";
  renderSupplier();
  refreshAllSelect();
}
function renderSupplier() {
  const list = get(STORAGE.suppliers);
  const el = document.getElementById("supplierList");
  el.innerHTML = list.map(i => `<div class="item">${i.name} | ${i.contact} | ${i.goods}</div>`).join("");
}

// -------------- 询价采购 --------------
function addQuote() {
  const pid = document.getElementById("quoteProject").value;
  const mid = document.getElementById("quoteMaterial").value;
  const sid = document.getElementById("quoteSupplier").value;
  const price = document.getElementById("quotePrice").value;
  const status = document.getElementById("quoteStatus").value;
  if (!pid || !mid || !sid) return alert("请选择完整信息");

  const p = get(STORAGE.projects).find(x => x.id == pid);
  const m = get(STORAGE.materials).find(x => x.id == mid);
  const s = get(STORAGE.suppliers).find(x => x.id == sid);

  const list = get(STORAGE.quotes);
  list.push({
    id: Date.now(), pname: p.name, mname: m.name, mspec: m.spec,
    sname: s.name, price, status
  });
  set(STORAGE.quotes, list);
  renderQuote();
}
function renderQuote() {
  const list = get(STORAGE.quotes);
  const el = document.getElementById("quoteList");
  el.innerHTML = list.map(i => `
    <div class="item">
      ${i.pname} | ${i.mname} ${i.mspec}<br>
      供应商：${i.sname} | 报价：${i.price}元
      <span class="status">${i.status}</span>
    </div>
  `).join("");
}
function nextStatus() {
  const list = get(STORAGE.quotes);
  if (!list.length) return alert("暂无记录");
  const last = list[list.length - 1];
  const arr = ["待询价", "已报价", "已采购", "已收货", "已搭建完成"];
  const idx = arr.indexOf(last.status);
  last.status = arr[(idx + 1) % arr.length];
  set(STORAGE.quotes, list);
  renderQuote();
}

// 初始化
window.onload = function () {
  renderProject();
  renderMaterial();
  renderSupplier();
  renderQuote();
  refreshAllSelect();
};