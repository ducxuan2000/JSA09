// var a = 5;
// var b = "5"
// print(a!=b) //false
// print(a==b) //true
// print(a==b) //false
// print(a==b && 4==4) //true
// print(4==5 && a==b) //false
// //Lưu ý: Phép tính && sẽ ra kết quả false nếu 1 trong 2 điều kiện false
// print(a == b || 5>6) //true
// //Lưu ý: Phép tính || sẽ ra kết quả true nếu 1 trong 2 điều kiện true

// //Câu lện dạng thiếu
// if(true||false){
//     print("đi chơi")
// }

// //Câu lệnh dạng đủ
// if(a>b){
//     print(a)
// }
// else{
//     print(b)
// }

// //Câu điều kiện đa nhánh: nhiều điều kiện
// if(a==b){
//     print(a)
// }else if(a>b){
//     print(b)
// }else{
//     print("c")
// }

//Vòng lặp: for, while, do-while
for(let i = 0; i<10;i+=1){
    console.log("a")
}

a=1
b=10
while(a<b){
    console.log("a")
    a+=1
}

do{
    console.log("b")
}while(5<4)