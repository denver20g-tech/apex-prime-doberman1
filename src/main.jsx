import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { motion } from "framer-motion";
import "./style.css";

const initialPuppies = [
  { id: 1, name: "Dona (Female)", age: "Available June 15, 2026", price: "$2,200", color: "Black & Rust", weight: "12 lbs", status: "Sold", sire: "Viktor Von Titan (FCI Imported)", dam: "Luna Prime (AKC Registered)", description: "Calm, elegant female perfect for families and companionship." },
  { id: 2, name: "Thor (Male)", age: "Available June 15, 2026", price: "$2,000", color: "Black & Rust", weight: "11 lbs", status: "Reserved", sire: "Viktor Von Titan (FCI Imported)", dam: "Luna Prime (AKC Registered)", description: "Large frame male with strong protection instincts." },
  { id: 3, name: "Rex (Male)", age: "Available June 15, 2026", price: "$2,200", color: "Black & Rust", weight: "12 lbs", status: "Available", sire: "Viktor Von Titan (FCI Imported)", dam: "Luna Prime (AKC Registered)", description: "Confident, large-boned male with strong drive and excellent protection instincts." },
  { id: 4, name: "Athena (Female)", age: "Available June 15, 2026", price: "$2,100", color: "Black & Rust", weight: "12 lbs", status: "Available", sire: "Kaiser Von Elite (FCI Champion Line)", dam: "Bella Rose (AKC)", description: "Protective female with strong presence and intelligence." },
  { id: 5, name: "Ace (Male)", age: "Available June 15, 2026", price: "$2,400", color: "Black & Rust", weight: "16 lbs", status: "Available", sire: "Thor Von Apex (FCI Imported)", dam: "Zara Prime (AKC)", description: "Playful, energetic, and family-ready." },
  { id: 6, name: "Zara (Female)", age: "Available June 15, 2026", price: "$2,000", color: "Blue & Rust", weight: "11 lbs", status: "Available", sire: "Thor Von Apex (FCI Imported)", dam: "Zara Prime (AKC)", description: "Alert, loyal, and very responsive to training." },
  { id: 7, name: "Knox (Male)", age: "Available June 15, 2026", price: "$2,300", color: "Black & Rust", weight: "14 lbs", status: "Available", sire: "Maximus Von King (FCI Line)", dam: "Athena Grace (AKC)", description: "Confident and social, excellent family companion." },
  { id: 8, name: "Storm (Male)", age: "Available June 15, 2026", price: "$2,500", color: "Black & Rust", weight: "13 lbs", status: "Available", sire: "Maximus Von King (FCI Line)", dam: "Athena Grace (AKC)", description: "Top-tier male with elite lineage and strong build." },
  { id: 9, name: "Zara (Female)", age: "Available June 15, 2026", price: "$2,200", color: "Red & Rust", weight: "12 lbs", status: "Available", sire: "Rex Von Power (FCI Imported)", dam: "Nala Queen (AKC)", description: "Gentle temperament with sharp instincts." }
];

const statusStyles = { Available: "available", Reserved: "reserved", Sold: "sold" };
const Button = ({children, className="", ...props}) => <button className={`btn ${className}`} {...props}>{children}</button>;
const Card = ({children, className=""}) => <div className={`card ${className}`}>{children}</div>;
function getDepositTotal(addTraining){ return addTraining ? "$899.98" : "$399.99"; }

function App(){
  const [puppyList,setPuppyList]=useState(initialPuppies);
  const [selectedPuppy,setSelectedPuppy]=useState(null);
  const [showAdmin,setShowAdmin]=useState(false);
  const [showDepositModal,setShowDepositModal]=useState(false);
  const [depositAccepted,setDepositAccepted]=useState(false);
  const [pendingPuppy,setPendingPuppy]=useState(null);
  const [addTraining,setAddTraining]=useState(false);
  const stats=useMemo(()=>({total:puppyList.length,available:puppyList.filter(p=>p.status==='Available').length,reserved:puppyList.filter(p=>p.status==='Reserved').length,sold:puppyList.filter(p=>p.status==='Sold').length}),[puppyList]);
  const updatePuppy=(id,field,value)=>setPuppyList(prev=>prev.map(p=>p.id===id?{...p,[field]:value}:p));
  const openDepositModal=(puppy)=>{setPendingPuppy(puppy);setDepositAccepted(false);setAddTraining(false);setShowDepositModal(true)};
  const closeDepositModal=()=>{setShowDepositModal(false);setDepositAccepted(false);setAddTraining(false);setPendingPuppy(null)};
  const continueToPayment=()=>{if(!depositAccepted||!pendingPuppy)return; alert(`Proceed to payment for ${pendingPuppy.name}${addTraining?' with obedience training':''}. Total deposit: ${getDepositTotal(addTraining)}`); closeDepositModal();};
  const males=puppyList.filter(p=>p.name.includes('(Male)'));
  const females=puppyList.filter(p=>p.name.includes('(Female)'));
  const puppyCard=(puppy)=>(<Card key={puppy.id}><span className={`badge ${statusStyles[puppy.status]}`}>{puppy.status}</span><img src="/doberman1.jpg" alt={puppy.name}/><h3>{puppy.name}</h3><p className="small gold-light">Reserve requires deposit</p><p>{puppy.age}</p><p className="price">{puppy.price}</p><Button onClick={()=>setSelectedPuppy(puppy)}>View Details</Button>{puppy.status==='Available'&&<motion.div whileHover={{scale:1.05}} whileTap={{scale:.97}}><Button className="reserve" onClick={()=>openDepositModal(puppy)}>Reserve Now</Button></motion.div>}</Card>);
  return <div className="page"><div className="overlay">
    <section className="hero"><motion.h1>Apex Prime Doberman</motion.h1><p>Elite European & American Doberman bloodlines bred for strength, intelligence, protection, and family companionship.</p><Button onClick={()=>setShowAdmin(!showAdmin)}>{showAdmin?'Hide Admin Panel':'Open Admin Panel'}</Button></section>
    {showAdmin&&<section className="admin"><h2>Admin System</h2><p>Manage puppy status, pricing, and ready dates.</p><div className="stats"><b>Total {stats.total}</b><b>Available {stats.available}</b><b>Reserved {stats.reserved}</b><b>Sold {stats.sold}</b></div>{puppyList.map(p=><div className="admin-row" key={p.id}><strong>{p.name}</strong><select value={p.status} onChange={e=>updatePuppy(p.id,'status',e.target.value)}><option>Available</option><option>Reserved</option><option>Sold</option></select><input value={p.price} onChange={e=>updatePuppy(p.id,'price',e.target.value)}/><input value={p.age} onChange={e=>updatePuppy(p.id,'age',e.target.value)}/></div>)}</section>}
    <Section title="About Us"><p>Apex Prime Doberman is dedicated to producing elite-quality Dobermans by combining the strength and working ability of European bloodlines with the balanced temperament and elegance of American lines.</p><p>Every breeding is carefully planned with a focus on health, structure, temperament, and pedigree. All eligible puppies are registered and come from a kennel that maintains NKC, AKC, and FCI-recognized lineage standards.</p></Section>
    <section className="info"><h2>European & American Bloodlines</h2><div className="two"><Box title="European (FCI)" text="Powerful structure, strong bone density, high working drive, and protection-focused pedigrees."/><Box title="American (AKC)" text="Refined appearance, balanced temperament, family compatibility, and elegant structure."/></div></section>
    <section className="info"><h2>Training Your New Puppy</h2><p>The first few months shape everything. Early training, socialization, and structure turn a high-drive Doberman into a calm, confident, and obedient companion.</p><div className="four"><Box title="🐾 Early Training" text="Start commands early—this is when they learn fastest."/><Box title="🌎 Socialization" text="Exposure builds confidence and prevents fear or aggression."/><Box title="📏 Structure" text="Consistency creates discipline, control, and trust."/><Box title="🎓 Pro Training" text="Fast-track obedience and avoid costly behavior problems."/></div><div className="banner">Most behavior problems come from lack of early structure — not bad dogs.</div></section>
    <section className="puppies"><h2>Available Puppies</h2><p>A Litter 2026 • {stats.available} currently available</p><p className="urgent">Secure your puppy today with a $399.99 non-refundable deposit</p><div className="gender-grid"><div><h2>♂ Male Puppies</h2>{males.map(puppyCard)}</div><div><h2>♀ Female Puppies</h2>{females.map(puppyCard)}</div></div></section>
    {showDepositModal&&pendingPuppy&&<Modal><h2>Confirm Reservation</h2><p>A $399.99 non-refundable deposit is required to hold this puppy. Add professional obedience training for an additional $499.99 deposit.</p><label><input type="checkbox" checked={depositAccepted} onChange={e=>setDepositAccepted(e.target.checked)}/> I understand the deposit is non-refundable</label><label className="training"><input type="checkbox" checked={addTraining} onChange={e=>setAddTraining(e.target.checked)}/> Add Obedience Training (+$499.99) <span>Recommended</span></label><div className="compare"><div><b>Without Training</b><p>Pulls on leash<br/>Slower command response<br/>More stress in new settings</p></div><div><b>With Training</b><p>Walks calmly<br/>Responds to commands<br/>More confidence</p></div></div><p>Total Deposit: <b>{getDepositTotal(addTraining)}</b></p><Button disabled={!depositAccepted} onClick={continueToPayment}>Continue to Payment</Button><Button onClick={closeDepositModal}>Cancel</Button></Modal>}
    {selectedPuppy&&<Modal><h2>{selectedPuppy.name}</h2><p>Age: {selectedPuppy.age}</p><p>Color: {selectedPuppy.color}</p><p>Weight: {selectedPuppy.weight}</p><p>Status: {selectedPuppy.status}</p><p>Sire: <b>{selectedPuppy.sire}</b></p><p>Dam: <b>{selectedPuppy.dam}</b></p><p>{selectedPuppy.description}</p><h3>3-Generation Pedigree</h3><div className="pedigree"><span>Sire:<br/>{selectedPuppy.sire}</span><span>Dam:<br/>{selectedPuppy.dam}</span><span>Grandsire:<br/>Elite European Line</span><span>Granddam:<br/>Champion Female Line</span></div><p className="price">{selectedPuppy.price}</p><p className="urgent">$399.99 Non-refundable deposit holds this puppy</p>{selectedPuppy.status==='Available'&&<Button className="reserve" onClick={()=>openDepositModal(selectedPuppy)}>Reserve This Puppy</Button>}<Button onClick={()=>setSelectedPuppy(null)}>Close</Button></Modal>}
    <footer>© {new Date().getFullYear()} Apex Prime Doberman</footer>
  </div></div>
}
function Section({title,children}){return <section className="info"><h2>{title}</h2>{children}</section>}
function Box({title,text}){return <div className="box"><h3>{title}</h3><p>{text}</p></div>}
function Modal({children}){return <div className="modal"><div className="modal-card">{children}</div></div>}
createRoot(document.getElementById('root')).render(<App/>);
