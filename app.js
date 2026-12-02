// ---------- Menu data (edit names, prices and items here) ----------
const CATS = ["Breakfast","Lunch","Snacks","Biscuits","Drinks","Xerox & Stationery"];
const MENU = [
  {id:1,cat:"Breakfast",name:"Idli (2 pcs)",price:30,ic:"🍚",k:"idli"},
  {id:2,cat:"Breakfast",name:"Masala Dosa",price:50,ic:"🥞",k:"dosa"},
  {id:3,cat:"Breakfast",name:"Poori Bhaji",price:45,ic:"🫓",k:"poori"},
  {id:4,cat:"Breakfast",name:"Upma",price:30,ic:"🥣",k:"upma"},
  {id:5,cat:"Lunch",name:"Veg Meals",price:70,ic:"🍛",k:"meal"},
  {id:6,cat:"Lunch",name:"Veg Biryani",price:80,ic:"🍲",k:"biryani"},
  {id:7,cat:"Lunch",name:"Lemon Rice",price:45,ic:"🍋",k:"lemon rice"},
  {id:8,cat:"Lunch",name:"Curd Rice",price:40,ic:"🥛",k:"curd"},
  {id:9,cat:"Lunch",name:"Chapati Kurma",price:55,ic:"🫓",k:"chapati"},
  {id:10,cat:"Snacks",name:"Samosa",price:15,ic:"🥟",k:"samosa"},
  {id:11,cat:"Snacks",name:"Veg Puff",price:20,ic:"🥐",k:"puff"},
  {id:12,cat:"Snacks",name:"Veg Sandwich",price:35,ic:"🥪",k:"sandwich"},
  {id:13,cat:"Snacks",name:"French Fries",price:40,ic:"🍟",k:"fries"},
  {id:14,cat:"Biscuits",name:"Marie Gold",price:10,ic:"🍪",k:"marie"},
  {id:15,cat:"Biscuits",name:"Good Day",price:10,ic:"🍪",k:"good day"},
  {id:16,cat:"Biscuits",name:"Hide & Seek",price:30,ic:"🍪",k:"hide"},
  {id:17,cat:"Biscuits",name:"Chips Packet",price:20,ic:"🥔",k:"chips"},
  {id:18,cat:"Drinks",name:"Water Bottle (1 L)",price:20,ic:"💧",k:"water"},
  {id:19,cat:"Drinks",name:"Tea",price:10,ic:"🍵",k:"tea"},
  {id:20,cat:"Drinks",name:"Coffee",price:15,ic:"☕",k:"coffee"},
  {id:21,cat:"Drinks",name:"Lime Juice",price:20,ic:"🍹",k:"lime"},
  {id:22,cat:"Xerox & Stationery",name:"Xerox B/W (10 pages)",price:10,ic:"🖨️",k:"xerox"},
  {id:23,cat:"Xerox & Stationery",name:"Colour Print (1 page)",price:10,ic:"🎨",k:"colour"},
  {id:24,cat:"Xerox & Stationery",name:"Notebook",price:40,ic:"📓",k:"notebook"},
  {id:25,cat:"Xerox & Stationery",name:"Record Book",price:60,ic:"📘",k:"record"},
  {id:26,cat:"Xerox & Stationery",name:"Pen",price:10,ic:"🖊️",k:"pen"}
];
const STAGES = ["Order received","Being prepared","On the way to your classroom","Delivered"];

// ---------- State ----------
let cart = {}, activeCat = CATS[0], timer = null;
const $ = id => document.getElementById(id);
const esc = s => s.replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const find = id => MENU.find(m => m.id === id);

// ---------- Menu ----------
function renderTabs(){
  $("tabs").innerHTML = CATS.map(c => `<button class="tab" role="tab" aria-selected="${c===activeCat}" data-cat="${c}">${c}</button>`).join("");
}
function renderMenu(){
  $("menu").innerHTML = MENU.filter(m => m.cat===activeCat).map(m => `
    <article class="item"><div class="ic">${m.ic}</div><h3>${m.name}</h3><div class="pr">₹${m.price}</div>
    <div class="qty">${cart[m.id] ? `<button data-dec="${m.id}" aria-label="Remove one">−</button><b>${cart[m.id]}</b><button data-inc="${m.id}" aria-label="Add one">+</button>` : `<button class="add" data-inc="${m.id}">Add</button>`}</div></article>`).join("");
}
$("tabs").onclick = e => { if(e.target.dataset.cat){ activeCat = e.target.dataset.cat; renderTabs(); renderMenu(); } };
function change(e){
  const inc = e.target.dataset.inc, dec = e.target.dataset.dec;
  if(inc) cart[inc] = (cart[inc]||0) + 1;
  if(dec){ cart[dec]--; if(cart[dec] <= 0) delete cart[dec]; }
  if(inc || dec) renderAll();
}
$("menu").onclick = change; $("cartItems").onclick = change;

// ---------- Cart ----------
function renderCart(){
  const ids = Object.keys(cart);
  $("cartItems").innerHTML = ids.length ? ids.map(id => { const m = find(+id); return `
    <div class="line"><span>${m.name}<br><small>₹${m.price} each</small></span>
    <span class="qty"><button data-dec="${id}" aria-label="Remove one">−</button><b>${cart[id]}</b><button data-inc="${id}" aria-label="Add one">+</button></span>
    <b>₹${m.price*cart[id]}</b></div>`; }).join("") : `<p class="empty">Your cart is empty. Add items from the menu.</p>`;
  const sum = ids.reduce((t,id) => t + find(+id).price*cart[id], 0);
  $("total").textContent = "₹" + sum;
  $("cartCount").textContent = ids.reduce((n,id) => n + cart[id], 0);
}
function renderAll(){ renderMenu(); renderCart(); }

// ---------- Order assistant (rule-based text reader) ----------
const WORDS = {a:1,an:1,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10};
$("aiForm").addEventListener("submit", e => {
  e.preventDefault();
  const text = $("aiInput").value.toLowerCase().trim();
  if(!text) return;
  const added = [], missed = [];
  text.split(/,|\band\b|\+|&|\n/).map(s => s.trim()).filter(Boolean).forEach(part => {
    const m = MENU.find(x => part.includes(x.k));
    if(!m){ missed.push(part); return; }
    const n = part.match(/\d+/);
    const w = part.split(/\s+/).find(x => WORDS[x]);
    const qty = n ? Math.min(+n[0], 20) : (w ? WORDS[w] : 1);
    cart[m.id] = (cart[m.id]||0) + qty;
    added.push(`${qty} × ${m.name}`);
  });
  $("aiReply").textContent = (added.length ? "Added: " + added.join(", ") + ". " : "") + (missed.length ? `Sorry, I couldn’t find: ${missed.join(", ")}.` : "");
  if(added.length) $("aiInput").value = "";
  renderAll();
});

// ---------- Place order ----------
$("orderForm").addEventListener("submit", e => {
  e.preventDefault();
  const name = $("sName").value.trim(), roll = $("sRoll").value.trim(), phone = $("sPhone").value.trim(), room = $("sRoom").value.trim();
  const err = $("formErr");
  if(!Object.keys(cart).length) return err.textContent = "Add at least one item to your cart.";
  if(name.length < 2) return err.textContent = "Enter your name.";
  if(!roll) return err.textContent = "Enter your roll number.";
  if(!/^[6-9]\d{9}$/.test(phone)) return err.textContent = "Enter a valid 10-digit mobile number.";
  if(!room) return err.textContent = "Enter your block and classroom so we can deliver.";
  err.textContent = "";
  const total = $("total").textContent;
  const token = "C-" + String(Math.floor(100 + Math.random()*900));
  $("tokenNo").textContent = token;
  $("doneText").innerHTML = `Thank you, <b>${esc(name)}</b> (${esc(roll)}).<br>Total ${total}, pay on delivery.<br>Delivering to <b>${esc(room)}</b> in about 15 minutes.`;
  $("cartView").hidden = true; $("doneView").hidden = false;
  runTracker();
  cart = {}; renderAll();
});
function runTracker(){
  let step = 0;
  const draw = () => $("tracker").innerHTML = STAGES.map((s,i) => `<li class="${i<=step?"on":""}">${s}</li>`).join("");
  draw(); clearInterval(timer);
  // Demo: moves one stage every 5 seconds. A real system would update this from the canteen.
  timer = setInterval(() => { if(step < STAGES.length-1){ step++; draw(); } else clearInterval(timer); }, 5000);
}
$("newOrder").onclick = () => { clearInterval(timer); $("doneView").hidden = true; $("cartView").hidden = false; };

renderTabs(); renderAll();