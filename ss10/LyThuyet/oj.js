const user ={
    username: 'tuan',
    age: 25,
    isMarried: true,
    email: 'tuan2382007',
};



//Thao tac doc
//2.1 truy cap thong tin qua ky tu"."

console.log("userName", user.username);
console.log("age", user.age);
console.log("rmail", user.email);
console.log("address",user.address);


//Truy cap thong tin qua key


console.log("userName: ", user["userName"]);

//2.3 Thao tac doc tat ca thong tin trong 1 doi tuong

for(const key in user){
    // console.log("key: ", key);
    console.log("key - value", key, user[key]);
    
};


//2.4: Lay ra danh sach cac keys cua doi tuong (Tra ve 1 mang key)
console.log("Danh sach key: ", Object.keys(user));
console.log("Danh sach value: ", Object.values(user));
console.log("Danh sach key + value", Object.entries(user));

//3.Them key: value vao doi tuong
user.dateOfBirth = "20/11/1995";
console.log();


//4. Cap nhap doi tuong

user.username = "Le Van B";
console.log("user sau khi cap nhap", user);

//5.Xoa key trong doi tuong : dung khi xoa truong khong can thiet truoc khi gui du lieu tu form<...

delete user.isMarried;
console.log("user sau khi xoa case",user);  



