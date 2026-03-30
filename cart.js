let products=[
{
    id: 1,
    name:"Coconut oil",
    price:340,
}
,{
    id:2,
    name: "Premium lotion",
    price: 410,
},
{
    id: 3,
    name: "Skin care",
    price :550,
},
{
    id: 4,
    name:"Oilig jelly",
    price: 320,
},
{
    id: 5,
    name: "Merry skincare",
    price:450,
},
{
    id: 6,
    name: "Saudi nivea",
    price: 750,
}
];
const container=document.querySelector(".container");
const body=document.querySelector("body")
const cartList=document.querySelector(".cart")
const cartBtn=document.getElementById("cart")
const quan=document.getElementById("quantity")

cartBtn.addEventListener('click',()=>{
    cartList.classList.toggle("on");
    
})

let cart=[];
function display(){
    products.forEach((product)=>{
        let div=document.createElement("div");
        div.classList.add("card");
        div.dataset.id=product.id;
        let space=document.createElement("div");
        space.classList.add("space");
        space.innerHTML=product.id;
        let des=document.createElement("h3");
        des.innerHTML=product.name;
        let p=document.createElement("p");
        p.innerHTML=product.price;
        let btn=document.createElement("button");
        btn.innerHTML="Add to cart";
        div.appendChild(space);
        div.appendChild(des);
        div.appendChild(p)
        div.appendChild(btn);
        container.appendChild(div);
        div.addEventListener('click',check);
    })
}
function check(e){
    if(e.target.tagName="BUTTON"){
        let product_id=e.target.parentElement.dataset.id;
        addTocart(product_id);
    }
    
}
function addTocart(product_id){
    let position=cart.findIndex((product)=>product.id==product_id);
    if(cart.length<=0){
        cart=[
        {
            id: product_id,
            quantity: 1
        }];
        
        
    }
    else if(position<0){
        cart.push(
        {
            id: product_id,
            quantity: 1
        });
    }
    else{
        cart[position].quantity=cart[position].quantity+1;
    }
    showCart();
}
function showCart(){
    cartList.innerHTML="";
    let total=0;
quan.innerHTML=total;
    if(cart.length>0){
        cart.forEach((item)=>{
            total=total+item.quantity;
            
            let newLi=document.createElement("div");
            newLi.classList.add("list");
            let pos=products.findIndex((p)=>p.id==item.id)
            let details=products[pos];
            let p=document.createElement("p")
            p.innerHTML=details.name;
            let b=document.createElement("em")
            b.innerHTML=details.price* item.quantity;
            newLi.appendChild(p)
            newLi.appendChild(b)
            let q=document.createElement("div");
            q.innerHTML=item.quantity;
            newLi.appendChild(q)
            cartList.appendChild(newLi)
        }
        )
        quan.innerHTML=total;
    }
}
display();
