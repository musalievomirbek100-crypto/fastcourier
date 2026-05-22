function sendOrder(){
  alert("Тапсырыс қабылданды ✅");
}
function confirmOrder(){
  alert("Тапсырыс расталды ✅");
}
const tabs = document.querySelectorAll(".status-tabs button");
const orders = document.querySelectorAll(".order-card");

tabs.forEach(btn=>{

btn.addEventListener("click",()=>{

tabs.forEach(b=>b.classList.remove("active-tab"));

btn.classList.add("active-tab");

const filter = btn.dataset.filter;

orders.forEach(order=>{

if(filter === "all" || order.dataset.status === filter){

order.style.display = "block";

}else{

order.style.display = "none";

}

});

});

});
let slide = 0;

const slides = [
  {
    image: "courier.png",
    title: "Быстрая доставка",
    text: "Доставим ваши посылки быстро и безопасно в любую точку города.",
    btn: "Далее"
  },
  {
    image: "courier.png",
    title: "Отслеживание в реальном времени",
    text: "Следите за вашим заказом прямо на карте.",
    btn: "Далее"
  },
  {
    image: "courier.png",
    title: "Легкий и удобный заказ",
    text: "Оформите заказ всего за пару нажатий, а мы сделаем всё остальное.",
    btn: "Начать"
  }
];

function nextSlide(){
  slide++;

  if(slide >= slides.length){
    window.location.href = "index.html";
    return;
  }

  document.getElementById("onboardImage").src = slides[slide].image;
  document.getElementById("onboardTitle").innerText = slides[slide].title;
  document.getElementById("onboardText").innerText = slides[slide].text;
  document.getElementById("onboardBtn").innerText = slides[slide].btn;

  const dots = document.querySelectorAll(".dot");

  dots.forEach(dot => dot.classList.remove("active"));
  dots[slide].classList.add("active");
}
function trackAlert(){
  alert("Курьер картада көрсетіліп тұр ✅");
}
const darkBtn = document.querySelector(".dark-toggle");

if(darkBtn){

darkBtn.addEventListener("click",()=>{

document.body.classList.toggle("dark");

});

}
window.addEventListener("load",()=>{
  const loader = document.getElementById("loader");

  if(loader){
    setTimeout(()=>{
      loader.classList.add("loader-hide");
    },800);
  }
});
function saveOrder(){

  const address =
  document.getElementById("orderAddress").value;

  const phone =
  document.getElementById("orderPhone").value;

  const comment =
  document.getElementById("orderComment").value;

  if(address === "" || phone === ""){

    alert("Адрес пен телефонды толтыр!");

    return;
  }

  const order = {

    id: Date.now(),

    address: address,

    phone: phone,

    comment: comment,

    status: "new"
  };

  let orders =
  JSON.parse(localStorage.getItem("orders")) || [];

  orders.push(order);

  localStorage.setItem(
    "orders",
    JSON.stringify(orders)
  );
  showPopup("✅ Тапсырыс қабылданды");

  window.location.href =
  "active-orders.html";
}
function loadOrders(){
  const container = document.getElementById("ordersContainer");
  if(!container) return;

  const orders = JSON.parse(localStorage.getItem("orders")) || [];

  container.innerHTML = "";

  orders.forEach(order=>{
    container.innerHTML += `
      <div class="order-card" data-status="${order.status}">
        <div class="order-top">
          <h3>#${order.id}</h3>
          <span class="new">Новый</span>
        </div>

        <p>${order.address}</p>
        <p>${order.phone}</p>

        <div class="order-bottom">
          <span>Жаңа тапсырыс</span>
          <button onclick="window.location.href='tracking.html'">→
          </button>
        </div>
      </div>
    `;
  });
}

loadOrders();
function completeOrder(id){

  let orders =
  JSON.parse(localStorage.getItem("orders")) || [];

  let history =
  JSON.parse(localStorage.getItem("history")) || [];

  const completed =
  orders.find(order => order.id == id);

  if(completed){

    completed.status = "done";

    history.push(completed);

    orders =
    orders.filter(order => order.id != id);

    localStorage.setItem(
      "orders",
      JSON.stringify(orders)
    );

    localStorage.setItem(
      "history",
      JSON.stringify(history)
    );

    loadOrders();

    alert("Заказ доставлен ✅");
  }

}
function loadTracking(){
  const tracking = document.getElementById("trackingAddress");

  if(!tracking) return;

  const orders = JSON.parse(localStorage.getItem("orders")) || [];

  if(orders.length > 0){
    const lastOrder = orders[orders.length - 1];
    tracking.innerHTML = lastOrder.address;
  }
}

loadTracking();
function showPopup(text){

  const popup =
  document.getElementById("popup");

  if(!popup) return;

  popup.innerHTML = text;

  popup.classList.add("show");

  setTimeout(()=>{

    popup.classList.remove("show");

  },3000);

}
function loginUser(){

  showPopup("✅ Сәтті кірдіңіз");

  setTimeout(()=>{

    window.location.href =
    "index.html";

  },1500);

}