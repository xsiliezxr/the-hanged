class User {

    constructor(nickname = "Anónimo") {
        this.nickname = nickname;
        this.wins = 0;
        this.defeats = 0;
        this.winrate = 0;
        this.level = 1;
    }

    updateWinrate() {
        if (this.wins + this.defeats === 0) {
            this.winrate = "0%";
        } else {
            this.winrate = ((this.wins / (this.wins + this.defeats)) * 100).toFixed(2) + "%";
        }
    }

    save() {
        
        this.updateWinrate();
        
        const userData = {
            nickname: this.nickname,
            wins: this.wins,
            defeats: this.defeats,
            winrate: this.winrate,
            level: this.level
        };

        localStorage.setItem('user', JSON.stringify(userData));
    }

    static load() {
        const userDataString = localStorage.getItem('user');

        if (userDataString) {
            const userData = JSON.parse(userDataString);
            const user = new User(userData.nickname);
            user.wins = userData.wins ?? 0;
            user.defeats = userData.defeats ?? 0;
            user.winrate = userData.winrate ?? "0%";
            user.level = userData.level ?? 1;
            return user;
        }
        return null;
    }
}