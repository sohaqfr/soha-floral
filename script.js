function welcome(){

alert("به گل فروشی سها خوش آمدید");

}

function buyFlower(){

var answer=confirm("آیا این محصول به سبد خرید شما اضافه شود؟");

if(answer==true){

alert("محصول اضافه شد");

document.getElementById("result").innerHTML=
"محصول با موفقیت به سبد خرید اضافه شد";

}

else{

document.getElementById("result").innerHTML=
"عملیات خرید لغو شد";

}


}


function showDate(){

var d=new Date();

var days=[
"Sunday",
"Monday",
"Tuesday",
"Wednesday",
"Thursday",
"Friday",
"Saturday"
];

var months=[
"Jan",
"Feb",
"Mar",
"Apr",
"May",
"Jun",
"Jul",
"Aug",
"Sep",
"Oct",
"Nov",
"Dec"
];

var text=
days[d.getDay()]
+" "+
d.getDate()
+" "+
months[d.getMonth()]
+" "+
d.getFullYear()
+"<br>"
+d.getHours()
+":"
+d.getMinutes();

document.getElementById("date").innerHTML=text;

}

function showComment(){

var comment=prompt("نظر خود را با ما به اشتراک بگذارید");

if(comment!=null){

document.getElementById("comment").innerHTML=
"نظر شما : " + comment;

alert("از ثبت نظر شما متشکریم");

}

}