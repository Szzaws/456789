const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
let currentPrice = 0;

menuBtn.addEventListener("click", function() {
    navLinks.classList.toggle("active");
});

window.addEventListener('scroll', function(){
    const navbar=document.querySelector('.navbar');
    window.scrollY>50?navbar.classList.add('scrolled'):navbar.classList.remove('scrolled');
});

function scrollToProducts(){document.getElementById("products").scrollIntoView({behavior:"smooth"});}

/* OPEN / CLOSE MODAL */
function openOrder(name,price){
    currentPrice=price;
    document.getElementById("productName").innerText=name;
    document.getElementById("nights").value=1;
    document.getElementById("orderModal").style.display="flex";
    updateTotal();
}
function closeOrder(){document.getElementById("orderModal").style.display="none";}
function updateTotal(){
    let nights=document.getElementById("nights").value;
    document.getElementById("total").innerText=currentPrice*nights;
}

/* SEND TO GOOGLE SHEETS VIA APPS SCRIPT */
document.getElementById('orderForm').addEventListener('submit', function(e){
    e.preventDefault();
    const form = e.target;

    const data = {
        name: form.querySelector('input[name="name"]').value,
        email: form.querySelector('input[name="email"]').value,
        phone: form.querySelector('input[name="phone"]').value,
        nights: form.querySelector('input[name="nights"]').value,
        chalet: document.getElementById('productName').innerText
    };

    fetch("https://script.google.com/macros/s/AKfycbxbYyIavcUg4zX-tUm2WMLNegVah95ggrktukx9Tk0YZjgGSCiXQ60u_U5uyoU9YogA/exec", { // ضع هنا رابط Web App من Apps Script
        method: "POST",
        body: JSON.stringify(data),
        headers: { "Content-Type": "application/json" }
    })
    .then(res => res.json())
    .then(res => {
        document.getElementById('status').innerText = "تم إرسال الحجز بنجاح ✅";
        form.reset();
        closeOrder();
    })
    .catch(err => {
        document.getElementById('status').innerText = "حدث خطأ، حاول مرة أخرى ❌";
    });
});