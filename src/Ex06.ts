class Account {
    id: string
    userName: string
    private password: string
    isLogin: boolean
    role: string

    constructor(id: string, userName: string, password: string, isLogin: boolean, role: string){
        this.id = id
        this.userName = userName
        this.password = password
        this.isLogin = isLogin
        this.role = role
    }

    login(): void {
        this.isLogin = true
    }

    logout(): void {
        if (this.isLogin){
            console.log("Dang xuat thanh cong");
            this.isLogin = false
        }
    }
}

class userAcc extends Account{
    status: "active" | "banned"

    constructor (id: string, userName: string, password: string, isLogin: boolean, role: string, status: "active" | "banned") {
        super(id, userName, password, isLogin, role)
        this.status = status
    }

    login(): void {
        super.login()
        this.status === "active" ? this.isLogin = true : console.log("Tai khoan bi khoa");
    }

    bannedStatus(): void {
        this.status === "active" ? this.status = "banned" : console.log("Tai khoan da bi khoa");
    }
}

class adminAcc extends Account {
    users: userAcc[]

    constructor (id: string, userName: string, password: string, isLogin: boolean, role: string, users: userAcc[]) {
        super(id, userName, password, isLogin, role)
        this.users = users
    }

    banUser(id: string): void {
        const target = this.users.find(u => u.id === id)
        if (target) {
            target.bannedStatus()
        } else {
            console.log("Khong tim thay tai khoan");
        }
    }
}

const user1 = new userAcc("123", "abc", "abc123", false, "user", "active")
const user2 = new userAcc("456", "xyz", "xyz123", false, "user", "active")
const admin = new adminAcc("1", "admin", "admin123", false, "admin", [user1, user2])
admin.banUser("123")
user1.login()
