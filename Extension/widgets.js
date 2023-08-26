class Snackbar extends HTMLElement {
    connectedCallback() {
        this.innerHTML =
            `    
            <section id="snackbar">
            <div class="snack-msg"></div>
            </section>
        `
    }
}

class LoadingPage extends HTMLElement {
    connectedCallback() {
        this.innerHTML =
            `
            <section id="loading-screen">
            <div class="login-header">
                <img class="logo" src="assets/logo.png" alt="logo">
                <div class="title title-login">Query Mate</div>
            </div>
            <div class="spinner">
                <div class="ball">
                </div>
                <p class="load-text">LOADING...</p>
            </div>
            </section>
        `
    }
}

class LoginPage extends HTMLElement {
    connectedCallback() {
        this.innerHTML =
            `
            <section id="login-screen">
            <div class="login-header">
                <img class="logo" src="assets/logo.png" alt="logo">
                <div class="title title-login">Query Mate</div>
            </div>
            <div id="login-box">
                <div class="login-title">Hey, hello 👋</div>
                <div class="login-desc">Enter the information you entered while registering.</div>
    
                <div class="login-inputs-title">Email</div>
                <input class="login-input-email" type="text" placeholder="you@email.com" />
                <div class="login-inputs-title">Password</div>
                <input class="login-input-password" type="password" placeholder="password" />
                <div class="login-btn">Login</div>
                <div class="login-loading center"><span></span></div>
                <div class="login-other-options">
                    <div class="forgot-pass">Forgot Password?</div>
                    <div class="signup-btn">Signup here!</div>
                </div>
            </div>
            </section>
        `
    }
}

class LoadingDots extends HTMLElement {
    connectedCallback() {
        this.innerHTML =
            `
            <div class="AI_is_loading">
            <span class="loading__dot"></span>
            <span class="loading__dot"></span>
            <span class="loading__dot"></span>
            </div>
        `
    }
}

class LoadingRing extends HTMLElement {
    connectedCallback() {
        this.innerHTML =
            `
            <div class="loader-ring center"><span></span></div>
        `
    }
}

customElements.define('snackbar-', Snackbar);
customElements.define('loadingpage-', LoadingPage);
customElements.define('loginpage-', LoginPage);
customElements.define('loadingdots-', LoadingDots);
customElements.define('loadingring-', LoadingRing);