import { useEffect, useMemo, useState } from "react";
import { ShoppingBag, Utensils, Search, Moon, Sun, MapPin, Plus, Minus, Trash2, Bike, LogOut, Package } from "lucide-react";

const API = "http://localhost:5000";
const fallbackRestaurants = [
  {id:1,name:"Bhopal Pizza House",area:"MP Nagar",cuisine:"Pizza",rating:4.4,delivery:"25–35 min",price:249,image:"https://images.unsplash.com/photo-157 pizza"},
  {id:2,name:"Lakeview Biryani",area:"New Market",cuisine:"Biryani",rating:4.6,delivery:"30–40 min",price:199,image:"https://images.unsplash.com/photo-1563379091339-03246963d96c?w=800"},
  {id:3,name:"Burger Junction",area:"Arera Colony",cuisine:"Burgers",rating:4.2,delivery:"20–30 min",price:149,image:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800"},
  {id:4,name:"Wok Express",area:"Kolar Road",cuisine:"Chinese",rating:4.3,delivery:"30–40 min",price:179,image:"https://images.unsplash.com/photo-1563245372-f21724e3856d?w=800"}
];
const fallbackProducts = [
  {id:101,name:"Wireless Headphones",category:"Electronics",price:1499,oldPrice:2299,emoji:"🎧"},
  {id:102,name:"Smart Watch",category:"Electronics",price:2199,oldPrice:3299,emoji:"⌚"},
  {id:103,name:"Everyday Backpack",category:"Fashion",price:899,oldPrice:1299,emoji:"🎒"},
  {id:104,name:"Running Shoes",category:"Fashion",price:1799,oldPrice:2499,emoji:"👟"},
  {id:105,name:"Desk Lamp",category:"Home",price:699,oldPrice:999,emoji:"💡"},
  {id:106,name:"Coffee Mug Set",category:"Home",price:399,oldPrice:599,emoji:"☕"}
];

export default function App() {
  const [user,setUser] = useState(localStorage.getItem("fm-user") || "");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [showPassword,setShowPassword] = useState(false);
  const [tab,setTab] = useState("food");
  const [dark,setDark] = useState(localStorage.getItem("fm-theme") !== "light");
  const [query,setQuery] = useState("");
  const [category,setCategory] = useState("All");
  const [restaurants,setRestaurants] = useState(fallbackRestaurants);
  const [products,setProducts] = useState(fallbackProducts);
  const [cart,setCart] = useState([]);
  const [tracking,setTracking] = useState(false);
  const [stage,setStage] = useState(0);
  const [notice,setNotice] = useState("");

  useEffect(() => {
    fetch(API+"/api/restaurants").then(r=>r.json()).then(setRestaurants).catch(()=>{});
    fetch(API+"/api/products").then(r=>r.json()).then(setProducts).catch(()=>{});
  }, []);
  useEffect(() => {
    localStorage.setItem("fm-theme",dark?"dark":"light");
    document.documentElement.dataset.theme = dark?"dark":"light";
  },[dark]);
  useEffect(() => {
    if(!tracking) return;
    const timer=setInterval(()=>setStage(s=>Math.min(s+1,3)),2600);
    return ()=>clearInterval(timer);
  },[tracking]);

  const items = tab==="food"?restaurants:products;
  const categories = tab==="food"?["All","Pizza","Biryani","Burgers","Chinese"]:["All","Electronics","Fashion","Home"];
  const filtered = useMemo(()=>items.filter(x=>{
    const name=(x.name||"").toLowerCase();
    const match=name.includes(query.toLowerCase()) || (x.area||"").toLowerCase().includes(query.toLowerCase());
    return match && (category==="All" || (x.cuisine||x.category)===category);
  }),[items,query,category,tab]);
  const total=cart.reduce((sum,x)=>sum+x.price*x.qty,0);

  function login(e){
    e.preventDefault();
    if(!email.trim() || password.length<4){setNotice("Enter an email and a password with at least 4 characters.");return;}
    const name=email.split("@")[0];
    setUser(name); localStorage.setItem("fm-user",name); setNotice("");
  }
  function add(item){
    setCart(old=>{const found=old.find(x=>x.id===item.id);return found?old.map(x=>x.id===item.id?{...x,qty:x.qty+1}:x):[...old,{...item,qty:1}];});
    setNotice(item.name+" added to cart");
    setTimeout(()=>setNotice(""),1800);
  }
  function changeQty(id,delta){setCart(old=>old.map(x=>x.id===id?{...x,qty:x.qty+delta}:x).filter(x=>x.qty>0));}
  async function checkout(){
    if(!cart.length)return;
    try{await fetch(API+"/api/orders",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({customer:user,items:cart,total})});}catch{}
    setTracking(true);setStage(0);setCart([]);setTab("tracking");setNotice("Demo order placed successfully!");
  }

  if(!user) return <main className="login-screen"><div className="login-card"><div className="brand-mark">F</div><p className="eyebrow">YOUR EVERYDAY DESTINATION</p><h1>Food<span>Mart</span></h1><p className="muted">Food cravings and great finds, all in one place.</p><form onSubmit={login}><label>Email address</label><input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" required/><label>Password</label><div className="password-wrap"><input type={showPassword?"text":"password"} value={password} onChange={e=>setPassword(e.target.value)} placeholder="At least 4 characters" required/><button type="button" className="text-btn" onClick={()=>setShowPassword(!showPassword)}>{showPassword?"Hide":"Show"}</button></div><button className="primary full">Enter FoodMart <span>→</span></button></form><small className="muted">College demo login · Any email and 4+ character password</small>{notice&&<p className="notice">{notice}</p>}</div></main>;

  return <div className="app-shell">
    <header className="topbar"><a className="logo" onClick={()=>setTab("food")}><span>F</span> FoodMart</a><div className="location"><MapPin size={15}/> Bhopal, Madhya Pradesh</div><div className="top-actions"><button className="icon-btn" onClick={()=>setDark(!dark)} title="Toggle theme">{dark?<Sun size={18}/>:<Moon size={18}/>}</button><button className="cart-pill" onClick={()=>setTab("cart")}><ShoppingBag size={17}/> Cart <b>{cart.reduce((s,x)=>s+x.qty,0)}</b></button><button className="icon-btn" onClick={()=>{setUser("");localStorage.removeItem("fm-user");}} title="Logout"><LogOut size={17}/></button></div></header>
    <main className="container">
      <section className="welcome"><div><p className="eyebrow">WELCOME BACK, {user.toUpperCase()}</p><h1>Good things are <span>closer.</span></h1><p className="muted">Order a favourite meal or discover something new.</p></div><div className="welcome-art">🍕<span>🛍️</span></div></section>
      <nav className="tabs"><button className={tab==="food"?"active":""} onClick={()=>{setTab("food");setCategory("All")}}><Utensils size={17}/> Food delivery</button><button className={tab==="shop"?"active":""} onClick={()=>{setTab("shop");setCategory("All")}}><ShoppingBag size={17}/> Shop products</button><button className={tab==="tracking"?"active":""} onClick={()=>setTab("tracking")}><Bike size={17}/> Track order</button></nav>
      {notice&&<div className="notice">{notice}</div>}
      {(tab==="food"||tab==="shop")&&<><div className="section-head"><div><p className="eyebrow">{tab==="food"?"LOCAL RESTAURANTS":"CURATED PICKS"}</p><h2>{tab==="food"?"What are you craving?":"Shop your favourites"}</h2></div><div className="search"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={tab==="food"?"Search food or restaurant":"Search products"}/></div></div><div className="chips">{categories.map(c=><button key={c} className={category===c?"selected":""} onClick={()=>setCategory(c)}>{c}</button>)}</div><div className="cards">{filtered.map(item=><article className="item-card" key={item.id}>{tab==="food"?<img src={item.image} alt={item.name} onError={e=>e.currentTarget.src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800"}/>:<div className="product-art">{item.emoji}</div>}<div className="item-info"><div className="item-title"><h3>{item.name}</h3><span className="rating">★ {item.rating||"4.5"}</span></div><p className="muted">{tab==="food"?`${item.cuisine} · ${item.area} · ${item.delivery}`:item.category}</p><div className="item-bottom"><strong>₹{item.price}</strong><button className="add-btn" onClick={()=>add(item)}><Plus size={15}/> Add</button></div></div></article>)}</div>{filtered.length===0&&<div className="empty">No results found. Try another search.</div>}</>}
      {tab==="cart"&&<section className="panel"><p className="eyebrow">YOUR BAG</p><h2>Shopping cart</h2>{cart.length===0?<div className="empty">Your cart is empty. Add something delicious or useful.</div>:<><div className="cart-list">{cart.map(x=><div className="cart-row" key={x.id}><div><b>{x.name}</b><p className="muted">₹{x.price} each</p></div><div className="quantity"><button onClick={()=>changeQty(x.id,-1)}><Minus size={14}/></button><b>{x.qty}</b><button onClick={()=>changeQty(x.id,1)}><Plus size={14}/></button><button onClick={()=>changeQty(x.id,-x.qty)}><Trash2 size={14}/></button></div><strong>₹{x.price*x.qty}</strong></div>)}</div><div className="checkout"><span>Total</span><strong>₹{total.toLocaleString("en-IN")}</strong></div><button className="primary full" onClick={checkout}>Place demo order →</button></>}</section>}
      {tab==="tracking"&&<section className="panel tracking"><p className="eyebrow">ORDER UPDATES</p><h2>Your delivery journey</h2>{!tracking?<div className="empty">Place a demo order from your cart to see rider tracking here.</div>:<><div className="map-demo"><div className="map-grid"></div><div className="route-line"></div><div className="pin start">⌂</div><div className={"rider rider-"+stage}>🏍️</div><div className="pin end">⌖</div><span className="map-label">Bhopal · Demo route</span></div><div className="status"><Bike size={20}/><div><b>{["Order confirmed","Restaurant preparing your order","Rider is on the way","Delivered!"][stage]}</b><p className="muted">Simulated rider location · not real GPS</p></div></div><div className="progress">{["Confirmed","Preparing","On the way","Delivered"].map((s,i)=><div className={i<=stage?"done":""} key={s}><i></i><small>{s}</small></div>)}</div></>}</section>}
    </main><footer>© 2026 FoodMart <span>Made as a college project · Demo experience</span></footer>
  </div>;
}
