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
}

const user = new userAcc ("123", "abc", "abc123", false, "user", "banned")
user.login()
