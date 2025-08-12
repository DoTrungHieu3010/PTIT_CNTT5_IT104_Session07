class Account {
    id;
    userName;
    password;
    isLogin;
    role;
    constructor(id, userName, password, isLogin, role) {
        this.id = id;
        this.userName = userName;
        this.password = password;
        this.isLogin = isLogin;
        this.role = role;
    }
    login() {
        this.isLogin = true;
    }
    logout() {
        if (this.isLogin) {
            console.log("Dang xuat thanh cong");
            this.isLogin = false;
        }
    }
}
class userAcc extends Account {
    status;
    constructor(id, userName, password, isLogin, role, status) {
        super(id, userName, password, isLogin, role);
        this.status = status;
    }
    login() {
        super.login();
        this.status === "active" ? this.isLogin = true : console.log("Tai khoan bi khoa");
    }
    bannedStatus() {
        this.status === "active" ? this.status = "banned" : console.log("Tai khoan da bi khoa");
    }
}
class adminAcc extends Account {
    constructor(id, userName, password, isLogin, role) {
        super(id, userName, password, isLogin, role);
    }
    banUser(id) {
    }
}
const user = new userAcc("123", "abc", "abc123", false, "user", "banned");
user.login();
export {};
