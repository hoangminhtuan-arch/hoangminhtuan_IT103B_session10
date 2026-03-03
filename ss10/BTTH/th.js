let choice;

let squad = [

    { id: 1, name: "Nguyen Van A", goals: 10, position: "FW" },

    { id: 2, name: "Tran Van B", goals: 5,  position: "MF" },

    { id: 3, name: "Le Van C",   goals: 0,  position: "DF" },

    { id: 4, name: "Pham Van D", goals: 12, position: "FW" },

    { id: 5, name: "Dang Van E", goals: 0,  position: "GK" }

];

const renderData = (squad) => {
    squad.forEach((squad) => {
        console.log(
            `Ma [${squad.id}] - [${squad.name}] - [${squad.goals}] - [${squad.position}]`
        );
    });
};
const createPlayer = (squad, player) => {
    squad.unshift(squad);
}


const findPlayer = (squad, id) => {
    const player = squad.find((player) => player.id === id);

    return player;
}


const updateGoals = (squad, id) => {
    console.log((squad, id, goals));
    
    //Tim kiem vi tri cua phant u trong mang

    const playerImdex = squad.findPlayer((player) => player.id ===id);

    if(playerImdex !== -1){

        const goals = +prompt(`Cau thu tim thay`)
        //Tim thay
        squad[playerImdex].goals = goals;

        alert(`Da cap nhat ban thang cho cau thu ${squad[playerImdex].name} thanh ${goals}`);
    }else{
        //khong tim thay
        console.log(`Khong tim thay cau thu`);
        
    }
};

updateGoals(squad, 1, 100)

do {
    choice = +prompt(`
        --- FOOTBALL MANAGER PRO ---

            1. Xem đội hình

            2. Thêm cầu thủ

            3. Tìm kiếm (theo ID)

            4. Cập nhật bàn thắng

            5. Xóa cầu thủ (Chuyển nhượng)

            0. Thoát`);
    switch (choice) {
        case 1:
            console.log(`Danh sach cau thu`);
            renderData(squad);
            break;
        case 2:

        //Lay thong tin nguoi dung
            const name = prompt(`Nhap ten cau thu`);
            const goals = +prompt(`Nhap so abn thang`);
            const position = prompt(`Nhap ten vi tri`);
            const id = squad.length + 1;


        //Gom tat ca cac thong tin tren thanh 1 doi tuong

        const newPlayer = {
        id,
        name,
        position,
        goals,
        }

        //Validate du lieu
        

        //Goi ham them moi

        createPlayer(squad, newPlayer);


        alert(`Them cau thu thanh cong`)
            break;
        case 3:
            const playerId = prompt(`Nhap id can tim kiem`);

            const resultFind = findPlayer(squad, playerId);


            if (resultFind) {
            console.log(
            `Ma [${squad.id}] - [${squad.name}] - [${squad.goals}] - [${squad.position}]`
        );
            }else{
                console.log(`Khong tim thay thong tin cau thu`);
                
            }
            break;
        case 4:

        const playerIdUpdate = +prompt(`Nhap id can cap nhat`);
        const 
            updateGoals(squad, playerIdUpdate);
            break;
        case 5:
            
            break;
        case 0:
            alert(`Thoat chuong trinh!!!`)
            break;
    
        default:
            alert(`Lua chon khong hop le!!!`)
            break;
    }
} while (choice !== 0);
